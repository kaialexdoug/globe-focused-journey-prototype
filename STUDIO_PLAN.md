# Unfold Studio: the plan (24 December 2026)

For David, Kai and Bryce. It goes with *Unfold Studio: Architecture handoff* (23 December 2026), which asked for a phased plan checked against the real code. What's built so far is on Kai's computer and ready to use; the parts that need a decision come after it.

## Where things stood

- The app is a React website on GitHub Pages. There was **no database, no login and no server**, so nothing to build accounts, private storage or background jobs on.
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
| Draft, In review, Approved, In the app | Yes, and it can be taken out again. On trust until the database is on, as there's no login until then |
| Mix and match | Swap two steps, or use a step from any other journey |

**Making one, start to finish:**

1. New journey, then pick a way to start.
2. Fill in the blocks. The checks say what's missing, and a click goes to it.
3. Save, then Share: In review, then Approved.
4. *Put it in the app*, on the computer the app's made on. It writes the journey and its photos into the app's files.
5. Commit and push, and it's live.

With the database on, 4 and 5 are one button, *Publish it*, from anyone's computer.

Without it, from another computer (David's), the last part is *Download the file* and send it to Kai, who opens it with New journey, Open a file.

**Write with AI, without paying for it.** The Studio writes the request (what's wanted, the Journey Generator's rules and the format), to paste into Claude or ChatGPT. It asks for the photos too, as a zip file with each one named for where it goes. Paste the answer back, add the folder or zip file, and it opens as a draft with its photos in, checked over. Its facts and photos still need looking at. Some chats can't make the zip file, and then the Studio links to each photo's page instead.

**The database link (29 December).** The app loads published journeys from a database, and the Studio saves to it and publishes. It's all built and tried from one end to the other with a stand-in on Kai's computer, and all 67 journeys were copied into the real one on 30 December.

In the Studio:

- Everyone on the team logs in, and sees the same Library, drafts, pictures and history, with who saved what.
- If two people save the same journey, the second is told who else did, and can compare the two. Nothing goes over anything by accident.
- *Publish it* sends an Approved journey and its photos to everyone's app. *Take it out* does the opposite.
- Drafts made in someone's browser before can be brought over with a button.

In the app:

- It opens with the copy kept on the phone, then fetches only the journeys that are new or have been published again. With no signal, or if anything's wrong with the database, it stays as it was. The first time, that's the journeys that come with it.
- A journey you're looking at or walking never changes under you. The new version is there once you're back on one of the tabs.
- A broken journey is left out and the last good copy stays.
- One that's taken out goes from Home, Search and the Atlas, but not from anyone who's saved it, finished it or is partway through it.

**The desktop app (31 December).** Unfold Studio to download for Windows and Mac, from the repository's Releases page. It's a window of its own for the Studio that's online, so it's always the same Studio with the same login, journeys and database, and anything new in the Studio is in it once it's merged. `desktop/README.md` has the rest. It isn't signed, which costs money each year, so Windows and Macs warn about it the first time.

**Your Guide (31 December).** The app's AI guide has a page in the Studio, from *Your Guide* at the top of the Library: on or off, how much it can be asked, access codes for letting someone ask more, and how much it's been used and what that cost. Each journey can also have *Notes for Your Guide* (on Matching and settings), for what the guide should know that isn't in the journey. Both wait for the guide's own part of the database and its server (`supabase/README.md`). This isn't AI for writing journeys in the Studio, which is still undecided.

## How the database was switched on

It's our own free Supabase project (Kai's choice, 29 December, rather than waiting). `database/README.md` has every step. In short:

1. *Done.* Make the project, run `database/setup.sql` in it, and make a login for each of the team (Kai's so far).
2. *Done, all but putting it live.* Put its address and publishable key (never the secret one) in `main-app/src/config.js`, and put that live. The app carries on with its own journeys.
3. *Done, 30 December.* Log in to the Studio and press *Copy them in*. From then on the app gets every journey from the database.

After that, journeys are changed in the Studio, not in the app's files. Bryce can be added to the project, or take the setup somewhere else: `database/setup.sql` is all there is to it.

## What's not built, and what each needs

| Phase | What | Waiting for |
| --- | --- | --- |
| 2. Shared | Built, all but roles: everyone on the team can approve and publish | Switching the database on (above) |
| 3. AI inside the Studio | Generate a whole journey, and requests like "make it more romantic" with each change to accept or turn down | A server to keep the key on, and a budget (decision 2) |
| 4. Routes and evidence | Checking places, hours and sources by itself; finding licensed photos | Which services, and their cost |
| 5. Events and premium | Premium-only events, cancellations | Accounts, and the premium plan |

Phases 2 and 3 don't mean starting again: everything that reads or saves goes through `studio/src/store/`, so that's the part to change.

## Decisions needed

1. **Where do journeys live, and who logs in?** *Decided 24 December: in a database, and 29 December: our own Supabase project.* The Studio saves drafts to it, and the app only shows what's been published, so a change reaches people when it's published, not on every save. Kai has a login; David and Bryce get theirs later. Until it's on, drafts are only in the browser they were made in, so **download a file of anything you'd hate to lose**.
2. **Pay for AI inside the Studio?** If so, how much a month at most. The copy and paste way works until then.
3. **Always five steps?** The app has five fixed parts; the handoff allows fewer. The Studio keeps five for now, as changing it touches most of the app's screens.
4. **"Exceptional Journey" or "Standout Journey"?** The handoff says the first, the app the second. Left as it is.
5. **Is it all right for the online Studio to be open?** Anyone with the address can open it. They can't change the app or see anyone's drafts. Once the database is on, nobody gets past the login.

## Where this differs from the handoff

- **Roles that share a stop** and **ferry or rideshare legs** aren't in the app, so they aren't in the Studio. Bus is.
- **Publishing** is through GitHub until the database is on. Then it's a button.
- **Photo licenses** are asked for on anything new. The app's older photos aren't held back for theirs, as agreed while the app's being tested.
- **Archived** is *Take it out*: the journey leaves the app and stays in the Studio.
