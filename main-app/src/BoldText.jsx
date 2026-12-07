// Words with **stars** round them shown in bold: "**Water shoes** for the
// rocks" shows "Water shoes" in bold. It's how Unfold Studio's B button marks
// bold in a Before You Go point (BeforeYouGo.jsx), and the studio's preview
// uses this too, so the two always match. Stars that don't pair up are left as
// they are.
export default function BoldText({ text }) {
  const parts = text.split(/\*\*(.+?)\*\*/g)
  // split() with a group puts what was between the stars at the odd places.
  return parts.map((part, index) => (index % 2 === 1 ? <strong key={index}>{part}</strong> : part))
}
