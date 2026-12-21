// White Thread from a Bag (Fukuroda Falls, Daigo, Ibaraki): a day out by
// local train to the falls on the Takigawa, a stream that runs into the Kuji
// River. Made on 21 Dec 2026 to Dad's Journey Generator handoff (v1.0, kept
// in JOURNEY_GENERATOR.md), at the developer's request, for a winter day trip
// of their own.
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
// Finished later the same day, with what couldn't be reached the first time:
// - The stops' spots on the map are from OpenStreetMap, and the distances
//   between them from its walking and driving routes. It has no name for
//   Takimi Bridge, but only one bridge fits what the guides say: at the foot
//   of the shop street, where the stream path comes back to the road.
// - The bus's times and fare, and the free car parks, are from the town's own
//   access page. The Suigun Line's fare and times are from Yahoo! Japan's
//   route finder and JR East's timetable for January 2027.
// - The photos are from Wikimedia Commons and Flickr (credits in README.md).
//   There was no good free one of the inside of the tunnel, so that stop has
//   the end of it, where it comes out at the first deck.
// - What to do at each stop is in suggestions/fukuroda.js.
//
// Goes out of date: the light-up (until 31 Jan 2027, with this year's Godzilla
// show in the tunnel), the bus and train times, and the ticket price.
//
// Each stop's narration stands on its own. What ties it to the others is in
// the Thread, its last section, marked `thread: true` (see storyThread.js).
// The times at each stop are estimates, and nobody from Unfold has walked it.

import heroPhoto from '../assets/journey/fukuroda/hero.jpg'
import stationPhoto from '../assets/journey/fukuroda/station.jpg'
import fallsRoadPhoto from '../assets/journey/fukuroda/falls-road.jpg'
import tunnelEndPhoto from '../assets/journey/fukuroda/tunnel-end.jpg'
import fallsPhoto from '../assets/journey/fukuroda/falls.jpg'
import suspensionBridgePhoto from '../assets/journey/fukuroda/suspension-bridge.jpg'

import { DEPARTURE, DISCOVERY, BUILD, PEAK, AFTERGLOW, PEAK_CLOSE } from './parts.js'

const station = {
  id: 'fukurodaStation',
  name: 'Fukuroda Station',
  summary: 'A small log-built station on the Suigun Line, three kilometres from the falls.',
  mapName: 'Fukuroda Sta.',
  photo: stationPhoto,
  photoAlt: 'Fukuroda Station, a small log cabin with a steep red roof, in front of a wooded hill in winter',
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
    { kind: 'find', text: 'Find Mitsukuni’s poem near the exit. Then look across to the old platform for the little model of the falls.' },
    { kind: 'heading', text: 'A bag of thread', thread: true },
    { text: 'Fukuro means bag. Mitsukuni played on the name: the falls are white thread that somebody folded up and stored here long ago, and keeps pulling out. The rest of the day follows that thread to its end.', thread: true },
    { className: 'narrationClose', text: 'Take the bus outside the station to Takimoto, the last stop, then walk on up the road by the stream for about five minutes. If there’s no bus soon, it’s about 40 minutes on foot. Tap “I’m Here” when you’re standing on Takimi Bridge.', thread: true },
  ],
}

const takimiBridge = {
  id: 'takimiBridge',
  name: 'Takimi Bridge and the Falls Road',
  summary: 'A bridge over the Takigawa, and a row of shops grilling fish over charcoal.',
  mapName: 'Takimi Bridge',
  photo: fallsRoadPhoto,
  photoAlt: 'The street of shops up to the falls after snow, with wooden shopfronts on the left and white trees on the right',
  memory: 'Grilled ayu on the way to the falls.',
  mapPlace: '滝見橋, 大子町袋田',
  // The road bridge over the Takigawa (OpenStreetMap: see the top of this file).
  mapPoint: { lat: 36.764961, lng: 140.401707 },
  travelMode: 'transit',
  vehicle: 'bus',
  // The bus is 7 minutes (2.5 km), then it's about 5 on foot (380 m), with a
  // little to spare. Walking the whole way is about 40 minutes.
  travelMinutes: 15,
  distanceMeters: 2885,
  effort: { level: 'easy', note: '7 minutes on the bus, then about 5 on foot' },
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
  photo: tunnelEndPhoto,
  photoAlt: 'The end of the tunnel, where it opens onto the first deck: one person by a pillar, with the icy falls filling the view',
  memory: 'Walking through the hill toward the sound of water.',
  mapPlace: '袋田の滝トンネル',
  // The tunnel's mouth (OpenStreetMap).
  mapPoint: { lat: 36.765049, lng: 140.404489 },
  travelMode: 'walking',
  travelMinutes: 5,
  distanceMeters: 324,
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
    { className: 'narrationClose', text: 'Walk on to the end, past the hall, to the first deck. The lifts to the second deck are on the left, just before the last stretch: save them for after. If the map sends you round by the stream, ignore it: it doesn’t know the way through the hill. Tap “I’m Here” when you’re looking at the falls.', thread: true },
  ],
}

const falls = {
  id: 'fukurodaFalls',
  name: 'Fukuroda Falls, from the Two Decks',
  summary: 'Four tiers of falling water, from the bottom and from halfway up.',
  mapName: 'Fukuroda Falls',
  photo: fallsPhoto,
  photoAlt: 'All four tiers of Fukuroda Falls from the second deck, half frozen, with snow on the rocks',
  memory: 'All four tiers, from the second deck.',
  mapPlace: '袋田の滝',
  // The first deck, where you stand, not the falls (OpenStreetMap). The
  // second deck is above it, at 36.764888, 140.406342.
  mapPoint: { lat: 36.764685, lng: 140.406669 },
  travelMode: 'walking',
  travelMinutes: 5,
  distanceMeters: 214,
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
  photo: suspensionBridgePhoto,
  // The bridge and the falls are at the bottom of it.
  photoPosition: '50% 92%',
  photoAlt: 'The suspension bridge, small at the bottom of the valley, with the falls behind it and a tall cliff above, in autumn',
  memory: 'The falls from the side, on the bridge.',
  mapPlace: '袋田の滝 吊り橋',
  // The middle of the bridge (OpenStreetMap).
  mapPoint: { lat: 36.764105, lng: 140.406126 },
  travelMode: 'walking',
  travelMinutes: 5,
  distanceMeters: 148,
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
  name: 'White Thread from a Bag',
  location: 'DAIGO · IBARAKI, JAPAN',
  city: 'Daigo',
  photo: heroPhoto,
  photoAlt: 'Fukuroda Falls in January, a wide cliff of ice and running water with snow at its foot',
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
    // From the tunnel, or up the stream path. No hours are posted for it.
    'The Suspension Bridge': 'unknown',
  },
  // Transportation & parking, short, for Get Ready (GettingThere.jsx says how
  // to write it): 100 words at most. The Details tab keeps the full list.
  transport: {
    ways: ['Train', 'Bus', 'Walk', 'Car'],
    transit: [
      { name: 'Joban Line', detail: 'Ueno to Mito: about 65 minutes by limited express, or about 2 hours by local trains.', price: '¥2,420–4,000' },
      { name: 'Suigun Line', detail: 'Mito to Fukuroda, about 75 minutes. No IC cards at Fukuroda: buy a paper ticket.', price: '¥1,040' },
      { name: 'Bus to Takimoto', detail: 'From outside Fukuroda Station, 7 minutes. Only three a day each way.', price: '¥260' },
    ],
    parking: [
      { name: 'Town car parks 1 and 2', detail: '265 spaces, about a 20-minute walk from the falls.', price: 'Free' },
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
      { lead: 'Trains', text: 'Ueno to Mito is ¥2,420 by local trains, or ¥4,000 by limited express. Mito to Fukuroda is ¥1,040. All one way (December 2026).' },
      { lead: 'Bus', text: '¥260 for adults and ¥130 for children from Fukuroda Station to Takimoto. A one-day pass for the local buses is ¥500, so it’s only worth it for both ways.' },
      'Takimi Bridge, the falls road and the suspension bridge are free.',
    ],
    getting: [
      { lead: 'To Mito', text: 'The Joban Line from Ueno or Tokyo: the Hitachi or Tokiwa limited express takes about 65 to 80 minutes, and local trains, changing at Tsuchiura, about 2 hours.' },
      { lead: 'To Fukuroda', text: 'Change at Mito for the Suigun Line, about 75 minutes up the valley. Trains are about an hour or two apart. The 9:23 AM, 11:15 AM and 1:13 PM from Mito each meet a bus to the falls.' },
      { lead: 'To the falls', text: 'The bus leaves the station at 10:40 AM, 12:33 PM and 2:30 PM only, and takes 7 minutes to Takimoto, the last stop. The falls are about 10 minutes’ walk from there. A taxi takes about 10 minutes, and walking about 40.' },
      { lead: 'Back again', text: 'Buses leave Takimoto for Fukuroda Station at 11:03 AM, 1:53 PM and 3:30 PM. Trains back to Mito leave Fukuroda at 9:29 and 11:28 AM, then 2:14, 3:49, 4:47, 5:52, 7:13 and 8:34 PM (January 2027).' },
      { lead: 'By car', text: 'About 50 minutes from the Naka exit of the Joban Expressway. The town’s two free car parks have 42 and 223 spaces, 1.2 and 1.4 km from the falls. There are paid ones nearer.' },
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
      { lead: 'The last bus', text: 'The last bus back to Fukuroda Station leaves Takimoto at 3:30 PM, before the light-up starts. After that, it’s a taxi or a 40-minute walk. Bus times change over New Year, from the end of December to January 3.' },
      { lead: 'The ice', text: 'Nobody can promise it. The town’s tourism association posts a freeze report with photos through the winter, and a live camera of the falls: look at them the day before.' },
    ],
    rules: [
      { lead: 'In the tunnel', text: 'Keep to the left.' },
      { lead: 'Mount Tsukiore', text: 'The trail up beside the falls is a long, steep stone staircase. Leave it alone in winter unless it’s clearly free of ice.' },
    ],
    tips: [
      'Mornings and late afternoons are quieter in the autumn-leaf season in November.',
      'Okukuji shamo, the local gamecock chicken, is served at places near Hitachi-Daigo, the next station north, in hot pots and over rice.',
      'If you stay for the light-up, book a taxi back to the station before you go in, and aim for the 5:52 or 7:13 PM train to Mito.',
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
