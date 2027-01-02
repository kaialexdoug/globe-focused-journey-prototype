# Your Guide's server

Your Guide (the premium AI guide in Unfold) answers through a small server, `functions/guide/`, which runs on Supabase beside the database. It's the only thing that talks to Claude, and the only place with the Claude key. The live app only shows it on the journeys it's switched on for (step 7).

## Setting it up

1. **Claim the API credits.** The Max plan comes with $100 of Claude API credits a month, but they have to be claimed. On claude.ai, under **Settings**, **Billing**, find **API credits**, and link a Claude Console organization. It's hard to change later, so pick the right one.
2. **Make a workspace with a limit.** On platform.claude.com, make a workspace just for Unfold and give it a monthly spend limit (a few dollars is plenty to start). Then make an API key in it.
3. **Keep the key in Supabase.** In the Unfold project on supabase.com, open **Edge Functions**, **Secrets**, and add one called `ANTHROPIC_API_KEY` with the key as its value. Never put it in the code, in `config.js` or in a chat.
4. **Set up its part of the database.** In the **SQL Editor**, paste in all of `database/guide.sql` and press **Run**. (`setup.sql` has to have been run first.)
5. **Put it online.** In a terminal, in the folder that has `supabase` in it:

   ```powershell
   npx supabase@3.8.0 login
   ```

   ```powershell
   npx supabase@3.8.0 functions deploy guide --use-api --no-verify-jwt --remote=xkfofaceolwzhbshscdb
   ```

6. **Make yourself an access code.** It stands in for Unfold Premium until there's a way to pay. In the Studio, open **Your Guide** at the top of the Library and make one. It's only shown that once. In the app, it goes in **Have a code?** at the bottom of the guide.

7. **Show it in the app.** Try it first on your own computer (`npm run dev` in `main-app/`), where it always shows. Then save the places around the journey's stops (*To save places again*, below), add its id to `GUIDE_JOURNEYS` in `main-app/src/config.js`, and put that live.

After changing anything in `functions/guide/`, do the second part of step 5 again.

## Good to know

- **What it costs.** It uses Claude Haiku 5.5, the cheapest: about a twentieth of a cent for each of the first five real questions (1 Jan 2027). Real use shows under Usage on platform.claude.com, and there's an estimate on the Studio's Your Guide page.
- **What limits it.** Each phone gets 3 free questions, ever. A code gets 40 a day. Everyone without a code gets 100 a day between them, and everyone at all gets 1,000. They can be changed on the Studio's Your Guide page.
- **To turn it off** at once, for everyone: use the switch on the Studio's Your Guide page, or run `update guide_settings set is_on = false;` in the SQL Editor.
- **To change the model,** change it in `functions/guide/claude.js`, and its prices in `studio/src/model/guide.js`.
- **What's kept.** That a question was asked, at which stop, with which button, and its cost. Never the words, or where anyone was.
- **Where places come from.** OpenStreetMap. The ones around every stop are looked up ahead of time and saved in the database, so nobody waits for a search (1 Jan 2027). Somewhere that hasn't been saved, like a new journey, is searched for as it's asked, through overpass.private.coffee: free, fine with any project, but often too busy, and then the guide says it couldn't look. Don't use overpass-api.de: it's only for the OpenStreetMap community, says no to commercial apps, and has blocked Amazon's servers, which Supabase runs on.
- **To save places again,** after publishing new journeys or every couple of months, run `node supabase/save-places.mjs --upload` in the folder that has `supabase` in it. It looks up what's new or over 60 days old, and puts it in the database. It goes slowly on purpose (a few hours for all of them), as the search blocks anyone who asks too much. If it stops and says when to try again, wait until then. It needs the login from step 5.
- **Testing it.** `npm test` in `studio/` runs the server and its database rules together, with a made-up Claude.
