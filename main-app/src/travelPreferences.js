import {
  BeachIcon,
  BurgerIcon,
  CityIcon,
  DollarIcon,
  HikingIcon,
  LeafIcon,
  NoAlcoholIcon,
  PawIcon,
} from './Icons.jsx'

// The preferences under Anything else, in Refine on Home (FeedPreferences.jsx),
// each rated on every journey (in `match.preferences` on its card).
export const PREFERENCES = [
  { name: 'Pet friendly', Icon: PawIcon },
  { name: 'Avoid alcohol', Icon: NoAlcoholIcon },
  { name: 'More nature', Icon: LeafIcon },
  { name: 'Food stops', Icon: BurgerIcon },
  { name: 'Coastal', Icon: BeachIcon },
  { name: 'More urban', Icon: CityIcon },
  { name: 'Hiking involved', Icon: HikingIcon },
  { name: 'Budget friendly', Icon: DollarIcon },
]
