// A stand-in for the database, on this computer, to try the Studio and the app
// against without touching the real one (29 Dec 2026). It runs the real
// database/setup.sql in a real Postgres (PGlite, which runs inside Node), so
// its rules about who can do what are the same ones, and it answers the few
// web requests the Studio and the app make the way Supabase does.
//
// The tests use it (database.test.mjs). To try it by hand:
//
//   npm run stand-in
//
// then put what it prints in studio/.env.local and main-app/.env.local, and
// run them as usual. Nothing in it is kept once it's stopped.

import { readFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { fileURLToPath } from 'node:url'
import { PGlite } from '@electric-sql/pglite'

const SETUP = readFileSync(new URL('../../database/setup.sql', import.meta.url), 'utf8')

// What a Supabase project has before setup.sql is run.
const SUPABASE = `
  create role anon nologin;
  create role authenticated nologin;
  create schema auth;
  create table auth.users (id uuid primary key default gen_random_uuid(), email text unique, password text);
  create function auth.uid() returns uuid language sql stable as
    $$ select (nullif(current_setting('request.jwt.claims', true), '')::json ->> 'sub')::uuid $$;
  grant usage on schema auth to anon, authenticated;
  grant execute on function auth.uid() to anon, authenticated;
  create schema storage;
  create table storage.buckets (
    id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]
  );
  create table storage.objects (
    id uuid primary key default gen_random_uuid(), bucket_id text, name text, type text, body bytea,
    unique (bucket_id, name)
  );
  alter table storage.objects enable row level security;
  grant usage on schema storage to anon, authenticated;
  grant select, insert, update, delete on storage.objects to anon, authenticated;
`

export const KEY = 'sb_publishable_stand_in'
// Made-up logins, only for this. The last has one but isn't on the team.
export const PEOPLE = [
  { email: 'kai@unfold.test', name: 'Kai', password: 'stand-in-only' },
  { email: 'david@unfold.test', name: 'David', password: 'stand-in-only' },
  { email: 'stranger@unfold.test', name: null, password: 'stand-in-only' },
]

const NAME = /^[a-z_]+$/
const HOUR = 3600

export async function makeDatabase() {
  const db = new PGlite()
  await db.exec(SUPABASE)
  await db.exec(SETUP)
  for (const { email, name, password } of PEOPLE) {
    await db.query('insert into auth.users (email, password) values ($1, $2)', [email, password])
    if (name) {
      await db.query('select private.add_to_team($1, $2)', [email, name])
    }
  }
  return db
}

// Runs something as whoever's asking, the way Supabase does: `userId` is
// null for anyone who isn't logged in.
export function as(db, userId, use) {
  return db.transaction(async (all) => {
    await all.query("select set_config('request.jwt.claims', $1, true)", [userId ? JSON.stringify({ sub: userId }) : ''])
    await all.exec(`set local role ${userId ? 'authenticated' : 'anon'}`)
    return use(all)
  })
}

export async function call(all, name, args = {}) {
  if (!NAME.test(name) || !Object.keys(args).every((key) => NAME.test(key))) {
    throw new Error('No such function')
  }
  const given = Object.keys(args).map((key, index) => `${key} => $${index + 1}`)
  const { rows } = await all.query(`select public.${name}(${given.join(', ')}) as answer`, Object.values(args))
  return rows[0].answer
}

// "select=id,data&id=in.("a","b")&order=position,id" as SQL. Only what the
// Studio and the app ask for.
export async function read(all, table, params) {
  const names = (text) =>
    text.split(',').map((each) => {
      const [name, way] = each.split('.')
      if (!NAME.test(name)) {
        throw new Error(`Can’t read that: ${each}`)
      }
      return `"${name}"${way === 'desc' ? ' desc' : ''}`
    })
  const values = []
  const tests = []
  for (const [key, test] of params) {
    if (['select', 'order', 'limit', 'offset'].includes(key)) {
      continue
    }
    const [, how, value] = test.match(/^(in|eq)\.(.*)$/s)
    values.push(how === 'eq' ? [value] : value.slice(1, -1).split(',').map((each) => each.replace(/^"|"$/g, '')))
    tests.push(`${names(key)}::text = any($${values.length})`)
  }
  const select = params.get('select') ?? '*'
  const order = params.get('order')
  const { rows } = await all.query(
    `select ${select === '*' ? '*' : names(select).join(', ')} from public.${names(table)}
     ${tests.length > 0 ? `where ${tests.join(' and ')}` : ''}
     ${order ? `order by ${names(order).join(', ')}` : ''}
     limit ${Number(params.get('limit') ?? 1000)} offset ${Number(params.get('offset') ?? 0)}`,
    values,
  )
  return rows
}

export async function startStandIn({ port = 0 } = {}) {
  const db = await makeDatabase()
  const sessions = new Map()
  const asked = []
  // Set to make it misbehave: 'off' answers nothing.
  const mood = { off: false }

  async function login(user) {
    const token = `test.${Buffer.from(JSON.stringify({ sub: user.id })).toString('base64url')}.${sessions.size}`
    sessions.set(token, user.id)
    sessions.set(`refresh-${token}`, user.id)
    return {
      access_token: token,
      refresh_token: `refresh-${token}`,
      token_type: 'bearer',
      expires_in: HOUR,
      expires_at: Math.floor(Date.now() / 1000) + HOUR,
      user: { id: user.id, email: user.email, aud: 'authenticated', role: 'authenticated' },
    }
  }

  async function answer(request) {
    const url = new URL(request.url)
    const [, area, , ...rest] = url.pathname.split('/')
    const token = request.headers.get('authorization')?.replace('Bearer ', '')
    const userId = sessions.get(token) ?? null
    const json = (body, status = 200) => Response.json(body ?? null, { status })
    if (request.headers.get('apikey') !== KEY && !url.pathname.includes('/object/public/')) {
      return json({ message: 'No API key found in request' }, 401)
    }

    if (area === 'auth') {
      if (rest[0] === 'token') {
        const body = await request.json()
        const { rows } = body.refresh_token
          ? await db.query('select * from auth.users where id = $1', [sessions.get(body.refresh_token) ?? null])
          : await db.query('select * from auth.users where email = $1 and password = $2', [body.email, body.password])
        return rows[0]
          ? json(await login(rows[0]))
          : json({ code: 400, error_code: 'invalid_credentials', msg: 'Invalid login credentials' }, 400)
      }
      if (rest[0] === 'logout') {
        sessions.delete(token)
        return new Response(null, { status: 204 })
      }
      if (rest[0] === 'user' && userId) {
        if (request.method === 'PUT') {
          await db.query('update auth.users set password = $2 where id = $1', [userId, (await request.json()).password])
        }
        const { rows } = await db.query('select id, email from auth.users where id = $1', [userId])
        return json({ ...rows[0], aud: 'authenticated', role: 'authenticated' })
      }
      return json({ msg: 'No' }, 401)
    }

    if (area === 'rest') {
      if (rest[0] === 'rpc') {
        const args = await request.json()
        return json(await as(db, userId, (all) => call(all, rest[1], args)))
      }
      return json(await as(db, userId, (all) => read(all, rest[0], url.searchParams)))
    }

    if (area === 'storage') {
      const path = rest.slice(1).filter((part, index) => index > 0 || !['public', 'authenticated'].includes(part))
      const isPublic = rest[1] === 'public'
      const [bucket, ...name] = path.map(decodeURIComponent)
      if (request.method === 'POST') {
        const file = [...(await request.formData()).values()].find((each) => typeof each !== 'string')
        const body = new Uint8Array(await file.arrayBuffer())
        await as(db, userId, (all) =>
          all.query('insert into storage.objects (bucket_id, name, type, body) values ($1, $2, $3, $4)', [
            bucket,
            name.join('/'),
            file.type,
            body,
          ]),
        )
        return json({ Id: 'x', Key: `${bucket}/${name.join('/')}` })
      }
      const find = (all) =>
        all.query('select type, body from storage.objects where bucket_id = $1 and name = $2', [bucket, name.join('/')])
      const buckets = await db.query('select public from storage.buckets where id = $1', [bucket])
      if (isPublic && !buckets.rows[0]?.public) {
        return json({ statusCode: '404', error: 'Bucket not found', message: 'Bucket not found' }, 400)
      }
      const { rows } = isPublic ? await find(db) : await as(db, userId, find)
      return rows[0]
        ? new Response(rows[0].body, { headers: { 'Content-Type': rows[0].type, 'Cache-Control': 'max-age=31536000' } })
        : json({ statusCode: '404', error: 'not_found', message: 'Object not found' }, 400)
    }
    return json({ message: 'Not found' }, 404)
  }

  const server = createServer(async (incoming, outgoing) => {
    if (mood.off) {
      incoming.socket.destroy()
      return
    }
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': incoming.headers['access-control-request-headers'] ?? '*',
    }
    if (incoming.method === 'OPTIONS') {
      outgoing.writeHead(204, cors).end()
      return
    }
    asked.push(`${incoming.method} ${incoming.url}`)
    const parts = []
    for await (const part of incoming) {
      parts.push(part)
    }
    let response
    try {
      response = await answer(
        new Request(`http://${incoming.headers.host}${incoming.url}`, {
          method: incoming.method,
          headers: Object.fromEntries(Object.entries(incoming.headers).filter(([name]) => name !== 'connection')),
          body: parts.length > 0 ? Buffer.concat(parts) : undefined,
        }),
      )
    } catch (error) {
      const status = { 42501: incoming.headers.authorization?.includes('test.') ? 403 : 401, 23505: 409 }[error.code] ?? 400
      if (!error.code) {
        console.error(error)
      }
      response = Response.json(
        {
          code: error.code,
          statusCode: String(status),
          error: error.code === '23505' ? 'Duplicate' : 'Error',
          message: error.message,
          details: error.detail ?? null,
          hint: null,
        },
        { status },
      )
    }
    outgoing.writeHead(response.status, { ...Object.fromEntries(response.headers), ...cors })
    outgoing.end(Buffer.from(await response.arrayBuffer()))
  })
  await new Promise((resolve) => server.listen(port, '127.0.0.1', resolve))
  return {
    db,
    asked,
    mood,
    url: `http://localhost:${server.address().port}`,
    stop: async () => {
      server.closeAllConnections()
      await new Promise((resolve) => server.close(resolve))
      await db.close()
    },
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { url } = await startStandIn({ port: 54329 })
  console.log(`The stand-in database is ready. In studio/.env.local and main-app/.env.local:

VITE_JOURNEYS_URL=${url}
VITE_JOURNEYS_KEY=${KEY}

Logins: ${PEOPLE.map(({ email, password }) => `${email} / ${password}`).join(', ')}`)
}
