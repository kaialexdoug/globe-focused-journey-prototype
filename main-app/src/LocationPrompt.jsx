import PromptBox from './PromptBox.jsx'

// Asked once, as the app opens, on a phone that needs a tap to ask (an
// iPhone; see locationAccess.js): where you are and which way you're facing,
// in the one box. ALLOW LOCATION asks the phone, which confirms each in a box
// of its own. NOT NOW (or tapping outside, or Escape) leaves both off until
// the app's next opened.
function LocationPrompt({ onAllow, onNotNow }) {
  return (
    <PromptBox
      title="Allow your location?"
      text="Unfold uses where you are, and which way you’re facing, to guide you on the map and show how far away each journey is."
      onDismiss={onNotNow}
    >
      <button className="introBtn" onClick={onAllow} autoFocus>
        Allow Location
      </button>
      <button className="backBtn" onClick={onNotNow}>
        Not Now
      </button>
    </PromptBox>
  )
}

export default LocationPrompt
