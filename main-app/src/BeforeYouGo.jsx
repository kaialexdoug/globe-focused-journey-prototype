import { useState } from 'react'

import BoldText from './BoldText.jsx'
import {
  AccessibilityIcon,
  BackpackIcon,
  ChevronRightIcon,
  ClockIcon,
  InfoIcon,
  LightbulbIcon,
  TicketIcon,
  TrainIcon,
} from './Icons.jsx'

// Before You Go, in the Details tab on a journey's page (JourneyPage.jsx),
// under the weather: what's worth knowing before you set off, in up to six
// cards (the six in Dad's handoff, in the order below). A journey only shows
// the cards it has something for. Each card starts closed, with just its
// title, and opens on its own when tapped.
//
// It needs the journey's `beforeYouGo`, where each card is a list of short
// points:
//
//   beforeYouGo: {
//     checked: 'November 2026',  // when it was last checked, for the note at the end
//     bring: [],         // What to bring: shoes, water, sunscreen, a jacket, anything special
//     costs: [],         // Tickets and costs: admission, reservations, parking fees, cash
//     getting: [],       // Parking and transportation: where to park, and getting back
//     tips: [],          // Local insider tips: shade, crowds, the best photo
//     restrictions: [],  // Important restrictions: hours, closures, ages, pets
//     access: [],        // Accessibility: strollers, wheelchairs, stairs, restrooms
//   }
//
// A point is a sentence, or { lead, text } to start it with a place's name in
// bold ("Higo Hosokawa Garden: 9 AM–5 PM…"). In a sentence, words with
// **stars** round them show in bold (BoldText.jsx), as Unfold Studio's B
// button marks them. Hours and prices change, so the
// card always ends with a note to check them, and when that was last done.

const SECTIONS = [
  { key: 'bring', title: 'What to bring', Icon: BackpackIcon },
  { key: 'costs', title: 'Tickets and costs', Icon: TicketIcon },
  { key: 'getting', title: 'Parking and transportation', Icon: TrainIcon },
  { key: 'tips', title: 'Local insider tips', Icon: LightbulbIcon },
  { key: 'restrictions', title: 'Important restrictions', Icon: ClockIcon },
  { key: 'access', title: 'Accessibility', Icon: AccessibilityIcon },
]

// The cards a journey has something for.
function sectionsOf(beforeYouGo) {
  return SECTIONS.filter((section) => beforeYouGo[section.key]?.length > 0)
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
                  <ul className="beforeGoPoints">
                    {beforeYouGo[key].map((point, index) => (
                      <li key={index}>
                        {typeof point === 'string' ? (
                          <BoldText text={point} />
                        ) : (
                          <>
                            <strong>{point.lead}:</strong> {point.text}
                          </>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
      <p className="beforeGoCheck">
        <InfoIcon className="beforeGoCheckIcon" />
        <span>
          Hours, prices and rules can change, so check with each place before you go.
          {beforeYouGo.checked && ` Last checked ${beforeYouGo.checked}.`}
        </span>
      </p>
    </>
  )
}

export default BeforeYouGo
