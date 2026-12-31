import { useId, useState } from 'react'
import { ArrowDownIcon, ArrowUpIcon, PlusIcon, TrashIcon } from '../Icons.jsx'

// The fields the blocks are made of. Each has its label above it, and a hint
// under it if it needs one, and calls `onChange` with the new value.

function Labelled({ id, label, hint, children, extra }) {
  return (
    <div className="field">
      {label && (
        <div className="fieldTop">
          <label className="fieldLabel" htmlFor={id}>
            {label}
          </label>
          {extra}
        </div>
      )}
      {children}
      {hint && <p className="fieldHint">{hint}</p>}
    </div>
  )
}

export function TextField({ label, value, onChange, hint, placeholder, isTitle = false, suggest, ariaLabel, type = 'text', autoComplete = 'off' }) {
  const id = useId()
  return (
    <Labelled id={id} label={label} hint={hint}>
      <input
        id={id}
        type={type}
        className={isTitle ? 'fieldInput isTitle' : 'fieldInput'}
        value={value ?? ''}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        autoComplete={autoComplete}
        list={suggest ? `${id}-list` : undefined}
      />
      {suggest && (
        <datalist id={`${id}-list`}>
          {suggest.map((each) => (
            <option key={each} value={each} />
          ))}
        </datalist>
      )}
    </Labelled>
  )
}

const countWords = (text) => (text ?? '').split(/\s+/).filter(Boolean).length

// For more than a line. It grows with what's in it. `words` shows how many
// there are, and `most` is how many characters it can have.
export function TextArea({ label, value, onChange, hint, placeholder, rows = 2, words = false, most, ariaLabel, inputRef }) {
  const id = useId()
  const count = countWords(value)
  const extra = most
    ? `${(value ?? '').length.toLocaleString('en-US')} of ${most.toLocaleString('en-US')} characters`
    : words && count > 0 && (count === 1 ? '1 word' : `${count} words`)
  return (
    <Labelled
      id={id}
      label={label}
      hint={hint}
      extra={extra && <span className="fieldCount">{extra}</span>}
    >
      <textarea
        id={id}
        ref={inputRef}
        className="fieldInput isText"
        value={value ?? ''}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        maxLength={most}
        rows={Math.max(rows, Math.min(14, Math.ceil((value ?? '').length / 78)))}
        style={{ '--rows': rows }}
        aria-label={ariaLabel}
      />
    </Labelled>
  )
}

// A whole number, or null while it's empty.
export function NumberField({ label, value, onChange, unit, hint, ariaLabel }) {
  const id = useId()
  return (
    <Labelled id={id} label={label} hint={hint}>
      <span className="fieldWithUnit">
        <input
          id={id}
          className="fieldInput isNumber"
          value={value ?? ''}
          onChange={(event) => {
            const digits = event.target.value.replace(/\D/g, '').slice(0, 6)
            onChange(digits ? Number(digits) : null)
          }}
          inputMode="numeric"
          autoComplete="off"
          aria-label={ariaLabel}
        />
        {unit && <span className="fieldUnit">{unit}</span>}
      </span>
    </Labelled>
  )
}

const METERS_A_MILE = 1609.344
const inUnit = (meters, unit) =>
  Number.isFinite(meters) ? String(Math.round((meters / (unit === 'mi' ? METERS_A_MILE : 1000)) * 100) / 100) : ''

const UNIT_KEY = 'unfold-studio.distanceUnit'

// A distance, typed in kilometres or miles (whichever was last picked, in this
// browser) and kept in metres. What's typed stays as it is while typing ("1."
// on the way to "1.5").
export function DistanceField({ label, meters, onChange, hint, ariaLabel }) {
  const id = useId()
  const [unit, setUnit] = useState(() => (localStorage.getItem(UNIT_KEY) === 'mi' ? 'mi' : 'km'))
  const [text, setText] = useState(() => inUnit(meters, unit))
  const [shown, setShown] = useState({ meters, unit })
  if (shown.meters !== meters || shown.unit !== unit) {
    setShown({ meters, unit })
    setText(inUnit(meters, unit))
  }
  return (
    <Labelled id={id} label={label} hint={hint}>
      <span className="fieldWithUnit">
        <input
          id={id}
          className="fieldInput isNumber"
          value={text}
          onChange={(event) => {
            const typed = event.target.value.replace(',', '.').trim()
            const number = Number(typed)
            const next = typed !== '' && number >= 0 ? Math.round(number * (unit === 'mi' ? METERS_A_MILE : 1000)) : null
            setText(event.target.value)
            setShown({ meters: next, unit })
            onChange(next)
          }}
          inputMode="decimal"
          autoComplete="off"
          aria-label={ariaLabel}
        />
        <select
          className="fieldInput isUnit"
          value={unit}
          onChange={(event) => {
            setUnit(event.target.value)
            localStorage.setItem(UNIT_KEY, event.target.value)
          }}
          aria-label="Distance in"
        >
          <option value="km">km</option>
          <option value="mi">miles</option>
        </select>
      </span>
    </Labelled>
  )
}

const asOptions = (options) =>
  options.map((option) => (typeof option === 'string' ? { value: option, label: option } : option))

// One of a few, all in view.
export function Choice({ label, options, value, onChange, hint }) {
  const id = useId()
  return (
    <div className="field">
      {label && (
        <p className="fieldLabel" id={id}>
          {label}
        </p>
      )}
      <div className="chips" role="radiogroup" aria-labelledby={label ? id : undefined}>
        {asOptions(options).map((option) => (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={value === option.value}
            className={value === option.value ? 'chip isPicked' : 'chip'}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
      {hint && <p className="fieldHint">{hint}</p>}
    </div>
  )
}

// Any of a few. In the order they're picked with `ordered`, when the first
// one matters most.
export function Chips({ label, options, values = [], onChange, hint, ordered = false }) {
  const id = useId()
  // One that's picked but isn't on offer any more still shows, so it can be
  // taken off, and isn't lost by picking something else.
  const known = asOptions(options)
  const list = [...known, ...asOptions(values.filter((each) => !known.some(({ value }) => value === each)))]
  function toggle(value) {
    if (values.includes(value)) {
      onChange(values.filter((each) => each !== value))
    } else {
      const next = [...values, value]
      onChange(ordered ? next : list.map((option) => option.value).filter((each) => next.includes(each)))
    }
  }
  return (
    <div className="field">
      {label && (
        <p className="fieldLabel" id={id}>
          {label}
        </p>
      )}
      <div className="chips" role="group" aria-labelledby={label ? id : undefined}>
        {list.map((option) => {
          const at = values.indexOf(option.value)
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={at >= 0}
              className={at >= 0 ? 'chip isPicked' : 'chip'}
              onClick={() => toggle(option.value)}
              title={option.about}
            >
              {option.Icon && <option.Icon />}
              {option.label}
              {ordered && at === 0 && <span className="chipMain">Main</span>}
            </button>
          )
        })}
      </div>
      {hint && <p className="fieldHint">{hint}</p>}
    </div>
  )
}

export function Select({ label, options, value, onChange, hint, placeholder, ariaLabel }) {
  const id = useId()
  return (
    <Labelled id={id} label={label} hint={hint}>
      <select
        id={id}
        className="fieldInput"
        value={value ?? ''}
        onChange={(event) => onChange(event.target.value)}
        aria-label={ariaLabel}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {asOptions(options).map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </Labelled>
  )
}

export function Slider({ label, value, onChange, min = 0, max = 100, step = 5 }) {
  const id = useId()
  return (
    <div className="slider">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        style={{ '--part': `${((value - min) / (max - min)) * 100}%` }}
      />
      <output htmlFor={id}>{value}</output>
    </div>
  )
}

export function Toggle({ label, about, value, onChange }) {
  return (
    <label className="toggle">
      <input type="checkbox" checked={Boolean(value)} onChange={(event) => onChange(event.target.checked)} />
      <span>
        <span className="toggleLabel">{label}</span>
        {about && <span className="fieldHint">{about}</span>}
      </span>
    </label>
  )
}

// Fields side by side.
export const Row = ({ children }) => <div className="fieldRow">{children}</div>

// A list you can add to, take from and put in another order. `render(item,
// change, index)` draws one.
export function List({ items = [], onChange, render, blank, addLabel, name = 'item', most = Infinity, className = '', adders }) {
  const change = (index, next) => onChange(items.map((each, at) => (at === index ? next : each)))
  function move(index, by) {
    const next = [...items]
    next.splice(index + by, 0, ...next.splice(index, 1))
    onChange(next)
  }
  return (
    <div className={`list ${className}`}>
      {items.length > 0 && (
        <ol className="listItems">
          {items.map((item, index) => (
            <li key={item?.id ?? index} className="listItem">
              <div className="listBody">{render(item, (next) => change(index, next), index)}</div>
              <ItemButtons
                name={`${name} ${index + 1}`}
                onUp={index > 0 ? () => move(index, -1) : null}
                onDown={index < items.length - 1 ? () => move(index, 1) : null}
                onRemove={() => onChange(items.filter((_, at) => at !== index))}
              />
            </li>
          ))}
        </ol>
      )}
      {adders ??
        (items.length < most && (
          <button type="button" className="addButton" onClick={() => onChange([...items, blank()])}>
            <PlusIcon />
            {addLabel}
          </button>
        ))}
    </div>
  )
}

export function ItemButtons({ name, onUp, onDown, onRemove }) {
  return (
    <div className="itemButtons">
      <button type="button" onClick={onUp} disabled={!onUp} aria-label={`Move ${name} up`} title="Move up">
        <ArrowUpIcon />
      </button>
      <button type="button" onClick={onDown} disabled={!onDown} aria-label={`Move ${name} down`} title="Move down">
        <ArrowDownIcon />
      </button>
      <button type="button" className="isRemove" onClick={onRemove} aria-label={`Remove ${name}`} title="Remove">
        <TrashIcon />
      </button>
    </div>
  )
}
