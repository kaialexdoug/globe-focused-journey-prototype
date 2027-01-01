-- Your Guide's part of the database (31 Dec 2026): who can ask it, how often,
-- and what's been asked. Run it after setup.sql, the same way: paste all of it
-- into the SQL Editor and press Run. It's safe to run again.
--
-- The guide itself is supabase/functions/guide/, and it's the only thing that
-- can count a question. The app can't reach any of this. The team can see the
-- totals and make access codes, through the functions at the end.
--
-- What people ask, and where they are, is never kept: only that a question was
-- asked, at which stop, which button, and how much it cost.

-- --- What's kept ---

-- One row, for the whole guide. Every limit is a day's (from midnight UTC)
-- but `free_questions`, which is all a phone ever gets without a code.
create table if not exists public.guide_settings (
  only_row boolean primary key default true check (only_row),
  is_on boolean not null default true,
  free_questions integer not null default 3 check (free_questions >= 0),
  -- Everyone without a code, together, and then everyone at all. They're what
  -- keeps the bill down, whatever anyone does.
  free_a_day integer not null default 100 check (free_a_day >= 0),
  all_a_day integer not null default 1000 check (all_a_day >= 0)
);
insert into public.guide_settings (only_row) values (true) on conflict do nothing;

-- Access codes, which stand in for Unfold Premium until there's a way to pay.
-- The code itself isn't kept, only a fingerprint of it, and its last letters.
create table if not exists public.guide_codes (
  id bigint generated always as identity primary key,
  fingerprint text not null unique,
  ending text not null,
  name text not null check (length(trim(name)) > 0),
  questions_a_day integer not null default 40 check (questions_a_day > 0),
  ends_at timestamptz,
  is_on boolean not null default true,
  made_at timestamptz not null default now(),
  made_by uuid references auth.users (id) on delete set null
);

create table if not exists public.guide_questions (
  -- The app's own id for the question, so one sent twice only counts once.
  id uuid primary key,
  asked_at timestamptz not null default now(),
  plan text not null check (plan in ('free', 'premium', 'team')),
  code_id bigint references public.guide_codes (id) on delete set null,
  user_id uuid references auth.users (id) on delete set null,
  -- Scrambled, so they can be counted but not read back.
  device text not null,
  address text not null,
  journey_id text not null,
  stop_id text not null,
  intent text not null,
  -- 'asked' until it's answered. One that failed isn't counted.
  status text not null default 'asked' check (status in ('asked', 'answered', 'failed')),
  input_tokens integer not null default 0,
  cached_tokens integer not null default 0,
  output_tokens integer not null default 0,
  places_shown integer not null default 0,
  unsure boolean not null default false,
  took_ms integer
);
create index if not exists guide_questions_by_day on public.guide_questions (asked_at desc);
create index if not exists guide_questions_by_device on public.guide_questions (device);

-- What people did with an answer: a tally, with nothing about who.
create table if not exists public.guide_events (
  day date not null default current_date,
  journey_id text not null,
  kind text not null check (kind in ('opened', 'change_shown', 'change_accepted', 'change_declined', 'directions')),
  count integer not null default 0,
  primary key (day, journey_id, kind)
);

-- Places from OpenStreetMap, kept a while so it isn't asked again for the
-- same corner. `spot` is a square about 100 m across.
create table if not exists public.guide_places (
  spot text primary key,
  places jsonb not null,
  found_at timestamptz not null default now()
);

-- Places around every stop, looked up ahead of time so no one has to wait
-- (supabase/save-places.mjs, 1 Jan 2027). `spot` is the stop's own, as words.
create table if not exists public.guide_saved_places (
  spot text primary key,
  lat double precision not null,
  lng double precision not null,
  places jsonb not null check (jsonb_typeof(places) = 'array'),
  found_at timestamptz not null default now()
);

alter table public.guide_settings enable row level security;
alter table public.guide_codes enable row level security;
alter table public.guide_questions enable row level security;
alter table public.guide_events enable row level security;
alter table public.guide_places enable row level security;
alter table public.guide_saved_places enable row level security;
revoke all on public.guide_settings, public.guide_codes, public.guide_questions, public.guide_events, public.guide_places,
  public.guide_saved_places from anon, authenticated;

-- --- For the guide itself ---

-- 'unfold-ab12 cd34…' as it's kept: only its letters and numbers, in capitals.
create or replace function private.guide_fingerprint(p_code text)
returns text
language sql
immutable
set search_path = ''
as $$
  select encode(sha256(convert_to(regexp_replace(upper(coalesce(p_code, '')), '[^A-Z0-9]', '', 'g'), 'UTF8')), 'hex');
$$;

create or replace function private.guide_code(p_code text)
returns public.guide_codes
language sql
stable
security definer
set search_path = ''
as $$
  select * from public.guide_codes
  where fingerprint = private.guide_fingerprint(p_code) and is_on and (ends_at is null or ends_at > now());
$$;

-- Whether a code works: { ok, name }.
create or replace function public.guide_check_code(p_code text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    (select jsonb_build_object('ok', true, 'name', found.name) from private.guide_code(p_code) as found where found.id is not null),
    jsonb_build_object('ok', false)
  );
$$;

-- Counts a question before it's asked, if it's allowed: { ok: true, plan,
-- left }, or { ok: false, reason }, where the reason is 'off', 'busy' (the
-- whole guide's had its day), 'used' (you've had yours), 'free_over', 'code'
-- (it doesn't work) or 'repeat'. One at a time, so two together can't both
-- take the last one.
create or replace function public.guide_begin(
  p_id uuid,
  p_code text,
  p_user uuid,
  p_device text,
  p_address text,
  p_journey text,
  p_stop text,
  p_intent text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_rules public.guide_settings;
  v_code public.guide_codes;
  v_plan text := 'free';
  v_today timestamptz := date_trunc('day', now(), 'UTC');
  v_left integer;
begin
  perform pg_advisory_xact_lock(hashtext('unfold guide'));
  select * into v_rules from public.guide_settings;
  if not v_rules.is_on then
    return jsonb_build_object('ok', false, 'reason', 'off');
  end if;
  if exists (select 1 from public.guide_questions where id = p_id) then
    return jsonb_build_object('ok', false, 'reason', 'repeat');
  end if;
  if (select count(*) from public.guide_questions where asked_at >= v_today and status <> 'failed') >= v_rules.all_a_day then
    return jsonb_build_object('ok', false, 'reason', 'busy');
  end if;

  if p_user is not null and exists (select 1 from public.team where user_id = p_user) then
    v_plan := 'team';
    v_left := 200 - (
      select count(*) from public.guide_questions where user_id = p_user and asked_at >= v_today and status <> 'failed'
    );
  elsif coalesce(p_code, '') <> '' then
    v_code := private.guide_code(p_code);
    if v_code.id is null then
      return jsonb_build_object('ok', false, 'reason', 'code');
    end if;
    v_plan := 'premium';
    v_left := v_code.questions_a_day - (
      select count(*) from public.guide_questions where code_id = v_code.id and asked_at >= v_today and status <> 'failed'
    );
  else
    v_left := v_rules.free_questions - (
      select count(*) from public.guide_questions where device = p_device and plan = 'free' and status <> 'failed'
    );
    -- A phone can say it's a new one, so its connection has a limit too: a few
    -- phones' worth a day.
    v_left := least(v_left, 4 * v_rules.free_questions - (
      select count(*) from public.guide_questions
      where address = p_address and plan = 'free' and asked_at >= v_today and status <> 'failed'
    ));
    if v_left > 0 and (
      select count(*) from public.guide_questions where plan = 'free' and asked_at >= v_today and status <> 'failed'
    ) >= v_rules.free_a_day then
      return jsonb_build_object('ok', false, 'reason', 'busy');
    end if;
  end if;

  if v_left <= 0 then
    return jsonb_build_object('ok', false, 'reason', case when v_plan = 'free' then 'free_over' else 'used' end);
  end if;
  insert into public.guide_questions (id, plan, code_id, user_id, device, address, journey_id, stop_id, intent)
  values (p_id, v_plan, v_code.id, case when v_plan = 'team' then p_user end, p_device, p_address, p_journey, p_stop, p_intent);
  return jsonb_build_object('ok', true, 'plan', v_plan, 'left', v_left - 1);
end;
$$;

create or replace function public.guide_finish(p_id uuid, p_result jsonb)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.guide_questions
  set
    status = p_result ->> 'status',
    input_tokens = coalesce((p_result ->> 'input')::integer, 0),
    cached_tokens = coalesce((p_result ->> 'cached')::integer, 0),
    output_tokens = coalesce((p_result ->> 'output')::integer, 0),
    places_shown = coalesce((p_result ->> 'places')::integer, 0),
    unsure = coalesce((p_result ->> 'unsure')::boolean, false),
    took_ms = (p_result ->> 'ms')::integer
  where id = p_id and status = 'asked';
$$;

-- A journey as it's published, or for the team, as it's being worked on.
create or replace function public.guide_journey(p_id text, p_user uuid default null)
returns json
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    (select data from public.drafts where id = p_id and exists (select 1 from public.team where user_id = p_user)),
    (select data from public.published_journeys where id = p_id and is_live)
  );
$$;

-- The places saved for the nearest stop, if there's one within 800 m. They go
-- further out than that, so there's something around wherever you are by it.
create or replace function public.guide_saved_near(p_lat double precision, p_lng double precision)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select near.places
  from (
    select places, 111195 * sqrt((lat - p_lat) ^ 2 + ((lng - p_lng) * cos(radians(p_lat))) ^ 2) as meters
    from public.guide_saved_places
    where lat between p_lat - 0.01 and p_lat + 0.01
  ) as near
  where near.meters <= 800
  order by near.meters
  limit 1;
$$;

create or replace function public.guide_places_near(p_spot text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select places from public.guide_places where spot = p_spot and found_at > now() - interval '7 days';
$$;

create or replace function public.guide_keep_places(p_spot text, p_places jsonb)
returns void
language sql
security definer
set search_path = ''
as $$
  delete from public.guide_places where found_at < now() - interval '7 days';
  insert into public.guide_places (spot, places) values (p_spot, p_places)
  on conflict (spot) do update set places = excluded.places, found_at = now();
$$;

create or replace function public.guide_tally(p_journey text, p_kind text)
returns void
language sql
security definer
set search_path = ''
as $$
  insert into public.guide_events as already (journey_id, kind, count)
  select id, p_kind, 1 from public.published_journeys where id = p_journey
  on conflict (day, journey_id, kind) do update set count = already.count + 1;
$$;

-- --- For the team, in the Studio ---

-- A new access code: { id, code, name }. It's the only time the code itself is
-- seen. `p_days` is how long it works for, or null for always.
create or replace function public.guide_make_code(p_name text, p_questions_a_day integer default 40, p_days integer default null)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_letters text := upper(left(replace(gen_random_uuid()::text, '-', ''), 12));
  v_code text := 'UNFOLD-' || left(v_letters, 4) || '-' || substr(v_letters, 5, 4) || '-' || right(v_letters, 4);
  v_id bigint;
begin
  perform private.must_be_team();
  insert into public.guide_codes (fingerprint, ending, name, questions_a_day, ends_at, made_by)
  values (
    private.guide_fingerprint(v_code), right(v_letters, 4), trim(p_name), p_questions_a_day,
    now() + make_interval(days => p_days), (select auth.uid())
  )
  returning id into v_id;
  return jsonb_build_object('id', v_id, 'code', v_code, 'name', trim(p_name));
end;
$$;

-- Turns a code off, or on again.
create or replace function public.guide_switch_code(p_id bigint, p_is_on boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform private.must_be_team();
  update public.guide_codes set is_on = p_is_on where id = p_id;
end;
$$;

-- Changes the guide's settings: any of is_on, free_questions, free_a_day and
-- all_a_day. The rest stay as they are.
create or replace function public.guide_change_settings(p_settings jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_rules public.guide_settings;
begin
  perform private.must_be_team();
  update public.guide_settings
  set
    is_on = coalesce((p_settings ->> 'is_on')::boolean, is_on),
    free_questions = coalesce((p_settings ->> 'free_questions')::integer, free_questions),
    free_a_day = coalesce((p_settings ->> 'free_a_day')::integer, free_a_day),
    all_a_day = coalesce((p_settings ->> 'all_a_day')::integer, all_a_day)
  where only_row
  returning * into v_rules;
  return to_jsonb(v_rules) - 'only_row';
end;
$$;

-- Everything a page about the guide needs: { settings, codes, days, intents,
-- events }, for the last 30 days.
create or replace function public.guide_overview()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_since timestamptz := now() - interval '30 days';
begin
  perform private.must_be_team();
  return jsonb_build_object(
    'settings', (select to_jsonb(s) - 'only_row' from public.guide_settings as s),
    'codes', (
      select coalesce(jsonb_agg(jsonb_build_object(
        'id', c.id, 'name', c.name, 'ending', c.ending, 'questions_a_day', c.questions_a_day,
        'ends_at', c.ends_at, 'is_on', c.is_on, 'made_at', c.made_at,
        'asked', (select count(*) from public.guide_questions where code_id = c.id and status = 'answered'),
        'last_asked', (select max(asked_at) from public.guide_questions where code_id = c.id)
      ) order by c.made_at desc), '[]')
      from public.guide_codes as c
    ),
    'days', (
      select coalesce(jsonb_agg(to_jsonb(d) order by d.day desc), '[]') from (
        select
          (asked_at at time zone 'UTC')::date as day,
          count(*) filter (where status = 'answered') as answered,
          count(*) filter (where status = 'failed') as failed,
          count(*) filter (where unsure) as unsure,
          sum(input_tokens) as input_tokens,
          sum(cached_tokens) as cached_tokens,
          sum(output_tokens) as output_tokens,
          round(avg(took_ms) filter (where status = 'answered')) as average_ms
        from public.guide_questions where asked_at > v_since group by 1
      ) as d
    ),
    'intents', (
      select coalesce(jsonb_object_agg(intent, asked), '{}')
      from (select intent, count(*) as asked from public.guide_questions where asked_at > v_since group by 1) as i
    ),
    'events', (
      select coalesce(jsonb_object_agg(kind, total), '{}')
      from (select kind, sum(count) as total from public.guide_events where day > v_since::date group by 1) as e
    )
  );
end;
$$;

-- The first lot only for the guide's own server, and the second only for
-- people who are logged in (each one checks they're on the team).
revoke all on function private.guide_fingerprint(text), private.guide_code(text) from public, anon, authenticated;
revoke all on function
  public.guide_check_code(text),
  public.guide_begin(uuid, text, uuid, text, text, text, text, text),
  public.guide_finish(uuid, jsonb),
  public.guide_journey(text, uuid),
  public.guide_saved_near(double precision, double precision),
  public.guide_places_near(text),
  public.guide_keep_places(text, jsonb),
  public.guide_tally(text, text),
  public.guide_make_code(text, integer, integer),
  public.guide_switch_code(bigint, boolean),
  public.guide_change_settings(jsonb),
  public.guide_overview()
from public, anon, authenticated;
grant execute on function
  public.guide_check_code(text),
  public.guide_begin(uuid, text, uuid, text, text, text, text, text),
  public.guide_finish(uuid, jsonb),
  public.guide_journey(text, uuid),
  public.guide_saved_near(double precision, double precision),
  public.guide_places_near(text),
  public.guide_keep_places(text, jsonb),
  public.guide_tally(text, text)
to service_role;
grant execute on function
  public.guide_make_code(text, integer, integer),
  public.guide_switch_code(bigint, boolean),
  public.guide_change_settings(jsonb),
  public.guide_overview()
to authenticated;

notify pgrst, 'reload schema';
