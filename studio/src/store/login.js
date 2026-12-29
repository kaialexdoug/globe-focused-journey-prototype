// Who's using the Studio (29 Dec 2026). With a database (its address is in
// main-app/src/config.js, the same one the app reads), everyone on the team
// logs in with their own email and password, so a journey can say who saved
// it and nobody else can change one. Accounts are made in Supabase, not here
// (database/README.md).
//
// Without a database there's nobody to log in, and everything's kept in the
// browser.

import { useSyncExternalStore } from 'react'
import { DATABASE, DATABASE_KEY, HAS_DATABASE } from '../../../main-app/src/journeySource.js'
import { databaseOn } from './database.js'

export { HAS_DATABASE }

let client = null
let database = null
// `ready` once it's known whether you're logged in. `person` is
// { id, email, name }, where `name` is null for someone with a login who
// isn't on the team.
let state = { ready: !HAS_DATABASE, person: null, problem: null }
const listeners = new Set()

function update(changes) {
  state = { ...state, ...changes }
  listeners.forEach((listener) => listener())
}

const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export const useLogin = () => useSyncExternalStore(subscribe, () => state)
export const getDatabase = () => database
export const myId = () => state.person?.id ?? null

async function connect() {
  if (client) {
    return
  }
  // Only fetched when there's a database to talk to.
  const { createClient } = await import('@supabase/supabase-js')
  client = createClient(DATABASE, DATABASE_KEY, {
    auth: { storageKey: 'unfold-studio.login', persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
  })
  database = databaseOn(client)
  client.auth.onAuthStateChange((event) => {
    if (event === 'SIGNED_OUT' && state.person) {
      update({ person: null })
    }
  })
}

async function knowPerson(user) {
  const team = await database.team()
  const name = team.find(({ user_id: id }) => id === user.id)?.name ?? null
  update({ ready: true, person: { id: user.id, email: user.email, name }, problem: null })
}

let starting = null

// Picks up where you left off, if you're still logged in from last time.
export function startLogin() {
  starting ??= (async () => {
    try {
      await connect()
      const { data } = await client.auth.getSession()
      if (data.session) {
        await knowPerson(data.session.user)
      } else {
        update({ ready: true, problem: null })
      }
    } catch (error) {
      update({ ready: true, problem: error.message })
    } finally {
      starting = null
    }
  })()
  return starting
}

export async function logIn(email, password) {
  await connect()
  const { data, error } = await client.auth.signInWithPassword({ email: email.trim(), password })
  if (error) {
    if (error.code === 'invalid_credentials') {
      throw new Error('That email and password don’t go together.')
    }
    if (error.code === 'email_not_confirmed') {
      throw new Error('That login isn’t switched on yet. In Supabase, open Authentication, Users, and confirm it.')
    }
    throw new Error(error.status ? error.message : 'The database can’t be reached. Check your connection and try again.')
  }
  await knowPerson(data.user)
}

export async function logOut() {
  // Just here, not on your other computers.
  await client.auth.signOut({ scope: 'local' })
  update({ person: null })
}

export async function changePassword(password) {
  const { error } = await client.auth.updateUser({ password })
  if (error) {
    throw new Error(error.message)
  }
}
