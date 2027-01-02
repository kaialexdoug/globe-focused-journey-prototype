# Unfold: where the app stands (20 November 2026)

A briefing for another Claude chat. It covers what Unfold is, how it works now, every feature built so far, and what's still open.

---

## 1. What Unfold is

Unfold is a phone-first web app of **guided walking journeys**. Each journey is a hand-picked route of about five stops through a town. At every stop the app gives directions on a map, then tells part of a story about the place, read aloud. The stories connect from stop to stop into one narrative. It started in Japan (Odawara and Kawagoe) and now has journeys in Japan, Minnesota, Wisconsin, Florida and the Bahamas.

- **Who's involved:** the developer (the person sharing this) builds it with Claude Code. Their dad lives in Minnesota and is a co-decider: he gives design feedback, sends feature requests and writes handoff docs. Their brother Bryce handles the database work, which hasn't started in the app yet.
- **Stage:** a testing prototype. There are no accounts and no backend. A real-world test walk with the dad is planned for **around the end of November 2026**.
- **Live:** https://kaialexdoug.github.io/globe-focused-journey-prototype/ (the app) and `/studio/` on the end of that (Unfold Studio).

---

## 2. Tech and repo

| | |
| --- | --- |
| Repo | `kaialexdoug/globe-focused-journey-prototype` |
| Working branch | `unfold-redesign`, merged into `main` via PRs. `main` is what's live; the latest merge is PR #19, on 20 Nov 2026 |
| Main app | `main-app/`: React 19 + Vite 8, plain CSS (`App.css`, `index.css`), ESLint flat config. Vite base path `/globe-focused-journey-prototype/` |
| Studio | `studio/`: a separate React + Vite app for making journeys (see §9) |
| Deploy | GitHub Pages builds both apps on every push to `main` (`.github/workflows/deploy.yml`) |
| PWA | Installable, with `public/manifest.webmanifest` and a service worker in `public/sw.js`. Bump `CACHE_VERSION` in `sw.js` to force phones to drop old files |
| Run locally | `cd main-app && npm install && npm run dev`, then open `http://localhost:5173/globe-focused-journey-prototype/` |
| Checks | `npm run lint` and `npm run build`. There are no automated tests in the main app; the Studio has some (`npm test` in `studio/`), which also check every journey |
| Settings | `main-app/src/config.js`: app name, tagline, logo, Google Maps key, live map's Map ID, survey URL |

**External services (all free tiers):**
- **Google Maps.** The Embed API powers the simple map, the Maps JavaScript API the live map and route map, and the Routes API the route lines. Keys and quotas are in a checklist in the README.
- **Open-Meteo** for weather. It needs no key but must be credited ("Weather from Open-Meteo.com" is shown).
- **A Google Apps Script web app** that writes survey answers to a Google Sheet (`main-app/google-apps-script/survey.gs`).

**Storage:** everything is kept on the phone in `localStorage` (`profileStore.js`), trips included (`unfold.trips`). Nothing leaves the device except the survey and, since 18 Dec 2026, the place picked in Home's preferences (your current location, an address or a pin), which goes to Google to be named or found.

**Look (since 23 Nov 2026):** the fonts follow the **typography handoff** since 10 Dec 2026 (see Typography, just below). Before that: Inter for all text, Times New Roman only for journey titles, Montserrat only for UNFOLD beside the logo. Normal capitalisation everywhere (Title Case for buttons and headings, sentence case for small labels); the only capitals are the logo, the feed's location bubble and the journey stage labels (01 · DISCOVERY). Every main button looks exactly like the feed's Unfold This Journey (one shared rule at the top of `App.css`): orange with a very subtle top-to-bottom gradient (`--button-fill` in `index.css`), no border, a faint light along the top edge, white words and a white arrow.

**Typography (10 Dec 2026, from the Unfold typography handoff: "a modern travel journal meets Japanese paper craftsmanship"):**
- **Fonts**, all bundled with the app (`main.jsx`, from npm's @fontsource; the Libre Baskerville package was added that day, Tinos removed): **Libre Baskerville** (400, 700, and 400 italic for a narration's closing line) for the story: journey and stop names, page titles, section headings, card titles, dialog titles, Memory; **Inter** for everything else: words, buttons, labels, the navbar, weather, distances, times, stats, forms, the mood and companion choices; **Montserrat** (300, 500) only for UNFOLD beside the logo (the logo image itself is unchanged). Each font list falls back to the phone's own Japanese, Chinese and Korean fonts (`--font-serif`, `--font-sans` in `index.css`).
- **Type styles** (`--type-*` in `index.css`; use `font: var(--type-…)` rather than setting a font, size and weight of your own): hero 30/38, page title 26/34, section heading 22/28, card title 20/26, experience title 18/24 (all Libre Baskerville bold); body large 16/24, body 14/21, body small 12/18, stage label 12/16 semibold in capitals, button 16/22, small button 14/20, navigation 12/16, statistic 24/30, route metric 14/20, duration 14/20, caption 11/16 (Inter); wordmark 20/26 (Montserrat light). In rem, and the page now uses the phone's own text size rather than a fixed 18px, so text grows with it. The old `--sans`, `--serif` and `--heading` names still work (`--heading` is now the serif).
- **Colours** (light mode): headings #171717, words #242424, quieter words #626B70, stage labels #00636B (`--stage-ink`), navbar words #10243D. The lit navbar tab keeps its darker orange rather than the handoff's #E87519, which is hard to read at 12px (the developer's call). Dark mode has its own lighter versions.
- **Exceptions**, where the handoff's sizes didn't fit: two styles of the app's own, `--type-lead` (a story's opening line: the narration's, the Memory page's "You made it.") and `--type-compact-title` (journey names in lists of journeys with small photos: a trip's days, Trip Planner and Add a Journey); the Find My Journey steps' titles shrink on narrow phones to stay on their two lines; the mood and companion tiles, the weather strip, the Find My Journey form, and a few small notes keep their tuned sizes, in Inter. Unfold Studio (`studio/`) is a separate app and keeps its own fonts.

**Code style:** comments throughout are in plain, everyday English, explaining what each piece is for and why. Keep that style. UI text uses curly apostrophes (’).

---

## 3. How a journey is built (the data model)

Every journey is a JS object, one per file: written by hand, or since 24 Dec 2026 made or changed in Unfold Studio (`studioJourneys/`, see §9).
- `main-app/src/journeyStops.js` holds the two verified journeys and builds `ALL_JOURNEYS`.
- `main-app/src/aiJourneys/*.js` holds 61 AI-made journeys, listed in `aiJourneys/index.js`.
- `testJourney.js` (Waseda), `miamiJourney.js` and `nassauJourney.js` hold the other three.
- `aiJourneys/parts.js` has the shared headings and labels for each part's screens.
- **From a database** (24 Dec 2026, connected to a real one on 29 Dec, with all 67 journeys copied in on 30 Dec): `publishedJourneys.js` gives the app its list, starting from the copy on the phone (IndexedDB), then asking for what's new. `publishedList.js` checks each and merges them, and `journeySource.js` is the only file that knows what the database is. `ALL_JOURNEYS` is then the backup. In `App.jsx`, use `allJourneys`, not `ALL_JOURNEYS`. It's off while `JOURNEYS_URL` in `config.js` is blank. Setting it up is in `database/README.md`. **Changing a journey's file here no longer changes the app:** change it in the Studio, or give the developer a `.unfold.json` file to open there (New journey, Open a file).

**Every journey has the same five parts, in order:** Departure → Discovery → Build → Peak → Afterglow, then a Memory page and the survey. The Build stop can offer optional **detours**.

**A journey card** has these fields:
- Identity: `id`, `name`, `location` (`'AREA · REGION, COUNTRY'`, e.g. `'WASEDA · TOKYO, JAPAN'`), `city` (the municipality, or `null` for e.g. a state park), and either `aiMade: true` or `verified: true`.
- Display: `photo`, `photoAlt`, `blurb`, `walking`, `stops`, `difficulty` (Easy, Moderate or Active), and `experiences` (the main one first, from Historical, Cultural, Culinary, Scenic, Nature, Adventure, Hidden Gems and Interactive).
- The stops: `departure`, `discovery`, `build`, `peak`, `afterglow`.
- Start: `startArea`. (`startNote`, "Travel to the start is separate from journey time.", was dropped on 9 Dec 2026.)
- See Your Journey extras: `bestTime` (`{ season, seasonNote, timeOfDay, timeNote }`) and `beforeYouGo` (`{ checked, bring, costs, getting, access, restrictions, rules, tips }`: What to bring, Tickets & costs, Transportation & parking, Accessibility, Hours & closures, Important restrictions and Local insider tips; titles and order in `beforeYouGoSections.js`). Each point is a string (with **bold**) or `{ lead, text }`.
- `editable: true` (10 Dec 2026) on the journeys made changeable (the Thread journeys: every journey but the four experimental Cumberland walks since 12 Dec 2026): it shows EDIT JOURNEY on Get Ready (coming soon) and CHOOSE NEXT STOP on the stops.
- `event` (22 Dec 2026, only on *A Forest Filled with Light* so far): `{ name, ends, tickets, note }`, for a journey made around something that’s only on for a while. Its hours and closed days are its line in `openingHours`, with the years on the dates. `events.js` explains it.
- `venue` (22 Dec 2026, the same one): `{ map, mapName, walkMeters, way }`, for a journey inside a place with a marked route of its own. Its stops have `followSigns` (which way to go by the signs) in place of `mapPoint` and `distanceMeters`. `VenueWay.jsx` explains it.
- `timeZone` (such as `'Asia/Tokyo'`) and `openingHours` (10 Dec 2026; on every journey but the four Cumberland walks since 12 Dec 2026): the hidden chart of when each place is open, one short line per place in OpenStreetMap's opening-hours style (`'07:00-19:00; Nov-Feb 07:00-17:00'`, or `{ hours, lastEntry }`; hours only, with anything else as a code comment), read by `openingHours.js`, which explains how to write them. Get Ready works out each place's hours today from it, in the journey's own time.
- Matching: `match` (scores out of 100 per mood, companion and preference, used by Home's preferences).
- Memory page: `story` or `wrapUp`.
- `journey.route` (the stops in order) and `journey.time` (e.g. "~3 hours") are worked out at load time from the stops' times.

**A stop card** has these fields:
- Basics: `id`, `name`, `summary` (what it is in a short sentence, for its Route tab card; added 9 Dec 2026), `photo`, `photoAlt`, optional `photoPosition`, and `memory` (its line on the Memory timeline).
- Map: `mapPlace` (a search string) and `mapPoint` (`{ lat, lng }`, its exact spot), plus optional `mapName`, a short name for maps.
- Getting there: `travelMode` (`walking`, `transit`, `driving` or `bicycling`), `distanceMeters`, `travelMinutes`, `stayMinutes` (`[shortest, longest]`), and `effort` (`{ level, note }`).
- Screen headings: `directionsHeading`, `directionsLabel`, `arrivedHeading`, `arrivedLabel`.
- `narration`: an array of paragraphs.
  - A plain paragraph is `{ text }`. Add `className: 'narrationLead'` for the big opening line or `'narrationClose'` for the italic last line.
  - `{ kind: 'heading', text }` is a subheading.
  - `{ kind: 'find', text }` is a "CAN YOU FIND IT?" box.
  - `thread: true` on an entry makes it part of **the Thread** (`storyThread.js`, 10 Dec 2026): the last section of a stop's narration, an ordinary subheading and paragraph and then the closing line, holding everything that ties the stop to the ones around it (looking back, looking ahead, the way on, the ending). It's only shown when the journey is walked in its standard order. See the Thread under Each stop.
- Optional `nearby` spots: each has a name, distance and description, and optionally a photo and `mapPoint`.
- Optional `detours` (on the Build stop): each is a stop card of its own, with `extraMeters`.
- Optional `detoursNote`.

All times and distances are estimates, worked out once from Google walking routes and elevation data in November 2026.

---

## 4. The journeys (67 in total)

**UNFOLD VERIFIED (walked by the developer):**
- *Where the Old Road Meets the Sea*, Odawara, Kanagawa.
- *Adventure in Kawagoe*, Kawagoe, Saitama.

**AI GENERATED (28).** The history in each was checked against published sources, but none has been walked.

| Region | Journeys |
| --- | --- |
| Tokyo area / Kanto (10) | Kamakura *Bamboo, Bronze and the Bay*, Hakone *Up the Mountain, Down to the Lake*, Yokohama *Where the Harbor Lights Come On*, Yanaka *The Tokyo That Stayed*, Mt Takao *A Mountain on the Edge of Tokyo*, Nikko *The Shrines in the Cedars*, Narita *The Temple Town Before Your Flight*, Chichibu *Into the Chichibu Hills*, Kusatsu *The Town That Steams*, Fujiyoshida *In the Shadow of Fuji* |
| Minnesota (10) | Duluth *At the Edge of the Big Lake*, North Shore *Up the North Shore*, Minneapolis *Where the City Began*, St. Paul *Up on Summit Avenue*, Stillwater *Down by the St. Croix*, Minnehaha *The Falls in the City*, Red Wing *The River Town Under the Bluff*, Taylors Falls *Cliffs Over the St. Croix*, Itasca *Where the Mississippi Begins*, Grand Marais *The Harbor at the Edge of the Woods* |
| Cumberland, Wisconsin (4, **experimental: hidden unless turned on in Settings**, 8 Dec 2026) | *The Island City’s Main Street* (History), *A Church a Mile South* (Culture), *Water on Every Side* (Scenic), *Where the Hay River Begins* (Nature) |
| Journey Engine V2 (28) | *The Carriage Road at Dusk* (Marunouchi, Tokyo): Romantic, for a couple, the V2 gold standard. Then the Minnesota group: *Seven Bridges to the Ridge* (Duluth, Romantic, a drive), *Through the Peak, Over the Rapids* (Duluth, Adventurous, a hike and a drive) and *Where Bob Dylan Began* (Duluth, Curious, a walk), all for couples, and *From Purgatory to the Clouds* (Eden Prairie, Playful, for a family, by car). Then the Japan group, outside Tokyo: *The Valley That Listens* (Ōhara, Kyoto, Peaceful, solo), *Follow the Deer to the Great Buddha* (Nara, Playful, family), *Sea to Summit on the Sacred Island* (Miyajima, Adventurous, friends) and *The City That Spent Its Gold on Beauty* (Kanazawa, Cultural, couple). Then the Bahamas group: *Follow the Water* (Lucayan National Park, Grand Bahama, Curious, friends), *The Pink Shore and the Sunset Side* (Harbour Island, Romantic, couple) and *Castaways for a Day* (Castaway Cay, Playful, family, built around the all-aboard time). Then Broward County: *The River That Made Fort Lauderdale* (Curious, couple), *A Wedding Gift by the Sea* (Hugh Taylor Birch State Park and Bonnet House, Peaceful, solo), *The Beach They Waded For* (the 1961 wade-ins and Dr. Von D. Mizell-Eula Johnson State Park, Cultural, friends), *In the Barefoot Mailman’s Footsteps* (Pompano Beach to Hillsboro Inlet, Adventurous, couple) and *Broadwalk to the Treetops* (Hollywood and the Anne Kolb Nature Center, Playful, family); five more Broward candidates were turned down as filler or duplicates (see the log). Then the 11 flagships: *The Lagoon at Sundown* (Bora Bora, Romantic, couple), *Barefoot to the Mount* (Mont-Saint-Michel, Adventurous, family), *Up the Hill to Vespers* (Florence, Cultural, couple), *The Blue Town at Dusk* (Chefchaouen, Peaceful, couple), *The Secrets of 42nd Street* (New York, Curious, friends), *Hold On Tight!* (San Francisco, Playful, family), *Seals, Sea Lions and a Sea Cave* (La Jolla, San Diego, Playful, couple), *Tea Above the Lake* (Lake Louise, Banff, Adventurous, friends), *The River at Dusk* (Varanasi, Cultural, solo), *The Monk’s Trail* (Chiang Mai, Peaceful, solo) and *The Garden, the Lodge and the Painted Hill* (Cape Town, Curious, family). Stops with no licensed photo showed a "No image available" placeholder (`assets/journey/no-image.svg`), as the developer asked; since 8 Dec 2026 all ten have licensed photos (of the area around the spot, where there's none of the spot itself). Made to the V2 handoff: peak chosen first, every fact checked against official or published sources, Google Routes legs, and licensed photos through Unfold's mood treatment. Their records (peak, sources, uncertainties, self-check, rejected candidates) are in `JOURNEY_ENGINE_LOG.md`. |
| Miami, for families (4, 28 Nov 2026) | *The Island the Zoo Left Behind* (Key Biscayne, Playful), *The Free Train to the Gulf Stream* (downtown, Curious), *Follow the Roosters Down Calle Ocho* (Little Havana, Cultural) and *Across the River of Grass* (the Miccosukee airboats and Shark Valley, Adventurous). Made in the V2 format at the developer's request: photo spots and a restaurant at every journey, a parking tip in each Before You Go, and drones explained (no stop allows them). Records in `JOURNEY_ENGINE_LOG.md` (29 to 32). |
| Aizuwakamatsu, Fukushima (1, the newest, 26 Dec 2026) | *The Castle the Town Kept* (Cultural, solo: a flat walk from the station to Tsuruga Castle, looking for the two buildings the town moved out before it was pulled down). Written from the Studio’s Write with AI request, and the first to come into the app from the Studio, so it’s in `studioJourneys/`, not `aiJourneys/`. Record in `JOURNEY_ENGINE_LOG.md` (38). |
| Chaska, Minnesota (1, 22 Dec 2026) | *A Forest Filled with Light* (Playful, for a family: an evening at Northern Lights, the Minnesota Landscape Arboretum’s light show). Dad’s own, from a file he sent. **The first event journey: it leaves Home, Search and the Atlas by itself after January 3, 2027.** Record in `JOURNEY_ENGINE_LOG.md` (37). |
| Daigo, Ibaraki (1, 21 Dec 2026) | *White Thread from a Bag* (Fukuroda Falls, Peaceful: a diesel train up the Kuji valley, a tunnel through the hill, and a four-tier waterfall that can freeze). Made to Dad’s handoff for a winter day trip from Tokyo. Record in `JOURNEY_ENGINE_LOG.md` (36). |
| Minneapolis and St. Paul in winter, for families (3, 21 Dec 2026) | *Halfway to the North Pole* (Theodore Wirth Park, Adventurous: the 45th parallel, sledding and tubing), *From Polar Bears to Palm Trees* (Como, Peaceful: a short, mostly indoor morning) and *Big Trains, Little Trains* (St. Paul, Playful: Saturdays only). The first made to Dad’s Journey Generator handoff (`JOURNEY_GENERATOR.md`), for him to try. Records in `JOURNEY_ENGINE_LOG.md` (33 to 35). |
| Other | *The Edge of Old Edo* (Takadanobaba–Waseda, Tokyo, the **pilot journey** where new features are tried first), *From Mangroves to Neon* (Miami Beach), *Forward, Upward, Onward* (Nassau, Bahamas) |

- Every journey has `bestTime`, `beforeYouGo`, an exact `mapPoint` on every stop, and the walk data the route preview needs. *A Forest Filled with Light* has a `mapPoint` only at its start: the rest is along the Arboretum’s own marked route.
- Every journey except the four Cumberland ones and The Carriage Road at Dusk has at least one detour (the V2 handoff doesn't ask for one).
- Photos are mostly from Wikimedia Commons, credited in the README.

---

## 5. Navigation

There's a bottom **navbar with four tabs**: **Home (Feed)**, **Atlas** (a map of every journey; it took Find My Journey's place on 18 Dec 2026), **My Journeys** and **Profile**.
- Leaving a journey with the navbar doesn't end it. It waits, with an orange dot on My Journeys, until it's resumed.
- A journey only ends with **End Journey** (a small button under each journey screen's main button, which asks for confirmation; it replaced the ✕ in the top corner on 8 Dec 2026) or by starting a different one (which asks whether to end the current one).
- **No logo once you're in a journey** (10 Dec 2026, the developer's request): the Unfold logo at the top is gone from See Your Journey (its photo dots took the spot), Get Ready, every stop's directions and arrival screens, the Detours page, the Memory page and the survey. Back and Skip stay where they were (Get Ready and the Detours page keep the logo's height at the top, so nothing moves). It's still on Home, Atlas, Search, My Journeys and Profile.
- **Back and Skip on the journey's screens** (8 Dec 2026): a frosted **← Back** in the top left of every stop screen (also on Get Ready and the Detours page) and a frosted **Skip →** in the top right (plain ones on the Detours page). Since 9 Dec 2026, ← from the journey's first screen goes back to Get Ready, which is before the journey, so the journey is left where it is, in progress, as when going to a tab.
  - **←** goes back to the screen you came from, retracing your actual path (`trail`, kept with the saved progress so it survives Resume). Journeys saved before this fall back to the usual order (`SCREEN_BEFORE`).
  - **Skip** skips the rest of the current step, not just the screen: from a stop's directions or its narration alike, it goes to the directions to the next step (`NEXT_PART`). From the build stop or the Detours page that's the peak. From the last step it finishes the journey (Memory page). On a detour it asks "Skip this detour?" (another detour, or carry on), which replaced the SKIP THIS DETOUR link.
  - Going back to a detour and pressing I'M HERE again doesn't count it twice.
- `App.jsx` holds the page state machine (`page` state, `JOURNEY_PAGES`, `NAVBAR_TAB_OF`).

**Location and compass: asked once, when the app opens** (8 Dec 2026, `locationAccess.js`, `LocationPrompt.jsx`; replaced `compass.js`)
- The app checks what the phone already allows (`navigator.permissions` for location, and on iPhone a no-tap compass check that answers only if it's been answered before). It asks only what's still unanswered, and nothing anywhere else asks, except tapping Current location in Home's preferences (18 Dec 2026).
- **On iPhone** the compass can only be asked for straight after a tap, so if it's unanswered the app opens with its own box: **"Allow your location?"** (where you are and which way you're facing), **Allow Location** / Not Now. That one tap asks for the compass, then location. iOS still confirms each in its own system box; Apple doesn't let the two be combined.
- **Elsewhere (Android, desktop)** the compass needs no permission, so there's no app box, just the phone's own location box as the app opens.
- Not Now, or a no, leaves location and/or the compass off until the app's next opened. Pages that use location (Home's distances, the stop maps, nearby-spot maps) only look if it's allowed: without it, the maps show the stop alone, and without the compass the beam follows your walking direction.
- The live map's old "Show direction" button and the compass request on BEGIN / RESUME are gone.
- Tested headless (8 Dec 2026) with a simulated iPhone compass: one box and one tap at launch, no asks during a journey, none on reopening once answered. Still to check on a real iPhone.

---

## 6. Every screen and feature

### Home (Feed)
- A full-screen, vertically swiping feed: one journey per screen, with its photo filling it.
- Redesigned after a mockup (23 Nov 2026). The logo, search and (since 18 Dec 2026) the preferences' symbol stay at the top over the photo. Lower down, the photo fades into the page colour (white, or the dark in dark mode) and ends there, behind the title. The fade starts 40% of the way up from the photo's bottom edge and builds up slowly along an eased curve, barely there at first (11 Dec 2026, the developer's call: more gradual, and showing more of the photo), only nearly solid 50px above the photo's edge (a glow behind the place and the name was tried and taken off the same day); on a short phone it starts at least 170px up. The words only reach 40px up into the photo (`--feed-overlap`, was 110px), so the place sits where the fade's nearly solid and the name and the rest are on the white (or the dark), and on Home the time / effort / kind row is smaller (20px symbols, 12.5px words; a journey's own page keeps the bigger ones), as is UNFOLD THIS JOURNEY (44px tall, was 54px), with a little less room around them (10px under the button), and the place (11.5px, was 12.5px), the journey's name (26px, was the 30px hero size) and the description (14px, was 15px) are a little smaller, so the words sit lower, and the fade, measured from the photo's edge, comes down with them (both 11 Dec 2026, the developer's call, for easier reading). A solid strip of page colour from 3px above the photo's edge hides a faint line the edge could leave between two screen pixels. On the page:
  - the town and country in capitals ("KAWAGOE, JAPAN") with an orange pin, then after a dot how far away the journey is ("5,832 mi away", number in bold). The AI Generated and Unfold Verified tags are hidden for now (23 Nov 2026); each journey still has `aiMade` or `verified`;
  - the journey name in the serif (Libre Baskerville), with a round **save (bookmark) button** beside it;
  - the blurb;
  - **three facts** with soft orange symbols, split by faint lines: time, difficulty, and the main experience with its own symbol;
  - the orange **Unfold This Journey** button.
- "Liked" was renamed to "Saved"; old likes carry over.
- **Distance from you** (25 Nov 2026, `distance.js`, `DistanceAway.jsx`): straight-line distance from the phone to the journey's first stop, in the chosen units. Your location is looked up again each time a page with journeys opens (one lookup per page, and only if location was allowed when the app opened), and worked out on the phone. On Home's Nearby it's from the place picked instead. Shown on the feed and as a small label in the top-left corner of the photo cards (Search, and My Journeys' Saved and Completed cards). Hidden if location is off or not allowed.
- The feed remembers where you were.
- **Swipe through a journey's photos** (9 Dec 2026, `PhotoSlider.jsx`, photos from `journeyPhotos.js`; also on See Your Journey since 10 Dec): the developer's answer to two requests, their girlfriend's (more than one photo to see) and Laura's (keep the magazine look, nothing like social media). Swipe left or right on a card's photo: its own photo first, then each stop's in route order, each picture once (`photoStop` on 10 journeys marks a stop whose photo is a copy of the journey's). No looping at either end; a little give, then it springs back. Under the logo, a row of dots slides so the photo you're on is the big white dot in the middle; the others are grey, fainter further away, on a faint grey strip that fades out at its edges. The dots follow the finger as you swipe. Three seconds after the last swipe they fade to 20%. Up and down still moves the feed; a swipe doesn't open the journey, a tap does. Each card remembers its photo while the app's open. On a computer: drag with the mouse, or the left and right arrow keys. Only the photo showing is fetched until the card's on screen, then its two neighbours. Detours and nearby spots aren't included (the developer's call), and there are no captions.
- A **magnifying glass opens Search**, at the top right with "Search" in small letters under it (18 Dec 2026, like "Preferences" at the top left). It matches the journey name, the place, or the name of any stop or detour, as you type. It ignores accents and punctuation and matches word prefixes. A journey found by a stop says which stop matched.

#### Home's preferences (`FeedPreferences.jsx`, 18 Dec 2026)
After the dad's Home, Find & My Journeys handoff (17 Dec 2026), with the developer's changes, which win where the two differ. They replaced Find My Journey.
- The **preferences symbol** (lines with circles on the ends, with "Preferences" in small letters under it) at the top left of the feed opens them as **a page of their own**, under the Home tab (18 Dec 2026, the developer's call: they were a panel and sheets sliding over the feed, which was awkward). Along the top: ←, the logo and a **reset** arrow (everything back to how it started, on the same tab). Then Nearby or Discover, the place, and the three bubbles, all staying put as the choices scroll; a line; and under it the choices for the bubble you're on. An orange dot on the feed's symbol says something's picked. ←, **Done** (always along the bottom) and Escape all go back to the feed: to the journey you were on, or to the top if the journeys or their order changed.
- **Nearby** or **Discover.** Nearby is the journeys that start within the distance picked of the place picked; Discover is the rest, further away (every journey, until there's a place). It starts on Discover, so the feed opens the way it always has.
- **The place** (Nearby only) shows as an area ("Eden Prairie"). Opened out: the whole address, a box to type one, **Current location** and **Open map** (`PlaceMapScreen.jsx`: a plain world map; tap to drop a pin, Done to keep it, Back to leave it). With the current location picked, it's looked up again each time the page opens, and once as the app does (`useFeedPlace.js`, shared by Home and the page).
- **Within:** 5, 10, 25, 50, 100, 250 or 500 miles or km (by the units), 50 to start with.
- Three bubbles, **Mood**, **Who's going** and **Refine**, each show their choices under the line, always starting on Mood. The one you're on is outlined, with an orange mark on the line under it. Everything's kept the moment it's tapped. A bubble with something picked turns orange, with a symbol and a ✕ that clears it. Refine has When (Anytime, Today, This weekend, a date), **Events** (Every journey, or Events only: 22 Dec 2026, Dad’s request), Time available, Pace, and Anything else (the eight preferences), then Clear filters at the end.
- **On Discover they change the order, and hide nothing** (the developer's call; the handoff would have left journeys out by date and length). `feedOrder.js` sorts by `journeyMatch.js`'s score: mood 40, and 20 each for who, when, time, pace and the preferences, leaving out what's not been answered. When is the share of a journey's places open that day (`openingHours`). Ties stay in the usual order.
- **Nearby goes from the closest to the farthest, and hides what doesn't fit** (the developer's calls, 18 Dec 2026, the hiding "for now"). A journey has to fit everything picked, each on its own (`fitsAnswers` in `journeyMatch.js`): rated 60 or more for the mood, for who, and for each preference; exactly the time and the pace; and at least half its places open on the day. If nothing's left, the feed says so, with how far the nearest journey that fits is, and offers to look further (**Look Within**) or to **Clear My Picks**. Journeys hidden on Nearby aren't on Discover either, which is only the ones further away.
- **Kept** on the profile (`feedPrefs`), or on the device without one (`unfold.feedPrefs`) and carried onto a new profile. Deleting the profile clears them, the place included.
- **Google's Geocoding API** names the place and finds addresses (`feedPlace.js`), so the spot or the address is sent to Google: one request for each address searched, each pin kept, and each time the current location has moved 250 m or more since it was last named.
- The **origami figures** (`assets/origami/`) are cut out of the handoff's mockups, with clear backgrounds, so they keep their own colours in dark mode, on dark tiles.

### Atlas
Built on 18 Dec 2026, in Find's place on the navbar, with a folded map for its symbol. A Google map of the world, filling the screen, with **every journey on it at its peak's spot** (`peak.mapPoint`), each a circle with its photo. One whose peak has no spot of its own (*A Forest Filled with Light*) is at its start, without View Route.
- **Journeys too close to tell apart are one circle with a number**, which opens as you zoom in, or tap it (Claude's call: Japan, Minnesota and Florida hold most of them). It opens centred on the Pacific, so Japan and America both show; Europe, Africa, India and Thailand are a swipe to the side, as the map goes round and round.
- **Tapping a journey** gives it an orange ring, moves in on it, and shows **View Route** beside it and a **panel along the bottom**: its photos (turning by themselves every 4 seconds, and you can swipe them), its place, name, short description, time and pace, and **Unfold This Journey**, which opens its page, as on Home. The panel's ✕, or tapping the map, puts it all away.
- **View Route** shows each stop, numbered, any detours, and the way between them, with the panel still there. The other journeys are hidden meanwhile. **Hide Route** (top left) goes back to where you were.
- The **globe button** (top right, once you've moved in) goes back to the whole world.
- It keeps its place: after another tab, or a journey's page, it's as you left it (the journey picked, its route, and where the map was looking), until the app's reloaded.
- Experimental journeys are only on it with their switch on in Settings. If the map can't load, it says so, with Try Again. With less motion asked for, the map jumps rather than flies, and the photos stay put.
- **Google's charges:** one map load each time the app's opened and Atlas is visited (the same map is kept for every visit; changing between light and dark makes a new one), and for View Route, one Routes API request for each line between stops, the first time (then kept until the app's reloaded, and shared with the Route tab). Both are free up to a monthly allowance.
- **The code:** `AtlasPage.jsx` (the page, its tabs and its panel), `atlasMap.js` (the map), `atlasLayer.js` and `atlasGroups.js` (the circles and groups, shared by both tabs), `mapCamera.js` (working out where to look, and flying there), and `routeDrawing.js` (the stops and lines, shared with `RouteMap.jsx`, so a route looks the same everywhere).

#### My Atlas (1 Jan 2027, from Dad's proposal of 31 Dec 2026, Phase 1 of 4)
The Atlas has two tabs under the logo, on the same map: **Discover** (everything above, as it was) and **My Atlas**, for where you've been, with or without Unfold.
- **Countries** you've visited are shaded orange. Tap one on the map and choose **I've Been Here**, or find it by name. Places that run themselves (Hong Kong, Taiwan, Puerto Rico, Greenland…) can be marked on their own. The shading is lighter up close, so the map's still readable.
- **Cities and places** are dots, blue for a city and orange for a place, each with a name, when you went, notes, and a pin that can be moved. Adding one marks its country too. They're grouped into circles like the journeys.
- **Add** finds countries as you type, on the phone, and looks up cities and places with Google when you search, or you can drop a pin. The count along the bottom opens the **whole list**. Removing a country asks first if it has places in it, and removing a place always does.
- The **layers button** has Lifetime Travels, and Unfold Journeys as "Coming soon", for Phase 2.
- **Kept only on the device** (`unfold.travels`, `travels.js`), with or without a profile, and cleared if the profile's deleted. An iPhone can delete what a website has kept after a week of using Safari without opening it, unless it's on the Home Screen, so accounts (Phase 3) matter for this.
- **The countries' shapes** are Natural Earth's, in the public domain, made into `assets/countries.json` by `scripts/make-countries.mjs` (236 of them, about 155 KB to download, only when My Atlas is opened). Claude's call: Crimea is with Ukraine, Northern Cyprus with Cyprus, and Somaliland with Somalia, and Kosovo, Palestine, Taiwan and Western Sahara are on their own. French Guiana, Réunion and the like count as France.
- **Google's charges:** the same one map load as Discover, one Geocoding request for each search, and one more map load each time the map for dropping a pin is opened.
- **The code:** `MyAtlas.jsx` (what's over the map), `TravelScreens.jsx` (adding, editing and the list), `atlasTravels.js` (the shading and dots), `countries.js` (finding a country), and its tests in `studio/tests/travels.test.mjs`.
- **Next** (each only when the developer says): **Phase 2**, finished journeys on My Atlas, each time kept on its own (only the last one is now), opening the Memory page; **Phase 3**, accounts, so records are private to you and follow you to another phone; **Phase 4**, photos and Premium. Still to ask Dad: whether a journey skipped to its end counts, and Premium's price and photo limit.

### Find My Journey (not in the app since 18 Dec 2026)
Its intro, three steps and Journeys for You are still in `FindMyJourney.jsx`, which nothing uses, so it isn't in the build. Kept as the dad's handoff still has a Find form of its own.

### See Your Journey (a journey's page, `JourneyPage.jsx`)
- Redesigned after a mockup (25 Nov 2026), piloted on Waseda, then rolled out to every journey the same day. The old single-scroll page with folding bars is gone.
- The photo across the top: **back** (top left, a plain chevron; it replaced the ✕ here), and **save** (top right, filled once saved).
- **The page is a sheet over the photo** (10 Dec 2026, after the mockup): the tabs and everything under them sit on a sheet with rounded top corners, lifted over the photo's bottom edge with a soft shadow. Each stop's screens have the same (`--sheet-radius`, `--sheet-overlap`, `--sheet-shadow` in `index.css`); their photos no longer fade into the page.
- **The photos swipe** (10 Dec 2026, the developer's request), the same slider as Home's cards (`PhotoSlider.jsx`): the journey's photo, then each stop's. Its dots sit where the logo was, level with back and save. It also **turns by itself every 7 seconds**, and after the last photo slides back to the first (more slowly), but swiping still stops at each end, as on Home. The 7 seconds start again after each swipe. Turning by itself leaves the dots faint, so they don't flash up every 7 seconds. It opens on whichever photo the journey's Home card was showing. Not for anyone whose phone asks for less motion (it stays put until swiped). The name in Times New Roman on the photo's shaded bottom edge, with the place under it.
- Three tabs, **Overview, Route, Details**, each with its symbol (a page, the route, an "i"; 10 Dec 2026, after the mockup). The current one is darker and bolder, with an **orange line under it** (`.journeyTabLine`), which slides along to the next tab (11 Dec 2026, the developer's call). (On 10 Dec it was a blue pill, after an orange bar and an orange pill were tried and dropped that day.)
  - **Overview:** four facts (time, difficulty, stops, main experience; `JourneyFacts.jsx`, shared with the feed), then **Why It's Cool** straight on the page (an orange sparkle and the description), then a white panel of **The Discovery** (binoculars), **The Significance** (stacked layers) and **The Feeling** (heart). These come from each journey's `whyCool` (`{ discovery, significance, feeling }`, a sentence each), written from each journey's own story. Minneapolis uses the mockup's own wording. Then an **Expectations** panel (27 Nov 2026, after the mockup): a compass, the heading, and an orange pill with the journey's kind of experience: **Simple Escape** (leaf), **Local Discovery** (magnifying glass), **Rich Experience** (castle) or **Standout Journey** (star), with one sentence on what to expect (`experienceLevels.js`). Since 8 Dec 2026 it's a compact, plain panel like the one above it (the mountains-at-sunset background was dropped). It sets expectations so a simple walk isn't mistaken for a Kyoto.
  - **Route** (`RoutePreview.jsx`): every stop as a card, after the mockup (9 and 10 Dec 2026): a photo on the left, filling the card but for a 5px border (156px wide and as tall as the card, never less than 4:3; the words beside it set the height, so most come out about square, and a few with long names or summaries a little taller than wide; on the right in the first mockup, moved at the developer’s request), then its number and part of the journey as a stage label (**01 · DEPARTURE**, **02 · DISCOVERY**…, which replaced a numbered circle), its name in the serif, a one-sentence summary (`summary`, written by Claude from each stop’s narration for all 305 stops; worth a read-through) and the time to spend there by a clock ("30–60 min"). The card is white (the card colour in dark mode) with a soft shadow, and its right side **fades from white into its part’s colour** from the card colour palette (Departure #DCECED, Discovery #F2D6A2, Build #A9D1CA, Peak #F4C39A, Afterglow #EBC3B7: `--stage-*` in `index.css`), softly (60% of the colour) in light mode and only a little (20%) in dark mode. The mockup’s origami art isn’t there. The start card no longer says "Travel to the start is separate from journey time."; between cards, joined by a **dotted line** down the left (as in the mockup), the distance, how you get there, the minutes and the effort; detours inside the card of the stop they branch from; totals for walking (and riding) and the whole journey; then the **route map** (`RouteMap.jsx`, its pins and lines drawn by `routeDrawing.js`, which the Atlas uses too): a Google map with photo pins and numbers, solid lines between stops and dotted lines to detours. The map only loads once the tab is opened and scrolled near, stays loaded after that, and caches the route lines for the session.
  - **Details:** **Weather & Best Time to Go** (`BestTime.jsx`): SEE CURRENT WEATHER FORECAST, the same fold-out as on a stop's directions screen (`StopWeather.jsx` with `whole`), for the start and the whole journey, with the next 24 hours always showing, under a plain HOURLY WEATHER (10 Dec 2026, the developer's request; elsewhere it's a fold) (since 29 Nov 2026, replacing a one-line "There right now" card), then the best season and the best time of day, each in a card. Then **Before You Go** (`BeforeYouGo.jsx`, from the dad's handoff): up to seven expandable cards (What to bring, Tickets & costs, Transportation & parking, Local insider tips, Hours & closures, **Important restrictions**, Accessibility; Important restrictions came back on 10 Dec 2026 as a list of its own, `rules`, for the rules: no photos or videos, no pets, stay on the paths, health warnings; on most of the Thread journeys, but not all have any; insider tips and accessibility swapped places on 10 Dec 2026, and on the same day "Important restrictions" became **Hours & closures**, "Parking and transportation" became **Transportation & parking**, and "and" became "&") and a "last checked" note. On the Thread journeys (the first four on 10 Dec 2026, every other journey but the Cumberland walks on 11–12 Dec 2026), **Hours & closures** covers every stop, detour and nearby spot (open days, hours, seasonal hours and special closures, such as the Hakone Ropeway's winter maintenance and the stairs to Minnehaha Glen in winter), and only hours and closures (rules moved to tips or accessibility); **Transportation & parking** puts parking first on the US ones (where to park, ramps and rates, meters and their limits, event days; a family member asked for more on parking), then light rail, and transport first on the Japanese ones, then parking. Researched on 10 Dec 2026 from official pages where possible; a few things (some small museums’ summer days, Minnehaha’s parking rates) are left as "check before you go".
- At the end of every tab: **GET READY FOR YOUR JOURNEY** (called BEGIN JOURNEY until 9 Dec 2026), which only opens Get Ready: nothing is started or asked yet. Or, if the journey's under way, **RESUME JOURNEY**, straight back to where you were, and a small **Start Over**, which opens Get Ready too, with where you were kept until BEGIN JOURNEY there starts it again. If it's been finished before, there's a tick and VIEW MEMORY.
- Location and the compass are no longer asked for here: both are asked once when the app opens (see Navigation).
- A journey missing any of this still works: without `whyCool` it shows just the description, without the walk to every stop the Route tab shows where to start, and Details leaves out what it doesn't have.

### Get Ready (`GetReadyPage.jsx`), before the journey begins
- Redesigned on 10 Dec 2026 (the developer's request; a mockup was used for the order of things only), for every journey. From the top:
- Back (top left), the journey's own photo (the first on its Home card) in a box with rounded corners (10 Dec 2026, the developer's request; 16:9, the same 18px corners as the weather box), the journey's name as the heading (it was **Get Ready for Your Journey** until 11 Dec 2026, the developer's call), and right under it the journey's time, distance and effort (moved up from under the weather; the "Today's conditions for…" line is gone).
- **The weather box** (`WeatherReport.jsx`), for the start point:
  - "CURRENT CONDITIONS FOR MINNEAPOLIS" at the top;
  - the forecast summary's icon (still in its colour), then **the temperature now** with the conditions under it ("Clear"), then the summary's title and line;
  - sunrise and sunset;
  - a line, then an **Hourly weather** fold (closed at first) with the sideways strip of the **next 24 hours** (icon, temperature and hour for each);
  - a subtle gradient across the box, from the card colour into the summary's colour, as on the route cards (`--wx-wash` on each tone in `App.css`, from the `--wx-*-bg` colours, plus `--wx-fair-wash`, a soft orange, for clear and partly cloudy, in `index.css`);
  - under it, a note if the place's time zone differs from the phone's, and the weather's source.
  - **The forecast summary** (since 26 Nov 2026, `forecastSummary` in `weather.js`) describes the weather for as long as the journey takes and doesn't judge it, since a cold or snowy walk can be exactly what someone wants (the dad's and the developer's call; it replaced a Good / Mostly good / Risky / Poor verdict). It has an icon, a title ("Cold conditions today") and a line saying more ("Feels like 14°F for most of your walk."). It's about the first of these found during the walk: thunderstorms, snow, freezing rain, rain (forecast, or a 60%+ chance), drizzle, hot (feels like 31°C / 88°F or more), cold (feels like 3°C / 37°F or less), windy (gusts of 50 km/h / 31 mph or more), fog. A second kind from another family can be added ("…and it'll feel like 25°F"). Otherwise it describes the sky: clear, clear night, partly cloudy (day or night) or cloudy, with the temperature range, plus anything expected later the same day ("Rain is likely later, from 6 PM."). Icons and colours, as chosen: thunderstorm (cloud and bolt), rain, drizzle in blue; snow, freezing rain, cold (thermometer and snowflake) in light blue; hot (thermometer and sun) in red-orange; windy, fog, cloudy in gray; clear, clear night and partly cloudy in the app's usual orange on gray (`SUMMARY_LOOKS` in `WeatherReport.jsx`, `--wx-*` colours in `index.css`).
- Then two folds, **Hours & closures** and **Transportation & parking**: the same lists as on the Details tab (`restrictions` and `getting`, through `beforeYouGoSections.js`), each with the "last checked" note. A journey without one leaves it out.
  - **Today's hours, live** (`TodaysHours.jsx`, 10 Dec 2026, the developer's request): on a journey with an `openingHours` chart (every journey but the four Cumberland walks, since 12 Dec 2026), Hours & closures shows "TODAY, THURSDAY" (and "local times in Minneapolis" if the phone's time is different), then each place on a row: its name, **only today's hours** (Kansen-en shows 7 AM–5 PM in winter and 7 AM–7 PM in summer, never the season words), the last entry if there is one, and when it opens next if it's closed ("Opens again at 1 PM", "Opens tomorrow at 9 AM", "Opens Thursday at 10 AM", "Opens May 30 at 1 PM"), with no notes, so it's quick to skim (the developer's call; the little sentences like "Seen from outside" were taken off the same day); and on the right a coloured label: **Open** (green), **Closing soon** (yellow, 2 hours or less; a separate orange "Closing very soon" for under 30 minutes was taken off on 11 Dec 2026, the developer's call), **Closed** (red) or **Check hours** (gray, hours not confirmed). The countdown is to the last entry where there is one (the developer's call), and after it the place counts as closed. Always-open places (shrine grounds, streets, a statue) show **Open 24 hours** in green. It looks again every 30 seconds. Stations aren't listed. The Details tab keeps the full write-up, for planning. Other journeys still show their written list here.
  - **Transportation & parking, short** (`GettingThere.jsx`, 10 Dec 2026, the developer's request): on a journey with a `transport` summary (`{ ways, parking, transit }`, every journey but the four Cumberland walks, since 12 Dec 2026), the fold shows "WAYS TO GET THERE: CAR · LIGHT RAIL", then **Best parking** (one or two places) and **Public transit**, each a row with its name and a short line on the left and the price on the right ("$3–8 a day", "¥7,100", "$2 a ride"). Parking comes first on US journeys, transit first elsewhere. **100 words at most** all told (the four are 62–76). Prices checked 10 Dec 2026: JR from ¥160 and Tokyo Metro ¥180 (after the March 2026 fare rise), Toden ¥170, the Hakone Freepass ¥7,100 from Shinjuku (since October 2025) plus ¥1,200 for the Romancecar, Metro Transit $2, Riverfront Municipal Ramp $7 for 2–12 hours. Minnehaha's park parking rate couldn't be confirmed, so it says "Rates posted". The Details tab keeps the full `getting` list.
- **An event journey** (22 Dec 2026) has a note over the weather, saying whether it’s on today, when it’s next open, or that it’s over (`eventNow` in `events.js`), and its two buttons, below, are **Venue Map** and **Tickets**, links to the place’s own pages.
- Then two buttons side by side:
  - **PREVIEW ROUTE** (route icon) opens a full-screen map of the stops (`RouteMapScreen.jsx`): the Route tab's map (`RouteMap.jsx` with `full`, moved with one finger), the journey's name at the top and **DONE** at the bottom, back to Get Ready (Escape too). Only for journeys whose every stop and detour has a map spot (`canMapRoute` in `mapPins.js`). If the map can't load, it says so.
  - **EDIT JOURNEY** (sliders icon), only on journeys with `editable: true` (all but the four Cumberland walks, since 12 Dec 2026): for now a box, "Editing journeys is coming soon", with OK.
- Then **BEGIN JOURNEY** (9 Dec 2026, the developer's request; it replaced "Are you at the starting point?" with I'M HERE and GET DIRECTIONS, and the small End Journey, at the bottom of the page). The journey only starts here, not on opening Get Ready, so looking at the weather never ends another journey. Pressing it:
  1. **Where you are is known:** straight to the directions to the first stop, wherever you are, with I'M HERE there for when you're already at it (11 Dec 2026, after the developer's dad found it skipping them). From 9 to 11 Dec, within 1 km of the first stop it went straight to the stop, arrived, but where you are is only roughly known, and in the Twin Cities that can put you downtown, about 500 m from the Minneapolis journey's first stop (U.S. Bank Stadium).
  2. **Only if where you are isn't known** (location off, refused or not found yet; the developer's call, 9 Dec 2026): a box, **"Are you at the starting point?"** ("We can't tell where you are right now. The journey starts at Odawara Station."), with **I'M HERE – BEGIN JOURNEY** (the first stop, arrived), **GET DIRECTIONS** (the way to the first stop) and a quiet **Cancel** (as are tapping outside and Escape), which stays on Get Ready with nothing started.
  3. Then, as before: with another journey under way, "End your current journey?" (Keep Going resumes that one); without a profile, "Make a profile?". Cancelling either stays on Get Ready, with nothing started.
- Back (top left) returns to the journey's page. No Skip or End Journey here, as it isn't part of the journey yet. A journey left on Get Ready before 9 Dec 2026 is picked up on the way to the first stop instead (`keptProgress` in `App.jsx`).

### Each stop: two screens (`StopPages.jsx`)
Every stop uses the same two screens, filled in from its card.

**1. Directions screen** (`DirectionsPage`)
- A photo header with ← and Skip → in its top corners (see Navigation), then the part and step ("Discovery · Step 2 of 5") and the stop name.
- **SEE CURRENT WEATHER FORECAST** (the newest feature, `StopWeather.jsx`).
  - A small, quiet pill button above the map that drops down.
  - It shows a smaller version of Get Ready's weather box (the same layout since 10 Dec 2026, as on the Details tab) for that stop's exact spot, headed "Current conditions at Gold Medal Park": the summary's icon, the temperature, the forecast summary for **the rest of the journey from this stop on** ("for the rest of your walk"), sunrise and sunset, and the Hourly weather fold.
  - It's only looked up when opened, and cached for 10 minutes. It has a "Try Again" state if the lookup fails.
  - It's on **every stop of every journey**, detours included.
- **The live map** (`LiveMap.jsx`):
  - Google's interactive map with the stop's photo pin and the route from where you are.
  - A **blue dot that follows you**, with a **compass beam showing which way you're facing**.
  - It falls back to the simpler embedded map if it can't load or can't route.
- **Open in Google Maps** for turn-by-turn directions.
- **I'M HERE**, with a small **End Journey** under it.

**2. Arrived screen** (`ArrivedPage`)
- **The narration** (`Narration.jsx`).
  - It's read aloud with the browser's own voice (Web Speech), with **each word lit up as it's spoken**.
  - Play and pause resume from the same word. Each paragraph is spoken on its own, to work around browser bugs.
  - It's arranged as short sections under subheadings, with a **CAN YOU FIND IT?** box at each stop.
  - **The Thread** (10 Dec 2026, for the coming feature that lets anyone change a journey's steps): first on four journeys, *The Edge of Old Edo* (Local Discovery), *Where the City Began* (Rich Experience), *Up the Mountain, Down to the Lake* (Standout Journey) and *The Falls in the City* (Simple Escape), then on every other journey but the four experimental Cumberland walks (11–12 Dec 2026), each stop's narration stands on its own, nearly word for word as before, and what tied it to the other stops was moved into a last section, the Thread: a subheading named for the stop or the story, a paragraph (callbacks, what's ahead, and the peak's "You made it.", which used to open it), then the closing directions (or "Dinner is up to you."). It looks and is read aloud like the rest. `narrationFor(stop, { standardOrder })` leaves it out when the order has changed; journeys can't be changed yet, so for now it's always shown. Still to do with the feature itself: a plain "Next: …" line in place of the closing directions, and the screen labels that assume the order (Departure, Your next stop, Your last stop, and the journey's description on Overview). On the 53 journeys done in the rollout, a few lines that leaned on the stop before were reworded to stand alone ("the dome you stood under an hour ago" became "the Duomo's dome"), and some lines were added to the Thread to carry the callbacks.
- **The suggested time to spend here** (a gentle guide, not a timer).
- **While you're here** (`WhileHere.jsx`; what's in it and how it's picked, `whileHere.js`), just under it: the bridge from the story to the stop itself. Redone on 20 Dec 2026 from Dad's handoff of 18 Dec 2026 (v1.1), in two levels:
  - **On the stop:** a card with one short **Unfold Suggestion**, and **View Suggestions** if there's more.
  - **View Suggestions:** the same photo, step and name, the Unfold Suggestion on peach, then up to four categories that open with a +, from the handoff's 14 (Look Closer, Photo Op Spot, Photo Memory, Taste Something Local, Good to Know and so on). Only ones the stop has something for.
  - **Photo Op Spot** has a screen of its own (the developer's changes, 20 Dec 2026): a real photo with its credit, then **Where to stand**, the live map to the standing point (not the stop), with Google's walking time and distance from where you are and the last of the way in words. Under it, **How to take this photo** is a card that opens (closed to begin with): Stand here, Face, Frame, Camera, Best light, Access, and where the pin's from. Then **Resume Journey** ("Returns to Peak · Step 4 of 5"). Until then the tips were all laid out with the spot's coordinates, and the map had a second screen (Get Directions, Get to the Photo Spot), which this replaced.
    - Without a checked standing point, it says there's no map, and the tips start open, as they're all there is to go by.
    - With no location or no route, the map shows the spot with no time or distance.
    - One finger scrolls the page past the map, and two move it (`twoFingers` in `LiveMap.jsx`).
    - Each opening of a spot with a pin is one map load, and one route request if your location's on.
  - These open over the stop's arrived screen (`lookingAt` in `App.jsx`, like Choose Next Stop), so the stop, the order and the progress never change. Coming back, the stop is where you left it, at the card.
  - **Who it's for:** a suggestion can be for certain groups or moods, from Home's preferences. One for a group only shows once that group's picked; otherwise you get the one for everyone.
  - **63 of the 67 journeys have their own looked-up suggestions** (`suggestions/`, a file each, or with the journey itself for one from the Studio; about 1,300 in all, with their sources and the date they were checked; Fuji first, the others on 20 and 21 Dec 2026). They were looked up online in December 2026, not on the spot. A new file in `suggestions/` is picked up by itself.
  - **Photo Op Spots:** 46, on 39 journeys. 34 have a pin, from where the reference photo was taken or a viewpoint on OpenStreetMap, checked against each other. The other 12 have no map, because the photo’s own location was off or too rough to trust. The other 23 journeys have none: no freely licensed photo we could stand behind.
  - **The four experimental Cumberland journeys** still have the old tips from 14 Dec 2026 (`whileHere` on the stop’s card: `{ do, memory, food, restroom }`), shown in the new look (`oldTips` in `whileHere.js`), with a note that they’re still being checked. To redo one, add its file to `suggestions/` and take the tips off its stops.
- **Nearby spots** (`nearby`), on the stops that have them. The four Cumberland journeys have none.
  - Each is a card with a photo, the distance and a description. Since 28 Nov 2026 a spot can have a `kind` (`photo`, `food` or `culture`), shown as a small tag on its photo: Photo spot, Food & drink, or Museums & culture (the V2 update's three groups).
  - SEE DIRECTIONS opens a live map inline, and there's Open in Google Maps.
  - A spot without a photo and an exact spot would show as a simple list item instead.
- On the Build stop, **the detour offer** with "Adds about 45 min", then CONTINUE.
- The last stop left says FINISH JOURNEY; any other says CONTINUE (on to the recommended next stop).
- Under it, **"Next stop: Kansen-en Garden"**, where CONTINUE goes (11 Dec 2026, every journey), then a small **End Journey**.
- **Choose Next Stop** (11 Dec 2026, the developer's request; on every `editable` Thread journey, so all but the Cumberland walks since 12 Dec 2026): there, CHOOSE NEXT STOP and END JOURNEY sit side by side under the "Next stop" line (outlined, like Get Ready's PREVIEW ROUTE and EDIT JOURNEY), in place of the small End Journey. CHOOSE NEXT STOP opens a list of the journey's five stops (`ChooseStopPage` in `StopPages.jsx`), with ← Back: the recommended one has a star and **Recommended**, the one you're at says **You're here** and ones you've been to **Visited**, both greyed out; skipped ones can still be picked. A tapped stop is outlined and tinted orange, and DONE (grey until then) goes to its directions. Detours aren't listed; they're still offered at their stop.
  - **The walk** (`journeyOrder.js`): `{ visited, skipped, offOrder }`, kept with where you are (`walk` in the saved progress) and **cleared when the journey's finished or ended**, so the next run is in the journey's own order (the developer's call).
  - **Recommended:** in the journey's order, the next stop after this one that's left; once you've gone off the order, the **nearest one left**, in a straight line from the stop you're at (the developer's call; no lookups, so free). SKIP goes there too.
  - **Off the order** (any stop but the recommended one chosen): the Thread is left out of every stop's narration for the rest of that run, and the "Next stop" line points on instead. The directions say "Your next stop", or "Your last stop" for the last one left, and the step is which stop of the walk it is ("Peak · Step 2 of 5"). The part names stay.
  - **The end:** whichever stop is the last one left (not visited or skipped) says FINISH JOURNEY, so the Afterglow stop says CONTINUE if there are still stops to go.
  - Directions are unchanged: from wherever you are to the stop. Walking times and the route preview aren't recalculated (not needed for now).

### Your Guide (31 Dec 2026, from Dad's handoff of 30 Dec 2026, Phase 1)
A premium AI guide for the stop you're at: "Say less. Get more. Go live it." Never a chat bubble, and quiet about being an AI.
- **Ways in** (`YourGuide.jsx`): a dark glass **Your Guide** pill on a stop's map and floating over its arrived screen, and an **Ask Your Unfold Guide** card under While you're here. The floating pill goes when the card or the buttons at the end are on the screen.
- **The sheet** (`GuideSheet.jsx`): half the phone, over the stop. Seven quick buttons (Hungry, Restroom, Quiet moment, Tell me more, Explore nearby, Make this shorter, Something unexpected) and somewhere to type. What's been said is kept per stop until the app's closed (`useGuide.js`).
- **What it knows:** the journey and stop, where you've been, the time there, the time left, the weather if it's been looked up, Home's preferences, your profile's interests, and where you are if it's allowed and within 5 km of the stop.
- **Places are real:** Unfold's own nearby spots and OpenStreetMap's. The AI only picks from that list, and the server drops anything else, and anything closed. Distances and hours come from the source, never from the AI. The ones around every stop are saved in the database ahead of time (`supabase/save-places.mjs`, 1 Jan 2027), up to about 1 km out, or 2.5 km for a kind there's none of. Run it again after publishing new journeys, and every couple of months.
- **Changes** (`guideChanges.js`) are worked out by the app, not the AI: leaving out stops, going to another one next, or adding a place. Each is shown first, with the stops, time and walking before and after and anything that might be closed, and only happens if you say so. The Peak, the start and where you've been can't be left out. It's for this run only.
- **An added place** (`AddedStopPage.jsx`) works like a detour, and is kept with the walk (`walk.added`). It isn't on the Memory page.
- **Without the server** (`guideNotes.js`), or with no questions left, the buttons answer from Unfold's own suggestions. Make this shorter never needs the AI.
- **Premium** is an access code for now, as there are no accounts or payments: 3 free questions a phone, then a code.
- **The server** is `supabase/functions/guide/` (Claude Haiku 5.5) with `database/guide.sql`. `supabase/README.md` has how to put it online. `openingHours.js` there is a copy of the app's, and a test checks they match.

**The Detours page:** ← and Skip → at the top, then each detour shows a photo, what it is, the time it adds and TAKE THIS DETOUR. Detours already taken are greyed out. Then CONTINUE and End Journey.

**Progress** is saved at every step, so a journey can be resumed after closing the app. It includes the trail of screens behind you, for ←.
- Skipped stops aren't tracked yet: the Memory page's timeline and the stop count on your profile still include them.

### Memory page (`MemoryPage.jsx`), at the end
- "You made it." Then the day as a short story, with a line that changes depending on which detours you took.
- Then a **timeline** of every stop, with detours branching off. Skipped detours are greyed out.
- Offers the survey and, without a profile, offers to make one.
- It can be revisited later from See Your Journey (View Memory).

### Survey (`SurveyPage.jsx`)
- Name (skipped when there's a profile), then three questions, one at a time:
  1. What stood out most to you today?
  2. Would you want to do another journey like this? (Yes, Maybe or No)
  3. If this journey had cost $5 (¥500), would you have bought it instead of planning the day yourself? Why or why not?
- FINISH SURVEY sends the answers, plus which detours were taken, to the Google Sheet.

### My Journeys (`MyJourneysPage.jsx`, redone 18 Dec 2026)
After the My Journeys part of the dad's Home, Find & My Journeys handoff, with the developer's changes, which win where the two differ. White all through, where the handoff's mockups are cream. Four tabs under the Fuji header. It opens on Current if a journey's under way, and on Saved if not, then stays on the tab you were on.
- **Saved:** each journey as a large photo card, fading gradually to white behind its words, with a **white bookmark** (tap it to unsave; a trip keeps its journeys either way) and an orange **Add to Trip**, which asks which trip, then which day, with New Trip and New Day as choices. A note then says where it went, with See Trip, for 5 seconds. With no trips yet, it goes straight to a new one.
- **Current:** the journey under way, with how many stops are done and **Resume Journey**.
- **My Trips:** a card for each trip, the newest first: its title, how many days and journeys, and its journeys' photos in a row, each with its day, that scrolls left and right: with a finger, or on a computer by dragging it with the mouse (`useMouseScroll.js`). Its **…** has Edit Trip and Delete Trip (which asks first). **+ New Trip** is at the top right, under the tabs.
- **Completed:** the journeys you've finished, the latest first, with a green tick. Tapping anywhere on a card, or its **Start Again**, goes to Get Ready, to do it again from the start (**Resume** if it's already under way). Without a profile, there's a "save this to a profile" card instead.

#### A trip (`TripPage.jsx`)
To look at, not change: its days and their journeys, each opening its page. **Edit**, at the top right, opens Trip Planner.

#### Trip Planner (`TripPlannerPage.jsx`, `trips.js`)
- **The title**, then a card for each day: "Day 1", its name, its journeys, and **+ Add Journey**. **+ Add Day** is under the last one, and **Save and Exit** is always along the bottom.
- **Left blank**, a trip is "Untitled Trip", then "Untitled Trip 2" and so on, and a day "Untitled Day", "Untitled Day 2". A trip keeps its number; the days' are worked out again as they're named and moved.
- **A day's …** has Edit Title, Move and Delete Day (which asks first if there are journeys on it). **A journey's …** has Move and Remove.
- **Move** (`useDragToMove.js`): all the days, or all the journeys, shake a little, like the apps on an iPhone, and can be dragged into place until **Done Moving**. Days shrink to small cards for it. A journey can go to another day, and the page scrolls when you drag near its top or bottom. The arrow keys move them too. Without the shake if the phone's set to reduce motion.
- **Add a Journey** (`AddJourneyPage.jsx`) is its own page, with two tabs: **Saved Journeys** and **Search** (the same search as Home's). Pick one or more, then + Add Journey. A journey can only be on the same day once.
- **Nothing's kept until it's saved.** Leaving with changes, by ← or the navbar, asks "Save your trip?".
- Trips are on the device, with or without a profile. Deleting the profile deletes them.
- Not in it, from the handoff: dates, and each day's total time.

### Profile
- Name, and Edit Profile, where you can rename or delete the profile.
- **Your Journey Stats:** journeys completed, stops visited (with detours), cities visited (from `city`) and countries.
- **My Interests:** Outdoors, Local culture, Photography, Food, Cycling, Trains, Fishing.
- **My Preferences:** Dietary, Accessibility, Travel pace, History.
- **Account & Plan:** a placeholder that can't be opened yet.
- **Settings** (the cog):
  - **Units**, metric or imperial, used for every distance and temperature (`units.js`, `UnitsContext`). Distances and heights written into a journey's own words on the Details tab and Get Ready (Before You Go and the best time to go: "about 1 km from the start", "1,000 metres up") are found and changed as they're shown (`measureText.js`, 10 Dec 2026), so they can be written in either. Narration is left as written.
  - **Appearance**, light or dark. It shows as soon as it's tapped, and is kept on the device, with or without a profile (`theme.js`, key `unfold.theme`). Every colour is a token in `index.css` with a dark value under `:root[data-theme='dark']`. The illustrations on white get a night filter, and the Google maps go dark too.
  - **Experimental Journeys** (8 Dec 2026), off or on, kept on the device (key `unfold.experimental`). A journey with `experimental: true` (for now the four Cumberland walks, whose stops still lean on old maps and the town sign for photos) is left out of Home and Search unless it's on. One you've already saved, started or finished still shows in My Journeys and on Profile. Turning it on or off starts Home's feed from the top again.
  - **Version**, the build time, to check whether a phone has the latest version.
  - Changes ask "Save your changes?" before leaving.
- A **profile is only a name** stored on the device. There's no account or password.

---

## 7. Feature history (roughly in order)

1. **The original prototype:** a quiz (7 questions), See Journey, the departure phase, narration, the survey linked to Google Sheets, experimental profile features, light/dark mode, the origami logo, the PWA set-up and iPhone status-bar fixes.
2. **Maps:** embedded Google Maps, then the Open in Google Maps button, then the live map with the Routes API.
3. **More journeys:** 20 "dummy" AI journeys in Kanto and Minnesota, later fleshed out with checked history and real photos.
4. **The redesign** (`unfold-redesign`, following AI-generated mockups):
   - the four-tab navbar and the full-screen swipe feed;
   - Find My Journey (mood, companion, details, preferences, matches);
   - redesigned My Journeys and Profile;
   - a compass direction beam on the live map;
   - nearby spots as cards with directions (first on Waseda, Miami and Nassau, then on every journey with nearby spots).
5. **The dad's feedback** after walking an AI journey (meeting on 2026-11-07). These were piloted on Waseda, then rolled out:
   - the **route preview** before starting (stops, distances, time, effort, map);
   - **longer narration that tells one connected story**, with subheadings and Can You Find It? boxes;
   - **discoveries along the way** (nearby spots and detours, with the time they add).
6. **Weather:** Get Ready, Weather & Best Time to Go, and Units in Settings. "Like" was renamed "Saved".
7. **Before You Go** (from the dad's handoff), on every journey.
8. **The Cumberland test** (newest):
   - The dad's handoff asked whether AI could build honest journeys for a small town: Cumberland, Wisconsin, "the Island City".
   - Only **4 of the 8 possible categories** were viable: History, Culture, Scenic and Nature. The rest were marked Not Viable rather than padded out.
   - A written report is in a Claude Doc: *Cumberland AI Journey Test*, https://claude.ai/artifact/E2pHDxUhTm7STNUGnuEXUZ
   - Five hero and stop photos were swapped for ones the developer found by web search (church, cemetery, library, autumn pond, lake sunset). Their licences aren't confirmed yet; they're listed in the README.
9. **The stop weather forecast button** on every directions screen (tried on Waseda first, then rolled out to all journeys).
10. **The new tabbed journey page** (25 Nov 2026), after a mockup, piloted on Waseda and then rolled out to all 29 journeys: back and save on the photo, Overview / Route / Details tabs, and Why It's Cool. Journey titles switched to Times New Roman.
11. **Journey Engine V2** (26 Nov 2026), from the developer's V2 handoff (33 test journeys across Broward County, Duluth, Tokyo, Japan, 11 flagship destinations, the Bahamas, Castaway Cay and Eden Prairie). Started with one gold-standard journey, *The Carriage Road at Dusk*, then the rest group by group: Minnesota done (three Duluth journeys for couples and one Eden Prairie family day), Japan done (Ōhara, Nara, Miyajima, Kanazawa), the Bahamas and Castaway Cay done (Grand Bahama, Harbour Island, Castaway Cay), Broward County done (five journeys, five candidates rejected), and the 11 flagships done (Bora Bora, Mont-Saint-Michel, Florence, Chefchaouen, New York, San Francisco, La Jolla, Banff, Varanasi, Chiang Mai, Cape Town). All groups are made: 28 journeys, with 5 of the 33 test slots rejected. Built with it: the photo treatment pipeline (`main-app/photo-originals/`, `npm run photos`): untouched originals, a base look plus six mood recipes (starting values, to be approved), a manifest of every photo's source, licence, treatment and automatic quality check, and treated copies for the app. The developer approved Google Routes API use and photo downloads for this. The evaluation report (27 Nov 2026) is a Claude Doc, *Journey Engine V2 Evaluation Report*: https://claude.ai/artifact/CXo7TVTup9nKmHfqRgrQpr. It finds 28 of 33 made and 5 rejected, self-check scores 82 to 92, and three gaps before release: no independent review, nearby discoveries researched for only 1 journey, and no generator in code yet.
12. **No greeting heading on the first stop** (4 Dec 2026), at the dad's suggestion: the short lead line that opened 35 journeys' first-stop narration ("You're in Kamakura.", "You've made it.", "Welcome to Purgatory!", in the large, bold lead style) is gone, so they open with their first subheading. Longer leads that carry part of the story ("Take a good look at the lake…") stay, as does the peak's "You made it. This is what the day was building toward."
13. **The typography system and the route cards** (10 Dec 2026), from the developer's typography handoff and Route tab mockup: Libre Baskerville, Inter and Montserrat app-wide with shared type styles and the handoff's text colours; landscape route photos, stage labels and the card colour palette on the Route tab; and the rounded sheet over the photo on the journey's page and every stop.
14. **The Thread** (10 Dec 2026): the narration of four journeys split so each stop stands on its own, with what ties the stops together in a last section shown only in the standard order, ready for letting anyone change a journey's steps (the feature itself is still to come; the developer is making a mockup).
15. **The new Get Ready** (10 Dec 2026), for every journey: one weather box (the temperature beside the summary, sunrise and sunset, and an Hourly weather fold, the same on the Details tab and the directions screens), Hours & closures and Transportation & parking folds, PREVIEW ROUTE (a full-screen map) and, on the four Thread journeys, EDIT JOURNEY (coming soon). The Details sections renamed, and the four journeys' hours and parking researched and rewritten. Later the same day: Get Ready's Hours & closures made live (today's hours and an Open / Closing soon / Closed label), and its Transportation & parking made a short summary (best parking, transit and prices, 100 words at most).
16. **Live opening hours and Important restrictions** (10 Dec 2026): a hidden hours chart for each of the four Thread journeys (`openingHours.js`), so Get Ready shows just today's hours with Open / Closing soon / Closed labels; Important restrictions back on the Details tab as its own list; the Details weather's hourly strip always open.
17. **Choose Next Stop** (11 Dec 2026): "Next stop: …" under every stop's CONTINUE, and on the four Thread journeys, CHOOSE NEXT STOP to go to any stop next (the nearest one left recommended once off the order, the Thread left out from then on), reset when the journey's finished or ended. "Closing very soon" taken off Get Ready's hours the same day.
18. **The Thread, hours and transport on every journey** (11–12 Dec 2026, the developer's request): the other 53 journeys (all but the four experimental Cumberland walks) brought into line with the first four: the Thread in each stop's narration (the peak's "You made it." now opens its Thread paragraph), `editable: true`, a `timeZone` and `openingHours` chart for live hours on Get Ready, a short `transport` summary (parking first in the US, transit first elsewhere, 100 words at most, prices only where they could be checked, otherwise "Rates posted" or "Fare posted"), Hours & closures cut to hours only, with the rules moved to Important restrictions, and every journey marked checked December 2026. Hours were researched from official pages where they could be found, and listings otherwise; where sources disagreed, the chart says `unknown` ("Check hours") and a code comment says why. Florida state parks open "8 AM to sunset", which the chart can't say, so their charts round sunset down month by month.
19. **While you're here** (14 Dec 2026): a card under each stop's suggested time with things to do, a way to make a memory, food and drink nearby, and restrooms, written for the kind of journey it is, on 302 stops across all 61 journeys.
20. **Home's preferences and the Atlas tab** (18 Dec 2026), from the dad's handoff and the developer's changes to it: Nearby and Discover, a place and how far to look, Mood, Who's going and Refine, all on a page opened from the feed, changing its order. Find My Journey left the app, and its tab became Atlas, coming soon.
21. **My Journeys in tabs, and trips** (18 Dec 2026), from the same handoff and the developer's changes to it: Saved, Current, My Trips and Completed, with Trip Planner to put journeys into the days of a trip.
22. **The Atlas** (18 Dec 2026, the developer's request): a map of the world with every journey, View Route beside the one you tap, and a panel about it with Unfold This Journey.
23. **While you're here, redone** (20 Dec 2026), from Dad's handoff: one Unfold Suggestion on each stop, View Suggestions with categories that open, and Photo Op Spots with directions to the exact place to stand. In the Shadow of Fuji first, then, once the developer had looked at it, every other journey but the four experimental Cumberland ones.
24. **The master handoff, and three winter journeys** (21 Dec 2026): Dad’s Journey Generator handoff, kept as `JOURNEY_GENERATOR.md`, is followed from now on for making and changing journeys. The first three made to it are family days out around Minneapolis and St. Paul in winter, for Dad to try.
25. **Daigo** (21 Dec 2026): *White Thread from a Bag*, Fukuroda Falls by train. Written in one session, then given its photos, map spots, distances and suggestions in the next. A leg by bus now says “by bus” (`vehicle: 'bus'` on the stop, `wayTo` in `journeyTimes.js`), not “by train”.
26. **A Forest Filled with Light, and events** (22 Dec 2026): Dad’s own journey, from a file he sent, around the Arboretum’s Northern Lights. It brought event dates (it goes by itself when it’s over), Events only in Refine, and stops found by a place’s own signs and map.
27. **Unfold Studio, remade** (24 Dec 2026), from Dad’s Architecture handoff and the developer’s wish to make journeys faster: every part of a journey is a block that can be changed, with photo editing, the app’s own screens beside it, checks, undo, history, and a button that puts it in the app (§9 and `STUDIO_PLAN.md`).
28. **Aizuwakamatsu** (26 Dec 2026): *The Castle the Town Kept*, on foot from the station to the castle. The first journey made with the Studio’s Write with AI request, and the first in `studioJourneys/`: change it in the Studio, not in its file. New ones from the Studio come first in the list, so it’s the first on Home for now.
29. **Your Guide** (31 Dec 2026), from Dad's handoff: the premium AI guide at every stop, with real places nearby, and changes to the journey that are shown before they're made (Phase 1).
30. **My Atlas** (1 Jan 2027), from Dad's proposal: a second tab on the Atlas for the countries, cities and places you've been (Phase 1 of 4).

---

## 8. Open items and decisions on hold

- **Your Guide, on seven journeys** (2 Jan 2027, the developer's call): it's in the live app on the ones in Aizuwakamatsu, Hakone, Kamakura, Nikko, Odawara, Yanaka and Yokohama (`GUIDE_JOURNEYS` in `config.js`), as the places around their stops are saved (not yet Tsuruga Castle's and Rinkaku Tea House's, in Aizuwakamatsu, so the guide may not find anywhere nearby there). The other journeys' 315 stops are left for now: the free search blocked this connection for asking too much, so `supabase/save-places.mjs` goes slowly and stops when told. Still to try on a real phone, with location on and a keyboard up.
- **Your Guide, to decide:** its price, how many free questions, and Local Voices and the live companion (the handoff's Phases 2 and 3, not started). The microphone is part of those.
- **The Cumberland walks' Hours & closures** (left out of the 12 Dec 2026 rollout, the developer's call): they still have the old lists, with rules mixed in among the hours, no hours chart, no Thread and no short transport summary.
- **Hours worth confirming** (12 Dec 2026): many charts say `unknown` where sources disagreed or nothing official was found (small museums, restaurants, the Bahamas and Morocco); each has a code comment saying why. The Lake Louise shuttle fare, the New York subway fare and several parking rates say "Fare posted" or "Rates posted" for the same reason.
- **The winter family journeys, before anyone goes** (21 Dec 2026): nobody has walked them.
  - *Halfway to the North Pole*: this winter’s tubing dates weren’t posted, so call the Trailhead first. Both hills need snow. Parking for the 45th parallel marker and the pay lot’s price need checking there.
  - *Big Trains, Little Trains*: Saturdays only, to February 27, 2027, and simplest from January 2. Mickey’s hours need a call. Night Trains has only a photo of the museum’s front door: one of the layouts, from Dad, would be better.
  - *From Polar Bears to Palm Trees*: the Sunken Garden is closed January 4 to 8, 2027.
- **White Thread from a Bag, before anyone goes** (21 Dec 2026): nobody has walked it. Only three buses a day go to the falls and three come back, the last at 3:30 PM, with different times from the end of December to January 3. See on the day whether the poem and the haiku box are at the station. A photo of the inside of the tunnel would be better than the one of its end.
- **The Castle the Town Kept, before anyone goes** (26 Dec 2026): nobody has walked it. Two photos are stand-ins: the castle’s moat for the Kokamachi Gate Ruins, and the temple’s gate for the tower at Amidaji. The developer may take real ones on their trip there. Amidaji’s hours weren’t found, and neither photo spot has an exact place to stand yet, so they show no map.
- **Where the master handoff and the app differ** (21 Dec 2026, to decide; also at the top of `JOURNEY_GENERATOR.md`): it calls the top level Exceptional Journey where the app says Standout Journey, allows three to five stops where the app always has five, and won’t publish a photo with unknown rights, while five Cumberland photos are still waiting.
- **A Forest Filled with Light** (22 Dec 2026): nobody has walked it, and none of its photos are of this year’s show. Real ones from Dad, or from the Arboretum with its permission, would be better. After January 3, 2027 it hides itself. If there’s a show next winter, check everything again and give it new dates.
- **In Dad’s file for it, but not in the app** (22 Dec 2026, to decide): free or premium journeys, picking a visit date and a ticket time and working the other times out from it, live tickets and closures, daily rechecks, filtering by age, keeping a photo and an answer with the memory, and stopping the peak from being skipped.
- **Dated hours to tidy:** Daigo’s light-up and its Godzilla suggestion (`fukuroda-tunnel-light`), after January 31, 2027; the three winter journeys’ 2026–27 dates, once the season’s over, and the Hakone Ropeway's maintenance closures (to 24 Dec 2026, and 12 Jan–26 Feb 2027) are in Up the Mountain's Hours & closures text on the Details tab; take them out once they've passed.
- **The Cumberland walks are experimental** (8 Dec 2026): hidden unless Experimental Journeys is on in Settings. Several of their stops use old maps or the town sign as photos, no other freely licensed Cumberland photos could be found online, and five of their photos' licences are unconfirmed. New photos from someone there (the dad, say) of the lake shores and downtown would fix both; then `experimental: true` can come off each.
- **An unfinished request:** the developer's last photo-swap message was cut off at "for the…", so one more photo change may be wanted.
- **Unused files:** `cumberland/library.jpg` and `cumberland/rectory-and-church.jpg` are no longer used and could be deleted (ask first).
- **Possible clean-up:** the Scenic and Nature Cumberland journeys repeat some facts.
- **Activity recap on the Memory page** (real time taken, distance walked) is **on hold**. The agreed approach, for when it comes back:
  - timestamps at BEGIN, at each I'M HERE and at FINISH, counting only gaps under about 3 hours;
  - distance from the leg data plus the detours taken;
  - no step count.
- **Why It's Cool lines** (`whyCool`) were written by Claude from each journey's description and narration; worth a read-through. They can be changed in Unfold Studio since 24 Dec 2026.
- **Stop summaries** (`summary`, 9 Dec 2026) were written by Claude from each stop’s narration and photo, one short sentence for each of the 305 stops; worth a read-through. They can be changed in Unfold Studio since 24 Dec 2026.
- **Experience levels are a first pass** (27 Nov 2026), by Claude, judged on how exceptional each place and its highlight are: 12 Standout Journeys (Banff, Bora Bora, Mont-Saint-Michel, Florence, Chefchaouen, Varanasi, Miyajima, Nara, Nikko, Kanazawa, Fujiyoshida, Hakone), 21 Rich Experiences, 21 Local Discoveries and 7 Simple Escapes (counting the four Miami family journeys added on 28 Nov 2026) (Hollywood Beach, Minnehaha Falls, Seven Bridges to the Ridge, Grand Marais, and Chichibu and two of the Cumberland walks). Each is one line, `experienceLevel`, in the journey's file; worth the developer's review. A journey without one (from Unfold Studio, say) shows Rich Experience.
- **Trips are new, and only tried on a computer** (18 Dec 2026): dragging with Move needs a go on a real phone.
- **The Atlas is only tried on a computer** (18 Dec 2026), with a phone's size and pretend touches: moving and pinching the map needs a go on a real phone.
- **No journey is under an hour** (18 Dec 2026), so Under 1 hr in Refine puts the shortest, the 2-hour ones, first.
- **An Accessibility filter** is in the handoff's Refine, but no journey has anything recorded about it yet, so it was left out.
- **While you're here, still to check on the spot** (20 Dec 2026): the suggestions come from official pages, Wikipedia, local guides and OpenStreetMap, and nobody has tried them where they are. Restaurants, hours and prices go out of date first. Cumberland's old tips are still from general knowledge. Where sources disagreed, the suggestion leaves the detail out or says to check:
  - the Miccosukee village's open days (its own pages say both Thursday to Sunday and Wednesday to Sunday);
  - the Lucayan National Park's hours (the Bahamas National Trust only lists weekends);
  - the fee for Chefchaouen's kasbah (10 to 60 dirhams).
- **More dated details to tidy** (corrected on 20 Dec 2026, from the official notices):
  - Hakone: the shrine closes the area around the lake torii from the evening of 28 Dec 2026 to 10 Feb 2027 (hakonejinja.or.jp). After that, take it out of Before You Go and the Good to Know suggestion at the shrine. The stop's story only says it can be closed around New Year, so it can stay.
  - San Francisco: a cable car ride goes from $9 to $12 on 4 Jan 2027, and the $18 Cable Car Plus pass replaces the visitor passports, which work until 31 Jan 2027 (sfmta.com). After that, take the old price and the passports out of `transport`, Before You Go and the suggestion at the turntable.
  - Mont-Saint-Michel: nobody's allowed onto Tombelaine until its only path up has been made safe (Genêts' order 2024/31). Walks still go out to see it. If it reopens, change the stop's story, its White specks suggestion and Important restrictions.
- **Sorting the journeys into Refresh, Rebuild and Retire** is in the same handoff, and not started (the developer's call, 20 Dec 2026).
- **Lake Kawaguchi's story was rewritten** (20 Dec 2026, the developer's choice over moving the stop). It had Fuji across the water, but from this shore Fuji is behind you, beyond the town. Now it's the pilgrims who washed here, and Tatami-iwa, the end of a lava flow from Fuji, by the pin. Its photo is now one taken there; the old one (`lake-kawaguchi.jpg`, the north shore's view) is still in the folder, not used. Worth checking in person: whether Fuji can be seen over the buildings from here.
- **Later:** a better narration voice (may cost money), bookable experiences, and pricing (free or $5). The survey asks about the $5. The rest of **My Atlas** (§6), and maybe other profiles' atlases.
- **Scrapped** (27 Nov 2026): journeys for Rice Lake, Wisconsin, and redoing Cumberland as one journey per group (solo, couple, family, friends). The four Cumberland journeys by theme stay.
- **Before any public launch:**
  - clear the photo licences (web-found photos are fine for testing);
  - show the Commons credits in the app;
  - lock the Maps key to the site and cap the quotas;
  - get a proper Map ID for the live map.
- **Some file-header comments are out of date.** For example, `testJourney.js` says AI journeys lack exact spots. Every journey has exact spots now.

---

## 9. Unfold Studio (`studio/`)

A separate desktop app for the team to make and edit journeys without touching code. Remade on 24 Dec 2026 from Dad's *Unfold Studio: Architecture handoff* (23 Dec 2026). **`STUDIO_PLAN.md` says what's done, what isn't and what needs deciding.**

**How it's put together:**
- **The format** (`main-app/src/journeyFormat.js`): `toData` turns a journey into plain data and `fromData` turns it back. Every one comes back exactly the same. When a journey gets a new field, add it here if it isn't plain text, and to its block.
- **The blocks** (`studio/src/blocks/registry.js`): the one list of everything a journey's made of, with its name, its fields and which of the app's screens shows it. To add a kind, add it here and write its fields in `JourneyBlocks.jsx` or `StopBlocks.jsx`.
- **The checks** (`studio/src/model/checks.js`): each rule has an id and is a blocker, a warning or a note. A blocker stops a journey going in the app.
- **The phone** (`studio/src/preview/`): the app's own screens in a frame of their own, given the draft. It doesn't touch the app's saved things, and has no live maps, as those count towards the allowance.
- **Saving** (`studio/src/store/`): `journeys.js` and `pictures.js` use whichever there is. Without a database, drafts, versions and pictures are in the browser (`keptHere.js`, IndexedDB). With one (since 29 Dec 2026), they're shared (`keptOnline.js`), and there's a login (`login.js`). `database.js` has every request it makes.
- **The database** (`database/setup.sql`, for Supabase): the tables, who can see and change what, and the functions every change goes through. Journeys are `json`, not `jsonb`, which would shuffle the opening hours. Photos made for published journeys are `photos/<journey>/<name>.jpg` in a journey's data, and `photoAddress` in the app's `journeySource.js` turns that into an address.
- **Into the app** with a database is *Publish it* (`publish.js`). Without one it's `studio/saveToApp.js`, a part of the Studio's local server, which writes `main-app/src/studioJourneys/<id>.js` and its photos in `assets/studio/<id>/`. `studioJourneys.js` puts them in `ALL_JOURNEYS`, in place of one with the same id, or first if it's new.
- **Write with AI** (`studio/src/model/aiPrompt.js`) puts `JOURNEY_GENERATOR.md`, what's wanted and the format into words to paste in an AI chat. `incoming.js` reads the answer. Since 2 Jan 2027 it asks for the photos too, in a zip file, each named for where it goes ("4-peak-tsuruga-castle.jpg"). You add that folder or zip file below the answer (`library/PhotoFolder.jsx`), `matchPhotos.js` works out which is which, and any that's missing has a link to its page, as not every chat can download pictures or make files. What the AI says about a photo is only its word, so each has a warning (PHOTO-BY-AI) until someone's approved it.
- **Your Guide's page** (`studio/src/guide/GuidePage.jsx`, at `#/guide`, 31 Dec 2026), from the top of the Library when there's a database: turns the app's AI guide on or off, sets its limits, makes and switches off access codes (a code is only shown once), and shows the last 30 days: what was asked for by button, never the words, and about what it cost. It needs `database/guide.sql`, and says so without it. The cost is worked out in `studio/src/model/guide.js` from Claude Haiku 5.5's prices, so change them there if the guide changes model.
- **Notes for Your Guide** is a block on Matching and settings: a journey's optional `guideNotes`, up to 1,500 characters, which only the guide's server reads. They aren't shown in the app, but anyone could read them once they're published. In the phone, the guide's buttons show and do nothing.
- **The desktop app** (`desktop/`, 31 Dec 2026): an Electron window that opens the Studio that's online, so there's nothing to keep the same in two places, and changes to the Studio need nothing done here. It refuses whatever a page can ask for except copying and full screen: if the Studio ever needs the microphone, say, allow it in `setUpSession` in `desktop/src/main.js`. `.github/workflows/desktop.yml` makes the downloads when `desktop/` changes on `main`.

**Good to know:**
- The Studio's screens say "step" where the code says "stop".
- Work out the ways there (Route and timing, and Getting there) asks Google's Routes API, which is billed past its free allowance, so it only does on a click.
- `npm test` in `studio/` (Node 22 or newer) checks the format, the checks, what comes in from outside, swapping and borrowing steps, writing to the app, the app's journeys from a database, and the database's own rules, in a real Postgres (`standIn.mjs`). `npm run stand-in` starts a pretend database to try things with.
- Statuses are on trust until the database is on. After that only the team can approve, and it's anyone on the team.

---

## 10. Working rules the developer has set (please follow)

1. **The developer commits and pushes themselves.** Never commit or push. When work is done, give the git commands as separate code blocks: `git add -A`, `git commit -m "..."`, `git push`.
2. **Ask for approval before** any paid API use or destructive database change.
3. **When told "just read" or "don't do anything",** only read.
4. **Narration is one connected story:**
   - pick a thread (the theme and recurring people and places) and use callbacks between stops;
   - build toward the journey's name and pay it off at the end;
   - two short sections under subheadings per stop, plus a Can You Find It?;
   - keep it short;
   - check the history against real sources first;
   - no isolated fact lists and no robotic turn-by-turn text.
5. **Every journey needs** its city or municipality (`city`), its state or prefecture and its country (`location`). Look the municipality up rather than guessing.
6. **The redesign follows the mockups' look first.** Handoff features that aren't in the mockups come later. When a mockup and a handoff conflict on something new, ask.
   - Four tabs.
   - Origami-style mood and companion art.
   - Keep the current origami logo.
7. **Pilot new journey features on Waseda (`wasedaTest`) first.** The developer checks it, then asks for a rollout to all journeys.
8. **Point out** missing assets or conflicting references instead of guessing.
9. **Estimate first** (times, routes) and let the developer or their dad correct it. The developer can check the Japan journeys in person; the dad checks the Minnesota ones.
10. **Photo licences** only matter before a public launch. Keep noting unconfirmed sources, but don't block on them.
11. **The developer welcomes questions** when something is unclear.
