// "Write it with AI": the words to give an AI chat (Claude or ChatGPT, say),
// so its answer is a whole journey in the app's format, made to the Journey
// Generator's rules (JOURNEY_GENERATOR.md, the whole of it). The answer's
// pasted back into the Studio, which checks it over (incoming.js, checks.js)
// and opens it as a draft. Nothing's asked from here, so it costs nothing
// beyond the chat you already have.
//
// Since 2 Jan 2027 it asks for the photos too, in a zip file, each named for
// where it goes (matchPhotos.js). Not every chat can download pictures or make
// files, so the answer also says which page each is from, to get it by hand.

import { BEFORE_YOU_GO, CATEGORIES, GUIDE, MOODS, PREFERENCES, WITH } from './choices.js'

const either = (names) => names.map((name) => `"${name}"`).join(' | ')
const scores = (names) => `{ ${names.map((name) => `"${name}": 0-100`).join(', ')} }`

// A step, as it's explained to the AI.
const step = (part) => `{
    "name": "The place's real name",
    "picture": a picture,
    "mapPlace": "What to search for in Google Maps, with the town",
    "mapPoint": { "lat": 0.0, "lng": 0.0 },
${part === 'departure' ? '    "summary": "A sentence on what it is",\n' : ''}    "memory": "A few words to remember it by",
    "travelMode": "walking" | "transit" | "driving" | "bicycling",${part === 'departure' ? '' : `
    "distanceMeters": 0,`}
    "travelMinutes": 0,${part === 'departure' ? '' : `
    "effort": { "level": "easy" | "moderate" | "hard", "note": "A few words, like: Flat, along quiet streets" },`}
    "stayMinutes": [shortest, longest],
    "narration": [story blocks]${part === 'build' ? `,
    "detoursNote": "This part of the journey comes with a detour: a short side trip worth taking if you’re curious. It’s entirely up to you.",
    "detours": [the same as a step, with "teaser": "Why it's worth it, in a line", and "extraMeters": how much further it makes the walk. Leave out if there's nothing worth it]` : ''}
  }`

const FORMAT = () => `{
  "name": "An evocative but concrete title",
  "location": "TOWN · REGION, COUNTRY (in capitals)",
  "city": "The city or municipality",
  "startArea": "Town, Region, Country",
  "timeZone": "Asia/Tokyo, or wherever it is",
  "blurb": "One line that makes someone want to go",
  "picture": a picture, for the cover,
  "walking": "Easy walking" | "Flat walking" | "Moderate walking" | "Some climbing" | "Walk + drive",
  "difficulty": "Easy" | "Moderate" | "Active",
  "experiences": ["Its main kind first", up to 3 of "Scenic" | "Cultural" | "Historical" | "Nature" | "Culinary" | "Interactive" | "Hidden Gems" | "Adventure"],
  "experienceLevel": "simpleEscape" | "localDiscovery" | "richExperience" | "standoutJourney",
  "description": ["One or two short paragraphs"],
  "whyCool": { "discovery": "A sentence", "significance": "A sentence", "feeling": "A sentence" },
  "bestTime": { "season": "Mid-spring", "seasonNote": "Why", "timeOfDay": "Early in the morning", "timeNote": "Why" },
  "beforeYouGo": {
    "checked": "The month you checked, like December 2026",
${BEFORE_YOU_GO.map(({ key, title }) => `    "${key}": ["${title}: short points, each a string or { \\"lead\\": \\"A place\\", \\"text\\": \\"…\\" }"]`).join(',\n')}
  },
  "openingHours": { "Place name": "Mo-Fr 09:00-17:00; Sa,Su 10:00-16:00; Dec 28-Jan 04 off" | "24/7" | "unknown" },
  "transport": { "ways": ["Train", "Walk"], "transit": [{ "name": "", "detail": "", "price": "" }], "parking": [{ "name": "", "detail": "", "price": "" }] },
  "match": {
    "moods": ${scores(MOODS)},
    "with": ${scores(WITH)},
    "preferences": ${scores(PREFERENCES)}
  },
  "departure": ${step('departure')},
  "discovery": ${step('discovery')},
  "build": ${step('build')},
  "peak": ${step('peak')},
  "afterglow": ${step('afterglow')},
  "wrapUp": { "heading": "You made it.", "message": "A few words to close the day", "summary": "The day in one or two sentences" },
  "suggestions": [
    { "stage": "departure" | "discovery" | "build" | "peak" | "afterglow" | "detour", "category": one of the categories below, "lead": true, "body": "The one short Unfold Suggestion for that step", "sources": ["https://…"] },
    { "stage": "…", "category": "…", "title": "A few words", "body": "One to three sentences", "time": "", "cost": "", "access": "", "sources": ["https://…"] },
    { "stage": "…", "category": "photoSpot", "title": "", "body": "", "picture": a picture, "guide": { ${GUIDE.map(({ key }) => `"${key}": ""`).join(', ')} }, "sources": ["https://…"] }
  ]
}`

// What the answer says about each photo. Its fields are read in incoming.js.
const PICTURE = `{
  "file": "The photo's exact file name in the zip file",
  "alt": "What's in it, in a few words, for anyone who can't see it",
  "creator": "Who took it",
  "license": "Its license, like CC BY-SA 4.0",
  "licenseUrl": "https://…",
  "source": "https://… (the photo's own page, where its license is)",
  "place": "How you know it's this place"
}`

export function aiPrompt(answers, rules) {
  const { place, start, moods, withWho, difficulty, hours, transport, peak, notes } = answers
  const lines = [
    ['Where', place],
    ['Starting near', start],
    ['Mood', moods.join(', ')],
    ['Who it’s for', withWho.join(', ')],
    ['How hard', difficulty],
    ['How long', hours],
    ['Getting around', transport],
    ['The peak has to be', peak],
    ['Also', notes],
  ].filter(([, answer]) => answer?.trim())

  return `Make a journey for Unfold, an app of guided day trips told as a story, with a real photo of every place in it. Look everything up and check it: real places, real routes, real hours. Never make up a fact, a distance or a spot on the map. If you can't confirm something, leave it out, or use "unknown" for hours.

# What's wanted

${lines.map(([label, answer]) => `- ${label}: ${answer.trim()}`).join('\n')}

# How to answer

Your answer has two parts:
1. The journey, as one JSON object in the message itself (not as a file), so I can copy it.
2. Its photos, as one zip file I can download. "Photos", below, says which and how to name them.
Find the photos and make the zip file first, then give me both in one message. Don't use { or } anywhere outside the JSON.

The JSON is in exactly this shape (the notes in it say what goes where; leave out anything you can't fill in):

${FORMAT()}

Story blocks ("narration") are, in order:
- { "className": "narrationLead", "text": "" }: an opening line (the peak's, at least)
- { "kind": "heading", "text": "" }: a short heading for the paragraphs after it
- { "text": "" }: a paragraph
- { "kind": "find", "text": "" }: something to look for, one a step at most. It starts with "Find the…" or "Look for…"
- { "className": "narrationClose", "text": "" }: the closing line
The last heading, paragraph and closing line also have "thread": true. They tie the step to the ones before and after it, so the journey reads as one story. Everything before them has to make sense on its own.
Each step's story is about 130 to 250 words. Use real, checkable detail, warm and plain, with curly apostrophes and no em dashes.

Suggestion categories: ${either(Object.keys(CATEGORIES))}.
Every step has one "lead" suggestion, then up to four others, only if they're good. The whole journey has one to three "photoSpot" ones.

# Photos

Find one real photo for each of these, and put the files together in one zip file named after the journey, like "kamakura-photos.zip". I can only tell which photo is which by its file name, so start each name exactly like this, then add the place in lowercase letters, numbers and hyphens:
- The cover: "cover-", like "cover-tsuruga-castle.jpg"
- The five steps: "1-departure-", "2-discovery-", "3-build-", "4-peak-" and "5-afterglow-", like "4-peak-tsuruga-castle.jpg"
- Each detour, in order: "detour-1-", "detour-2-"
- Each "photoSpot" suggestion, in the order they're in your answer: "photo-spot-1-", "photo-spot-2-"

Everything marked "a picture" in the JSON is:

${PICTURE}

- Only real photos of that exact place, that you've looked up. Never one you've generated, drawn or changed (making it smaller is fine), and never another place standing in for it.
- Only ones we may use in an app that makes money, and whose own page says so: public domain, CC0, CC BY or CC BY-SA. Wikimedia Commons is the best place to look. Not NC, not ND, and not one that doesn't say.
- A different photo for each, sharp and well lit, with no writing or watermark on it. The app shows the cover on a tall phone screen, so choose one that still works with its sides cut off. Match the season of the journey where you can. A Photo Op Spot's shows the view from where you'd stand.
- JPG, PNG or WebP, 1600 to 2400 pixels on its longest side if it comes that big. Keep the zip file under 25 MB.
- If there's no photo like that of a place, leave its "picture" out and tell me.
- If you can't download pictures or make files here, don't pretend you have. Leave the zip file out and say so in a line after the JSON, but still fill in every "picture", so I can get each one from its "source" myself.

# The rules it has to follow

${rules.trim()}
`
}
