import { useState } from 'react'

import BoldText from './BoldText.jsx'
import { ChevronRightIcon, InfoIcon } from './Icons.jsx'
import { sectionsOf } from './beforeYouGoSections.js'
import { inUnits } from './measureText.js'
import { useUnits } from './units.js'

// Before You Go, in the Details tab on a journey's page (JourneyPage.jsx),
// under the weather: what's worth knowing before you set off, in up to seven
// cards (the six in Dad's handoff, and Important restrictions, in the order
// below). A journey only shows
// the cards it has something for. Each card starts closed, with just its
// title, and opens on its own when tapped.
//
// It needs the journey's `beforeYouGo`, where each card is a list of short
// points:
//
//   beforeYouGo: {
//     checked: 'November 2026',  // when it was last checked, for the note at the end
//     bring: [],         // What to bring: shoes, water, sunscreen, a jacket, anything special
//     costs: [],         // Tickets & costs: admission, reservations, parking fees, cash
//     getting: [],       // Transportation & parking: trains and buses there and back, and where to park
//     tips: [],          // Local insider tips: shade, crowds, the best photo
//     restrictions: [],  // Hours & closures: each place's hours, and the days it's closed
//     rules: [],         // Important restrictions: no photos, no pets, stay on the paths
//     access: [],        // Accessibility: strollers, wheelchairs, stairs, restrooms
//   }
//
// A point is a sentence, or { lead, text } to start it with a place's name in
// bold ("Higo Hosokawa Garden: 9 AM–5 PM…"). In a sentence, words with
// **stars** round them show in bold (BoldText.jsx), as Unfold Studio's B
// button marks them. Hours and prices change, so the
// cards always end with a note to check them, and when that was last done.
// The lists and their titles are in beforeYouGoSections.js; Get Ready shows
// two of them again, with the points and the note from here.

// A list's points, each with a little dot before it, with any distances in
// them in the units picked in Settings (measureText.js).
export function BeforeGoPoints({ points }) {
  const units = useUnits()
  return (
    <ul className="beforeGoPoints">
      {points.map((point, index) => (
        <li key={index}>
          {typeof point === 'string' ? (
            <BoldText text={inUnits(point, units)} />
          ) : (
            <>
              <strong>{point.lead}:</strong> {inUnits(point.text, units)}
            </>
          )}
        </li>
      ))}
    </ul>
  )
}

// The note to check with each place, and when it was last checked.
export function BeforeGoCheck({ checked }) {
  return (
    <p className="beforeGoCheck">
      <InfoIcon className="beforeGoCheckIcon" />
      <span>
        Hours, prices and rules can change, so check with each place before you go.
        {checked && ` Last checked ${checked}.`}
      </span>
    </p>
  )
}

function BeforeYouGo({ journey }) {
  const { beforeYouGo } = journey
  // The cards that are open: each starts closed, showing just its title, and
  // opens and closes on its own when it's tapped.
  const [openCards, setOpenCards] = useState([])
  const sections = sectionsOf(beforeYouGo)

  function toggleCard(key) {
    setOpenCards((keys) => (keys.includes(key) ? keys.filter((each) => each !== key) : [...keys, key]))
  }

  return (
    <>
      <ul className="beforeGoList">
        {sections.map(({ key, title, Icon }) => {
          const cardOpen = openCards.includes(key)
          return (
            <li key={key} className={cardOpen ? 'beforeGoCard isOpen' : 'beforeGoCard'}>
              <h3 className="beforeGoHeading">
                <button
                  className="beforeGoToggle"
                  onClick={() => toggleCard(key)}
                  aria-expanded={cardOpen}
                  aria-controls={`beforeGo-${key}`}
                >
                  <Icon className="beforeGoIcon" />
                  <span className="beforeGoTitle">{title}</span>
                  <ChevronRightIcon className="beforeGoChevron" />
                </button>
              </h3>
              {/* Opens out smoothly (the routeFold classes in App.css). */}
              <div className={cardOpen ? 'routeFold isOpen' : 'routeFold'} id={`beforeGo-${key}`} inert={!cardOpen}>
                <div className="routeFoldInner">
                  <BeforeGoPoints points={beforeYouGo[key]} />
                </div>
              </div>
            </li>
          )
        })}
      </ul>
      <BeforeGoCheck checked={beforeYouGo.checked} />
    </>
  )
}

export default BeforeYouGo
