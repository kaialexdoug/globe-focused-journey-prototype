import { useState } from 'react'
import { ONE_DETOUR_NOTE } from '../../../main-app/src/aiJourneys/parts.js'
import { durationText, metersText, stayText, TRAVEL_WORDS, wayTo } from '../../../main-app/src/journeyTimes.js'
import { PlusIcon } from '../Icons.jsx'
import { blankNearby, blankStop, blankSuggestion, today } from '../model/blank.js'
import { metersApart, storyWords } from '../model/checks.js'
import { CATEGORIES, EFFORTS, GUIDE, MOODS, NEARBY_KINDS, STORY_KINDS, storyKind, WAYS, WITH } from '../model/choices.js'
import { changed, isBlank, moved, without } from '../model/data.js'
import { addDetour, removeDetour } from '../model/steps.js'
import { routeBetween } from '../store/routes.js'
import { useEditing } from './editing.js'
import {
  Chips,
  Choice,
  DistanceField,
  ItemButtons,
  List,
  NumberField,
  Row,
  Select,
  TextArea,
  TextField,
} from './fields.jsx'
import PhotoField from './PhotoField.jsx'
import SpotPicker from './SpotPicker.jsx'

// The blocks a step (or a detour) is made of. Each has `item`, the step,
// `path`, where it is in the journey, `part`, and `change(changes)`, to
// change some of its fields. `before` is the step before it.

const round6 = (number) => Math.round(number * 1e6) / 1e6
const rounded = ({ lat, lng }) => ({ lat: round6(lat), lng: round6(lng) })

export function Place({ item, change, near }) {
  const [offered, setOffered] = useState(null)
  return (
    <>
      <TextField label="Name" value={item.name} onChange={(name) => change({ name })} isTitle placeholder="Chureito Pagoda" />
      <SpotPicker
        point={item.mapPoint}
        near={near}
        placeholder="Search for the place, like Chureito Pagoda"
        pinTitle="This step"
        onPick={({ point, mapPlace, placeName }) => {
          change({
            mapPoint: rounded(point),
            ...(mapPlace ? { mapPlace } : {}),
            ...(placeName && isBlank(item.name) ? { name: placeName } : {}),
          })
          setOffered(placeName && !isBlank(item.name) && placeName !== item.name ? placeName : null)
        }}
      />
      {offered && (
        <button
          type="button"
          className="linkButton"
          onClick={() => {
            change({ name: offered })
            setOffered(null)
          }}
        >
          Call it “{offered}”
        </button>
      )}
      <Row>
        <TextField
          label="Directions address"
          value={item.mapPlace}
          onChange={(mapPlace) => change({ mapPlace })}
          hint="What Open in Google Maps searches for."
        />
        <TextField
          label="Name on the map"
          value={item.mapName}
          onChange={(mapName) => change({ mapName: mapName || undefined })}
          hint="Only if its name is long."
        />
      </Row>
    </>
  )
}

export function StepPhoto({ item, path }) {
  return <PhotoField path={path} item={item} name={item.name || 'this step'} />
}

export function Words({ item, change, part }) {
  return (
    <>
      {part === 'detour' && (
        <TextArea
          label="Teaser"
          value={item.teaser}
          onChange={(teaser) => change({ teaser })}
          rows={1}
          placeholder="Why it’s worth the side trip"
          words
        />
      )}
      {(part === 'departure' || 'summary' in item) && part !== 'detour' && (
        <TextArea label="In a sentence" value={item.summary} onChange={(summary) => change({ summary })} rows={1} words />
      )}
      <TextArea
        label="Memory line"
        value={item.memory}
        onChange={(memory) => change({ memory })}
        rows={1}
        placeholder="Steam, cedar, and the first glimpse of the mountain."
        hint="Under its name on the Memory page, at the end of the journey."
        words
      />
    </>
  )
}

export function Travel({ item, change, part, before }) {
  const [status, setStatus] = useState(null)
  const way = WAYS.find(({ value }) => value === wayTo(item)) ?? WAYS[0]
  const chooseWay = (value) => {
    change(WAYS.find((each) => each.value === value).fields)
    setStatus(null)
  }
  if (part === 'departure') {
    return (
      <>
        <Choice label="How you get to the start" options={WAYS} value={way.value} onChange={chooseWay} />
        <NumberField
          label="Counted in the journey’s time"
          value={item.travelMinutes}
          onChange={(travelMinutes) => change({ travelMinutes: travelMinutes ?? 0 })}
          unit="min"
          hint="Usually 0: getting to the start isn’t part of the journey."
        />
      </>
    )
  }

  const canWorkOut = item.mapPoint && before?.mapPoint
  async function workItOut() {
    setStatus('Working it out…')
    try {
      change(await routeBetween(before.mapPoint, item.mapPoint, item.travelMode))
      setStatus('From Google’s route. Work it out again if either step moves.')
    } catch (error) {
      setStatus(error.message)
    }
  }
  const { effort = { level: 'easy', note: '' } } = item
  const measured = Number.isFinite(item.distanceMeters) && Number.isFinite(item.travelMinutes)
  return (
    <>
      <Choice label={`From ${before?.name || 'the step before'}`} options={WAYS} value={way.value} onChange={chooseWay} />
      <Row>
        <DistanceField label="Distance" meters={item.distanceMeters} onChange={(distanceMeters) => change({ distanceMeters })} />
        <NumberField label="Time" value={item.travelMinutes} onChange={(travelMinutes) => change({ travelMinutes })} unit="min" />
        <div className="field isBottom">
          <button type="button" className="plainButton" onClick={workItOut} disabled={!canWorkOut || status === 'Working it out…'}>
            Work it out
          </button>
        </div>
      </Row>
      <p className="fieldHint" role="status">
        {status ?? (canWorkOut ? '' : 'Put this step and the one before it on the map to work it out.')}
      </p>
      <Row>
        <Choice label="Effort" options={EFFORTS} value={effort.level} onChange={(level) => change({ effort: { ...effort, level } })} />
        <TextField
          label="In a few words"
          value={effort.note}
          onChange={(note) => change({ effort: { ...effort, note } })}
          placeholder="Flat, along quiet streets"
        />
      </Row>
      {part === 'detour' && (
        <DistanceField
          label="How much further it makes the walk"
          meters={item.extraMeters}
          onChange={(extraMeters) => change({ extraMeters: extraMeters ?? undefined })}
          hint="Leave it empty for there and back again."
        />
      )}
      {measured && (
        <p className="inTheApp">
          <span>In the app</span>
          {metersText(item.distanceMeters, 'metric')} · {durationText(item.travelMinutes)} {TRAVEL_WORDS[wayTo(item)]}
        </p>
      )}
    </>
  )
}

export function Stay({ item, change }) {
  const [shortest = null, longest = null] = item.stayMinutes ?? []
  const keep = (from, to) => change({ stayMinutes: from === null && to === null ? null : [from ?? to, to ?? from] })
  const right = Number.isFinite(shortest) && Number.isFinite(longest)
  return (
    <>
      <Row>
        <NumberField label="Shortest" value={shortest} onChange={(from) => keep(from, longest)} unit="min" />
        <NumberField label="Longest" value={longest} onChange={(to) => keep(shortest, to)} unit="min" />
      </Row>
      {right && (
        <p className="inTheApp">
          <span>In the app</span>
          {longest < shortest ? 'The longest is shorter than the shortest.' : stayText(item)}
        </p>
      )}
    </>
  )
}

export function Signs({ item, change }) {
  return (
    <TextArea
      label="What to follow"
      value={item.followSigns}
      onChange={(followSigns) => change({ followSigns })}
      hint="Shown instead of a map, inside a place with a marked route of its own (its Venue is in Before you go)."
    />
  )
}

// --- Story ---

export function Story({ item, change }) {
  const { narration = [] } = item
  const keep = (blocks) => change({ narration: blocks })
  const words = storyWords(item)
  return (
    <>
      <p className="fieldHint">
        {words} words, about {Math.max(1, Math.round(words / 150))} min read aloud. The Thread ties this step to the others,
        and is left out if someone goes in another order.
      </p>
      <List
        items={narration}
        onChange={keep}
        name="block"
        className="isStory"
        render={(block, next) => <StoryBlock block={block} onChange={next} />}
        adders={
          <div className="adders">
            {STORY_KINDS.map(({ value, label, block }) => (
              <button key={value} type="button" className="addButton" onClick={() => keep(added(narration, block))}>
                <PlusIcon />
                {label}
              </button>
            ))}
          </div>
        }
      />
    </>
  )
}

// A new block goes at the end, before the Thread, so a closing line that's
// already there stays last. An opening line goes first.
function added(narration, block) {
  if (block.className === 'narrationLead') {
    return [{ ...block }, ...narration]
  }
  const thread = narration.findIndex((each) => each.thread)
  const at = thread < 0 || block.className === 'narrationClose' ? narration.length : thread
  const next = [...narration]
  next.splice(at, 0, { ...block, ...(thread >= 0 && at === narration.length ? { thread: true } : {}) })
  return next
}

function StoryBlock({ block, onChange }) {
  const kind = storyKind(block)
  return (
    <div className={block.thread ? `storyBlock is-${kind} isThread` : `storyBlock is-${kind}`}>
      <div className="storyBlockTop">
        <select
          value={kind}
          onChange={(event) => {
            const { block: fresh } = STORY_KINDS.find(({ value }) => value === event.target.value)
            onChange({ ...fresh, text: block.text, ...(block.thread ? { thread: true } : {}) })
          }}
          aria-label="Kind of block"
        >
          {STORY_KINDS.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <button
          type="button"
          className={block.thread ? 'threadButton isOn' : 'threadButton'}
          aria-pressed={Boolean(block.thread)}
          onClick={() => onChange(changed(block, { thread: block.thread ? undefined : true }))}
        >
          Thread
        </button>
      </div>
      <TextArea
        value={block.text}
        onChange={(text) => onChange({ ...block, text })}
        rows={kind === 'text' ? 3 : 1}
        ariaLabel={STORY_KINDS.find(({ value }) => value === kind).label}
        placeholder={kind === 'find' ? 'Look for the…' : ''}
      />
    </div>
  )
}

// --- While You're Here ---

const isSpot = (each) => each.category === 'photoSpot' && !each.lead

// One step's suggestions, each with where it is in the journey's list, and
// ways to change them there.
function useSuggestions(item, wanted) {
  const { data, set } = useEditing()
  const all = data.suggestions ?? []
  const mine = all.map((each, index) => ({ each, index })).filter(({ each }) => each.stopId === item.id && wanted(each))
  return {
    mine,
    add: (suggestion) => set(['suggestions'], [...all, suggestion]),
    put: (index, next) => set(['suggestions', index], next),
    remove: (index) => set(['suggestions', index], undefined),
    move: (index, other) => set(['suggestions'], moved(all, index, other)),
    journeyId: data.id,
    hasList: Array.isArray(data.suggestions),
  }
}

export function Suggestions({ item, part }) {
  const { mine, add, put, remove, move, journeyId, hasList } = useSuggestions(item, (each) => !isSpot(each))
  const [openId, setOpenId] = useState(null)
  const [category, setCategory] = useState('')
  const leads = mine.filter(({ each }) => each.lead)
  const rows = mine.filter(({ each }) => !each.lead)
  const create = (kind, lead) => {
    const suggestion = blankSuggestion(journeyId, item, part, kind, lead)
    add(suggestion)
    setOpenId(suggestion.id)
  }
  const card = ({ each, index }, at, group) => (
    <Suggestion
      key={each.id}
      suggestion={each}
      isOpen={openId === each.id}
      onToggle={() => setOpenId(openId === each.id ? null : each.id)}
      onChange={(next) => put(index, next)}
      onUp={at > 0 ? () => move(index, group[at - 1].index) : null}
      onDown={at < group.length - 1 ? () => move(index, group[at + 1].index) : null}
      onRemove={() => remove(index)}
    />
  )
  return (
    <>
      {!hasList && item.whileHere && (
        <p className="fieldHint">This journey still has the old tips. Its first suggestion here takes over from them.</p>
      )}
      <p className="fieldLabel">Unfold Suggestion</p>
      <ul className="suggestions">{leads.map((each, at) => card(each, at, leads))}</ul>
      <button type="button" className="addButton" onClick={() => create('lookCloser', true)}>
        <PlusIcon />
        {leads.length === 0 ? 'Write the Unfold Suggestion' : 'Add one for certain people'}
      </button>
      <p className="fieldLabel">Behind View Suggestions</p>
      <ul className="suggestions">{rows.map((each, at) => card(each, at, rows))}</ul>
      <div className="adders">
        <select className="fieldInput" value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Kind of suggestion">
          <option value="">Choose a kind…</option>
          {Object.entries(CATEGORIES)
            .filter(([key]) => key !== 'photoSpot')
            .map(([key, { label }]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
        </select>
        <button
          type="button"
          className="addButton"
          disabled={!category}
          onClick={() => {
            create(category, false)
            setCategory('')
          }}
        >
          <PlusIcon />
          Add a suggestion
        </button>
      </div>
      <p className="fieldHint">The app shows up to four, one of each kind, counting any Photo Op Spot.</p>
    </>
  )
}

function Suggestion({ suggestion, isOpen, onToggle, onChange, onUp, onDown, onRemove }) {
  const { title, body, category, lead, groups, moods, status } = suggestion
  const who = [...(groups ?? []), ...(moods ?? [])]
  return (
    <li className={isOpen ? 'suggestion isOpen' : 'suggestion'}>
      <div className="suggestionTop">
        <button type="button" className="suggestionToggle" onClick={onToggle} aria-expanded={isOpen}>
          {!lead && <span className="suggestionKind">{CATEGORIES[category]?.label}</span>}
          <span className="suggestionTitle">{(lead ? body : title) || 'Not written yet'}</span>
          {who.length > 0 && <span className="suggestionWho">{who.join(', ')} only</span>}
          {status !== 'published' && <span className="suggestionWho">Hidden</span>}
        </button>
        <ItemButtons name="suggestion" onUp={onUp} onDown={onDown} onRemove={onRemove} />
      </div>
      {isOpen && <SuggestionFields suggestion={suggestion} onChange={onChange} />}
    </li>
  )
}

function SuggestionFields({ suggestion, onChange }) {
  const set = (key, optional) => (value) =>
    onChange(changed(suggestion, { [key]: optional && (value === '' || value?.length === 0) ? undefined : value }))
  return (
    <div className="suggestionFields">
      {!suggestion.lead && (
        <Row>
          <Select
            label="Kind"
            options={Object.entries(CATEGORIES)
              .filter(([key]) => key !== 'photoSpot')
              .map(([value, { label }]) => ({ value, label }))}
            value={suggestion.category}
            onChange={set('category')}
          />
          <TextField label="Title" value={suggestion.title} onChange={set('title')} />
        </Row>
      )}
      <TextArea label={suggestion.lead ? 'The suggestion' : 'About it'} value={suggestion.body} onChange={set('body')} words />
      <Chips label="Only for" options={WITH} values={suggestion.groups} onChange={set('groups', true)} hint="None picked is everyone." />
      <Chips label="Only in the mood for" options={MOODS} values={suggestion.moods} onChange={set('moods', true)} />
      {!suggestion.lead && (
        <Row>
          <TextField label="When" value={suggestion.time} onChange={set('time', true)} />
          <TextField label="Cost" value={suggestion.cost} onChange={set('cost', true)} />
          <TextField label="Access" value={suggestion.access} onChange={set('access', true)} />
        </Row>
      )}
      <Checked suggestion={suggestion} onChange={onChange} />
    </div>
  )
}

// Where it was looked up, when, and whether it's shown.
function Checked({ suggestion, onChange }) {
  return (
    <>
      <TextArea
        label="Where it’s from"
        value={(suggestion.sources ?? []).join('\n')}
        onChange={(text) => onChange({ ...suggestion, sources: text.split('\n').map((each) => each.trim()) })}
        placeholder="https://…"
        hint="A link on each line. Only the team sees these."
        rows={Math.max(1, suggestion.sources?.length ?? 0)}
      />
      <Row>
        <div className="field">
          <label className="fieldLabel" htmlFor={`checked-${suggestion.id}`}>
            Last checked
          </label>
          <span className="fieldWithUnit">
            <input
              id={`checked-${suggestion.id}`}
              type="date"
              className="fieldInput"
              value={suggestion.checked ?? ''}
              onChange={({ target }) => target.value && onChange({ ...suggestion, checked: target.value })}
            />
            <button type="button" className="linkButton" onClick={() => onChange({ ...suggestion, checked: today() })}>
              Today
            </button>
          </span>
        </div>
        <Choice
          label="In the app"
          options={[
            { value: 'published', label: 'Shown' },
            { value: 'hidden', label: 'Hidden' },
          ]}
          value={suggestion.status === 'published' ? 'published' : 'hidden'}
          onChange={(status) => onChange({ ...suggestion, status })}
        />
      </Row>
    </>
  )
}

export function PhotoSpots({ item, part }) {
  const { mine, add, put, remove, move, journeyId } = useSuggestions(item, isSpot)
  return (
    <>
      {mine.map(({ each, index }, at) => (
        <div key={each.id} className="spot">
          <div className="spotTop">
            <p className="spotName">{each.title || 'New Photo Op Spot'}</p>
            <ItemButtons
              name="Photo Op Spot"
              onUp={at > 0 ? () => move(index, mine[at - 1].index) : null}
              onDown={at < mine.length - 1 ? () => move(index, mine[at + 1].index) : null}
              onRemove={() => remove(index)}
            />
          </div>
          <Spot spot={each} index={index} near={item.mapPoint} onChange={(next) => put(index, next)} />
        </div>
      ))}
      <button type="button" className="addButton" onClick={() => add(blankSuggestion(journeyId, item, part, 'photoSpot'))}>
        <PlusIcon />
        Add a Photo Op Spot
      </button>
    </>
  )
}

function Spot({ spot, index, near, onChange }) {
  const { guide = {}, place } = spot
  const setPlace = (changes) =>
    onChange({ ...spot, place: { name: '', approach: '', from: '', checked: today(), ...place, ...changes } })
  return (
    <>
      <PhotoField path={['suggestions', index, 'photo']} item={spot.photo} name={spot.title || 'the shot'} isSpot />
      <TextField label="Title" value={spot.title} onChange={(title) => onChange({ ...spot, title })} />
      <TextArea label="About the shot" value={spot.body} onChange={(body) => onChange({ ...spot, body })} />
      {GUIDE.map(({ key, label, hint }) => (
        <TextArea
          key={key}
          label={label}
          value={guide[key]}
          onChange={(text) => onChange({ ...spot, guide: text ? { ...guide, [key]: text } : without(guide, key) })}
          placeholder={hint}
          rows={1}
        />
      ))}
      {place ? (
        <div className="spotPlace">
          <p className="fieldLabel">The exact spot to stand</p>
          <SpotPicker
            point={place.point}
            near={near}
            placeholder="Search nearby, then click where to stand"
            pinTitle="Stand here"
            onPick={({ point }) => setPlace({ point: rounded(point) })}
          />
          <TextField label="What to call it" value={place.name} onChange={(name) => setPlace({ name })} placeholder="The Honcho 2-chome crossing" />
          <TextArea label="The last of the way, in words" value={place.approach} onChange={(approach) => setPlace({ approach })} />
          <TextField label="How we know it’s right" value={place.from} onChange={(from) => setPlace({ from })} placeholder="From the photo’s own location" />
          <button type="button" className="linkButton" onClick={() => onChange(without(spot, 'place'))}>
            Remove the exact spot
          </button>
        </div>
      ) : (
        <button type="button" className="addButton" onClick={() => setPlace({})}>
          <PlusIcon />
          Add the exact spot to stand
        </button>
      )}
      <Checked suggestion={spot} onChange={onChange} />
    </>
  )
}

// --- Nearby, detours and the old tips ---

export function Nearby({ item, path, change }) {
  return (
    <List
      items={item.nearby}
      onChange={(nearby) => change({ nearby: nearby.length > 0 ? nearby : undefined })}
      blank={blankNearby}
      addLabel="Add somewhere nearby"
      name="nearby spot"
      render={(spot, next, index) => (
        <>
          <PhotoField path={[...path, 'nearby', index]} item={spot} name={spot.name || 'this spot'} isSmall />
          <TextField label="Name" value={spot.name} onChange={(name) => next({ ...spot, name })} />
          <TextArea label="In a line" value={spot.note} onChange={(note) => next({ ...spot, note })} rows={1} />
          <SpotPicker
            point={spot.mapPoint}
            near={item.mapPoint}
            placeholder="Search for it"
            pinTitle="Nearby"
            onPick={({ point, mapPlace, placeName }) =>
              next({
                ...spot,
                mapPoint: rounded(point),
                ...(mapPlace ? { mapPlace } : {}),
                ...(placeName && isBlank(spot.name) ? { name: placeName } : {}),
                // About how far it is, a bit more than in a straight line.
                ...(item.mapPoint ? { meters: Math.round((metersApart(item.mapPoint, point) * 1.2) / 10) * 10 } : {}),
              })
            }
          />
          <Row>
            <TextField label="Directions address" value={spot.mapPlace} onChange={(mapPlace) => next(changed(spot, { mapPlace: mapPlace || undefined }))} />
            <DistanceField label="How far it is" meters={spot.meters} onChange={(meters) => next({ ...spot, meters })} />
          </Row>
          <Choice label="What it is" options={NEARBY_KINDS} value={spot.kind} onChange={(kind) => next({ ...spot, kind })} />
        </>
      )}
    />
  )
}

export function Detours({ item, change }) {
  const { rewrite, goTo } = useEditing()
  const detours = item.detours ?? []
  return (
    <>
      <ul className="detourList">
        {detours.map((detour) => (
          <li key={detour.id}>
            <button type="button" className="detourOpen" onClick={() => goTo(detour.id)}>
              {detour.name || 'New detour'}
            </button>
            <button type="button" className="linkButton isRemove" onClick={() => rewrite((data) => removeDetour(data, detour.id))}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="addButton"
        onClick={() => {
          const detour = blankStop('detour')
          rewrite((data) => addDetour(data, detour))
          goTo(detour.id)
        }}
      >
        <PlusIcon />
        Add a detour
      </button>
      {detours.length > 0 && (
        <TextArea
          label="How they’re introduced"
          value={item.detoursNote}
          onChange={(detoursNote) => change({ detoursNote })}
          placeholder={ONE_DETOUR_NOTE}
        />
      )}
    </>
  )
}

export function OldTips({ item, change }) {
  const { whileHere = {} } = item
  const field = (key, label) => (
    <TextArea
      label={label}
      value={whileHere[key]}
      onChange={(text) => change({ whileHere: text ? { ...whileHere, [key]: text } : without(whileHere, key) })}
      rows={1}
    />
  )
  return (
    <>
      {field('do', 'Something to do')}
      {field('memory', 'A memory to make')}
      {field('food', 'Food')}
      {field('restroom', 'Restrooms')}
    </>
  )
}
