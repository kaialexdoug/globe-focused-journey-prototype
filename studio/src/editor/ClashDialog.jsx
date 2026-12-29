import Dialog from '../Dialog.jsx'

// Someone else on the team saved this journey while it was open here, so
// saving would go over what they did. Nothing's lost either way: every save's
// in the History, where theirs can be looked at beside this one.
export default function ClashDialog({ by, at, busy, onSaveOver, onSeeHistory, onClose }) {
  const who = by ?? 'Someone else'
  const time = at && new Date(at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  return (
    <Dialog titleId="clashTitle" onClose={onClose} size="isWide">
      <div className="dialogBox">
        <h2 className="dialogTitle" id="clashTitle">
          {who} saved this too
        </h2>
        <p className="dialogText">
          {who} saved this journey{time ? ` at ${time}` : ''}, after you opened it. Yours isn’t saved yet. You can see what’s
          different in the History, or save yours over it. Theirs is kept in the History either way.
        </p>
        <div className="dialogButtons">
          <button type="button" className="dialogQuiet" onClick={onClose}>
            Keep editing
          </button>
          <button type="button" className="dialogPlain" onClick={onSeeHistory}>
            See the History
          </button>
          <button type="button" className="dialogMain" disabled={busy} onClick={onSaveOver}>
            Save mine over it
          </button>
        </div>
      </div>
    </Dialog>
  )
}
