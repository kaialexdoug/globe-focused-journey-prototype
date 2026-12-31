// What's been asked of Your Guide, and what it said, for the stop you're at.
// It's kept in App.jsx, so closing the guide (or an answer that comes after
// you have) loses nothing, but not on the device: opening the app again starts
// afresh.

import { useCallback, useState } from 'react'

import { askGuide } from './guide.js'
import { notesFor } from './guideNotes.js'
import { loadGuideCode, storeGuideCode } from './profileStore.js'

// The buttons' own words, for what you asked.
export const QUICK_ASKS = {
  hungry: 'Hungry',
  restroom: 'Restroom',
  quiet: 'Quiet moment',
  tellMore: 'Tell me more',
  explore: 'Explore nearby',
  shorter: 'Make this shorter',
  unexpected: 'Something unexpected',
}

const NO_NOTES = {
  hungry: 'I don’t have anywhere checked to eat right here.',
  restroom: 'I don’t have a restroom checked near here. A station, a visitor centre or a large shop is the best bet.',
  quiet: 'I don’t have a quiet spot checked near here.',
  tellMore: 'I don’t have more on this one right now.',
  explore: 'I don’t have anything else checked near here.',
  unexpected: 'Nothing up my sleeve just now. Look up: it’s often the roofs people miss.',
}

export function useGuide() {
  // { [the journey's and stop's ids]: [{ id, asked, intent, ...the answer }] }
  const [talks, setTalks] = useState({})
  // { plan, left } from the last answer, or null before there's been one.
  const [allowance, setAllowance] = useState(null)
  const [hasCode, setHasCode] = useState(() => Boolean(loadGuideCode()))

  const keepCode = useCallback((code) => {
    storeGuideCode(code)
    setHasCode(Boolean(code))
    setAllowance(null)
  }, [])

  // Asks one of the buttons (`intent`), or something typed (`message`).
  async function ask({ intent = 'message', message = '' }, context) {
    const key = `${context.journey.id} ${context.stop.id}`
    const id = crypto.randomUUID()
    const asked = message || QUICK_ASKS[intent]
    const before = talks[key] ?? []
    const change = (turns) => setTalks((all) => ({ ...all, [key]: turns(all[key] ?? []) }))
    const settle = (answer) => change((turns) => turns.map((turn) => (turn.id === id ? { ...turn, ...answer } : turn)))

    change((turns) => [...turns, { id, asked, intent, waiting: intent !== 'shorter' }])
    // Worked out in the app, with no need of the AI (GuideSheet.jsx).
    if (intent === 'shorter') {
      return
    }

    const earlier = before
      .filter(({ answer }) => answer)
      .slice(-3)
      .map((turn) => ({ asked: turn.asked, said: turn.answer }))
    const got = await askGuide({ intent, message, earlier, context })
    if (got.status === 'ok') {
      setAllowance({ plan: got.plan, left: got.left })
      settle({ ...got, waiting: false })
      return
    }
    if (got.reason === 'free_over') {
      setAllowance({ plan: 'free', left: 0 })
    } else if (got.reason === 'code') {
      keepCode(null)
    }
    const notes = intent === 'message' ? null : notesFor(intent, context)
    settle({
      waiting: false,
      problem: got.reason,
      fromNotes: Boolean(notes),
      answer: notes?.answer ?? (intent === 'message' ? null : NO_NOTES[intent]),
      places: notes?.places ?? [],
      sure: true,
    })
  }

  return { talks, allowance, hasCode, keepCode, ask }
}
