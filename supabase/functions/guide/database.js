// What the guide asks the database: the functions in database/guide.sql, over
// Supabase's web requests, with the project's own key (which only the server
// has). `userOf` is who a Studio login belongs to.

const GIVE_UP_AFTER = 8000

export function databaseAt(url, key) {
  // The older kind of key goes in both places, and the newer only in the first.
  const own = key.startsWith('sb_') ? { apikey: key } : { apikey: key, Authorization: `Bearer ${key}` }

  async function run(name, args) {
    const response = await fetch(`${url}/rest/v1/rpc/${name}`, {
      method: 'POST',
      headers: { ...own, 'Content-Type': 'application/json' },
      body: JSON.stringify(args),
      signal: AbortSignal.timeout(GIVE_UP_AFTER),
    })
    if (!response.ok) {
      throw new Error(`${name} answered ${response.status}`)
    }
    const text = await response.text()
    return text ? JSON.parse(text) : null
  }

  async function userOf(token) {
    const response = await fetch(`${url}/auth/v1/user`, {
      headers: { apikey: key, Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(GIVE_UP_AFTER),
    })
    return response.ok ? ((await response.json()).id ?? null) : null
  }

  return { run, userOf }
}
