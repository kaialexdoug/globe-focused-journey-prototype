# Unfold Studio: the plan (24 December 2026)

For David, Kai and Bryce. It goes with *Unfold Studio: Architecture handoff* (23 December 2026), which asked for a phased plan checked against the real code. What's built so far is on Kai's computer and ready to use; the parts that need a decision come after it.

## Where things stood

- The app is a React website on GitHub Pages. There's **no database, no login and no server**, so nothing yet to build accounts, private storage or background jobs on.
- There are 66 journeys (the handoff says 57), each a hand-written code file.
- The first Studio had its own simpler format, which couldn't hold most of what a journey has.

## What's built now

**The journey format, as building blocks.** One shared format (`main-app/src/journeyFormat.js`) that both the app and the Studio read. All 66 journeys go into it and come back out exactly the same; a test checks this for every one.

| Page | Its blocks |
| --- | --- |
| Cover | Name and place, Cover photo, Introduction, At a glance, Why It's Cool |
| Before you go | Best time to go, Before You Go, and if wanted: Opening hours, Getting there in short, Event, Venue with its own route |
| Route and timing | Map, totals, and each way between steps |
| Each step | Name and place, Photo, Short lines, Getting there, Time here, Story, While You're Here, Photo Op Spot, and if wanted: Nearby, Follow the signs, Detours (on Build) |
| Ending | The end of the day |
| Matching and settings | Who it suits, Settings |

**What the handoff asked for:**

| Handoff | Now |
| --- | --- |
| Library with search and filters | Yes: status, country, mood, who for, length, checks |
| New journeys | Blank, from a copy, from a file, or written by an AI chat (see below) |
| Storyboard, editor, phone preview | Yes. The phone shows the app's own screens, not a copy of them |
| Undo, history, side-by-side changes | Yes. Undo covers everything, and any saved version can be brought back |
| Image studio | Replace, drag and drop, crop, focal point, brightness, contrast, color, warmth, compare with the original, who took it and its license, approve and lock. The original is always kept |
| A moved step flags its locked photo | Yes |
| Rules with IDs, and blockers or warnings | Yes (`studio/src/model/checks.js`) |
| Draft, In review, Approved, In the app | Yes, and it can be taken out again. Only on trust for now, as there's no login |
| Mix and match | Swap two steps, or use a step from any other journey |

**Making one, start to finish:**

1. New journey, then pick a way to start.
2. Fill in the blocks. The checks say what's missing, and a click goes to it.
3. Save, then Share: In review, then Approved.
4. *Put it in the app*, on the computer the app's made on. It writes the journey and its photos into the app's files.
5. Commit and push, and it's live.

From another computer (David's), the last part is *Download the file* and send it to Kai, who opens it with New journey, Open a file.

**Write with AI, without paying for it.** The Studio writes the request (what's wanted, the Journey Generator's rules and the format), to paste into Claude or ChatGPT. Pasting the answer back opens it as a draft, checked over. It still needs photos, and its facts looked at.

**The app's half of the database link.** The app can load journeys from a database, tried with a stand-in on Kai's computer. It's switched off until there's a real one.

- It opens with the copy kept on the phone, then fetches only the journeys that are new or have been published again. With no signal, or if anything's wrong with the database, it stays as it was. The first time, that's the journeys that come with it.
- A journey you're looking at or walking never changes under you. The new version is there once you're back on one of the tabs.
- A broken journey is left out and the last good copy stays.
- One that's taken out goes from Home, Search and the Atlas, but not from anyone who's saved it, finished it or is partway through it.

## What's needed to link the database

1. **From Bryce:** something the app can read called `published_journeys`, with `id` (the app's text ids, like `fujiyoshida`), `version` (different each time it's published), `position` (where it comes on Home) and `data` (the whole journey, as JSON). It can be a view of whatever tables there are. Anyone may read it, and only what's published should be in it. If it can't be that, `main-app/src/journeySource.js` is the one file to change.
2. **Copy every journey in (67, on 26 Dec 2026) before switching it on.** Once it's on, the app shows what's published there and nothing else.
3. **Switch it on:** the project's address and its publishable key (never the secret one) go in `main-app/src/config.js`.
4. **The Studio's half**, not started: saving drafts and publishing to the database, which needs his tables and logins. Photos added in the Studio need somewhere online to live, and a way for the app to keep them for no signal, which so far it only does with its own.

## What's not built, and what each needs

| Phase | What | Waiting for |
| --- | --- | --- |
| 2. Shared | Logins and roles, one library everyone sees, private photo storage, who changed what, two people editing at once | A database (decision 1) |
| 3. AI inside the Studio | Generate a whole journey, and requests like "make it more romantic" with each change to accept or turn down | A server to keep the key on, and a budget (decision 2) |
| 4. Routes and evidence | Checking places, hours and sources by itself; finding licensed photos | Which services, and their cost |
| 5. Events and premium | Premium-only events, cancellations | Accounts, and the premium plan |

Phases 2 and 3 don't mean starting again: everything that reads or saves goes through `studio/src/store/`, so that's the part to change.

## Decisions needed

1. **Where do journeys live, and who logs in?** *Decided 24 December: in a database.* The Studio saves drafts to it, and the app only shows what's been published, so a change reaches people when it's published, not on every save. Waiting for Bryce's tables and a way into his project: the `Database-integration` branch on GitHub has nothing of his in it yet. The app is ready for it (above). Until then drafts are only in the browser they were made in, so **download a file of anything you'd hate to lose**.
2. **Pay for AI inside the Studio?** If so, how much a month at most. The copy and paste way works until then.
3. **Always five steps?** The app has five fixed parts; the handoff allows fewer. The Studio keeps five for now, as changing it touches most of the app's screens.
4. **"Exceptional Journey" or "Standout Journey"?** The handoff says the first, the app the second. Left as it is.
5. **Is it all right for the online Studio to be open?** Anyone with the address can open it. They can't change the app or see anyone's drafts, but the handoff wants it private, which needs decision 1.

## Where this differs from the handoff

- **Roles that share a stop** and **ferry or rideshare legs** aren't in the app, so they aren't in the Studio. Bus is.
- **Publishing** is through GitHub, not a button that goes live at once.
- **Photo licenses** are asked for on anything new. The app's older photos aren't held back for theirs, as agreed while the app's being tested.
- **Archived** is *Take it out*: the journey leaves the app and stays in the Studio.
