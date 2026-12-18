import { useRef } from 'react'

import { EXPERIENCE_ICONS, mainExperience } from './experienceIcons.js'
import DistanceAway from './DistanceAway.jsx'
import { useShrinkToFit } from './shrinkToFit.js'
import { BookmarkIcon, ClockIcon, PinIcon, ThreeStarsIcon, WalkIcon } from './Icons.jsx'

// One journey on Journeys for You, and on Search. Tapping it opens the
// journey, and the bookmark saves it. If there's nothing to base a match on
// (`percent` is null, because every step was skipped, or on Search), the
// match is left off. On Search, `found` is the names of the stops it was found
// by, if any, and the first goes where the match would be.
export function MatchCard({ journey, percent = null, found = [], index, isSaved, onSelect, onToggleSaved }) {
  const experience = mainExperience(journey)
  const ExperienceIcon = EXPERIENCE_ICONS[experience]
  // Its facts on one line, a little smaller on a journey whose are longer
  // ("Moderate", "Hidden Gems").
  const factsRef = useRef(null)
  useShrinkToFit(factsRef, 9.5, journey.id)

  return (
    // Only the first few take turns to fade in: the rest are off the screen.
    <div className="matchCard" style={{ '--i': Math.min(index, 3) }}>
      <button className="matchOpen" onClick={() => onSelect(journey)}>
        <img
          src={journey.photo}
          alt={journey.photoAlt}
          style={{ objectPosition: journey.photoPosition }}
          // Fetched as you get near it, so opening the page doesn't download them all.
          loading={index < 3 ? 'eager' : 'lazy'}
        />
        <DistanceAway journey={journey} className="cardAway" />
        {percent !== null && (
          <span className="matchPercent">
            <ThreeStarsIcon />
            {percent}% match
          </span>
        )}
        {found.length > 0 && (
          <span className="matchPercent matchFound">
            <PinIcon />
            <span className="matchFoundName">{found[0]}</span>
            {found.length > 1 && <span>+{found.length - 1}</span>}
          </span>
        )}
        <span className="matchTitle">{journey.name}</span>
        <span className="matchFacts" ref={factsRef}>
          <span>
            <ClockIcon />
            {journey.time.replace('hours', 'hrs')}
          </span>
          <span>
            <WalkIcon />
            {journey.difficulty}
          </span>
          <span>
            <PinIcon />
            {journey.route.length} stops
          </span>
          <span>
            <ExperienceIcon />
            {experience}
          </span>
        </span>
      </button>
      {/* Beside the rest rather than in it, as a button can't hold a button. */}
      <button
        className={isSaved ? 'matchSave isSaved' : 'matchSave'}
        onClick={() => onToggleSaved(journey.id)}
        aria-pressed={isSaved}
        aria-label={`Save ${journey.name}`}
      >
        <BookmarkIcon />
      </button>
    </div>
  )
}
