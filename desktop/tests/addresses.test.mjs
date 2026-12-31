// What stays in the desktop app's window and what goes to the browser.

import assert from 'node:assert/strict'
import { test } from 'node:test'
import { isForBrowser, isNewer, isStudio, LIVE_STUDIO } from '../src/addresses.js'

test('the Studio’s own pages stay in the window', () => {
  for (const address of [LIVE_STUDIO, `${LIVE_STUDIO}#/journey/odawara`, `${LIVE_STUDIO}preview.html`]) {
    assert.ok(isStudio(address), address)
  }
})

test('nothing else does, however alike it looks', () => {
  for (const address of [
    'https://kaialexdoug.github.io/globe-focused-journey-prototype/',
    'https://kaialexdoug.github.io.example.com/globe-focused-journey-prototype/studio/',
    'https://example.com/globe-focused-journey-prototype/studio/',
    'https://kaialexdoug.github.io@example.com/globe-focused-journey-prototype/studio/',
    LIVE_STUDIO.replace('https:', 'http:'),
    `${LIVE_STUDIO}../`,
    'file:///C:/Windows/System32/calc.exe',
    'about:blank',
    '',
  ]) {
    assert.ok(!isStudio(address), address)
  }
})

test('only web and email links go to the browser', () => {
  assert.ok(isForBrowser('https://www.google.com/maps/search/?api=1&query=35.2,139.1'))
  assert.ok(isForBrowser('mailto:someone@example.com'))
  for (const address of ['file:///C:/Windows/System32/calc.exe', 'javascript:alert(1)', 'ms-settings:', 'blob:https://example.com/1', '', undefined]) {
    assert.ok(!isForBrowser(address), String(address))
  }
})

test('newer versions', () => {
  assert.ok(isNewer('1.0.1', '1.0.0'))
  assert.ok(isNewer('1.10.0', '1.9.9'))
  assert.ok(isNewer('2.0.0', '1.99.99'))
  assert.ok(!isNewer('1.0.0', '1.0.0'))
  assert.ok(!isNewer('0.9.9', '1.0.0'))
})
