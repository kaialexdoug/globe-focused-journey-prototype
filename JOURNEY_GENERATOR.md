# Journey Generator: the rules for making and updating journeys

This is the words of Dad's *Journey Generator — Master Handoff* (v1.0 draft,
18 December 2026, from `Unfold_Master.docx`), kept here so it stays with the
project. On 20 December 2026 the developer asked for it to be followed from
now on, both for new journeys and when changing old ones. If a newer version
of the document arrives, replace everything under the line, and note the
change here.

**Where it and the app don't agree yet** (reported, not changed, as GOV-02
asks):

- **The top level's name.** The document calls it Exceptional Journey. The app
  still says Standout Journey (`experienceLevels.js`).
- **How many stops.** The document allows three to five, with parts of the
  story sharing a stop. The app always has five, one for each part
  (`journeyOrder.js`).
- **Photo rights.** The document says a photo with unknown rights stops a
  journey being published. The earlier agreement was to sort out licences
  before a public launch, and five Cumberland photos are still waiting (see
  README.md). Every photo on a new journey has a known licence.

---

## Journey Generator — Master Handoff
Living product specification • Kai + Claude • 18 December 2026 • v1.0 draft

### Purpose
Create journeys worth living, not lists of attractions. The engine discovers authentic experiences, chooses a compelling emotional progression, validates the route, and generates useful content and visual assets that fit the existing Unfold app. A modest local escape can be excellent without pretending to be exceptional.

### How to use this document
- **GOV-01 · Living rules.** Stable IDs identify individual rules. Edit, comment on or replace a rule without renumbering unrelated rules. Keep a versioned prompt/configuration, schema and regression fixtures; log rule changes and record who approved them.
- **GOV-02 · Status.** Requirements reflect the discussion and recovered handoffs. “Proposed” denotes a new implementation default; “Open” denotes an unresolved product decision. Kai should inspect the current repository before coding and report conflicts rather than rewrite working flows.

### Generation sequence
01 Discover and qualify → 02 Match mood, party and context → 03 Assign intent and quality → 04 Construct emotional arc and route → 05 Write content → 06 Select hero and stop imagery → 07 Generate suggestions and photo spots → 08 Verify and publish → 09 Rank and refresh the catalog.

### Document map
02 Discovery & coverage  •  03 Qualification & expectations  •  04 Arc, route & adaptability  •  05 Voice & image standards  •  06 Suggestion Engine  •  07 Photo Op Spot  •  08 Events & entitlements  •  09 Data, app & feed  •  10 Migration, tests & revision log  •  11–12 Screen references

### Non-negotiable
No invented locations, coordinates, access conditions, transit timings, history or destination images. Never add a weak stop to satisfy a template. The published experience must match the promise. Preserve the current app design and active journey progress.

## Discovery & coverage
Find the experience first. Do not begin by mechanically filling five stops or generating attractive prose.
- **DISC-01 · Research.** Gather candidate places and distinctive experiences from credible sources: official tourism, venues, parks, municipalities, maps and transit providers. Use local editorial sources to uncover ideas; verify important claims against authoritative information. Keep source links and checked-at timestamps.
- **DISC-02 · Qualification.** Assess whether a place or activity is actually interesting, distinctive, publicly accessible, safe, feasible and worthwhile. Identify the strongest potential moment, surrounding experiences, constraints and alternatives before composing a route. Do not substitute popularity for quality.
- **DISC-03 · Coverage tiers.** Tier 1: major global cities and recognized destinations. Tier 2: regional cities, national parks and vacation destinations. Tier 3: suburbs, smaller communities and everyday exploration. Tier 4: on-demand coverage of less-visited places. These are geographic supply tiers, not expectation or quality labels.
- **DISC-04 · Launch breadth.** Aim for at least one quality journey in major world cities and US metros, multiple in larger markets, and useful everyday local coverage. Prioritize the US, Japan, Europe and active markets. Breadth must not override the publication gate; mark gaps instead of filling them with weak journeys.
- **DISC-05 · Variety.** Support walkable neighborhoods, scenic drives, rail journeys, gardens and estates, nature, cultural immersion, food-led outings, event-centered experiences, and multi-modal journeys. Avoid producing near-identical routes with superficial mood or title changes.
- **DISC-06 · Catalog deduplication.** Compare location, core experience/peak, ordered stops and audience. Keep variants only if they create genuinely different experiences. Reuse validated location records where appropriate.
- **DISC-07 · On demand.** Use the same validation and quality gates for requested journeys as for pre-generated catalog content. Do not silently turn an empty search into a generated journey. Explicit generation and premium access policy remain subject to approval.

### Output of discovery stage
Candidate places and experiences; sources; eligibility and access facts; possible peaks; geographic coverage tier; candidate experience formats; duplicates; unresolved facts and rejection reasons.

## Qualification & expectations
Mood, audience, pace, geography and the expectation gauge answer different questions. Do not collapse them into one score.
- **MATCH-01 · Mood qualification.** Allowed moods: Peaceful, Adventurous, Romantic, Curious, Playful and Cultural. Assign a primary and evidence-backed secondary moods from actual experiences, not keyword decoration. Reject a mood when the route does not deliver it.
- **MATCH-02 · Party qualification.** Solo, couple, family and friends. Consider age-appropriate activities, stamina, stairs, bathrooms, safety and practical needs. A family variant should be meaningfully suitable, not merely rewritten with the word “kids.”
- **MATCH-03 · Refinement.** Normalize destination, chosen date/season, duration, pace, transport, accessibility and group. Hard constraints precede preferences. Unknown access/date feasibility is not a confirmed match; surface uncertainty. Only assign facets supported by the completed journey.

### Expectation Gauge — four distinct promises
- **EXP-01 · Simple Escape.** A pleasant, worthwhile break. Relaxation and ease can be the point; no artificial spectacle required.
- **EXP-02 · Local Discovery.** An interesting or unexpected experience the traveler might otherwise overlook.
- **EXP-03 · Rich Experience.** A distinctive, rewarding experience with meaningful discoveries and a strong payoff.
- **EXP-04 · Exceptional Journey.** Genuinely remarkable and potentially worth traveling specifically to experience. Replaces the current Standout Journey label for the test. Reserve it for a defensible, memorable payoff; disclose critical conditions such as mountain visibility.
- **QUAL-01 · Quality versus intent.** Judge each candidate against its own promise, distinctiveness, arc, practical feasibility, storytelling, imagery and suggestions. An excellent Simple Escape is not an inferior journey. Do not inflate the expectation label just because a destination is famous.
- **QUAL-02 · Peak qualification.** Identify why the experience is worth the journey and whether the peak is dependable, accessible and proportionate to the effort. A quiet moment can be a legitimate payoff. Reject weak or misleading candidates; weather/season-dependent peaks require honest caveats.

## Emotional arc & real-world routing
Use emotional stages as a storytelling structure, not a quota of physical destinations.
- **ARC-01 · Canonical arc.** Departure → Discovery → Build → Peak → Afterglow; optional Memory Token. Departure starts the experience, Discovery introduces the place, Build develops anticipation, Peak is the central payoff, Afterglow offers space to absorb it. The memory token is optional and meaningful.
- **ARC-02 · Flexible length (proposed).** Choose the number of actual stops based on experience quality; combine emotional stages at one venue when sensible. Three-stop and five-stop routes can both work. Whether a single peak-only journey can publish, and how that appears in the app, is OPEN; do not hard-code a new minimum or remove protected departure semantics until approved.
- **ARC-03 · Route.** Order stops with credible travel and dwell times, no avoidable backtracking and no filler. Verify hours, booking needs, costs, seasonal access, parking and available modes. Support walking, driving, rail, bus, ferry and rideshare by leg. Include total walking distance, effort, stairs, terrain and route map before starting.
- **ARC-04 · On-site routing.** Detect multiple stops inside one property (gardens, zoos, museums, temples, estates). Use verified pedestrian pathways; otherwise official venue maps and landmark-based instructions. Do not assume public road routing works inside a venue.
- **ARC-05 · Start.** Show travel to departure separately from the journey itself. Keep I’m here and Get directions. Preserve actual journey title on Get Ready. Route preview discloses practical logistics without unnecessarily spoiling the emotional peak.
- **ARC-06 · Adaptation.** Departure fixed first at its original location; peak cannot be removed, may move only if feasible with impact warning. Swap Discovery/Build/Afterglow only with meaningful replacements. Support user locks and preview impact before applying. Keep stage summaries independently coherent. Skip/shortcut and transport alternatives respect safety and progress; live adaptation is later premium.
- **ARC-07 · Conditions.** Get Ready covers weather, closures, transportation, parking, preparation and cost. Store timestamps and distinguish seasonal guidance from live conditions. Do not promise an opening or timing that was not checked.

## Content voice & hero imagery
Editorial, cinematic and grounded. Every image and sentence should set an honest expectation for the real experience.
- **COPY-01 · Titles and descriptions.** Use evocative but concrete titles, a concise summary grounded in the actual experience, and specific language. Avoid generic “hidden gem,” “breathtaking,” travel-brochure superlatives, chatbot filler and invented local knowledge.
- **COPY-02 · Page contract.** Overview: Why It’s Cool, The Significance, The Feeling, Expectations. Route: ordered emotional stages, photographs, modes and times. Details: season, best time, preparation and logistics. Get Ready: current/known conditions and practical checks. Step: arrival, stage, title, story, suggested time, While You’re Here, Continue. Completion: reflection/Memory Journal.
- **COPY-03 · Narrative.** Make each stop specific and independently useful. Explain why it matters; build curiosity and payoff without overwriting. Practical directions must be brief, accurate and direct. Avoid instructing people to feel a particular emotion.

### Hero asset rules
- **IMG-01 · Authenticity.** Use commercially usable real destination photography or verified source imagery; never invent a landscape, architecture, access or viewpoint as though real. Track attribution, source, license and usage restrictions. Unknown rights block publication.
- **IMG-02 · Selection.** Pick the strongest truthful visual anywhere on the actual journey, not automatically the peak. It should make someone want to experience the route; show a distinctive subject, depth, clean focal point, credible atmosphere and editorial composition.
- **IMG-03 · Template.** Use the fixed Unfold hero template, dominant image and cinematic crop. Keep interface overlays separate; protect readable text and the main subject across mobile crops. Restrained color/contrast edits only; no fabricated scenery, exaggerated effects, intrusive text or generic stock imagery.
- **IMG-04 · Stop imagery.** Each stop image must match its actual location and role. Photo Op reference must show the relevant composition/standing-point view. Use an honest fallback or suppress an asset when unverifiable; never mislabel another destination.
- **IMG-05 · QA.** Check subject/location, crop, resolution, authenticity, emotional fit, rights and misleading seasonal conditions. A weak hero is a reason to improve the asset, not inflate quality or generate fictional evidence.

## While You’re Here — Suggestion Engine
Integrated free launch content, generated alongside each stop rather than bolted on after publication.
- **SUG-01 · Placement.** Below stop story and suggested time, above Continue. Start with one brief Unfold Suggestion personalized to location, mood, group and stage. Expand optional categories; no new tab. Maintain existing app typography, cards, colors and orange actions.
- **SUG-02 · Master category library.** Experience: Look Closer; Hidden Discovery; Cultural Moment / Experience the Culture; Quiet Moment; A Moment Together; Family Mini Mission / For the Little Explorers; Explore a Little More. Photography & memory: Photo Op Spot; Photo Memory; Memory Worth Keeping. Food & rest: Taste Something Local; Take a Break. Practical: Good to Know. Events: Something Happening Here (only when verified and applicable). Display labels can be refined without changing category IDs.
- **SUG-03 · Select, don’t fill.** Prefer two to four worthwhile categories per stop; one or none is fine. A suggestion should answer “what can I do or notice here that I might miss?” Avoid directories, redundant generic tips, or repeated items. Restrooms/accessibility are useful but belong in practical information, not the lead experience.
- **SUG-04 · Evidence gate.** Require relevance to location/party/mood/stage, a specific action, credible evidence, safe lawful access, reasonable additional time and cost, and no harm to the arc. Cite sources internally with verification date. Hide unsupported categories and estimates. Avoid static promises that a restaurant is open now.
- **SUG-05 · Free vs live.** Pre-generate and verify suggestions at creation or refresh. Free includes static cultural insights, nearby ideas, basic photo directions and practical notes. Later premium adds dynamic restaurant, event and nearby recommendations, current availability, weather-aware advice and interactive local guide.

### Example: In the Shadow of Fuji — Peak
Unfold Suggestion: Before reaching for your camera, take a moment to notice the town below and how your perspective has changed. Optional: Photo Op Spot (the pagoda composition), Look Closer (the memorial’s meaning), Photo Memory (personal capture), Good to Know (stairs and practical access). Example only; actual facts and assets need verification.

## Photo Op Spot — navigation contract
A great photograph, not just a personal memory. The actual standing point is the destination.
- **PHOTO-01 · Content.** Include spot title, real licensed reference photo, verified latitude/longitude for the safe public standing position, Get Directions, landmark-based final approach, facing direction, what to frame, foreground/background and composition, camera/lens tip, ideal lighting or time, safety/accessibility, additional distance/time when supported, and Resume Journey.
- **PHOTO-02 · Exact coordinates.** Verify photographer position rather than the attraction centroid. Record coordinate source, verification date and access evidence. Confirm the final approach and avoid roadways, private property, unsafe overlooks or restricted areas. Use official maps/landmarks for indoor routes or venues when GPS is unreliable.
- **PHOTO-03 · Navigation flow.** Expand → inspect reference and instructions → Get Directions from current location to standing point → follow final approach → take photo → Resume Journey. Preserve original stage, stop order and progress. Directions/route back remain free; user can skip the detour.
- **PHOTO-04 · Failure paths.** Never invent coordinates, ETA or distance. If exact pin is unverified, omit precise navigation and either label general viewpoint guidance or suppress the spot. If routing fails, show verified landmark guidance without fake timing. If permission is denied, open verified destination in mapping app or offer written approach.
- **PHOTO-05 · Distinction.** Photo Op Spot is about the shot; Photo Memory is about remembering the personal experience. Target one to three genuinely worthwhile spots per journey, not a required quota. Real-time light/weather advice is future premium, basic static photography guidance remains free.

### Example payload (illustrative, not verified navigation)
Chureito Pagoda — designated viewpoint above the pagoda; frame the pagoda in the foreground, city in the middle distance and Fuji beyond; allow breathing room above the mountain; clear morning often preferred. GPS pin, exact approach, live routing and image rights remain unverified in the example. Suppress navigation until validated.

## Event Engine & entitlements
Discover exceptional events selectively, then construct journeys around the event as a timed centerpiece.
- **EVT-01 · Two uses.** Event-centered journeys have a verified event as a timed centerpiece (usually Peak). Existing journeys may offer a relevant verified event as an optional insertion when feasible; validate dates, travel and impact before inserting.
- **EVT-02 · Discovery.** Hybrid proactive and on-demand discovery: official tourism, venue and event calendars/providers. Deduplicate by event identity, time and location. Prioritize distinctive experiences and US, Japan, Europe and active markets rather than generating for every event.
- **EVT-03 · Proposed scheduling windows.** Major international festivals 6–12 months; regional 3–6 months; seasonal 1–3 months; community 2–4 weeks; short notice 1–7 days. Publish only verified schedules. Proposed discovery: major worldwide monthly, regional/seasonal weekly, active markets daily; recheck published upcoming events daily and more often near date.
- **EVT-04 · Validation.** Verify date, local time zone, location, admission, reservation requirements, access and status. Work backward and forward from event timing; confirm opening and transit windows. Monitor cancellation, changes and expiry; remove outdated items from feeds, alert affected plans where supported and preserve revision history.
- **EVT-05 · Feed.** Date-bearing event cards clearly show destination, dates and event status. Nearby and Discover can feature relevant event journeys; no event recommendation when the date or access is incompatible. Avoid presenting expired or tentative events as bookable.

### Entitlement boundary
- **PLAN-01 · Free launch.** Browse/preview journeys, including event previews; pre-generated ordinary suggestions and Photo Op guidance, verified pins and basic navigation. No implication of real-time availability.
- **PLAN-02 · Premium later.** Full event-centered journeys and date-specific/on-demand event discovery; interactive AI guide, live adaptation, restaurant/nearby refreshes, live opening checks and photo lighting/weather intelligence. Explicit on-demand general journey generation entitlement is OPEN; confirm before implementation.

## Data contract, app & feed
Proposed implementation fields; map to the existing repository and preserve compatibility rather than impose an unrelated schema.
- **DATA-01 · Journey.** Stable ID, revision, title, summary, destination/country/timezone, coverage tier, expectation tier, quality rationale, primary/secondary mood, suitable parties and evidence, route format, departure/end coordinates, ordered stage/stop IDs, duration, walking distance, effort, access status, images/rights, source links and verification timestamps, publication status.
- **DATA-02 · Stop and segment.** Stage role(s), visit minutes, place ID/coordinates, narrative, hours/season/closure/cost/access provenance, image rights, suggested arrival. Segment mode, travel estimate, distance, route source, timestamp and unknown flags. Event: start/end, status, venue, admission, time zone, checks and expiry.
- **DATA-03 · Suggestion and photo.** Suggestion ID, journey/stop IDs, category, title, body, mood/party/stage tags, sources, last verified, optional costs/time/distance, access, status. Photo adds image/license, standing lat/lon and verification, final approach, facing, framing, camera, light, safety, navigation/resume targets.
- **FEED-01 · Nearby.** Anchor GPS or selected location. Proposed catchment: about 60 minutes reachable by relevant mode, configurable. Use distance prefilter and route estimate when available; label approximate distance. Rank feasible matches by fit, quality, proximity, freshness and variety.
- **FEED-02 · Discover.** Default outside local catchment; rank by relevance, quality, diversity and freshness, not proximity. Allow selected destination. Hero card shows title, duration, pace, expectation tier, distance/travel time only where relevant; city/region for Discover. Preserve full-width vertical images, pagination and scroll position.
- **FEED-03 · Find / My Journeys.** Dedicated destination/criteria search uses the same catalog matching. Saved, Current and Trip Planner use stable IDs/revisions; saved itineraries reference original routes, preserve stage/progress, warn of timing conflicts and new versions without silently replacing them.
- **DATA-04 · Ownership.** Generator produces validated content and facets. App/backend owns feed ranking, search/filter state, location, routing integration, sessions, entitlement and persistence. Do not expose unverified data as a confirmed match.

## Migration, testing & version control
Implementation order and acceptance criteria for Kai + Claude. Treat suggested defaults as reviewable.
- **SHIP-01 · Baseline.** Inspect repository, schemas, prompts, route providers, existing image storage and UI. Snapshot the existing 57 journeys and original revisions. Add validation/schema in backward-compatible increments; use structured flags for unknown facts.
- **SHIP-02 · Refresh / Rebuild / Retire.** Refresh: keep sound route/arc, improve metadata, content, images and suggestions. Rebuild: repair route, peak, timing, classification or audience. Retire: fails the quality/feasibility bar. Retain historical records and active/saved references. Review in batches before scaling globally.
- **SHIP-03 · First regression fixture.** In the Shadow of Fuji, Fujiyoshida: Shimoyoshida Station → Honcho-dori → Arakura Fuji Sengen Shrine → Chureito Pagoda → Lake Kawaguchi/Oishi Park. Proposed lake extension adds train/bus transfer; duration about 4–5 hours is illustrative. Verify route, durations, hours, access, photo positions and rights before publication. Compare original vs rebuilt against agreed gates.
- **TEST-01 · Pass/fail.** No fabricated facts, routes or photo pins; expectation/mood/group fit; meaningful peak and no filler; realistic totals; proper unknown/fallback behavior; real imagery with rights; empty categories hidden; photo navigation resumes original stage; event timing/expiry works; filter results respect hard constraints; existing routes and saved/active state remain intact.
- **SHIP-04 · Sequencing.** P0: shared schema, research/qualification and validation, route/arc, content and images. P0: suggestion engine and free Photo Op navigation, test Fuji and migrate 57. P1: coverage and feed metadata rollout. Later: event/premium live capabilities, after approval and provider checks.

### Open decisions and change log
OPEN: minimum stops/peak-only format; exact Nearby threshold and duration bands; date/accessibility strictness; general on-demand entitlement; quality scoring thresholds; provider choices and refresh capacity. Proposed implementation fields and event cadence are editable defaults, not locked decisions.
v1.0 • 18 Dec 2026 • Consolidated today’s generator discussion, recovered Home/Find/My Journeys handoff (17 Dec) and While You’re Here v1.1 handoff (18 Dec). Next revision: date / rule ID / before / after / rationale / approver / test result.

## Screen reference — step & suggestions
Previously prepared illustrative mockups from the 18 Dec suggestion handoff. Preserve current Unfold UI; map and photography pin are illustrative, not verified production data.

## Screen reference — Photo Op & directions
Previously prepared illustrative mockups from the 18 Dec suggestion handoff. Preserve current Unfold UI; map and photography pin are illustrative, not verified production data.
