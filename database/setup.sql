-- Unfold's database (29 Dec 2026): where Unfold Studio keeps journeys, and
-- where the app gets the ones that are published.
--
-- It's for Supabase. Paste all of it into the project's SQL Editor and press
-- Run. It's safe to run again: it only adds what isn't there, and never
-- deletes a journey. database/README.md has every step, in order.
--
-- Who can do what:
-- - Anyone (the app) can read the published journeys, and their photos. That's
--   all the publishable key is good for.
-- - The team can also see the drafts, their history and the pictures added in
--   the Studio, and can save and publish.
-- - Having a login isn't enough: someone's only on the team once they've been
--   added with private.add_to_team, below, which can only be done from here.
--
-- Nobody writes to a table directly. Every change goes through one of the
-- functions below, so the rules are in one place: what's saved is kept in the
-- history, one person's save can't quietly go over another's, and only what's
-- been approved can be published.

-- --- The team ---

-- Things the app and the Studio can't reach by themselves.
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;

create table if not exists public.team (
  user_id uuid primary key references auth.users (id) on delete cascade,
  name text not null check (length(trim(name)) > 0),
  added_at timestamptz not null default now()
);

create or replace function private.is_team()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.team where user_id = (select auth.uid()));
$$;

create or replace function private.must_be_team()
returns void
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not private.is_team() then
    raise exception 'Only the Unfold team can do that.' using errcode = '42501';
  end if;
end;
$$;

-- Puts someone on the team, once they have a login (Authentication, Users):
--   select private.add_to_team('someone@example.com', 'Their name');
-- And to take them off again, delete their login.
create or replace function private.add_to_team(p_email text, p_name text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_id uuid;
begin
  select id into v_id from auth.users where lower(email) = lower(trim(p_email));
  if v_id is null then
    raise exception 'There’s no login for % yet. Add one under Authentication, Users first.', p_email;
  end if;
  insert into public.team (user_id, name) values (v_id, trim(p_name))
  on conflict (user_id) do update set name = excluded.name;
  return trim(p_name) || ' is on the team.';
end;
$$;

-- --- What's kept ---

-- The journeys being worked on. `data` is the whole journey, in the app's
-- format (main-app/src/journeyFormat.js). It's json and not jsonb, here and
-- everywhere below, as jsonb puts what's inside in an order of its own, and
-- opening hours are listed in the order they were written. `revision` goes up
-- with each save.
create table if not exists public.drafts (
  id text primary key check (id ~ '^[A-Za-z][A-Za-z0-9_-]{1,120}$'),
  data json not null check (json_typeof(data) = 'object'),
  source text not null default 'studio',
  status text not null default 'draft' check (status in ('draft', 'review', 'approved')),
  revision integer not null default 1,
  created_at timestamptz not null default now(),
  saved_at timestamptz not null default now(),
  saved_by uuid references auth.users (id) on delete set null,
  -- Which save was published last, and as which version, to tell whether
  -- anything's been changed since.
  published_revision integer,
  published_version bigint
);

-- Every save, to go back to.
create table if not exists public.versions (
  id bigint generated always as identity primary key,
  journey_id text not null,
  data json not null,
  name text not null default '',
  saved_at timestamptz not null default now(),
  saved_by uuid references auth.users (id) on delete set null
);
create index if not exists versions_of_a_journey on public.versions (journey_id, saved_at desc);

-- What the app shows (main-app/src/journeySource.js). One that's been taken
-- out stays here with `is_live` off, where the app can't see it.
create sequence if not exists public.published_versions;
create table if not exists public.published_journeys (
  id text primary key check (id ~ '^[A-Za-z][A-Za-z0-9_-]{1,120}$'),
  version bigint not null default nextval('public.published_versions'),
  -- Where it comes on Home, the lowest first.
  position double precision not null,
  data json not null check (json_typeof(data) = 'object'),
  is_live boolean not null default true,
  published_at timestamptz not null default now(),
  published_by uuid references auth.users (id) on delete set null
);

-- Pictures added in the Studio. The files are in the storage below, each
-- under its id.
create table if not exists public.pictures (
  id text primary key check (id ~ '^[A-Za-z0-9_-]{4,40}$'),
  name text not null default 'Picture',
  type text not null check (type like 'image/%'),
  width integer not null,
  height integer not null,
  -- The same picture is only kept once.
  checksum text not null unique,
  -- Who took it, and its licence.
  info jsonb,
  added_at timestamptz not null default now(),
  added_by uuid references auth.users (id) on delete set null
);

-- --- Who can read them ---

alter table public.team enable row level security;
alter table public.drafts enable row level security;
alter table public.versions enable row level security;
alter table public.published_journeys enable row level security;
alter table public.pictures enable row level security;

revoke all on public.team, public.drafts, public.versions, public.published_journeys, public.pictures
  from anon, authenticated;
revoke all on sequence public.published_versions from anon, authenticated;
grant select on public.published_journeys to anon;
grant select on public.team, public.drafts, public.versions, public.published_journeys, public.pictures
  to authenticated;

drop policy if exists "The team sees the team" on public.team;
create policy "The team sees the team" on public.team
  for select to authenticated using ((select private.is_team()));

drop policy if exists "The team sees drafts" on public.drafts;
create policy "The team sees drafts" on public.drafts
  for select to authenticated using ((select private.is_team()));

drop policy if exists "The team sees the history" on public.versions;
create policy "The team sees the history" on public.versions
  for select to authenticated using ((select private.is_team()));

drop policy if exists "The team sees pictures" on public.pictures;
create policy "The team sees pictures" on public.pictures
  for select to authenticated using ((select private.is_team()));

drop policy if exists "Anyone sees what is published" on public.published_journeys;
create policy "Anyone sees what is published" on public.published_journeys
  for select to anon, authenticated using (is_live);

drop policy if exists "The team sees what was taken out" on public.published_journeys;
create policy "The team sees what was taken out" on public.published_journeys
  for select to authenticated using ((select private.is_team()));

-- --- Changing them ---

create or replace function private.check_journey(p_id text, p_data json)
returns void
language plpgsql
immutable
set search_path = ''
as $$
begin
  if json_typeof(p_data) is distinct from 'object' or p_data ->> 'id' is distinct from p_id then
    raise exception 'That isn’t a whole journey.' using errcode = '22023';
  end if;
end;
$$;

-- Stops with who saved it last, for the Studio to ask what to do about it.
create or replace function private.someone_else_saved(p_draft public.drafts)
returns void
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  raise exception 'Someone else saved this journey while you had it open.' using
    errcode = 'UF001',
    detail = jsonb_build_object(
      'by', (select name from public.team where user_id = p_draft.saved_by),
      'at', p_draft.saved_at
    )::text;
end;
$$;

-- Saves a journey. `p_revision` is the save it was changed from: 0 for a new
-- one, or null to save over whatever's there, which is still in the history.
create or replace function public.save_draft(
  p_id text,
  p_data json,
  p_source text default 'studio',
  p_name text default '',
  p_revision integer default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_draft public.drafts;
begin
  perform private.must_be_team();
  perform private.check_journey(p_id, p_data);

  insert into public.drafts (id, data, source, saved_by)
  values (p_id, p_data, p_source, (select auth.uid()))
  on conflict (id) do nothing
  returning * into v_draft;

  if v_draft.id is null then
    select * into v_draft from public.drafts where id = p_id for update;
    if p_revision is not null and p_revision <> v_draft.revision then
      perform private.someone_else_saved(v_draft);
    end if;
    update public.drafts
    set
      data = p_data,
      revision = revision + 1,
      -- Changed after it was approved, so it needs looking at again.
      status = case when status = 'approved' then 'review' else status end,
      saved_at = now(),
      saved_by = (select auth.uid())
    where id = p_id
    returning * into v_draft;
  end if;

  insert into public.versions (journey_id, data, name, saved_at, saved_by)
  values (p_id, p_data, coalesce(p_name, ''), v_draft.saved_at, v_draft.saved_by);
  -- The last 40 are kept, and any with a name.
  delete from public.versions
  where id in (
    select id from public.versions
    where journey_id = p_id and name = ''
    order by saved_at desc, id desc
    offset 40
  );

  return to_jsonb(v_draft) - 'data';
end;
$$;

-- Where a journey is on its way. `p_revision` is the save being looked at, so
-- nobody approves changes they haven't seen.
create or replace function public.set_status(p_id text, p_status text, p_revision integer)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_draft public.drafts;
begin
  perform private.must_be_team();
  select * into v_draft from public.drafts where id = p_id for update;
  if v_draft.id is null then
    raise exception 'That journey isn’t there any more.' using errcode = 'P0002';
  end if;
  if v_draft.revision is distinct from p_revision then
    perform private.someone_else_saved(v_draft);
  end if;
  update public.drafts set status = p_status where id = p_id returning * into v_draft;
  return to_jsonb(v_draft) - 'data';
end;
$$;

-- Deletes a draft and its history. What's in the app stays as it is, but one
-- that's been taken out of it goes too.
create or replace function public.delete_draft(p_id text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform private.must_be_team();
  delete from public.versions where journey_id = p_id;
  delete from public.drafts where id = p_id;
  delete from public.published_journeys where id = p_id and not is_live;
end;
$$;

-- Publishes a journey: the app has it from then on. `p_data` is the draft with
-- its photos made for the app, and `p_revision` the save it was made from. A
-- new one goes first on Home.
create or replace function public.publish_journey(p_id text, p_data json, p_revision integer)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_draft public.drafts;
  v_row public.published_journeys;
begin
  perform private.must_be_team();
  perform private.check_journey(p_id, p_data);
  if p_data::text like '%"picture:%' then
    raise exception 'Some of its photos aren’t ready for the app.' using errcode = '22023';
  end if;
  select * into v_draft from public.drafts where id = p_id for update;
  if v_draft.id is null then
    raise exception 'Save it first.' using errcode = 'P0002';
  end if;
  if v_draft.revision is distinct from p_revision then
    perform private.someone_else_saved(v_draft);
  end if;
  if v_draft.status <> 'approved' then
    raise exception 'It has to be Approved first.' using errcode = '22023';
  end if;

  insert into public.published_journeys as already (id, data, position, published_by)
  values (
    p_id,
    p_data,
    coalesce((select min(position) - 1 from public.published_journeys), 0),
    (select auth.uid())
  )
  on conflict (id) do update
  set
    data = excluded.data,
    version = excluded.version,
    is_live = true,
    published_at = now(),
    published_by = excluded.published_by
  returning * into v_row;

  update public.drafts
  set published_revision = revision, published_version = v_row.version
  where id = p_id;
  return to_jsonb(v_row) - 'data';
end;
$$;

-- Takes a journey out of the app. It stays in the Studio, as a draft.
create or replace function public.take_out(p_id text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_row public.published_journeys;
begin
  perform private.must_be_team();
  update public.published_journeys set is_live = false where id = p_id returning * into v_row;
  if v_row.id is not null then
    insert into public.drafts (id, data, source, saved_by)
    values (p_id, v_row.data, 'app', (select auth.uid()))
    on conflict (id) do nothing;
  end if;
end;
$$;

-- Copies in journeys that came with the app: [{ id, data, position }]. One
-- that's here already is left alone. Gives back how many were new.
create or replace function public.copy_in(p_rows json)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_count integer;
begin
  perform private.must_be_team();
  perform private.check_journey(each ->> 'id', each -> 'data') from json_array_elements(p_rows) as each;
  insert into public.published_journeys (id, data, position, published_by)
  select each ->> 'id', each -> 'data', (each ->> 'position')::double precision, (select auth.uid())
  from json_array_elements(p_rows) as each
  on conflict (id) do nothing;
  get diagnostics v_count = row_count;
  return v_count;
end;
$$;

-- Adds a picture, once its file's uploaded. If the same one's here already,
-- it gives that back instead.
create or replace function public.add_picture(p_picture jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_picture public.pictures;
begin
  perform private.must_be_team();
  insert into public.pictures (id, name, type, width, height, checksum, info, added_by)
  values (
    p_picture ->> 'id',
    coalesce(p_picture ->> 'name', 'Picture'),
    p_picture ->> 'type',
    (p_picture ->> 'width')::integer,
    (p_picture ->> 'height')::integer,
    p_picture ->> 'checksum',
    nullif(p_picture -> 'info', 'null'::jsonb),
    (select auth.uid())
  )
  on conflict (checksum) do nothing;
  select * into v_picture from public.pictures where checksum = p_picture ->> 'checksum';
  return to_jsonb(v_picture);
end;
$$;

create or replace function public.set_picture_info(p_id text, p_info jsonb)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform private.must_be_team();
  update public.pictures set info = nullif(p_info, 'null'::jsonb) where id = p_id;
end;
$$;

-- Only for people who are logged in, and each one checks they're on the team.
revoke all on all functions in schema private from public, anon, authenticated;
grant execute on function private.is_team() to authenticated;
revoke all on function
  public.save_draft(text, json, text, text, integer),
  public.set_status(text, text, integer),
  public.delete_draft(text),
  public.publish_journey(text, json, integer),
  public.take_out(text),
  public.copy_in(json),
  public.add_picture(jsonb),
  public.set_picture_info(text, jsonb)
from public, anon;
grant execute on function
  public.save_draft(text, json, text, text, integer),
  public.set_status(text, text, integer),
  public.delete_draft(text),
  public.publish_journey(text, json, integer),
  public.take_out(text),
  public.copy_in(json),
  public.add_picture(jsonb),
  public.set_picture_info(text, jsonb)
to authenticated;

-- --- Photos ---

-- Two places for them: the pictures added in the Studio, which only the team
-- can see, and the finished photos of published journeys, which anyone can.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('studio-pictures', 'studio-pictures', false, 26214400, array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']),
  ('journey-photos', 'journey-photos', true, 10485760, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Files are added and never changed, so nobody has permission to replace or
-- delete one from the Studio. That table is Supabase's own, so a rule that's
-- there already is left alone rather than replaced.
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'storage' and tablename = 'objects' and policyname = 'The Unfold team adds photos'
  ) then
    create policy "The Unfold team adds photos" on storage.objects
      for insert to authenticated
      with check (bucket_id in ('studio-pictures', 'journey-photos') and (select private.is_team()));
  end if;
  if not exists (
    select 1 from pg_policies
    where schemaname = 'storage' and tablename = 'objects' and policyname = 'The Unfold team sees its pictures'
  ) then
    create policy "The Unfold team sees its pictures" on storage.objects
      for select to authenticated
      using (bucket_id = 'studio-pictures' and (select private.is_team()));
  end if;
end;
$$;

-- So the new functions can be used straight away.
notify pgrst, 'reload schema';
