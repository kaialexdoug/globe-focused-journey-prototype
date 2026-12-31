import { EXPERIENCES } from '../../../main-app/src/experienceIcons.js'
import { EXPERIENCE_LEVELS } from '../../../main-app/src/experienceLevels.js'
import { hoursToday, placeNow } from '../../../main-app/src/openingHours.js'
import { BEFORE_YOU_GO, DIFFICULTIES, GUIDE_NOTES_MOST, MOODS, PREFERENCES, WALKING_WORDS, WITH } from '../model/choices.js'
import { isBlank, without } from '../model/data.js'
import { Chips, Choice, List, NumberField, Row, Slider, TextArea, TextField, Toggle } from './fields.jsx'
import PlaceSearch from './PlaceSearch.jsx'
import PhotoField from './PhotoField.jsx'

// The blocks a journey itself is made of. Each has `item`, the journey, and
// `change(changes)`, to change some of its fields.

// --- Cover ---

// The app keeps a place as "TOWN · REGION, COUNTRY", in capitals. Here it's
// three boxes, and what each is for is plain.
export function Names({ item, change }) {
  const [town = '', rest = ''] = (item.location ?? '').split(' · ')
  const parts = rest.split(', ')
  const country = parts.at(-1) ?? ''
  const region = parts.slice(0, -1).join(', ')
  const place = (next) => {
    const { town: t, region: r, country: c } = { town, region, country, ...next }
    const area = [r, c].filter(Boolean).join(', ')
    change({ location: `${t}${area ? ` · ${area}` : ''}`.toUpperCase() })
  }
  return (
    <>
      <TextField label="Name" value={item.name} onChange={(name) => change({ name })} isTitle placeholder="In the Shadow of Fuji" />
      <PlaceSearch
        placeholder="Search for the town, like Fujiyoshida"
        onFound={({ town: t, region: r, country: c, city, startArea }) =>
          change({ location: `${t} · ${[r, c].filter(Boolean).join(', ')}`.toUpperCase(), city: city || t, startArea })
        }
      />
      <Row>
        <TextField label="Town or area" value={town} onChange={(next) => place({ town: next })} />
        <TextField label="State or prefecture" value={region} onChange={(next) => place({ region: next })} />
        <TextField label="Country" value={country} onChange={(next) => place({ country: next })} />
      </Row>
      <Row>
        <TextField
          label="City"
          value={item.city}
          onChange={(city) => change({ city })}
          hint="The city or municipality it’s in, if that’s not the town."
        />
        <TextField
          label="Starts in"
          value={item.startArea}
          onChange={(startArea) => change({ startArea })}
          placeholder="Fujiyoshida, Yamanashi, Japan"
        />
      </Row>
    </>
  )
}

export function CoverPhoto({ item }) {
  return <PhotoField path={[]} item={item} name={`the cover of ${item.name}`} isCover />
}

export function Intro({ item, change }) {
  return (
    <>
      <TextArea
        label="Line under its name"
        value={item.blurb}
        onChange={(blurb) => change({ blurb })}
        placeholder="One line that makes someone want to go"
        words
      />
      <div className="field">
        <p className="fieldLabel">What it’s about</p>
        <List
          items={item.description}
          onChange={(description) => change({ description })}
          blank={() => ''}
          addLabel="Add a paragraph"
          name="paragraph"
          render={(text, next, index) => (
            <TextArea value={text} onChange={next} rows={3} ariaLabel={`Paragraph ${index + 1}`} />
          )}
        />
      </div>
    </>
  )
}

const LEVELS = Object.entries(EXPERIENCE_LEVELS).map(([value, { label, text }]) => ({ value, label, text }))
const KINDS = Object.entries(EXPERIENCES).map(([name, { Icon, about }]) => ({ value: name, label: name, Icon, about }))

export function Glance({ item, change }) {
  return (
    <>
      <Chips
        label="Kinds of experience"
        options={KINDS}
        values={item.experiences}
        onChange={(experiences) => change({ experiences })}
        ordered
        hint="The first one you pick is its main one, shown on its cards."
      />
      <Choice
        label="What to expect"
        options={LEVELS}
        value={item.experienceLevel}
        onChange={(experienceLevel) => change({ experienceLevel })}
        hint={LEVELS.find(({ value }) => value === item.experienceLevel)?.text}
      />
      <Row>
        <Choice
          label="How active it is"
          options={DIFFICULTIES}
          value={item.difficulty}
          onChange={(difficulty) => change({ difficulty })}
        />
        <TextField
          label="The walking, in a word or two"
          value={item.walking}
          onChange={(walking) => change({ walking })}
          suggest={WALKING_WORDS}
        />
      </Row>
    </>
  )
}

export function WhyCool({ item, change }) {
  const { whyCool = {} } = item
  const field = (key, label, placeholder) => (
    <TextArea
      label={label}
      value={whyCool[key]}
      onChange={(text) => change({ whyCool: { ...whyCool, [key]: text } })}
      placeholder={placeholder}
      words
    />
  )
  return (
    <>
      {field('discovery', 'The Discovery', 'What you’ll find')}
      {field('significance', 'The Significance', 'Why it matters')}
      {field('feeling', 'The Feeling', 'What it feels like')}
    </>
  )
}

// --- Before you go ---

const SEASONS = ['All year', 'Spring', 'Mid-spring', 'Summer', 'Early fall', 'Fall', 'Winter', 'Spring or fall']
const TIMES = [
  'Early in the morning',
  'Starting in the morning',
  'From mid-morning',
  'From late morning',
  'Early afternoon',
  'Late afternoon',
  'Late afternoon into evening',
  'During daylight hours',
]

export function BestTime({ item, change }) {
  const { bestTime = {} } = item
  const set = (key, optional) => (text) =>
    change({ bestTime: optional && isBlank(text) ? without(bestTime, key) : { ...bestTime, [key]: text } })
  return (
    <>
      <Row>
        <TextField label="Season" value={bestTime.season} onChange={set('season')} suggest={SEASONS} placeholder="Mid-spring" />
        <TextField label="Time of day" value={bestTime.timeOfDay} onChange={set('timeOfDay')} suggest={TIMES} placeholder="Early in the morning" />
      </Row>
      <TextArea label="Why that season" value={bestTime.seasonNote} onChange={set('seasonNote')} />
      <TextArea label="Why that time of day" value={bestTime.timeNote} onChange={set('timeNote', true)} />
    </>
  )
}

// The hours, a line for each place, in the short way the app reads (it's
// explained in main-app/src/openingHours.js), with what the app makes of each.
const zones = typeof Intl.supportedValuesOf === 'function' ? Intl.supportedValuesOf('timeZone') : []

export function OpeningHours({ item, change }) {
  const { openingHours = {}, timeZone = '' } = item
  const places = Object.entries(openingHours).map(([name, hours]) => ({
    name,
    hours: typeof hours === 'string' ? hours : hours.hours,
    lastEntry: typeof hours === 'string' ? null : (hours.lastEntry ?? null),
  }))
  const keep = (list) =>
    change({
      openingHours: Object.fromEntries(
        list.map(({ name, hours, lastEntry }) => [name, lastEntry ? { hours, lastEntry } : hours]),
      ),
    })
  let zoneIsRight = true
  try {
    placeNow(timeZone || 'UTC')
  } catch {
    zoneIsRight = false
  }
  return (
    <>
      <TextField
        label="Time zone"
        value={timeZone}
        onChange={(next) => change({ timeZone: next })}
        suggest={zones}
        placeholder="Asia/Tokyo"
        hint={timeZone && !zoneIsRight ? 'That isn’t a time zone. Pick one from the list, like America/Chicago.' : undefined}
      />
      <List
        items={places}
        onChange={keep}
        blank={() => ({ name: nextName(openingHours), hours: 'unknown', lastEntry: null })}
        addLabel="Add a place"
        name="place"
        render={(place, next) => (
          <>
            <Row>
              <TextField
                label="Place"
                value={place.name}
                onChange={(name) => {
                  // Two lines can’t have the same name.
                  if (name === place.name || !(name in openingHours)) {
                    next({ ...place, name })
                  }
                }}
              />
              <NumberField
                label="Last entry"
                value={place.lastEntry}
                onChange={(lastEntry) => next({ ...place, lastEntry })}
                unit="min before"
              />
            </Row>
            <TextField
              label="Hours"
              value={place.hours}
              onChange={(hours) => next({ ...place, hours })}
              placeholder="Mo-Fr 09:00-17:00; Sa,Su 10:00-16:00"
              hint={<Today place={place} timeZone={zoneIsRight ? timeZone || 'UTC' : 'UTC'} />}
            />
          </>
        )}
      />
      <details className="help">
        <summary>How to write hours</summary>
        <ul>
          <li>
            <code>09:00-17:00</code> every day, or <code>24/7</code>, or <code>unknown</code>
          </li>
          <li>
            <code>Tu-Su 10:00-17:00</code>, closed on any day that isn’t there
          </li>
          <li>
            <code>09:00-17:00; Nov-Feb 09:00-16:00; Dec 28-Jan 04 off</code>, where the last that fits a day wins
          </li>
          <li>
            <code>Mo[3] off</code>, the third Monday of the month
          </li>
        </ul>
      </details>
    </>
  )
}

function nextName(hours) {
  let number = 1
  while (`Place ${number}` in hours) {
    number += 1
  }
  return `Place ${number}`
}

function Today({ place, timeZone }) {
  const hours = place.lastEntry ? { hours: place.hours, lastEntry: place.lastEntry } : place.hours
  const { status, today, next, lastEntry } = hoursToday(hours, placeNow(timeZone))
  if (status === 'unknown') {
    return /unknown/.test(place.hours) ? 'The app says “Check hours”.' : 'The app can’t read this yet.'
  }
  return `Today: ${[today, lastEntry && `last entry ${lastEntry}`, next].filter(Boolean).join('. ')}`
}

// How to get there and where to park, in short, for Get Ready.
export function Transport({ item, change }) {
  const { transport = { ways: [] } } = item
  const set = (key) => (value) =>
    change({ transport: value.length > 0 || key === 'ways' ? { ...transport, [key]: value } : without(transport, key) })
  const places = (key, label, addLabel, name) => (
    <div className="field">
      <p className="fieldLabel">{label}</p>
      <List
        items={transport[key]}
        onChange={set(key)}
        blank={() => ({ name: '', detail: '', price: '' })}
        addLabel={addLabel}
        name={name}
        render={(each, next) => (
          <>
            <Row>
              <TextField label="Name" value={each.name} onChange={(value) => next({ ...each, name: value })} />
              <TextField label="Price" value={each.price} onChange={(value) => next({ ...each, price: value })} placeholder="$2 an hour" />
            </Row>
            <TextArea label="In a line" value={each.detail} onChange={(value) => next({ ...each, detail: value })} rows={1} />
          </>
        )}
      />
    </div>
  )
  return (
    <>
      <Chips
        label="Ways to get around"
        options={['Train', 'Bus', 'Drive', 'Walk', 'Bike', 'Ferry', 'Taxi']}
        values={transport.ways}
        onChange={set('ways')}
        ordered={false}
      />
      {places('transit', 'Trains and buses', 'Add a train or bus', 'way')}
      {places('parking', 'Parking', 'Add somewhere to park', 'parking')}
    </>
  )
}

// Before You Go's seven lists. A point can start with a place's name in bold.
export function BeforeYouGo({ item, change }) {
  const { beforeYouGo = {} } = item
  return (
    <>
      <TextField
        label="Last checked"
        value={beforeYouGo.checked}
        onChange={(checked) => change({ beforeYouGo: { ...beforeYouGo, checked } })}
        placeholder="December 2026"
        suggest={[new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })]}
      />
      {BEFORE_YOU_GO.map(({ key, title }) => (
        <details key={key} className="fold" open={(beforeYouGo[key]?.length ?? 0) === 0 ? undefined : true}>
          <summary>
            {title}
            <span className="foldCount">{beforeYouGo[key]?.length || 'Empty'}</span>
          </summary>
          <List
            items={beforeYouGo[key]}
            onChange={(points) =>
              change({
                beforeYouGo:
                  points.length === 0 && key === 'rules' ? without(beforeYouGo, key) : { ...beforeYouGo, [key]: points },
              })
            }
            blank={() => ''}
            addLabel="Add a point"
            name="point"
            className="isTight"
            render={(point, next, index) => <Point point={point} onChange={next} label={`${title}, point ${index + 1}`} />}
          />
        </details>
      ))}
    </>
  )
}

function Point({ point, onChange, label }) {
  const { lead = '', text } = typeof point === 'string' ? { text: point } : point
  const keep = (next) => {
    const { lead: l, text: t } = { lead, text, ...next }
    onChange(l ? { lead: l, text: t } : t)
  }
  return (
    <div className="point">
      <TextField value={lead} onChange={(next) => keep({ lead: next })} placeholder="Place (optional)" ariaLabel={`${label}: the place`} />
      <TextArea value={text} onChange={(next) => keep({ text: next })} rows={1} placeholder="The point" ariaLabel={label} />
    </div>
  )
}

export function Event({ item, change }) {
  const { event = {}, openingHours = {} } = item
  const set = (key) => (value) => change({ event: { ...event, [key]: value } })
  return (
    <>
      <Row>
        <TextField
          label="Event"
          value={event.name}
          onChange={set('name')}
          suggest={Object.keys(openingHours)}
          hint="The same as its line in Opening hours, which says which days it’s on."
        />
        <div className="field">
          <label className="fieldLabel" htmlFor="eventEnds">
            Last day
          </label>
          <input id="eventEnds" type="date" className="fieldInput" value={event.ends ?? ''} onChange={({ target }) => set('ends')(target.value)} />
          <p className="fieldHint">The journey hides itself after this.</p>
        </div>
      </Row>
      <TextField label="Tickets" value={event.tickets} onChange={set('tickets')} placeholder="https://…" />
      <TextArea label="Note" value={event.note} onChange={set('note')} placeholder="You need a ticket for a set time." />
    </>
  )
}

export function Venue({ item, change }) {
  const { venue = {} } = item
  const set = (key) => (value) => change({ venue: { ...venue, [key]: value } })
  return (
    <>
      <Row>
        <TextField label="The place’s own map" value={venue.map} onChange={set('map')} placeholder="https://…" />
        <TextField label="What the map’s called" value={venue.mapName} onChange={set('mapName')} placeholder="Arboretum Map" />
      </Row>
      <NumberField label="How long the marked route is" value={venue.walkMeters} onChange={(value) => set('walkMeters')(value ?? 0)} unit="meters" />
      <TextArea label="About the route" value={venue.way} onChange={set('way')} />
    </>
  )
}

// --- Ending ---

export function Ending({ item, change }) {
  if (item.story) {
    return <StoryEnding item={item} change={change} />
  }
  const { wrapUp = {} } = item
  const set = (key) => (value) => change({ wrapUp: { ...wrapUp, [key]: value } })
  return (
    <>
      <TextField label="Heading" value={wrapUp.heading} onChange={set('heading')} />
      <TextArea label="Closing words" value={wrapUp.message} onChange={set('message')} words />
      <TextArea label="Your day, in short" value={wrapUp.summary} onChange={set('summary')} words />
    </>
  )
}

// The other kind of ending, told part by part with a line about the detours
// you took.
function StoryEnding({ item, change }) {
  const { story } = item
  const set = (key) => (value) => change({ story: { ...story, [key]: value } })
  const line = (key) => (value) => change({ story: { ...story, detours: { ...story.detours, [key]: value } } })
  const { detours: taken = {} } = story
  return (
    <>
      <TextArea label="How it opened" value={story.opening} onChange={set('opening')} words />
      <TextArea label="How it built" value={story.build} onChange={set('build')} words />
      <TextArea label="If no detours were taken" value={taken.none} onChange={line('none')} />
      {(item.build.detours ?? []).map(({ id, name }) => (
        <TextArea key={id} label={`If only ${name || 'this detour'} was`} value={taken[id]} onChange={line(id)} />
      ))}
      {(item.build.detours ?? []).length > 1 && <TextArea label="If all of them were" value={taken.all} onChange={line('all')} />}
      <TextArea label="The peak" value={story.peak} onChange={set('peak')} words />
      <TextArea label="How it ended" value={story.ending} onChange={set('ending')} words />
    </>
  )
}

// --- Matching and settings ---

// How well it suits each mood, company and preference, for matching it to
// what someone picks in Home's preferences.
export function Matching({ item, change }) {
  const { match = {} } = item
  const group = (key, names, label) => (
    <fieldset className="scores">
      <legend className="fieldLabel">{label}</legend>
      {names.map((name) => (
        <Slider
          key={name}
          label={name}
          value={match[key]?.[name] ?? 50}
          onChange={(value) => change({ match: { ...match, [key]: { ...match[key], [name]: value } } })}
        />
      ))}
    </fieldset>
  )
  return (
    <div className="scoreGroups">
      {group('moods', MOODS, 'Moods')}
      {group('with', WITH, 'Who it’s for')}
      {group('preferences', PREFERENCES, 'Preferences')}
    </div>
  )
}

// Only the guide reads these (main-app's Your Guide), but like the rest of a
// journey, anyone could once it's published.
export function GuideNotes({ item, change }) {
  return (
    <TextArea
      label="Notes"
      value={item.guideNotes}
      onChange={(guideNotes) => change({ guideNotes })}
      placeholder="The gate by the river shuts at 4 in winter. The quietest benches are behind the shrine."
      hint="They aren’t shown in the app, but they’re published with the journey, so leave out anything private."
      rows={4}
      most={GUIDE_NOTES_MOST}
    />
  )
}

export function Settings({ item, change }) {
  const flag = (key) => (value) => change({ [key]: value || undefined })
  return (
    <>
      <Toggle
        label="Choose Next Stop"
        about="Lets people take the steps in another order. The Thread is left out from then on."
        value={item.editable}
        onChange={flag('editable')}
      />
      <Toggle
        label="Experimental"
        about="Only shown with Experimental Journeys turned on in the app’s Settings."
        value={item.experimental}
        onChange={flag('experimental')}
      />
      <Toggle label="Made with AI" about="Labels it in the Library." value={item.aiMade} onChange={flag('aiMade')} />
      <Toggle
        label="Unfold Verified"
        about="Someone’s walked it and checked it on the spot."
        value={item.verified}
        onChange={flag('verified')}
      />
    </>
  )
}

