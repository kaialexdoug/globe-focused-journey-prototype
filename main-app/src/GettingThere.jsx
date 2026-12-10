import { inUnits } from './measureText.js'
import { useUnits } from './units.js'

// Transportation & parking on Get Ready (GetReadyPage.jsx), for journeys with
// a short version of it (`transport`): the ways to get there on one line,
// then the best parking (one or two places) and the public transit, each on a
// row of its own, with what it is on the left and what it costs on the right.
// On US journeys the parking comes first; elsewhere the transit does. Kept to
// 100 words or fewer all told, to be quick to skim (the developer's call,
// 10 Dec 2026). The Details tab keeps the full write-up (`beforeYouGo.getting`).
//
//   transport: {
//     ways: ['Car', 'Light rail'],
//     parking: [{ name: 'Mill Quarter Ramp', detail: '711 South 2nd Street…', price: '$3–8 a day' }],
//     transit: [{ name: 'Light rail', detail: 'Blue or Green Line to…', price: '$2 a ride' }],
//   }

const GROUPS = {
  parking: 'Best parking',
  transit: 'Public transit',
}

function parkingFirst(journey) {
  return journey.location.split(', ').at(-1) === 'USA'
}

function GettingThere({ journey }) {
  const units = useUnits()
  const { ways, ...lists } = journey.transport
  const order = parkingFirst(journey) ? ['parking', 'transit'] : ['transit', 'parking']
  return (
    <>
      {ways && <p className="hoursDay">Ways to get there: {ways.join(' · ')}</p>}
      {order
        .filter((key) => lists[key]?.length > 0)
        .map((key) => (
          <section key={key} className="gettingGroup">
            <h3 className="gettingHeading">{GROUPS[key]}</h3>
            <ul className="hoursList">
              {lists[key].map(({ name, detail, price }) => (
                <li key={name} className="hoursRow">
                  <div>
                    <p className="hoursName">{name}</p>
                    {detail && <p className="gettingDetail">{inUnits(detail, units)}</p>}
                  </div>
                  {price && <p className="gettingPrice">{price}</p>}
                </li>
              ))}
            </ul>
          </section>
        ))}
    </>
  )
}

export default GettingThere
