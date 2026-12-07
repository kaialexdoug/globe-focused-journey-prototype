import HeroImageField from './HeroImageField.jsx'
import LocationField from './LocationField.jsx'
import PointList from './PointList.jsx'
import {
  BEFORE_YOU_GO,
  checkedText,
  DEFAULT_NAME,
  DURATIONS,
  EXPECTATIONS,
  JOURNEY_TYPES,
  SEASONS,
  seasonsText,
  TIMES_OF_DAY,
  today,
  TRANSPORT_MODES,
  uniqueName,
  WALKING_EFFORTS,
} from './journeyStore.js'

// The Journey Information tab of the editor: the journey's general
// information, in one column, in two parts.
//
// Overview, as on the app's journey page: its title, where it is (a map
// with a search box, LocationField.jsx), its hero
// image (HeroImageField.jsx), how long
// it takes, how it gets around (and for walking, how hard the walking is), the
// kinds of experience it is (as many as fit, picked from a grid), Why It's
// Cool with The Discovery, The Significance and The Feeling under it, and what
// kind of experience to expect.
//
// Details, as in the app's Details tab: the recommended seasons (any number,
// all four being "All year") and why, the recommended time of day (one of
// the usual ones, or typed in) and why, Before You Go's six lists of points
// (PointList.jsx), and when Before You Go was last checked: now, or a date.
//
// Changes are kept when you Save, like
// everything else in the editor.
//
// `name` is the journey's title, and `info` the rest (journeyStore.js,
// emptyInfo). One of the app's own journeys shows its information, worked
// out from its file, but can't be changed here (`canChange` false).
export default function JourneyInfo({ journeyId, name, onNameChange, info, onInfoChange, canChange }) {
  const wantedName = name.trim() || DEFAULT_NAME
  const savedName = uniqueName(wantedName, journeyId)
  const transport = TRANSPORT_MODES.find((mode) => mode.value === info.transport)
  const expectation = EXPECTATIONS.find((level) => level.value === info.expectation)
  const seasons = seasonsText(info.seasons)
  // When Before You Go was last checked, as the app will say it.
  const checkedOn =
    info.checked.text || checkedText(info.checked.mode === 'date' && info.checked.date ? info.checked.date : today())

  function toggleSeason(value) {
    const picked = info.seasons.includes(value)
      ? info.seasons.filter((each) => each !== value)
      : [...info.seasons, value]
    onInfoChange({ seasons: picked })
  }

  function toggleType(typeName) {
    const types = info.types.includes(typeName)
      ? info.types.filter((each) => each !== typeName)
      : [...info.types, typeName]
    onInfoChange({ types })
  }

  return (
    <div className="infoForm">
      {!canChange && (
        <p className="infoReadOnly">
          This journey is from the app’s own files, so its information can’t be changed here yet.
        </p>
      )}

      <h2 className="infoSection">Overview</h2>

      <Field id="infoTitle" label="Journey title">
        <input
          id="infoTitle"
          className="infoInput isTitle"
          value={name}
          onChange={(event) => onNameChange(event.target.value)}
          placeholder={DEFAULT_NAME}
          maxLength={80}
          autoComplete="off"
          disabled={!canChange}
        />
        {canChange && savedName !== wantedName && (
          <p className="infoHint">
            There’s already a journey called “{wantedName}”, so this one will be saved as “{savedName}”.
          </p>
        )}
      </Field>

      {/* A search box and a map, then the label and coordinates they fill in. */}
      <div className="infoField">
        <p className="infoLabel">Location</p>
        <LocationField location={info.location} point={info.point} onChange={onInfoChange} canChange={canChange} />
      </div>

      <Field id="infoHero" label="Hero image">
        <HeroImageField
          id="infoHero"
          value={info.heroImage}
          onChange={(heroImage) => onInfoChange({ heroImage })}
          canChange={canChange}
        />
      </Field>

      <Field id="infoDuration" label="Estimated time">
        <select
          id="infoDuration"
          className="infoInput"
          value={info.duration}
          onChange={(event) => onInfoChange({ duration: event.target.value })}
          disabled={!canChange}
        >
          <option value="" disabled>
            Choose how long it takes
          </option>
          {DURATIONS.map((duration) => (
            <option key={duration.value} value={duration.value}>
              {duration.label}
            </option>
          ))}
        </select>
      </Field>

      <Field id="infoTransport" label="Mode of transport">
        <select
          id="infoTransport"
          className="infoInput"
          value={info.transport}
          onChange={(event) => onInfoChange({ transport: event.target.value })}
          disabled={!canChange}
        >
          <option value="" disabled>
            Choose how it gets around
          </option>
          {TRANSPORT_MODES.map((mode) => (
            <option key={mode.value} value={mode.value}>
              {mode.label}
            </option>
          ))}
        </select>
        {transport?.note && <p className="infoHint">{transport.note}</p>}
      </Field>

      {/* Only for walking. */}
      {info.transport === 'walking' && (
        <Field id="infoEffort" label="Walking difficulty">
          <select
            id="infoEffort"
            className="infoInput"
            value={info.walkingEffort}
            onChange={(event) => onInfoChange({ walkingEffort: event.target.value })}
            disabled={!canChange}
          >
            <option value="" disabled>
              Choose how hard the walking is
            </option>
            {WALKING_EFFORTS.map((effort) => (
              <option key={effort.value} value={effort.value}>
                {effort.label}
              </option>
            ))}
          </select>
        </Field>
      )}

      {/* The kinds of experience: a grid of tiles, any number of them picked. */}
      <fieldset className="infoField infoTypes" disabled={!canChange}>
        <legend className="infoLabel">Journey type</legend>
        <p className="infoHint isAbove">Pick every type that fits.</p>
        <div className="typeGrid">
          {JOURNEY_TYPES.map(({ name: typeName, Icon, about }) => (
            <label key={typeName} className="typeTile">
              <input
                type="checkbox"
                className="typeCheck"
                checked={info.types.includes(typeName)}
                onChange={() => toggleType(typeName)}
              />
              <Icon className="typeIcon" />
              <span className="typeName">{typeName}</span>
              <span className="typeAbout">{about}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field id="infoWhyCool" label="Why It’s Cool">
        <textarea
          id="infoWhyCool"
          className="infoInput infoText"
          value={info.whyCool}
          onChange={(event) => onInfoChange({ whyCool: event.target.value })}
          placeholder="What the journey’s about, and why it’s worth doing. Leave a blank line between paragraphs."
          rows={5}
          disabled={!canChange}
        />
      </Field>

      <Field id="infoDiscovery" label="The Discovery">
        <textarea
          id="infoDiscovery"
          className="infoInput infoText"
          value={info.discovery}
          onChange={(event) => onInfoChange({ discovery: event.target.value })}
          placeholder="What you’ll discover, in a sentence."
          rows={2}
          disabled={!canChange}
        />
      </Field>

      <Field id="infoSignificance" label="The Significance">
        <textarea
          id="infoSignificance"
          className="infoInput infoText"
          value={info.significance}
          onChange={(event) => onInfoChange({ significance: event.target.value })}
          placeholder="Why it matters, in a sentence."
          rows={2}
          disabled={!canChange}
        />
      </Field>

      <Field id="infoFeeling" label="The Feeling">
        <textarea
          id="infoFeeling"
          className="infoInput infoText"
          value={info.feeling}
          onChange={(event) => onInfoChange({ feeling: event.target.value })}
          placeholder="What it feels like, in a sentence."
          rows={2}
          disabled={!canChange}
        />
      </Field>

      <Field id="infoExpectation" label="Expectation">
        <select
          id="infoExpectation"
          className="infoInput"
          value={info.expectation}
          onChange={(event) => onInfoChange({ expectation: event.target.value })}
          disabled={!canChange}
        >
          <option value="" disabled>
            Choose what kind of experience it is
          </option>
          {EXPECTATIONS.map((level) => (
            <option key={level.value} value={level.value}>
              {level.label}
            </option>
          ))}
        </select>
        {expectation && <p className="infoHint">{expectation.text}</p>}
      </Field>

      <h2 className="infoSection">Details</h2>

      {/* The seasons: a tile each, any number of them picked. */}
      <fieldset className="infoField" disabled={!canChange}>
        <legend className="infoLabel">Recommended season</legend>
        <div className="seasonGrid">
          {SEASONS.map((season) => (
            <label key={season.value} className="typeTile seasonTile">
              <input
                type="checkbox"
                className="typeCheck"
                checked={info.seasons.includes(season.value)}
                onChange={() => toggleSeason(season.value)}
              />
              <span className="typeName">{season.label}</span>
            </label>
          ))}
        </div>
        <p className="infoHint">
          {seasons
            ? `Shows in the app as “${seasons}”.`
            : 'Pick every season that suits it. All four shows as “All year”.'}
        </p>
      </fieldset>

      <Field id="infoSeasonWhy" label="Why">
        <textarea
          id="infoSeasonWhy"
          className="infoInput infoText"
          value={info.seasonWhy}
          onChange={(event) => onInfoChange({ seasonWhy: event.target.value })}
          placeholder="Why that time of year, like cherry blossom, or cooler weather."
          rows={2}
          disabled={!canChange}
        />
      </Field>

      <Field id="infoTimeOfDay" label="Recommended time of day">
        <select
          id="infoTimeOfDay"
          className="infoInput"
          value={info.timeOfDay}
          onChange={(event) => onInfoChange({ timeOfDay: event.target.value })}
          disabled={!canChange}
        >
          <option value="" disabled>
            Choose the best time to go
          </option>
          {TIMES_OF_DAY.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
          <option value="other">Other (type your own)</option>
        </select>
        {info.timeOfDay === 'other' && (
          <input
            className="infoInput infoOther"
            value={info.timeOfDayOther}
            onChange={(event) => onInfoChange({ timeOfDayOther: event.target.value })}
            placeholder="Like “From about 9 in the morning”"
            maxLength={80}
            autoComplete="off"
            aria-label="Recommended time of day, in your own words"
            disabled={!canChange}
          />
        )}
      </Field>

      <Field id="infoTimeWhy" label="Why">
        <textarea
          id="infoTimeWhy"
          className="infoInput infoText"
          value={info.timeWhy}
          onChange={(event) => onInfoChange({ timeWhy: event.target.value })}
          placeholder="Why then, like the light at sunset, or fewer crowds."
          rows={2}
          disabled={!canChange}
        />
      </Field>

      <h3 className="infoSubsection">Before You Go</h3>
      {BEFORE_YOU_GO.map(({ key, title }) => (
        <PointList
          key={key}
          idPrefix={`beforeYouGo-${key}`}
          title={title}
          points={info.beforeYouGo[key]}
          onChange={(points) =>
            onInfoChange({
              beforeYouGo: { ...info.beforeYouGo, [key]: points },
            })
          }
          canChange={canChange}
        />
      ))}

      <Field id="infoChecked" label="Last checked">
        {info.checked.text ? (
          <p className="infoReadValue">{info.checked.text}</p>
        ) : (
          <div className="checkedRow">
            <select
              id="infoChecked"
              className="infoInput checkedMode"
              value={info.checked.mode}
              onChange={(event) =>
                onInfoChange({
                  checked: { ...info.checked, mode: event.target.value },
                })
              }
              disabled={!canChange}
            >
              <option value="now">Now</option>
              <option value="date">Enter a date</option>
            </select>
            {info.checked.mode === 'date' && (
              <input
                type="date"
                className="infoInput checkedDate"
                value={info.checked.date}
                max={today()}
                onChange={(event) =>
                  onInfoChange({
                    checked: { ...info.checked, date: event.target.value },
                  })
                }
                aria-label="The date Before You Go was checked"
                disabled={!canChange}
              />
            )}
          </div>
        )}
        {!info.checked.text && (
          <p className="infoHint">
            {info.checked.mode === 'now'
              ? `Now is the day you save. The app will say “Last checked ${checkedOn}”.`
              : `Left blank, it’s the day you save. The app will say “Last checked ${checkedOn}”.`}
          </p>
        )}
      </Field>
    </div>
  )
}

// A field's label, with the field under it.
function Field({ id, label, children }) {
  return (
    <div className="infoField">
      <label className="infoLabel" htmlFor={id}>
        {label}
      </label>
      {children}
    </div>
  )
}
