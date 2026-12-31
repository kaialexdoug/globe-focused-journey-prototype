// Unfold Studio as a desktop app (31 Dec 2026): a window of its own for the
// Studio that's online. Everything the Studio does is in studio/, as ever.
// This only does what a browser would do around it: its window and menu,
// links, downloads, right-click, and the warning about unsaved changes.
//
// The page in the window gets nothing a website wouldn't: it can't read files
// or run anything on the computer.

import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { app, BrowserWindow, clipboard, dialog, Menu, net, screen, session, shell } from 'electron'
import { isForBrowser, isNewer, isStudio, LATEST_RELEASE, LIVE_STUDIO, RELEASES } from './addresses.js'

// While working on it, STUDIO_ADDRESS can point it at the Studio on this
// computer instead (README.md). The finished app only ever opens the real one.
const STUDIO = (!app.isPackaged && process.env.STUDIO_ADDRESS) || LIVE_STUDIO
const CANT_REACH = fileURLToPath(new URL('./cantReach.html', import.meta.url))
const IS_MAC = process.platform === 'darwin'

// Always asks for the latest, rather than a copy the computer kept.
const FRESH = { extraHeaders: 'pragma: no-cache\ncache-control: no-cache\n' }

// --- The window's size and place, kept for next time ---

const placeFile = () => join(app.getPath('userData'), 'window.json')

function lastPlace() {
  try {
    const { x, y, width, height, isFull } = JSON.parse(readFileSync(placeFile(), 'utf8'))
    // Unless that screen's been unplugged since.
    const isOnScreen = screen.getAllDisplays().some(({ workArea }) => {
      const across = Math.min(x + width, workArea.x + workArea.width) - Math.max(x, workArea.x)
      const down = Math.min(y + height, workArea.y + workArea.height) - Math.max(y, workArea.y)
      return across > 200 && down > 200
    })
    return isOnScreen ? { x, y, width, height, isFull } : {}
  } catch {
    // The first time, there isn't one.
    return {}
  }
}

function keepPlace(win) {
  try {
    writeFileSync(placeFile(), JSON.stringify({ ...win.getNormalBounds(), isFull: win.isMaximized() }))
  } catch (error) {
    console.warn('Couldn’t keep the window’s place:', error)
  }
}

// --- Windows ---

// The page that says the Studio can't be reached. It tries again by itself
// once there's a connection.
function showCantReach(contents, wanted) {
  contents.loadFile(CANT_REACH, { query: { to: isStudio(wanted, STUDIO) ? wanted : STUDIO } }).catch(() => {})
}

const windowLooks = {
  minWidth: 900,
  minHeight: 600,
  backgroundColor: '#ffffff',
  // On Windows the menu's there with Alt, so the Studio looks just as it does
  // in a browser.
  autoHideMenuBar: true,
  webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: true },
}

function openWindow(address = STUDIO) {
  const { isFull = true, ...place } = lastPlace()
  const opened = BrowserWindow.getAllWindows().length
  const win = new BrowserWindow({ width: 1440, height: 900, ...place, ...windowLooks, show: false })
  if (opened > 0) {
    // Not exactly on top of the one that's there.
    const { x, y } = win.getNormalBounds()
    win.setPosition(x + 30 * opened, y + 30 * opened)
  }
  win.once('ready-to-show', () => {
    win.show()
    if (isFull && opened === 0) {
      win.maximize()
    }
  })
  win.on('close', () => keepPlace(win))
  // A failure is dealt with below, in did-fail-load.
  win.loadURL(address, FRESH).catch(() => {})
  return win
}

app.on('browser-window-created', (_event, win) => {
  // The Back and Forward buttons on some mice.
  win.on('app-command', (_command, name) => {
    if (name === 'browser-backward') {
      win.webContents.navigationHistory.goBack()
    } else if (name === 'browser-forward') {
      win.webContents.navigationHistory.goForward()
    }
  })
})

app.on('web-contents-created', (_event, contents) => {
  // A link to somewhere else opens in the person's browser. One to another
  // page of the Studio (Ctrl and a click) opens in a new window.
  contents.setWindowOpenHandler(({ url }) => {
    if (isStudio(url, STUDIO)) {
      openWindow(url)
    } else if (isForBrowser(url)) {
      shell.openExternal(url)
    }
    return { action: 'deny' }
  })
  const stayInStudio = (event) => {
    if (event.isMainFrame && !isStudio(event.url, STUDIO)) {
      event.preventDefault()
      if (isForBrowser(event.url)) {
        shell.openExternal(event.url)
      }
    }
  }
  contents.on('will-navigate', stayInStudio)
  contents.on('will-redirect', stayInStudio)
  contents.on('will-attach-webview', (event) => event.preventDefault())

  // Without this, closing the window with unsaved changes does nothing at all.
  contents.on('will-prevent-unload', (event) => {
    const choice = dialog.showMessageBoxSync(BrowserWindow.fromWebContents(contents), {
      type: 'warning',
      message: 'Leave without saving?',
      detail: 'This journey has changes that haven’t been saved. They’ll be lost if you leave now.',
      buttons: ['Keep editing', 'Leave without saving'],
      defaultId: 0,
      cancelId: 0,
      noLink: true,
    })
    if (choice === 1) {
      event.preventDefault()
    }
  })

  // No connection, or GitHub (where the Studio is) having trouble. -3 is only
  // a page that was left before it had finished opening.
  contents.on('did-fail-load', (_failed, code, _reason, url, isMainFrame) => {
    if (isMainFrame && code !== -3) {
      showCantReach(contents, url)
    }
  })
  contents.on('did-navigate', (_navigated, url, status) => {
    if (status >= 400) {
      showCantReach(contents, url)
    }
  })
  contents.on('render-process-gone', (_gone, { reason }) => {
    if (reason !== 'clean-exit') {
      showCantReach(contents, contents.getURL())
    }
  })

  contents.on('context-menu', (_menu, about) => showContextMenu(contents, about))
})

// --- Right-click ---

function showContextMenu(contents, { editFlags, isEditable, linkURL, selectionText, misspelledWord, dictionarySuggestions }) {
  const items = []
  if (isEditable && misspelledWord) {
    items.push(
      ...dictionarySuggestions.map((word) => ({ label: word, click: () => contents.replaceMisspelling(word) })),
      { label: 'Add to dictionary', click: () => contents.session.addWordToSpellCheckerDictionary(misspelledWord) },
      { type: 'separator' },
    )
  }
  if (isForBrowser(linkURL) && !isStudio(linkURL, STUDIO)) {
    items.push(
      { label: 'Open link in your browser', click: () => shell.openExternal(linkURL) },
      { label: 'Copy link', click: () => clipboard.writeText(linkURL) },
      { type: 'separator' },
    )
  }
  if (isEditable) {
    items.push(
      { role: 'cut', enabled: editFlags.canCut },
      { role: 'copy', enabled: editFlags.canCopy },
      { role: 'paste', enabled: editFlags.canPaste },
      { type: 'separator' },
      { role: 'selectAll' },
    )
  } else if (selectionText.trim()) {
    items.push({ role: 'copy' })
  }
  if (items.length > 0) {
    Menu.buildFromTemplate(items).popup({ window: BrowserWindow.fromWebContents(contents) })
  }
}

// --- The menu ---

function makeMenu() {
  const page = () => BrowserWindow.getFocusedWindow()?.webContents
  const template = [
    ...(IS_MAC ? [{ role: 'appMenu' }] : []),
    {
      label: 'File',
      submenu: [
        { label: 'New window', accelerator: 'CmdOrCtrl+N', click: () => openWindow() },
        { type: 'separator' },
        IS_MAC ? { role: 'close' } : { role: 'quit', label: 'Close Unfold Studio' },
      ],
    },
    {
      // Undo and redo aren't here: Ctrl+Z and Ctrl+Y are the Studio's own, and
      // go through the whole journey's changes (Editor.jsx).
      label: 'Edit',
      submenu: [{ role: 'cut' }, { role: 'copy' }, { role: 'paste' }, { type: 'separator' }, { role: 'selectAll' }],
    },
    {
      label: 'View',
      submenu: [
        { label: 'Back', accelerator: IS_MAC ? 'Cmd+[' : 'Alt+Left', click: () => page()?.navigationHistory.goBack() },
        { label: 'Forward', accelerator: IS_MAC ? 'Cmd+]' : 'Alt+Right', click: () => page()?.navigationHistory.goForward() },
        { role: 'reload' },
        { label: 'Reload', accelerator: 'F5', visible: false, click: () => page()?.reload() },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomIn', accelerator: 'CmdOrCtrl+=', visible: false },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' },
      ],
    },
    ...(IS_MAC ? [{ role: 'windowMenu' }] : []),
    {
      role: 'help',
      submenu: [
        { label: 'Open the Studio in your browser', click: () => shell.openExternal(STUDIO) },
        { label: 'Look for a newer version', click: () => lookForNewer(true) },
        ...(IS_MAC ? [] : [{ type: 'separator' }, { role: 'about' }]),
      ],
    },
  ]
  Menu.setApplicationMenu(Menu.buildFromTemplate(template))
}

// --- What the page may do, and downloads ---

function setUpSession() {
  const own = session.defaultSession
  // Copying text (the request for an AI chat), and full screen. Everything
  // else a website can ask for, like the camera, is refused.
  const allowed = ['clipboard-sanitized-write', 'fullscreen']
  own.setPermissionRequestHandler((_contents, permission, answer, { requestingUrl }) =>
    answer(allowed.includes(permission) && isStudio(requestingUrl, STUDIO)),
  )
  own.setPermissionCheckHandler(
    (_contents, permission, origin) => allowed.includes(permission) && origin.replace(/\/$/, '') === new URL(STUDIO).origin,
  )
  if (!IS_MAC) {
    // Journeys are written in American English, whatever the computer's in.
    own.setSpellCheckerLanguages(['en-US'])
  }
  own.on('will-download', (_event, item) => {
    item.setSaveDialogOptions({ defaultPath: join(app.getPath('downloads'), item.getFilename()) })
    item.once('done', (_done, state) => {
      if (state === 'interrupted') {
        dialog.showErrorBox('It wasn’t downloaded', `${item.getFilename()} couldn’t be saved. Try again, or save it somewhere else.`)
      }
    })
  })
}

// --- A newer version ---

// The Studio itself is always the latest. This is for the window around it,
// which hardly ever changes. It says so once each time it's opened, and leaves
// getting it to the person.
async function lookForNewer(wasAsked = false) {
  let latest = null
  try {
    const answer = await net.fetch(LATEST_RELEASE)
    // 404 is that there aren't any yet.
    latest = answer.ok ? (await answer.json()).tag_name.match(/^studio-v(\d+\.\d+\.\d+)$/)?.[1] : null
    if (!answer.ok && answer.status !== 404) {
      throw new Error(`GitHub said ${answer.status}`)
    }
  } catch (error) {
    console.warn('Couldn’t look for a newer version:', error)
    if (wasAsked) {
      dialog.showErrorBox('Couldn’t look for a newer version', 'Check your internet connection and try again.')
    }
    return
  }
  if (latest && isNewer(latest, app.getVersion())) {
    const { response } = await dialog.showMessageBox({
      type: 'info',
      message: `Unfold Studio ${latest} is out`,
      detail: `You have ${app.getVersion()}. Download the new one and open it to replace this one. Your journeys stay as they are.`,
      buttons: ['Get it', 'Later'],
      defaultId: 0,
      cancelId: 1,
      noLink: true,
    })
    if (response === 0) {
      shell.openExternal(`${RELEASES}/latest`)
    }
  } else if (wasAsked) {
    await dialog.showMessageBox({ type: 'info', message: 'You have the latest version', detail: `Unfold Studio ${app.getVersion()}` })
  }
}

// --- Starting ---

app.setAppUserModelId('com.unfold.studio')
app.setAboutPanelOptions({ applicationName: 'Unfold Studio', applicationVersion: app.getVersion(), copyright: 'For the Unfold team' })

// Opening it again brings up the one that's open.
if (!app.requestSingleInstanceLock()) {
  app.quit()
} else {
  app.on('second-instance', () => {
    const [win] = BrowserWindow.getAllWindows()
    if (win?.isMinimized()) {
      win.restore()
    }
    win?.focus()
  })
  app.on('window-all-closed', () => app.quit())
  app.whenReady().then(() => {
    setUpSession()
    makeMenu()
    openWindow()
    if (app.isPackaged) {
      lookForNewer()
    }
  })
}
