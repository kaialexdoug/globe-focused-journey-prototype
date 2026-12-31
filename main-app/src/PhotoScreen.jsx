import { ArrowLeftIcon, ArrowRightIcon } from './Icons.jsx'

// A screen in three parts, top to bottom:
//
// - A photo, about a third of the screen (a quarter on a stop's directions
//   screen, to leave room for the map), with no logo, as it's during a journey, ← BACK in the
//   top left corner (`onBack`) and SKIP → in the top right (`onSkip`, read
//   out as `skipLabel`).
// - What this screen is about: a small heading (`kicker`), `label` if there is
//   one, and `title`, on a sheet with rounded top corners lifted over the
//   photo's bottom edge, as on the journey's page.
// - Everything else (`children`), which scrolls on its own. The photo and
//   the title stay where they are.
//
// `floating` is anything that stays put over the bottom of it (Your Guide).
//
// The journey's stops use it (StopPages.jsx).
function PhotoScreen({
  className,
  photo,
  photoAlt,
  photoPosition,
  kicker,
  label,
  title,
  onBack,
  onSkip,
  skipLabel,
  floating,
  children,
}) {
  return (
    <div className={className ? `photoScreen ${className}` : 'photoScreen'}>
      <div className="photoScreenPhoto">
        <img className="photoScreenImg" src={photo} alt={photoAlt} style={{ objectPosition: photoPosition }} />
        {onBack && (
          <button className="photoScreenBack" onClick={onBack}>
            <ArrowLeftIcon />
            Back
          </button>
        )}
        {onSkip && (
          <button className="photoScreenSkip" onClick={onSkip} aria-label={skipLabel}>
            Skip
            <ArrowRightIcon />
          </button>
        )}
      </div>

      <div className="photoScreenTitle">
        <p className="heroKicker">{kicker}</p>
        {label && <p className="heroLabel">{label}</p>}
        <h1 className="photoScreenName">{title}</h1>
      </div>

      <div className="photoScreenInfo">{children}</div>
      {floating}
    </div>
  )
}

export default PhotoScreen
