import {
  AccessibilityIcon,
  BackpackIcon,
  ClockIcon,
  LightbulbIcon,
  RestrictedIcon,
  TicketIcon,
  TrainIcon,
} from './Icons.jsx'

// Before You Go's seven lists, each with its title and symbol, in the order
// they're shown in the Details tab on a journey's page (BeforeYouGo.jsx).
// Get Ready (GetReadyPage.jsx) shows two of them again: Hours & closures and
// Transportation & parking. "and" became "&" in their titles on 10 Dec 2026,
// when Important restrictions became Hours & closures (still `restrictions`
// in a journey's data) and Parking and transportation became Transportation
// & parking. The same day, Important restrictions came back as a list of its
// own (`rules`), for the rules: no photos, no pets, stay on the paths.
export const SECTIONS = [
  { key: 'bring', title: 'What to bring', Icon: BackpackIcon },
  { key: 'costs', title: 'Tickets & costs', Icon: TicketIcon },
  { key: 'getting', title: 'Transportation & parking', Icon: TrainIcon },
  { key: 'tips', title: 'Local insider tips', Icon: LightbulbIcon },
  { key: 'restrictions', title: 'Hours & closures', Icon: ClockIcon },
  { key: 'rules', title: 'Important restrictions', Icon: RestrictedIcon },
  { key: 'access', title: 'Accessibility', Icon: AccessibilityIcon },
]

// The lists a journey has something for: all of them in the order above, or
// just the ones with these keys, in the keys' order.
export function sectionsOf(beforeYouGo, keys = SECTIONS.map((section) => section.key)) {
  return keys
    .map((key) => SECTIONS.find((section) => section.key === key))
    .filter((section) => beforeYouGo?.[section.key]?.length > 0)
}
