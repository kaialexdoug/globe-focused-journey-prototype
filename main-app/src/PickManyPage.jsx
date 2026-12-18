import Header from './Header.jsx'
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon } from './Icons.jsx'

// A small card to pick: white, then a soft peach with an orange edge and a
// tick in its corner once it's picked. `index` is its place in the order the
// cards fade in.
export function DetailCard({ option: { name, about, Icon }, chosen, index, ...button }) {
  return (
    <button
      className={chosen ? 'detailCard isChosen' : 'detailCard'}
      style={{ '--i': index }}
      {...button}
    >
      {chosen && (
        <span className="detailCheck">
          <CheckIcon />
        </span>
      )}
      <Icon className="detailIcon" />
      <span className="detailName">{name}</span>
      {about && <span className="detailAbout">{about}</span>}
    </button>
  )
}

// A page of cards to tap on and off, as many as you like, with the way back
// and Done: Anything else? here, and My Interests and My Preferences on
// Profile. `options` are the cards ({ name, Icon }), `chosen` the names of
// those picked, and `onToggle` gets the one tapped.
export function PickManyPage({ title, text, options, chosen, onToggle, onDone, onBack }) {
  return (
    <div className="stepPage detailsPage preferencesPage">
      <div className="stepBar">
        <button className="stepBack" onClick={onBack} aria-label="Back">
          <ArrowLeftIcon />
        </button>
        <Header />
      </div>

      <h1 className="stepTitle">{title}</h1>
      <p className="stepText">{text}</p>

      <div className="preferenceCards">
        {options.map((option, index) => (
          <DetailCard
            key={option.name}
            option={option}
            chosen={chosen.includes(option.name)}
            index={index}
            aria-pressed={chosen.includes(option.name)}
            onClick={() => onToggle(option.name)}
          />
        ))}
      </div>

      <button className="stepFind" onClick={onDone}>
        Done
        <ArrowRightIcon />
      </button>
    </div>
  )
}
