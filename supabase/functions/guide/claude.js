// Asking Claude. Haiku is the smallest and cheapest one: a question is around
// 5,000 tokens in and 300 out, which is well under a tenth of a cent. To try
// another, change MODEL.

import { jsonSchemaOutputFormat } from '@anthropic-ai/sdk/helpers/json-schema'
import { ANSWER, RULES } from './prompt.js'

export const MODEL = 'claude-haiku-5-5'

// `facts` is the journey and the stop, the same for every question asked
// there, so it's kept by Claude for a few minutes and costs a tenth as much the
// next time (cache_control). `question` is everything that changes.
export const askClaude =
  (client) =>
  async ({ facts, question }) => {
    const reply = await client.messages.parse({
      model: MODEL,
      // Room for a little thinking as well as the answer.
      max_tokens: 3000,
      output_config: { effort: 'low', format: jsonSchemaOutputFormat(ANSWER) },
      system: [
        { type: 'text', text: RULES },
        { type: 'text', text: facts, cache_control: { type: 'ephemeral' } },
      ],
      messages: [{ role: 'user', content: question }],
    })
    const { usage } = reply
    return {
      // Null if it stopped early, or wouldn't answer.
      answer: reply.stop_reason === 'end_turn' ? reply.parsed_output : null,
      usage: {
        input: usage.input_tokens + (usage.cache_creation_input_tokens ?? 0),
        cached: usage.cache_read_input_tokens ?? 0,
        output: usage.output_tokens,
      },
    }
  }
