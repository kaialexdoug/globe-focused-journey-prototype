import { useEffect, useRef, useState } from 'react'

import { ArrowRightIcon } from './Icons.jsx'

// The two ways in to Your Guide from a stop (31 Dec 2026, Dad's handoff): a
// small dark glass pill, and a card on the arrived screen. Both open the sheet
// (GuideSheet.jsx). It's never a chat bubble, and says little about being an AI:
// "Say less. Get more. Go live it." With no `onOpen`, they don't show at all.

// Four bars rising and falling gently, like a voice.
export function GuideWave() {
  return (
    <span className="guideWave" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  )
}

export function GuidePill({ onOpen, className = '', hidden = false }) {
  if (!onOpen) return null
  return (
    <button
      className={`guidePill ${className}`}
      onClick={() => onOpen()}
      aria-haspopup="dialog"
      // Still there while it's out of the way, so it can fade.
      inert={hidden}
      data-hidden={hidden || undefined}
    >
      <GuideWave />
      Your Guide
    </button>
  )
}

const STARTERS = [
  { label: 'Tell me a story', intent: 'tellMore' },
  { label: 'Show me something I missed', intent: 'unexpected' },
  { label: 'Adapt my journey', intent: 'shorter' },
]

// Under While You're Here. A question tapped here is asked as it opens.
export function GuideCard({ onOpen, cardRef }) {
  if (!onOpen) return null
  return (
    <section className="guideCard" ref={cardRef}>
      <p className="guideCardLabel">Premium · Personalized AI assistance</p>
      <h2 className="guideCardTitle">
        <GuideWave />
        Ask Your Unfold Guide
      </h2>
      <p className="guideCardText">
        Get personalized answers, live recommendations, and help tailoring your journey in the moment.
      </p>
      <p className="guideCardAsk">What are you curious about?</p>
      <ul className="guideCardStarters">
        {STARTERS.map(({ label, intent }) => (
          <li key={intent}>
            <button onClick={() => onOpen(intent)} aria-haspopup="dialog">
              {label}
              <ArrowRightIcon />
            </button>
          </li>
        ))}
      </ul>
      <button className="guideCardOpen" onClick={() => onOpen()} aria-haspopup="dialog">
        Your Guide
      </button>
    </section>
  )
}

// On the arrived screen: the pill, floating at the bottom while you read. It
// goes when the card's on the screen, or the buttons at the end (`footRef`), so
// it's never on top of them.
export function FloatingGuidePill({ onOpen, cardRef, footRef }) {
  const [inTheWay, setInTheWay] = useState(false)
  const showing = useRef(new Set())

  useEffect(() => {
    const seen = showing.current
    const watcher = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) seen.add(target)
        else seen.delete(target)
      }
      setInTheWay(seen.size > 0)
    })
    const watched = [cardRef.current, footRef.current].filter(Boolean)
    watched.forEach((each) => watcher.observe(each))
    return () => {
      watcher.disconnect()
      seen.clear()
    }
  }, [cardRef, footRef])

  return <GuidePill className="isFloating" onOpen={onOpen} hidden={inTheWay} />
}
