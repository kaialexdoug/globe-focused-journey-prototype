// The studio's symbols, drawn in lines like the app's, in whatever colour the
// words around them are.

function Icon({ children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export function SearchIcon() {
  return (
    <Icon>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </Icon>
  )
}

export function PlusIcon() {
  return (
    <Icon>
      <path d="M12 5v14M5 12h14" />
    </Icon>
  )
}

// An arrow out of a doorway, for leaving the editor.
export function ExitIcon() {
  return (
    <Icon>
      <path d="M14 4.5h4.5v15H14" />
      <path d="M15 12H4.5M8.5 8l-4 4 4 4" />
    </Icon>
  )
}

export function SaveIcon() {
  return (
    <Icon>
      <path d="M5 4.5h11l3 3v12H5z" />
      <path d="M8 4.5v4.5h7V4.5M8 19.5v-5.5h8v5.5" />
    </Icon>
  )
}

export function CheckIcon() {
  return (
    <Icon>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </Icon>
  )
}

export function TrashIcon() {
  return (
    <Icon>
      <path d="M4.5 7h15M9.5 7V4.5h5V7" />
      <path d="M6.5 7l1 13h9l1-13M10.5 11v5M13.5 11v5" />
    </Icon>
  )
}

// A picture: a frame with the sun over a hill, for attaching a hero image.
export function ImageIcon() {
  return (
    <Icon>
      <rect x="3" y="4.5" width="18" height="15" rx="2" />
      <circle cx="9" cy="10" r="1.8" />
      <path d="m3.5 17.5 5-5 4 4 2.5-2.5 5.5 5" />
    </Icon>
  )
}

export function PencilIcon() {
  return (
    <Icon>
      <path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z" />
      <path d="m13.5 6.5 4 4" />
    </Icon>
  )
}

export function ArrowUpIcon() {
  return (
    <Icon>
      <path d="M12 19V5M6 11l6-6 6 6" />
    </Icon>
  )
}

export function ArrowDownIcon() {
  return (
    <Icon>
      <path d="M12 5v14M6 13l6 6 6-6" />
    </Icon>
  )
}

export function ChevronIcon() {
  return (
    <Icon>
      <path d="m6 9.5 6 6 6-6" />
    </Icon>
  )
}

export function UndoIcon() {
  return (
    <Icon>
      <path d="M8.5 5 4 9.5 8.5 14" />
      <path d="M4 9.5h9.5a5.5 5.5 0 0 1 0 11H9" />
    </Icon>
  )
}

export function RedoIcon() {
  return (
    <Icon>
      <path d="M15.5 5 20 9.5 15.5 14" />
      <path d="M20 9.5h-9.5a5.5 5.5 0 0 0 0 11H15" />
    </Icon>
  )
}

// A clock with an arrow going back, for earlier versions.
export function HistoryIcon() {
  return (
    <Icon>
      <path d="M4 12a8 8 0 1 0 2.6-5.9L4 8.5" />
      <path d="M4 4.5v4h4M12 8v4.5l3 2" />
    </Icon>
  )
}

export function CopyIcon() {
  return (
    <Icon>
      <rect x="8.5" y="8.5" width="11" height="11" rx="2" />
      <path d="M15.5 5.5v-1h-11v11h1" />
    </Icon>
  )
}

// Out of a tray, for sending a journey on.
export function SendIcon() {
  return (
    <Icon>
      <path d="M12 15V4M7.5 8 12 3.5 16.5 8" />
      <path d="M5 13v6.5h14V13" />
    </Icon>
  )
}

export function PhoneIcon() {
  return (
    <Icon>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
    </Icon>
  )
}

export function FileIcon() {
  return (
    <Icon>
      <path d="M6 3.5h8l4 4v13H6z" />
      <path d="M14 3.5v4h4" />
    </Icon>
  )
}

export function SparkleIcon() {
  return (
    <Icon>
      <path d="M12 3.5c.8 4.8 3.2 7.2 8 8-4.8.8-7.2 3.2-8 8-.8-4.8-3.2-7.2-8-8 4.8-.8 7.2-3.2 8-8z" />
    </Icon>
  )
}

export function LockIcon() {
  return (
    <Icon>
      <rect x="5.5" y="10.5" width="13" height="9.5" rx="2" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
    </Icon>
  )
}

export function RouteIcon() {
  return (
    <Icon>
      <circle cx="6" cy="18" r="2.2" />
      <circle cx="18" cy="6" r="2.2" />
      <path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8" />
    </Icon>
  )
}

export function PinIcon() {
  return (
    <Icon>
      <path d="M12 21c4.5-4.8 6.5-8 6.5-11a6.5 6.5 0 0 0-13 0c0 3 2 6.2 6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </Icon>
  )
}
