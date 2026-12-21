// White Thread from a Bag (Fukuroda Falls, Daigo, Ibaraki): a day out by
// local train to the falls on the Takigawa, a stream that runs into the Kuji
// River. Made on 21 Dec 2026 to Dad's Journey Generator handoff (v1.0, kept
// in JOURNEY_GENERATOR.md), at the developer's request, for a winter day trip
// he's planning himself.
//
// Its peak, chosen first: the falls from the two decks at the end of the
// tunnel, the first at the foot of the falls and the second, by lift, high
// enough to see all four tiers. In late January and early February they can
// partly freeze. The thread is cloth: Tokugawa Mitsukuni's poem at the
// station sees the falls as white thread drawn out of a bag (fukuro means
// bag), and the poem the town credits to Saigyō sees them as a brocade woven
// from flowers and leaves.
//
// Primary mood: Peaceful, then Curious. Audience: anyone, solo or with
// others: it's a long train ride, a short walk, and a tunnel with a lift.
//
// Looked up on 21 Dec 2026, for the hours, fees, the light-up and the freeze:
// the Daigo Town Tourism Association's falls page (fees, hours, toilets,
// wheelchairs, the second deck's year); Toretabi, the JR group's event
// listing (this winter's light-up dates and hours); JR East's own timetables
// for Fukuroda Station (December 2026) and its JR East Media pages (trains
// from Tokyo, the walk from the station, no IC cards at Fukuroda, the best
// weeks for ice); the Agency for Cultural Affairs' record of the national
// scenic site (designated 10 Mar 2015: its geology, its measured height, and
// the Mito lords' poems); Japanese and English Wikipedia (the tunnel's size,
// the second deck, the last full freeze in 2012, the station's opening, the
// KiHa E130 trains); Watabi's winter guide (the share of days at least half
// frozen, from the association's own reports, and the bus fare); Skyticket's
// two visitor accounts (the approach, the tunnel's branches, the bridge);
// Walkerplus and Mapple (the decks, the stream path, the mandarin ducks);
// Ekitan (Ueno to Mito); and Tetsudo Channel (the station building and
// Mitsukuni's poem by its exit, the one source for the poem's being there).
//
// Not checked, so not promised:
// - Only the station and the falls have checked spots (`mapPoint`, from
//   Wikipedia). Takimi Bridge, the tunnel and the suspension bridge have
//   none: OpenStreetMap and Wikimedia Commons couldn't be reached from where
//   this was made. Until they're added, those three stops have no live map,
//   and the journey has no route map.
// - There are no photos yet, for the same reason: every stop uses the
//   no-image placeholder, so the journey is `experimental` (hidden unless
//   Experimental Journeys is on in Settings) until real, licensed photos are
//   in. Candidates are listed in the pull request.
// - The bus fare (¥260) is from one guide, and the Mito to Fukuroda fare and
//   the up trains' times weren't found.
//
// Each stop's narration stands on its own. What ties it to the others is in
// the Thread, its last section, marked `thread: true` (see storyThread.js).
// The times at each stop are estimates, and nobody from Unfold has walked it.

import placeholder from '../assets/journey/no-image.svg'

import { DEPARTURE, DISCOVERY, BUILD, PEAK, AFTERGLOW, PEAK_CLOSE } from './parts.js'

const NO_PHOTO = 'No photo of this stop yet'

const station = {
  id: 'fukurodaStation',
  name: 'Fukuroda Station',
  summary: 'A small log-built station on the Suigun Line, three kilometres from the falls.',
  mapName: 'Fukuroda Sta.',
  photo: placeholder,
  photoAlt: NO_PHOTO,
  memory: 'Stepping off the diesel train at Fukuroda.',
  mapPlace: '袋田駅',
  // English Wikipedia: 36°45′16″N 140°22′47″E.
  mapPoint: { lat: 36.754444, lng: 140.379722 },
  travelMode: 'transit',
  travelMinutes: 0,
  stayMinutes: [5, 10],
  ...DEPARTURE,
  narration: [
    { kind: 'heading', text: 'The end of the wires' },
    { text: 'The Suigun Line runs north from Mito, up the Kuji River valley and into the hills. There are no overhead wires, so the trains are diesel railcars. This station opened in March 1927, nearly 52 kilometres up the line from Mito.' },
    { kind: 'heading', text: 'A poem on the way out' },
    { text: 'Tokugawa Mitsukuni, the lord of Mito in the 1600s, wrote poems about these falls, and one is up by the station exit: いつの世に つつみおきけむ 袋田の 布引き出す 滝の白糸. In what age was it wrapped up and put away, here in Fukuroda, this white thread of falls, drawn out like cloth?' },
    { kind: 'find', text: 'Find Mitsukuni’s poem near the exit. Then look along the platform for the little model of the falls.' },
    { kind: 'heading', text: 'A bag of thread', thread: true },
    { text: 'Fukuro means bag. Mitsukuni played on the name: the falls are white thread that somebody folded up and stored here long ago, and keeps pulling out. The rest of the day follows that thread to its end.', thread: true },
    { className: 'narrationClose', text: 'Take the bus outside the station toward Takimoto, about 10 minutes, to the last stop, or walk about 40 minutes along the river. Tap “I’m Here” when you’re standing on Takimi Bridge.', thread: true },
  ],
}

const takimiBridge = {
  id: 'takimiBridge',
  name: 'Takimi Bridge and the Falls Road',
  summary: 'A bridge over the Takigawa, and a row of shops grilling fish over charcoal.',
  mapName: 'Takimi Bridge',
  photo: placeholder,
  photoAlt: NO_PHOTO,
  memory: 'Grilled ayu on the way to the falls.',
  mapPlace: '滝見橋, 大子町袋田',
  // No checked spot yet (see the top of this file).
  travelMode: 'transit',
  // The bus is about 10 minutes, then about 10 minutes on foot. Walking the
  // whole way is about 3 km and 40 minutes.
  travelMinutes: 20,
  effort: { level: 'easy', note: 'A short bus ride, then a gentle walk' },
  stayMinutes: [20, 30],
  ...DISCOVERY,
  narration: [
    { kind: 'heading', text: 'Named for a view you can’t see' },
    { text: 'Takimi means looking at the falls, but you can’t see them from this bridge. The Takigawa you’re standing over is the stream that goes over them, a little way upstream, on its way down to the Kuji River.' },
    { kind: 'heading', text: 'The road to the tunnel' },
    { text: 'From here a street of souvenir shops and tea houses climbs toward the falls. Several grill ayu, the river fish, on skewers over charcoal, and sell dango. On the left, a sign for the Yodo no Taki Fudō points up a flight of steps to a small temple hall.' },
    { kind: 'find', text: 'Follow your nose to the charcoal. Pick one shop, and try whatever it’s grilling.' },
    { kind: 'heading', text: 'Following the stream', thread: true },
    { text: 'The water under this bridge has just come over the falls. To meet it on the way down, you have to go through the hill.', thread: true },
    { className: 'narrationClose', text: 'Keep going up the street to the management office, where you buy your ticket, and follow the road up to the tunnel. Tap “I’m Here” at the tunnel mouth.', thread: true },
  ],
}

const tunnel = {
  id: 'fukurodaTunnel',
  name: 'The Fukuroda Falls Tunnel',
  summary: 'A lit tunnel through the hill, with a Kannon and two bronze ducks inside.',
  mapName: 'The Tunnel',
  photo: placeholder,
  photoAlt: NO_PHOTO,
  memory: 'Walking through the hill toward the sound of water.',
  mapPlace: '袋田の滝トンネル',
  // No checked spot yet (see the top of this file).
  travelMode: 'walking',
  travelMinutes: 10,
  effort: { level: 'easy', note: 'Up the shop street and the road to the tunnel' },
  stayMinutes: [10, 15],
  ...BUILD,
  narration: [
    { kind: 'heading', text: 'Through the hill' },
    { text: 'The tunnel is 276 metres long, 3 metres high and 4 metres wide, and lit the whole way. Keep to the left. Partway along is the Takimi Kannon, a statue of Kannon set into the rock, and at the far end is the hall of the Yodo no Taki Fudō.' },
    { kind: 'heading', text: 'Two ducks' },
    { text: 'About 165 metres in, a branch on the right leads to a copper pair of mandarin ducks, the town bird of Daigo, facing each other under a heart. The falls are on a list of Lovers’ Sacred Places, spots picked out as good for a proposal.' },
    { kind: 'find', text: 'Stop halfway and listen. How far into the tunnel can you first hear the falls?' },
    { kind: 'heading', text: 'Nearly at the end', thread: true },
    { text: 'You’ve crossed the stream, climbed past the shops and gone into the hill. At the end of the tunnel is the thread itself.', thread: true },
    { className: 'narrationClose', text: 'Walk on to the end, past the hall, to the first deck. The lifts to the second deck are on the left, just before the last stretch: save them for after. Tap “I’m Here” when you’re looking at the falls.', thread: true },
  ],
}

const falls = {
  id: 'fukurodaFalls',
  name: 'Fukuroda Falls, from the Two Decks',
  summary: 'Four tiers of falling water, from the bottom and from halfway up.',
  mapName: 'Fukuroda Falls',
  photo: placeholder,
  photoAlt: NO_PHOTO,
  memory: 'All four tiers, from the second deck.',
  mapPlace: '袋田の滝',
  // The falls' own spot (English Wikipedia: 36°45′52″N 140°24′27.5″E). The
  // first deck is about 10 metres from the foot of the falls.
  mapPoint: { lat: 36.764444, lng: 140.407639 },
  travelMode: 'walking',
  travelMinutes: 5,
  effort: { level: 'easy', note: 'Flat through the tunnel, then a lift: no stairs to the second deck' },
  stayMinutes: [30, 45],
  ...PEAK,
  narration: [
    { kind: 'heading', text: 'From the foot' },
    { text: 'The first deck is about 10 metres from the bottom of the falls, facing the third of the four tiers. From here you look up, and you can’t see the top. When the water’s high, the spray reaches you.' },
    { kind: 'heading', text: 'From halfway up' },
    { text: 'Two lifts in the tunnel go up about 45 to 50 metres to the second deck, which opened in 2008. It has three levels joined by steps, and from there you can see all four tiers at once. The town gives the falls as 120 metres tall and 73 wide. When the Agency for Cultural Affairs measured them, for their listing as a national scenic site, it made them 78.6 metres tall.' },
    { kind: 'heading', text: 'Why they’re here' },
    { text: 'The cliff is volcanic rock from about 15 million years ago, harder than the sandstone beside it, so the stream wore the softer rock away and left this wall to fall over.' },
    { kind: 'heading', text: 'Four times' },
    { text: 'The falls are also called Yodo no Taki, the falls of four times. One reason given is the four tiers. The other is a story that the poet Saigyō came here in the 1100s and said you had to come once in every season to really know them. In deep winter they can freeze, white from top to bottom. The last time they froze over completely was 2012. In most winters now, part of them freezes, and water keeps running down beside the ice.' },
    { kind: 'find', text: 'From the second deck, count the four tiers from the top. Which one is the first deck looking at?' },
    { kind: 'heading', text: 'The thread, and the brocade', thread: true },
    { text: 'You made it. This is what the day was building toward. Mitsukuni saw white thread here. The poem the town credits to Saigyō saw a brocade, woven by the mountain princess with flowers and leaves for the threads. Which one you get depends on the season you came in.', thread: true },
    PEAK_CLOSE,
  ],
}

const suspensionBridge = {
  id: 'fukurodaSuspensionBridge',
  name: 'The Suspension Bridge',
  summary: 'A footbridge just below the falls, with the stream path back to town.',
  mapName: 'Suspension Bridge',
  photo: placeholder,
  photoAlt: NO_PHOTO,
  memory: 'The falls from the side, on the bridge.',
  mapPlace: '袋田の滝 吊り橋',
  // No checked spot yet (see the top of this file).
  travelMode: 'walking',
  travelMinutes: 5,
  effort: { level: 'easy', note: 'Back along the tunnel to the branch for the bridge' },
  stayMinutes: [15, 25],
  ...AFTERGLOW,
  narration: [
    { kind: 'heading', text: 'From the side' },
    { text: 'The bridge crosses the stream a little below the falls. Upstream you can see them from the side, with the first deck beside them. Downstream, the stream bed is full of big boulders.' },
    { kind: 'heading', text: 'Other people’s lines' },
    { text: 'Mitsukuni wasn’t the only one. Two later lords of Mito wrote poems about the falls in autumn, and so did the writers Ōmachi Keigetsu and Nagatsuka Takashi.' },
    { kind: 'find', text: 'Write one line of your own about the falls, today, the way you found them. Keep it for the memory journal.' },
    { kind: 'heading', text: 'The end of the thread', thread: true },
    { text: 'You started with a poem at the station that saw the falls as thread pulled out of a bag. You followed the stream back through the hill, met the water at the foot of the falls, and saw it whole from above. Now you have a line about them too.', thread: true },
    { className: 'narrationClose', text: 'When you’re ready, the path on the far side follows the stream back down to Takimi Bridge, about 10 minutes.', thread: true },
  ],
}

export default {
  id: 'fukuroda',
  aiMade: true,
  // No photos yet (see the top of this file): shown only with Experimental
  // Journeys on, until real ones are in.
  experimental: true,
  name: 'White Thread from a Bag',
  location: 'DAIGO · IBARAKI, JAPAN',
  city: 'Daigo',
  photo: placeholder,
  photoAlt: NO_PHOTO,
  blurb: 'A diesel train up the Kuji valley, a tunnel through the hill, and a four-tier waterfall that can freeze.',
  walking: 'Easy walking',
  stops: '~5 stops',
  difficulty: 'Easy',
  experienceLevel: 'richExperience',
  // Split for the Thread (see storyThread.js).
  editable: true,
  timeZone: 'Asia/Tokyo',
  openingHours: {
    'Fukuroda Station': 'unknown',
    'Takimi Bridge and the Falls Road': '24/7',
    // The tunnel and decks, with this winter's light-up hours (7 Nov 2026 to
    // 31 Jan 2027) on top. Open every day.
    'The Fukuroda Falls Tunnel': '08:00-18:00; Nov 08:00-17:00; Dec-Apr 09:00-17:00; 2026 Nov 07-30 08:00-20:00; 2026 Dec 01-2027 Jan 31 09:00-19:00',
    'Fukuroda Falls, from the Two Decks': '08:00-18:00; Nov 08:00-17:00; Dec-Apr 09:00-17:00; 2026 Nov 07-30 08:00-20:00; 2026 Dec 01-2027 Jan 31 09:00-19:00',
    // Reached from the tunnel, so the same hours are assumed.
    'The Suspension Bridge': 'unknown',
  },
  // Transportation & parking, short, for Get Ready (GettingThere.jsx says how
  // to write it): 100 words at most. The Details tab keeps the full list.
  transport: {
    ways: ['Train', 'Bus', 'Walk'],
    transit: [
      { name: 'Joban Line', detail: 'Ueno to Mito: about 65 minutes by limited express, or about 2 hours by local trains.', price: '¥2,420–4,000' },
      { name: 'Suigun Line', detail: 'Mito to Fukuroda, about 75 minutes. No IC cards at Fukuroda: buy a paper ticket.', price: 'Fare posted' },
      { name: 'Bus to Takimoto', detail: 'From outside Fukuroda Station, about 10 minutes, timed to the trains.', price: 'About ¥260' },
    ],
  },
  experiences: ['Scenic', 'Nature', 'Cultural', 'Historical'],
  departure: station,
  discovery: takimiBridge,
  build: tunnel,
  peak: falls,
  afterglow: suspensionBridge,
  startArea: 'Daigo, Ibaraki, Japan',
  bestTime: {
    season: 'Late January to early February, for the ice',
    seasonNote: 'The falls freeze best after a run of very cold mornings. Over the last six winters, about half the days in late January and early February were at least half frozen, and few were after mid-February. In early to mid-November the hill turns red and gold. Any season works, which is the point of the four-times name.',
    timeOfDay: 'On a morning train',
    timeNote: 'Trains up the Suigun Line are about an hour or two apart, so plan the day around them. Until January 31, the falls are lit up from 4:30 PM, if you can stay late.',
  },
  beforeYouGo: {
    checked: 'December 2026',
    bring: [
      'Warm layers, gloves and a hat: Daigo is much colder than Tokyo in winter, often well below freezing in the morning.',
      'Shoes with good grip, for frost on the road and the bridge.',
      'Cash, for the bus, the ticket office and the shops on the falls road.',
      'A paper train ticket all the way to Fukuroda: the station doesn’t take Suica or PASMO.',
    ],
    costs: [
      { lead: 'The tunnel and both decks', text: '¥500 for adults (15 and over, not counting junior high students) and ¥300 for children. The light-up costs nothing extra.' },
      { lead: 'Trains', text: 'Ueno to Mito is ¥2,420 by local trains, or ¥4,000 by limited express (December 2026). We couldn’t find the Suigun Line fare from Mito to Fukuroda.' },
      { lead: 'Bus', text: 'About ¥260 from Fukuroda Station to Takimoto, by one guide we found. Walking costs nothing and takes about 40 minutes.' },
      'Takimi Bridge, the falls road and the suspension bridge are free.',
    ],
    getting: [
      { lead: 'To Mito', text: 'The Joban Line from Ueno or Tokyo: the Hitachi or Tokiwa limited express takes about 65 to 80 minutes, and local trains, changing at Tsuchiura, about 2 hours.' },
      { lead: 'To Fukuroda', text: 'Change at Mito for the Suigun Line, about 75 minutes up the valley. Trains are about an hour or two apart. On December 2026’s timetable, trains up from Mito stopped at Fukuroda at 7:42, 8:51 and 10:36 AM, then 12:30 and 2:25 PM, and on into the evening. We couldn’t find the times back to Mito, so look them up before you set off.' },
      { lead: 'To the falls', text: 'The bus from outside the station goes to Takimoto, the last stop, in about 10 minutes, and the falls are about 10 minutes’ walk from there. On foot, it’s about 3 km from the station, about 40 minutes along the river.' },
    ],
    access: [
      'The tunnel is flat, and two lifts go up to the second deck. There are no stairs to it, but its three levels are joined by steps.',
      'Wheelchairs can be borrowed free of charge from the falls’ management office.',
      'There are six public toilets around the falls.',
      'The stream path back from the suspension bridge is a rougher walk than the tunnel.',
    ],
    restrictions: [
      { lead: 'The tunnel and decks', text: 'Open every day: 8 AM–6 PM from May to October, 8 AM–5 PM in November, and 9 AM–5 PM from December to April.' },
      { lead: 'The light-up', text: 'From November 7, 2026 to January 31, 2027, every day: the falls are lit from 4:30 PM, and the tunnel stays open until 8 PM in November and 7 PM in December and January.' },
      { lead: 'The ice', text: 'Nobody can promise it. The town’s tourism association posts a freeze report with photos through the winter, and a live camera of the falls: look at them the day before.' },
    ],
    rules: [
      { lead: 'In the tunnel', text: 'Keep to the left.' },
      { lead: 'Mount Tsukiore', text: 'The trail up beside the falls is a long, steep stone staircase. Leave it alone in winter unless it’s clearly free of ice.' },
    ],
    tips: [
      'Mornings and late afternoons are quieter in the autumn-leaf season in November.',
      'Okukuji shamo, the local gamecock chicken, is served at places near Hitachi-Daigo, the next station north, in hot pots and over rice.',
      'If you stay for the light-up, find the last trains back to Mito first: they thin out in the evening.',
    ],
  },
  match: {
    moods: { Peaceful: 82, Adventurous: 55, Romantic: 55, Curious: 70, Playful: 30, Cultural: 60 },
    with: { Solo: 85, Couple: 80, Family: 70, 'Friends / Group': 70 },
    preferences: {
      'Pet friendly': 20, 'Avoid alcohol': 90, 'More nature': 92, 'Food stops': 45,
      Coastal: 5, 'More urban': 5, 'Hiking involved': 25, 'Budget friendly': 70,
    },
  },
  description: [
    'Fukuroda Falls drop down a cliff of old volcanic rock in four tiers, in the hills of northern Ibaraki. They’re called the falls of four times, after a story that the poet Saigyō said you have to come once in every season. In the coldest weeks of winter, they can freeze.',
    'This journey takes the diesel train up the Kuji valley, past a lord’s poem at the station, along a street of charcoal grills, and through a tunnel in the hill to the foot of the falls. A lift takes you up to see all four tiers, and a footbridge shows them from the side on the way out.',
  ],
  whyCool: {
    discovery: 'A tunnel through a hill that opens straight onto the foot of a four-tier waterfall.',
    significance: 'A national scenic site, written about by the lords of Mito, and often named with Kegon and Nachi as one of Japan’s three great falls.',
    feeling: 'Cold air, the noise of the water, and a long, quiet train ride home.',
  },
  route: [station, takimiBridge, tunnel, falls, suspensionBridge],
  wrapUp: {
    heading: 'You made it.',
    message: 'That was Fukuroda, in one of its four seasons. There are three more.',
    summary: 'You took the Suigun Line to Fukuroda, found Mitsukuni’s poem at the station, walked the falls road from Takimi Bridge, went through the hill, saw the falls from the foot and from halfway up, and crossed the bridge below them.',
  },
}
