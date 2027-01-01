// Your Guide's server: takes a question from the app, works out what the
// guide needs to know, asks Claude, checks what comes back, and gives the app
// something it can show. It's plain web code with what it talks to handed in,
// so the tests (studio/tests/guide.test.mjs) can run all of it without Claude.
//
// The app sends POST with { action }:
//   ask    a question: see tidyBody, below. Answers { status: 'ok', answer,
//          sure, places, change, plan, left, journeyId, stopId, requestId }, or
//          { status: 'no', reason }, where the reason is one of guide_begin's
//          (database/guide.sql), 'journey' or 'failed'.
//   check  { code }: whether an access code works. Answers { ok, name }.
//   tally  { journeyId, kind }: something was done with an answer.
//
// It never changes a journey. It can only suggest a change, which the app
// works out, shows and asks about (main-app/src/guideChanges.js).

import { chosenPlaces, factsFor, findStop, hoursOf, PARTS, possibleChanges, questionFor } from './facts.js'
import { metersBetween, placesNear } from './places.js'
import { INTENTS } from './prompt.js'

const MOST_WORDS = 300
const MOST_PLACES = 3
// Further than this from the stop, they're not there yet (or trying it at
// home), so it's the stop that's looked around.
const NEARBY_METERS = 5000
const KIND_WANTED = { hungry: 'food', restroom: 'restroom', quiet: 'quiet', explore: 'sight', unexpected: 'sight' }

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'content-type, apikey, authorization',
}

const say = (body, status = 200) => Response.json(body, { status, headers: CORS })

const text = (value, most) => (typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, most) : '')
const number = (value, from, to) => (typeof value === 'number' && value >= from && value <= to ? value : null)
const parts = (value) => (Array.isArray(value) ? PARTS.filter((part) => value.includes(part)) : [])
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i

// A question with only what's expected in it, whatever was sent. Null if it's
// not one.
function tidyBody(sent) {
  const words = text(sent.message, MOST_WORDS)
  const intent = Object.hasOwn(INTENTS, sent.intent) ? sent.intent : 'message'
  if (!UUID.test(sent.requestId) || (intent === 'message' && !words)) {
    return null
  }
  const lat = number(sent.location?.lat, -90, 90)
  const lng = number(sent.location?.lng, -180, 180)
  const celsius = number(sent.weather?.celsius, -90, 60)
  return {
    requestId: sent.requestId,
    journeyId: text(sent.journeyId, 130),
    stopId: text(sent.stopId, 130),
    intent,
    words: intent === 'message' ? words : INTENTS[intent],
    arrived: sent.arrived === true,
    location: lat === null || lng === null ? null : { lat, lng },
    walk: { visited: parts(sent.walk?.visited), skipped: parts(sent.walk?.skipped) },
    hoursLeft: number(sent.hoursLeft, 0, 48),
    prefs: {
      who: text(sent.prefs?.who, 30) || null,
      mood: text(sent.prefs?.mood, 30) || null,
      pace: text(sent.prefs?.pace, 30) || null,
      likes: (Array.isArray(sent.prefs?.likes) ? sent.prefs.likes : []).slice(0, 20).map((each) => text(each, 40)).filter(Boolean),
    },
    weather:
      celsius === null
        ? null
        : { celsius, feelsLike: number(sent.weather.feelsLike, -90, 60) ?? celsius, wet: sent.weather.wet === true },
    earlier: (Array.isArray(sent.earlier) ? sent.earlier : [])
      .slice(-3)
      .map((each) => ({ asked: text(each?.asked, MOST_WORDS), said: text(each?.said, 600) }))
      .filter(({ asked, said }) => asked && said),
    device: text(sent.device, 80) || 'none',
    code: text(sent.code, 40),
  }
}

// Distances and times it was told not to give, which would be guesses if they
// aren't in what it was given.
const MEASURE = /\d[\d.,:]*\s?(?:km|m|mi|miles?|yards?|yd|minutes?|min|a\.?m\.?|p\.?m\.?)\b/gi
const madeUpMeasure = (answer, given) => (answer.match(MEASURE) ?? []).some((each) => !given.includes(each))

async function scrambled(value, salt) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${salt} ${value}`))
  return [...new Uint8Array(bytes)].map((each) => each.toString(16).padStart(2, '0')).join('').slice(0, 32)
}

export function makeGuide({ database, ask, salt, search = placesNear }) {
  const { run, userOf } = database
  const kept = {
    // Keeping places is only to save asking again, so it's no matter if it
    // doesn't work.
    saved: ({ lat, lng }) => run('guide_saved_near', { p_lat: lat, p_lng: lng }).catch(() => null),
    get: (spot) => run('guide_places_near', { p_spot: spot }).catch(() => null),
    put: (spot, places) => run('guide_keep_places', { p_spot: spot, p_places: places }).catch(() => null),
  }

  async function answerQuestion(request, sent) {
    const body = tidyBody(sent)
    if (!body) {
      return say({ status: 'no', reason: 'failed' }, 400)
    }
    const token = request.headers.get('authorization')?.replace(/^Bearer /i, '')
    const userId = token && !token.startsWith('sb_') ? await userOf(token) : null

    const journey = await run('guide_journey', { p_id: body.journeyId, p_user: userId })
    const found = journey && findStop(journey, body.stopId)
    if (!found) {
      return say({ status: 'no', reason: 'journey' })
    }

    const address = request.headers.get('cf-connecting-ip') ?? (request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'none')
    const allowed = await run('guide_begin', {
      p_id: body.requestId,
      p_code: body.code,
      p_user: userId,
      p_device: await scrambled(body.device, salt),
      p_address: await scrambled(address, salt),
      p_journey: journey.id,
      p_stop: body.stopId,
      p_intent: body.intent,
    })
    if (!allowed.ok) {
      return say({ status: 'no', reason: allowed.reason })
    }

    const started = Date.now()
    const finish = (result) =>
      run('guide_finish', { p_id: body.requestId, p_result: { ...result, ms: Date.now() - started } }).catch(console.error)
    let usage = {}
    try {
      const at = found.stop.mapPoint ?? found.stop.nearby?.find(({ mapPoint }) => mapPoint)?.mapPoint ?? null
      const isThere = body.location && (!at || metersBetween(body.location, at) <= NEARBY_METERS)
      const from = isThere ? body.location : at
      const chosen = from
        ? chosenPlaces(journey, found).map((each) => ({ ...each, meters: Math.round(metersBetween(from, each)) }))
        : []
      let around = []
      let placesFailed = false
      if (from && body.intent !== 'tellMore') {
        try {
          around = await search(from, KIND_WANTED[body.intent] ?? null, kept)
        } catch (error) {
          console.error(error)
          placesFailed = true
        }
      }
      // Not the ones it has already, nor the journey's own stops.
      const names = new Set([...chosen.map(({ name }) => name), ...PARTS.map((part) => journey[part].name)])
      const places = [...chosen, ...around.filter(({ name }) => !names.has(name))].map((each) => ({
        ...each,
        ...hoursOf(each, journey.timeZone),
      }))

      const changes = possibleChanges(journey, found, body.walk, body.arrived)
      const facts = factsFor(journey, found)
      const question = questionFor({ journey, found, body: { ...body, placesFailed }, places, changes, words: body.words })
      const reply = await ask({ facts, question })
      usage = reply.usage
      const answer = text(reply.answer?.answer, 1200)
      if (!answer) {
        throw new Error('No answer')
      }

      // Only places it was given, and only changes that can be made.
      const shown = [...new Set(reply.answer.places)]
        .map((id) => places.find((each) => each.id === id))
        .filter((each) => each && each.status !== 'closed')
        .slice(0, MOST_PLACES)
      const { kind, parts: chosenParts } = reply.answer.change
      const can = kind === 'none' ? [] : changes[kind].filter((part) => chosenParts.includes(part))
      const change = can.length > 0 ? { kind, parts: kind === 'go' ? can.slice(0, 1) : can } : null
      const sure = reply.answer.sure && !placesFailed && !madeUpMeasure(answer, `${facts}\n${question}`)

      await finish({ status: 'answered', ...usage, places: shown.length, unsure: !sure })
      return say({
        status: 'ok',
        requestId: body.requestId,
        journeyId: journey.id,
        stopId: body.stopId,
        answer,
        sure,
        // Whether the distances are from them, or from the stop.
        fromYou: Boolean(isThere),
        places: shown.map(({ id, kind: what, name, localName, about, lat, lng, meters, status, today, hours, chosen: ours }) => ({
          id,
          kind: what,
          name,
          localName,
          about,
          point: { lat, lng },
          meters,
          status,
          today,
          hours,
          from: ours ? 'unfold' : 'openstreetmap',
        })),
        change,
        plan: allowed.plan,
        left: allowed.left,
      })
    } catch (error) {
      console.error(error)
      await finish({ status: 'failed', ...usage })
      return say({ status: 'no', reason: 'failed' })
    }
  }

  return async function guide(request) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS })
    }
    try {
      const sent = JSON.parse((await request.text()).slice(0, 20000))
      if (sent.action === 'ask') {
        return await answerQuestion(request, sent)
      }
      if (sent.action === 'check') {
        return say(await run('guide_check_code', { p_code: text(sent.code, 40) }))
      }
      if (sent.action === 'tally') {
        await run('guide_tally', { p_journey: text(sent.journeyId, 130), p_kind: text(sent.kind, 30) })
        return say({ ok: true })
      }
      return say({ status: 'no', reason: 'failed' }, 400)
    } catch (error) {
      console.error(error)
      return say({ status: 'no', reason: 'failed' }, 500)
    }
  }
}
