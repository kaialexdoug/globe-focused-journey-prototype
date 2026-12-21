import { NavigateIcon, RouteIcon } from './Icons.jsx'

// Finding your way inside a place that has a marked route of its own, like a
// garden's light show (`venue` on the journey's card). Google Maps doesn't
// know a route like that, and would send you against it or across a flower
// bed, so there's no map and no directions of ours: just which way to go by
// the signs, and a link to the place's own map (22 Dec 2026, Dad's request).
//
//   venue: {
//     map: 'https://…',            // the place's own map
//     mapName: 'Arboretum Map',
//     walkMeters: 1210,            // how long the marked route is
//     way: 'One marked route…',    // about it, for the Route tab
//   }
//
// It's on the way to each stop that's inside (the ones with `followSigns`,
// what to follow to get there), where the map would be (StopPages.jsx), and
// at the end of the Route tab, in place of the route's map
// (RoutePreview.jsx).
function VenueWay({ venue, text }) {
  return (
    <div className="startCard venueWay">
      <p className="startCardLabel">Follow the signs</p>
      <div className="startCardRow">
        <RouteIcon />
        <p className="startCardNote">{text}</p>
      </div>
      <a className="introBtn isGhost" href={venue.map} target="_blank" rel="noopener noreferrer">
        <NavigateIcon />
        Open {venue.mapName}
      </a>
    </div>
  )
}

export default VenueWay
