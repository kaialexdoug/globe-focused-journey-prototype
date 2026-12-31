# Unfold's database

Where Unfold Studio keeps journeys, and where the app gets the ones that are published. It's a free [Supabase](https://supabase.com) project.

It was made on 29 December 2026, and its address is in `main-app/src/config.js`. With no address there, nothing uses it: the app has its own journeys, and the Studio keeps drafts in the browser. These are the steps it was set up with, and how to add someone to the team (4 and 5).

## Setting it up

1. **Make the project.** Make a free account at supabase.com, then **New project**. Call it Unfold and pick the region closest to most of the people using the app, like Northeast Asia (Tokyo). It asks for a database password: let it make one, and keep it somewhere safe. Nobody else needs it, and it never goes in the code.
2. **Set up the tables.** Open **SQL Editor**, start a new query, paste in all of `setup.sql` from this folder, and press **Run**. It may warn that the query is destructive, as it replaces its own rules if they're there already. That's fine: it never deletes a journey.
3. **Close the door.** Under **Authentication**, **Sign In / Providers**, turn off **Allow new users to sign up** and save. (Someone who got in that way couldn't see or change anything, but there's no need for it.)
4. **Make a login for each of the team.** Under **Authentication**, **Users**, choose **Add user**, **Create new user**. Give their email and a password, and tick **Auto Confirm User**. They can change the password in the Studio.
5. **Put each one on the team.** Back in the SQL Editor, in a new query, with their own email and name:

   ```sql
   select private.add_to_team('someone@example.com', 'Their name');
   ```

6. **Get the address and the key.** The **Connect** button at the top of the project has both. The address looks like `https://something.supabase.co`. The key is the **publishable** one, which starts with `sb_publishable_` (also under Settings, API Keys). Never use the secret one: it gets past every rule, and anything in `config.js` can be seen by anyone.
7. **Switch it on.** Put them in `JOURNEYS_URL` and `JOURNEYS_KEY` in `main-app/src/config.js`, and put that live. The app carries on with its own journeys, as there's nothing in the database yet.
8. **Copy the journeys in.** Log in to the Studio and press **Copy them in** at the top of the Library. From then on the app gets them from the database. Anyone with drafts in their browser from before gets a button to share those too.

## Good to know

- **After step 8, journeys are changed in the Studio.** Changing one's file in `main-app/src` no longer changes what people see. A new one that's added to the app's files shows up at the top of the Library to be copied in.
- **To take someone off the team,** delete their login under Authentication, Users.
- **The free plan** has room for 500 MB of journeys and 1 GB of photos, and 5 GB of downloads a month. All 67 journeys are about 1.5 MB, and a phone only fetches what's new. If nobody uses the project for a week it's paused, and has to be started again from supabase.com. The app shows its last copy until then.
- **There are no automatic backups on the free plan.** Every save is in a journey's History, but not if the project's deleted. *Download the file* in the Studio's Share box keeps a copy on your computer.
- **To change how it works,** change `setup.sql` and run it again. `npm test` in `studio/` runs it in a small Postgres on your computer and checks its rules: who can see and change what, and that nobody's save goes over another's.
- **Your Guide** has its own part, `guide.sql`, run after `setup.sql`. `supabase/README.md` has how.
- **To try things without touching the real one:** `npm run stand-in` in `studio/` starts a pretend one, and prints what to put in `studio/.env.local` and `main-app/.env.local` to use it. Delete those afterwards.
