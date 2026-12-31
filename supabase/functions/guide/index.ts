// Your Guide's server, on Supabase (31 Dec 2026). It's the only place with the
// Claude key, which is one of the project's secrets and never in the code. How
// to put it online is in supabase/README.md; what it does is in answer.js.

import Anthropic from '@anthropic-ai/sdk'
import { makeGuide } from './answer.js'
import { askClaude } from './claude.js'
import { databaseAt } from './database.js'

const env = (name: string) => Deno.env.get(name) ?? ''

// The project's own key, which Supabase gives every function. Newer projects
// have a list of them by name, and older ones just the one.
const KEY = JSON.parse(env('SUPABASE_SECRET_KEYS') || '{}').default ?? env('SUPABASE_SERVICE_ROLE_KEY')

const guide = makeGuide({
  database: databaseAt(env('SUPABASE_URL'), KEY),
  ask: askClaude(new Anthropic({ apiKey: env('ANTHROPIC_API_KEY'), timeout: 25_000, maxRetries: 1 })),
  salt: KEY,
})

Deno.serve(guide)
