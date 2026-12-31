# Unfold Studio for the desktop

Unfold Studio as an app of its own, for Windows and Mac, with its own icon and window. Get it from the repository's [Releases page](https://github.com/kaialexdoug/globe-focused-journey-prototype/releases/latest).

**It shows the Studio that's online**, not a copy. So:

- it has everything the Studio has, the same login, journeys, drafts and photos, and what's published in it goes to everyone's app;
- **anything new in the Studio is in it the next time it's opened**, once it's merged into `main`. Nobody needs a new download for that;
- like the Studio, it needs the internet. Without it, it says so, and opens by itself once there's a connection.

What's in this folder is only what a browser does around a page: the window, the menu (Alt, on Windows), links, downloads, right-click, and asking before you leave something unsaved.

| File | What it's for |
| --- | --- |
| `src/main.js` | The app |
| `src/addresses.js` | What opens in the window, and what goes to the person's browser |
| `src/cantReach.html` | What it shows with no internet |
| `electron-builder.yml` | How it's made into a download |
| `RELEASE_NOTES.md` | What the Releases page says, with how to install it |

## Working on it

```bash
cd desktop
npm install
npm start
```

That opens the real Studio, so **anything saved or published in it is real**. To use the one on your computer instead, start it (`npm run dev` in `studio/`), and set `STUDIO_ADDRESS` first. In PowerShell:

```powershell
$env:STUDIO_ADDRESS = 'http://localhost:5173/globe-focused-journey-prototype/studio/'; npm start
```

`npm test` checks which addresses may open where. `npm run windows` makes the Windows installer in `dist/`. The Mac one can only be made on a Mac, which GitHub does.

## Putting out a new version

Only needed when something in this folder changes.

1. Put `version` up in `package.json`.
2. Merge it into `main`. GitHub makes both downloads and puts them on the Releases page (**Actions**, "Build the desktop app", about 10 minutes).

The app says when there's a newer one, and leaves getting it to the person. It's worth doing every few months with a newer Electron (`npm install --save-dev electron@latest`), which has the latest security fixes, as a browser would.

## If it needs signing

Windows and Macs warn about it the first time, as it isn't signed. An Apple developer account, or a certificate for Windows, costs money each year. Once there is one, it goes in `electron-builder.yml`.
