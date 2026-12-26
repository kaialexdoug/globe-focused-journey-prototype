// Put in the app from Unfold Studio on 26 December 2026. Change it in the Studio,
// not here: putting it in again writes this file afresh.

import { fromData } from '../journeyFormat.js'
import photo1 from "../assets/journey/aizuwakamatsu/hero.jpg"
import photo2 from "../assets/journey/aizuwakamatsu/station.jpg"
import photo3 from "../assets/journey/aizuwakamatsu/amidaji.jpg"
import photo4 from "../assets/journey/aizuwakamatsu/shirokiya.jpg"
import photo5 from "../assets/journey/aizuwakamatsu/moat.jpg"
import photo6 from "../assets/journey/aizuwakamatsu/castle.jpg"
import photo7 from "../assets/journey/aizuwakamatsu/rinkaku.jpg"
import photo8 from "../assets/journey/aizuwakamatsu/photo-spot-keep.jpg"
import photo9 from "../assets/journey/aizuwakamatsu/photo-spot-bridge.jpg"

const PHOTOS = {
  "assets/journey/aizuwakamatsu/hero.jpg": photo1,
  "assets/journey/aizuwakamatsu/station.jpg": photo2,
  "assets/journey/aizuwakamatsu/amidaji.jpg": photo3,
  "assets/journey/aizuwakamatsu/shirokiya.jpg": photo4,
  "assets/journey/aizuwakamatsu/moat.jpg": photo5,
  "assets/journey/aizuwakamatsu/castle.jpg": photo6,
  "assets/journey/aizuwakamatsu/rinkaku.jpg": photo7,
  "assets/journey/aizuwakamatsu/photo-spot-keep.jpg": photo8,
  "assets/journey/aizuwakamatsu/photo-spot-bridge.jpg": photo9,
}

export default fromData({
  "format": 1,
  "id": "aizuwakamatsu",
  "name": "The Castle the Town Kept",
  "location": "AIZUWAKAMATSU · FUKUSHIMA, JAPAN",
  "city": "Aizuwakamatsu",
  "startArea": "Aizuwakamatsu, Fukushima, Japan",
  "photo": "assets/journey/aizuwakamatsu/hero.jpg",
  "photoAlt": "Tsuruga Castle’s white keep and red-tiled roofs above dark pines, with a tree turning orange beside it",
  "blurb": "A castle was torn down. Walk the town that saved its pieces.",
  "walking": "Easy walking",
  "stops": "~5 stops",
  "difficulty": "Easy",
  "experiences": [
    "Historical",
    "Cultural",
    "Scenic"
  ],
  "experienceLevel": "richExperience",
  "description": [
    "In 1874, Tsuruga Castle was pulled down. By then, people in the town had already moved two of its buildings to safety: a tower that went to a temple, and a tea house that went home with a local tea master.",
    "This walk goes looking for them. It starts at the station, finds the tower among the graves at Amidaji, follows an old merchant street, and climbs the red-roofed castle the town paid to rebuild. It ends with a bowl of matcha at the tea house, back where it began."
  ],
  "whyCool": {
    "discovery": "One of the castle’s own towers stands in a temple yard across town, and the place it came from is still marked on the castle lawn.",
    "significance": "Aizu held this castle through a siege of about a month in 1868. What’s left of it is here because people in the town moved it, looked after it, or paid to build it again.",
    "feeling": "A quiet search on foot that builds to a wide view from the top of the castle, then slows down over tea."
  },
  "bestTime": {
    "season": "Mid-spring",
    "seasonNote": "The castle park has about 1,000 cherry trees, which usually bloom in April. Winter is good too, with snow around the white walls, but the ground can be slippery.",
    "timeOfDay": "In the morning",
    "timeNote": "Set off by about 10 AM and you’ll have plenty of time before the last tea orders at 4 PM and the last castle entry at 4:30 PM."
  },
  "beforeYouGo": {
    "checked": "December 2026",
    "bring": [
      "Comfortable shoes. It’s about 4.1 km on foot, plus the stairs inside the castle.",
      "In winter, warm layers and boots with good grip. The castle grounds get snow.",
      "Cash. The castle’s ticket desk only takes yen, though you can buy tickets online by card first."
    ],
    "costs": [
      {
        "lead": "Tsuruga Castle",
        "text": "¥410 for adults, ¥150 for children."
      },
      {
        "lead": "Castle and tea house together",
        "text": "¥520 for adults. The tea house alone is ¥210, and free for elementary and junior high school students."
      },
      {
        "lead": "Matcha at Rinkaku",
        "text": "¥700 with a sweet, on top of entry."
      },
      {
        "lead": "Shirokiya",
        "text": "Free to look around."
      }
    ],
    "getting": [
      {
        "lead": "From Tokyo",
        "text": "About 90 minutes by Tohoku Shinkansen to Koriyama, then about 65 minutes on the Ban-etsu West Line to Aizu-Wakamatsu."
      },
      {
        "lead": "Back to the station",
        "text": "The walk ends in the castle park. The Haikara-san and Akabe loop buses both stop at Tsurugajo Iriguchi, about 10 minutes’ walk from the tea house, and go to the station. A ride is ¥250."
      },
      {
        "lead": "By car",
        "text": "The castle’s car parks cost ¥200 for the first hour, then ¥100 for each hour after."
      }
    ],
    "access": [
      "The walk between stops is on town streets, with a gentle rise toward the castle.",
      {
        "lead": "Tsuruga Castle",
        "text": "Inside the keep it’s all stairs. Parts of the park can be visited by wheelchair, and there are wheelchairs to borrow and accessible toilets."
      },
      {
        "lead": "Rinkaku",
        "text": "Snow can make it hard to visit by wheelchair in winter. The castle office can tell you before you go: 0242-27-4005."
      }
    ],
    "restrictions": [
      {
        "lead": "Tsuruga Castle",
        "text": "8:30 AM to 5 PM every day, with last entry at 4:30 PM."
      },
      {
        "lead": "Rinkaku",
        "text": "8:30 AM to 5 PM every day, with last entry at 4:30 PM. Matcha orders stop at 4 PM."
      },
      {
        "lead": "Shirokiya",
        "text": "9:30 AM to 5:30 PM. Closed most Wednesdays, and from December 30 to January 3. In October and November it’s open every day."
      },
      {
        "lead": "Amidaji",
        "text": "We couldn’t find any posted hours, so go in daylight and plan on seeing the tower from outside."
      }
    ],
    "rules": [
      {
        "lead": "Amidaji",
        "text": "This is a temple with a war cemetery, and families still visit. Keep your voice down and don’t touch the graves."
      }
    ],
    "tips": [
      "Try not to come on a Wednesday. Shirokiya is closed most Wednesdays, and so are the miso skewer restaurant and the station café on this route.",
      "Buy the castle and tea house ticket together at the castle. It saves ¥100.",
      "If you’ll take the loop bus three times or more, the ¥700 day pass is cheaper. You can buy it at the station’s bus terminal or at the castle."
    ]
  },
  "match": {
    "moods": {
      "Peaceful": 75,
      "Adventurous": 50,
      "Romantic": 40,
      "Curious": 90,
      "Playful": 30,
      "Cultural": 92
    },
    "with": {
      "Solo": 95,
      "Couple": 75,
      "Family": 55,
      "Friends / Group": 60
    },
    "preferences": {
      "Pet friendly": 20,
      "Avoid alcohol": 90,
      "More nature": 35,
      "Food stops": 60,
      "Coastal": 0,
      "More urban": 70,
      "Hiking involved": 10,
      "Budget friendly": 88
    }
  },
  "wrapUp": {
    "heading": "You made it.",
    "message": "You found the tower, the tea house, and the castle they came from.",
    "summary": "You walked from a station dressed as a castle to the real one, and found the pieces the town saved along the way."
  },
  "departure": {
    "id": "aizuStation",
    "name": "Aizu-Wakamatsu Station",
    "summary": "The city’s main station, built to look like a castle",
    "memory": "A station dressed as a castle",
    "photo": "assets/journey/aizuwakamatsu/station.jpg",
    "photoAlt": "The front of Aizu-Wakamatsu Station, with white walls and a gable like a castle’s over the entrance",
    "mapPlace": "Aizu-Wakamatsu Station, Aizuwakamatsu, Fukushima",
    "mapPoint": {
      "lat": 37.50785,
      "lng": 139.93042
    },
    "travelMode": "walking",
    "travelMinutes": 0,
    "stayMinutes": [
      5,
      10
    ],
    "narration": [
      {
        "kind": "heading",
        "text": "Not that castle"
      },
      {
        "text": "The first castle you see in Aizuwakamatsu is a train station. The building was made to match the old castle town around it, and a big red cow stands guard out front."
      },
      {
        "text": "The cow is Akabeko, a papier-mâché toy with a nodding head that has been made here for more than 400 years. People believed that children who had one were less likely to catch smallpox, so it became a lucky charm. Now it’s the symbol of the city."
      },
      {
        "kind": "heading",
        "text": "The real one"
      },
      {
        "text": "The real castle is about 2 km south. In 1868, when Japan’s new government went to war with the samurai of Aizu, it held out for about a month before it surrendered. In 1874, it was pulled down."
      },
      {
        "kind": "find",
        "text": "Find the red button beside the big Akabeko. Press it, and the cow nods and talks."
      },
      {
        "kind": "heading",
        "text": "What got away",
        "thread": true
      },
      {
        "text": "Not all of the castle was lost. Two of its buildings had already been moved out, and both are still in the city. You’ll look for them on the way, with the castle in between.",
        "thread": true
      },
      {
        "className": "narrationClose",
        "text": "The first one is a tower, and it’s hiding at a temple.",
        "thread": true
      }
    ],
    "photoInfo": {
      "creator": "Niiryoku2910",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Aizu-Wakamatsu_station_building.jpg"
    },
    "mapName": "Aizu-Wakamatsu Sta."
  },
  "discovery": {
    "id": "amidaji",
    "name": "Amidaji Temple",
    "memory": "The castle tower that became a temple",
    "photo": "assets/journey/aizuwakamatsu/amidaji.jpg",
    "photoAlt": "The gate of Amidaji Temple, with two tall stone posts in front of a gravel yard",
    "mapPlace": "Amidaji Temple, 4-20 Nanukamachi, Aizuwakamatsu, Fukushima",
    "mapPoint": {
      "lat": 37.500797,
      "lng": 139.919327
    },
    "travelMode": "walking",
    "travelMinutes": 20,
    "stayMinutes": [
      15,
      20
    ],
    "narration": [
      {
        "kind": "heading",
        "text": "A tower out of place"
      },
      {
        "text": "The wooden building in this temple yard was never meant to be here. It’s called 御三階, “the three stories,” and it used to stand inside the main enclosure of Tsuruga Castle."
      },
      {
        "text": "From outside, you can count three floors. Inside, there are four. It’s said to have been used for secret talks, with a ladder that could be pulled up from above so nobody could follow."
      },
      {
        "kind": "heading",
        "text": "Moved, and put to work"
      },
      {
        "text": "Amidaji lost its main hall in the war of 1868. Two years later, the tower was brought here from the castle to stand in for it."
      },
      {
        "text": "Many of those who died fighting on Aizu’s side are buried in the temple grounds. So is Saito Hajime, a captain in the Shinsengumi, the swordsmen who fought alongside Aizu. He lived until 1915 and asked to be buried here."
      },
      {
        "kind": "find",
        "text": "Find the curved gable over the tower’s entrance. It came from the lord’s palace at the castle."
      },
      {
        "kind": "heading",
        "text": "The first piece",
        "thread": true
      },
      {
        "text": "That’s one of the two buildings that got out before the castle came down. A temple that had lost its hall gave it a new job, and that’s why it’s still standing.",
        "thread": true
      },
      {
        "className": "narrationClose",
        "text": "The town had more to repair than a temple. The next street shows how it went about it.",
        "thread": true
      }
    ],
    "distanceMeters": 1541,
    "effort": {
      "level": "easy",
      "note": "Flat, along town streets"
    },
    "photoPosition": "75% center",
    "photoInfo": {
      "creator": "Abasaa",
      "license": "Public domain",
      "licenseUrl": "https://en.wikipedia.org/wiki/Public_domain",
      "source": "https://commons.wikimedia.org/wiki/File:Amida-ji_(Aizuwakamatsu).JPG"
    },
    "mapName": "Amidaji"
  },
  "build": {
    "id": "nanukamachi",
    "name": "Nanukamachi Street and Shirokiya",
    "memory": "The street that came back twice",
    "photo": "assets/journey/aizuwakamatsu/shirokiya.jpg",
    "photoAlt": "The Shirokiya lacquerware shop, a three-story building with a Western-style stone-colored front",
    "mapPlace": "Shirokiya Lacquerware (白木屋漆器店), 1-2-10 Omachi, Aizuwakamatsu, Fukushima",
    "mapPoint": {
      "lat": 37.499002,
      "lng": 139.926584
    },
    "travelMode": "walking",
    "travelMinutes": 9,
    "stayMinutes": [
      15,
      20
    ],
    "narration": [
      {
        "kind": "heading",
        "text": "The way in from the west"
      },
      {
        "text": "Nanukamachi means “seventh-day town,” after the market held here on days with a seven in them. This was the western way into the castle town, where the roads from Nikko, Echigo and Yonezawa came in, and it was lined with wholesalers, inns and restaurants."
      },
      {
        "kind": "heading",
        "text": "Lacquer after the war"
      },
      {
        "text": "Shirokiya has sold lacquerware on this spot since the early 1700s. The war of 1868 left Aizu’s lacquer trade in ruins, and this shop was one of those that helped build it up again. In 1914, it put up the building you see now: three floors, with the thick walls of a Japanese storehouse and a Western Renaissance front."
      },
      {
        "kind": "heading",
        "text": "One shop in three"
      },
      {
        "text": "The street was the busiest in Aizu until around the 1950s, then it faded. By 1994, one shop in three was empty. The shopkeepers got together, restored the old fronts, and about 30 empty shops have been filled since."
      },
      {
        "kind": "find",
        "text": "Look for the storehouses, wooden shops and Western-style fronts standing side by side."
      },
      {
        "kind": "heading",
        "text": "A habit of repair",
        "thread": true
      },
      {
        "text": "At Amidaji, a tower was saved by being given something to do. This street was saved the same way, shop by shop.",
        "thread": true
      },
      {
        "className": "narrationClose",
        "text": "From here, turn south. It’s time to see what the town did about its castle.",
        "thread": true
      }
    ],
    "distanceMeters": 688,
    "effort": {
      "level": "easy",
      "note": "Flat, along the old merchant street"
    },
    "photoInfo": {
      "creator": "Suikotei",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Shirokiya_Shikkiten.jpg"
    },
    "mapName": "Shirokiya",
    "detoursNote": "This part of the journey comes with a detour: a short side trip worth taking if you’re curious. It’s entirely up to you.",
    "detours": [
      {
        "id": "kokamachiGate",
        "name": "Kokamachi Gate Ruins",
        "memory": "The last of 16 gates",
        "photo": "assets/journey/aizuwakamatsu/moat.jpg",
        "photoAlt": "Tsuruga Castle’s moat in autumn, with red and yellow trees on its bank. The gate ruins aren’t in this picture.",
        "mapPlace": "Kokamachi-guchi Gate Ruins (甲賀町口門跡), Aizuwakamatsu, Fukushima",
        "mapPoint": {
          "lat": 37.496233,
          "lng": 139.931897
        },
        "travelMode": "walking",
        "travelMinutes": 10,
        "stayMinutes": [
          5,
          10
        ],
        "narration": [
          {
            "kind": "heading",
            "text": "A line through the town"
          },
          {
            "text": "In the 1590s, a lord named Gamo Ujisato laid out this town in two halves. Samurai lived inside, near the castle. Townspeople lived outside. Between them ran a deep moat and an earth bank, with 16 gates to pass through."
          },
          {
            "text": "These stones are part of one of those gates. They’re the only gate walls left."
          },
          {
            "kind": "heading",
            "text": "What happened to the rest"
          },
          {
            "text": "There was hard fighting here in 1868, when the new government’s army broke into the town. Three years later, the outer moat was sold off on the condition that it became farmland, and most of it was filled in."
          },
          {
            "kind": "find",
            "text": "Find the big fitted stones beside the road. This is where the line between the two halves of town ran."
          },
          {
            "kind": "heading",
            "text": "The piece that stayed",
            "thread": true
          },
          {
            "text": "The tower at Amidaji was saved by moving. These stones did the opposite, and stayed put while the town changed around them. The road south goes on to the castle. Just before the moat, a sign marks where Aizu formally surrendered.",
            "thread": true
          },
          {
            "className": "narrationClose",
            "text": "You’re on the samurai side now. Keep going south.",
            "thread": true
          }
        ],
        "distanceMeters": 726,
        "effort": {
          "level": "easy",
          "note": "Flat, along town streets"
        },
        "teaser": "The last stones of the 16 gates that once split the town in two.",
        "photoInfo": {
          "creator": "Raita Futo",
          "license": "CC BY 2.0",
          "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
          "source": "https://commons.wikimedia.org/wiki/File:Autumn_in_Aizu-Wakamatsu_(37807791276).jpg"
        },
        "mapName": "Kokamachi Gate",
        "extraMeters": 220
      }
    ]
  },
  "peak": {
    "id": "tsurugaCastle",
    "name": "Tsuruga Castle",
    "memory": "The red roof the town put back",
    "photo": "assets/journey/aizuwakamatsu/castle.jpg",
    "photoAlt": "Tsuruga Castle’s keep on its high base of rough stones, under a blue sky",
    "mapPlace": "Tsuruga Castle, 1-1 Otemachi, Aizuwakamatsu, Fukushima",
    "mapPoint": {
      "lat": 37.48775,
      "lng": 139.92979
    },
    "travelMode": "walking",
    "travelMinutes": 22,
    "stayMinutes": [
      45,
      50
    ],
    "narration": [
      {
        "className": "narrationLead",
        "text": "It was pulled down in 1874. Ninety-one years later, the town put it back."
      },
      {
        "kind": "heading",
        "text": "One month"
      },
      {
        "text": "In 1868, the new government’s army surrounded this castle. When the shelling was at its worst, about 2,500 shells were fired into it. It held for about a month, and then Aizu surrendered. Six years later, only the stone walls were left."
      },
      {
        "kind": "heading",
        "text": "Old stone, new castle"
      },
      {
        "text": "The stone base under the keep is the real thing. It’s more than 400 years old, built from rough stones stacked just as they were found. The keep on top is concrete from 1965, paid for by donations from people who wanted to see their castle again."
      },
      {
        "text": "The roof took longer. In 2011, its dark tiles were changed for red ones, like those the castle had in its last years. The red comes from a glaze that helps them survive Aizu’s freezing winters, and no other castle keep in Japan has them."
      },
      {
        "text": "Inside is a museum. From the top floor, you can see across the Aizu basin to Mount Bandai."
      },
      {
        "kind": "find",
        "text": "Find the marker that says 御三階跡, on the east side of the castle lawn. It shows where a three-story tower stood until 1870."
      },
      {
        "kind": "heading",
        "text": "The empty spot",
        "thread": true
      },
      {
        "text": "You’ve already met that tower. It’s the one standing among the graves at Amidaji. The town saved what it could carry, and when it was able to, it rebuilt the rest.",
        "thread": true
      },
      {
        "className": "narrationClose",
        "text": "One more building got away. This one came home, and it’s a minute’s walk from the marker.",
        "thread": true
      }
    ],
    "distanceMeters": 1675,
    "effort": {
      "level": "easy",
      "note": "A gentle rise, then stairs inside the castle"
    },
    "photoInfo": {
      "creator": "横山智紀",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Turugajo.jpg"
    },
    "mapName": "Tsuruga Castle"
  },
  "afterglow": {
    "id": "rinkaku",
    "name": "Rinkaku Tea House",
    "memory": "The piece that came home",
    "photo": "assets/journey/aizuwakamatsu/rinkaku.jpg",
    "photoAlt": "Rinkaku’s ocher walls and round window behind a mossy gate and a bamboo fence",
    "mapPlace": "Rinkaku Tea House, Tsuruga Castle Park, Aizuwakamatsu, Fukushima",
    "mapPoint": {
      "lat": 37.486893,
      "lng": 139.930712
    },
    "travelMode": "walking",
    "travelMinutes": 3,
    "stayMinutes": [
      20,
      25
    ],
    "narration": [
      {
        "kind": "heading",
        "text": "A place to hide"
      },
      {
        "text": "In 1591, Japan’s most famous tea master, Sen no Rikyu, was ordered to die by the ruler he served. Gamo Ujisato, the lord of this castle, had been one of his students. He gave Rikyu’s son Shoan shelter here in Aizu, and this tea house is said to have been built for him."
      },
      {
        "text": "Three years later, Shoan was pardoned and went home to Kyoto. His grandsons founded the three Sen schools that still lead the tea ceremony today."
      },
      {
        "kind": "heading",
        "text": "Kept for 118 years"
      },
      {
        "text": "When the castle was being cleared in the 1870s, a local tea master named Morikawa Zenbei couldn’t bear to lose it. In 1872, he moved it to his own home. In 1990, it was brought back and set up where it had stood before."
      },
      {
        "kind": "find",
        "text": "Look for the signboards over the two gates and on the tea house. Each was written by the head of a different Sen school."
      },
      {
        "kind": "heading",
        "text": "Two ways to keep something",
        "thread": true
      },
      {
        "text": "The tower found a new life across town and stayed there. The tea house waited at one man’s home until there was a castle to come back to. Between them stands the keep, which the town built again.",
        "thread": true
      },
      {
        "className": "narrationClose",
        "text": "Have some tea. Everything you came looking for is found.",
        "thread": true
      }
    ],
    "distanceMeters": 202,
    "effort": {
      "level": "easy",
      "note": "Flat, across the castle grounds"
    },
    "photoPosition": "82% center",
    "photoInfo": {
      "creator": "Raita Futo",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Tsuruga-jo_castle_park_(37598609530).jpg"
    },
    "mapName": "Rinkaku"
  },
  "suggestions": [
    {
      "id": "aizu-aizu-station-lead",
      "journeyId": "aizuwakamatsu",
      "stopId": "aizuStation",
      "stage": "departure",
      "category": "lookCloser",
      "lead": true,
      "body": "Before you set off, press the red button by the big Akabeko outside the station. It nods its head, says hello and sings.",
      "sources": [
        "https://www.gltjp.com/en/directory/item/13773/"
      ],
      "checked": "2026-12-25",
      "status": "published"
    },
    {
      "id": "aizu-aizu-station-leave-bag",
      "journeyId": "aizuwakamatsu",
      "stopId": "aizuStation",
      "stage": "departure",
      "category": "goodToKnow",
      "title": "Leave your bag here",
      "body": "There are coin lockers outside the ticket gates, and staff at the station’s tourist center can help in English.",
      "sources": [
        "https://www.gltjp.com/en/directory/item/13773/"
      ],
      "checked": "2026-12-25",
      "status": "published"
    },
    {
      "id": "aizu-amidaji-lead",
      "journeyId": "aizuwakamatsu",
      "stopId": "amidaji",
      "stage": "discovery",
      "category": "lookCloser",
      "lead": true,
      "body": "Count the floors of the tower from outside. You’ll get three, but there are four inside.",
      "sources": [
        "https://www.aizukanko.com/spot/226",
        "https://tabi-mag.jp/hs0119/"
      ],
      "checked": "2026-12-25",
      "status": "published"
    },
    {
      "id": "aizu-amidaji-grave-under",
      "journeyId": "aizuwakamatsu",
      "stopId": "amidaji",
      "stage": "discovery",
      "category": "hiddenDiscovery",
      "title": "A grave under another name",
      "body": "Saito Hajime changed his name to Fujita Goro after the war. He’s in the Fujita family grave, so look for the name 藤田.",
      "sources": [
        "https://www.aizukanko.com/spot/226",
        "https://www.aizukanko.com/course/772"
      ],
      "checked": "2026-12-25",
      "status": "published"
    },
    {
      "id": "aizu-amidaji-coffee-tiny",
      "journeyId": "aizuwakamatsu",
      "stopId": "amidaji",
      "stage": "discovery",
      "category": "takeABreak",
      "title": "Coffee in a tiny station",
      "body": "Nanukamachi Station, just across from the temple, has a café inside with cold-drip coffee and juice from local fruit. It’s closed on Wednesdays and New Year’s Day.",
      "time": "About 2 minutes’ walk",
      "cost": "Coffee from about ¥605",
      "sources": [
        "https://www.aizukanko.com/spot/1194"
      ],
      "checked": "2026-12-25",
      "status": "published"
    },
    {
      "id": "aizu-nanukamachi-lead",
      "journeyId": "aizuwakamatsu",
      "stopId": "nanukamachi",
      "stage": "build",
      "category": "lookCloser",
      "lead": true,
      "body": "Go into Shirokiya even if you’re not shopping. Look at the old lamps and the stair rail as well as the lacquer.",
      "sources": [
        "https://www.aizukanko.com/spot/10",
        "https://tabi-mag.jp/hs0028/"
      ],
      "checked": "2026-12-25",
      "status": "published"
    },
    {
      "id": "aizu-nanukamachi-miso-skewers",
      "journeyId": "aizuwakamatsu",
      "stopId": "nanukamachi",
      "stage": "build",
      "category": "tasteLocal",
      "title": "Miso skewers by the fire",
      "body": "Mitsutaya grills tofu, konnyaku, taro and dried herring over charcoal and brushes them with sweet miso, in an old miso storehouse. It’s closed on Wednesdays and from December 31 to January 2.",
      "time": "About 2 minutes’ walk from Shirokiya. Food is served 10:30 AM to 4:30 PM",
      "cost": "¥2,000 for the set",
      "sources": [
        "https://www.aizukanko.com/spot/12",
        "https://www.aizukanko.com/course/778"
      ],
      "checked": "2026-12-25",
      "status": "published"
    },
    {
      "id": "aizu-kokamachi-gate-lead",
      "journeyId": "aizuwakamatsu",
      "stopId": "kokamachiGate",
      "stage": "detour",
      "category": "hiddenDiscovery",
      "lead": true,
      "body": "Walk past the stones from north to south. In the 1600s, that took you from the townspeople’s side to the samurai’s.",
      "sources": [
        "https://www.aizukanko.com/spot/145",
        "https://www.aizukanko.com/course/770"
      ],
      "checked": "2026-12-25",
      "status": "published"
    },
    {
      "id": "aizu-tsuruga-castle-lead",
      "journeyId": "aizuwakamatsu",
      "stopId": "tsurugaCastle",
      "stage": "peak",
      "category": "quietMoment",
      "lead": true,
      "body": "On the top floor, find Mount Bandai to the northeast. Then turn left until you’re facing just west of north, toward the streets you walked to get here.",
      "sources": [
        "https://www.aizukanko.com/spot/134"
      ],
      "checked": "2026-12-25",
      "status": "published"
    },
    {
      "id": "aizu-tsuruga-castle-keep-lawn",
      "journeyId": "aizuwakamatsu",
      "stopId": "tsurugaCastle",
      "stage": "peak",
      "category": "photoSpot",
      "title": "The keep across the lawn",
      "body": "From the south side of the main lawn, a long white gallery leads your eye straight to the keep.",
      "photo": {
        "src": "assets/journey/aizuwakamatsu/photo-spot-keep.jpg",
        "alt": "A long white gallery with a red-tiled roof leading across the frame to Tsuruga Castle’s keep",
        "author": "くろふね",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:%E8%8B%A5%E6%9D%BE%E5%9F%8E%EF%BC%88%E9%B6%B4%E3%83%B6%E5%9F%8E%EF%BC%8920220917-P1003471.jpg"
      },
      "guide": {
        "stand": "On the wide gravel path by the main lawn inside the castle, south of the keep, with the long white gallery on your left.",
        "face": "North-northwest, toward the keep.",
        "frame": "Let the gallery come in from the left and put the keep right of center, with some sky above the roof.",
        "camera": "A normal phone lens is enough. Hold it level so the walls stay straight.",
        "light": "Any time it’s sunny. You’re facing north, so the sun is behind you or to the side.",
        "access": "The lawn is free to walk on without a castle ticket. It can be snowy in winter."
      },
      "sources": [
        "https://commons.wikimedia.org/wiki/File:%E8%8B%A5%E6%9D%BE%E5%9F%8E%EF%BC%88%E9%B6%B4%E3%83%B6%E5%9F%8E%EF%BC%8920220917-P1003471.jpg",
        "https://www.tsurugajo.com/tsurugajo/park/"
      ],
      "checked": "2026-12-25",
      "status": "published"
    },
    {
      "id": "aizu-tsuruga-castle-stairs-v",
      "journeyId": "aizuwakamatsu",
      "stopId": "tsurugaCastle",
      "stage": "peak",
      "category": "lookCloser",
      "title": "Stairs in a V",
      "body": "On the inside of the castle walls, look for two flights of stone steps that meet in a V. They let defenders get to the top without the stairs sticking out, and they’re rare in Japan.",
      "sources": [
        "https://www.tsurugajo.com/tsurugajo/park/"
      ],
      "checked": "2026-12-25",
      "status": "published"
    },
    {
      "id": "aizu-tsuruga-castle-free-walk",
      "journeyId": "aizuwakamatsu",
      "stopId": "tsurugaCastle",
      "stage": "peak",
      "category": "goodToKnow",
      "title": "A free walk in English",
      "body": "On some days, an English-speaking guide leads a free walk around the castle grounds. You don’t need to book. Check the castle’s website for the days, then go to the tourist information center in the park.",
      "time": "20 to 30 minutes",
      "cost": "Free",
      "access": "It stays outside the keep",
      "sources": [
        "https://www.tsurugajo.com/2026/11/01/24643/"
      ],
      "checked": "2026-12-25",
      "status": "published"
    },
    {
      "id": "aizu-rinkaku-lead",
      "journeyId": "aizuwakamatsu",
      "stopId": "rinkaku",
      "stage": "afterglow",
      "category": "quietMoment",
      "lead": true,
      "body": "Order a bowl of matcha and sit looking at the tea house for a while. It comes with a soft steamed bun, and last orders are at 4 PM.",
      "sources": [
        "https://www.tsurugajo.com/tsurugajo/rinkaku/"
      ],
      "checked": "2026-12-25",
      "status": "published"
    },
    {
      "id": "aizu-rinkaku-red-bridge",
      "journeyId": "aizuwakamatsu",
      "stopId": "rinkaku",
      "stage": "afterglow",
      "category": "photoSpot",
      "title": "The red bridge",
      "body": "Roka Bridge crosses the moat on the east side of the castle, between some of the tallest stone walls in eastern Japan.",
      "photo": {
        "src": "assets/journey/aizuwakamatsu/photo-spot-bridge.jpg",
        "alt": "The red railings of Roka Bridge leading in to a gap between two high stone walls",
        "author": "Bernie Ongewe",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ttsuruga-j%C5%8D_Castle_no.2.jpg"
      },
      "guide": {
        "stand": "On Roka Bridge, near its east end. It’s about 4 minutes’ walk from the tea house.",
        "face": "West, back toward the castle walls.",
        "frame": "Use the red railings as two lines that lead in to the gap between the walls.",
        "camera": "Go a little wide, and stand in the middle so both railings match.",
        "light": "Morning, with the sun behind you. In the afternoon, you’ll be facing it.",
        "access": "It’s a public footbridge. Keep to one side when others want to cross."
      },
      "sources": [
        "https://commons.wikimedia.org/wiki/File:Ttsuruga-j%C5%8D_Castle_no.2.jpg",
        "https://www.tsurugajo.com/tsurugajo/park/"
      ],
      "checked": "2026-12-25",
      "status": "published"
    }
  ],
  "photoPosition": "27% center",
  "photoInfo": {
    "creator": "Raita Futo",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Tsuruga-jo_castle_(37807740366).jpg"
  },
  "aiMade": true,
  "timeZone": "Asia/Tokyo",
  "openingHours": {
    "Amidaji Temple": "unknown",
    "Shirokiya Lacquerware": "Mo,Tu,Th-Su 09:30-17:30; Oct-Nov 09:30-17:30; Dec 30-Jan 03 off",
    "Tsuruga Castle": "08:30-17:00",
    "Rinkaku Tea House": "08:30-17:00"
  },
  "transport": {
    "ways": [
      "Train",
      "Walk"
    ],
    "parking": [
      {
        "name": "Nishidemaru car park, Tsuruga Castle",
        "detail": "200 spaces, on the west side of the castle.",
        "price": "¥200 for the first hour, then ¥100 an hour"
      }
    ],
    "transit": [
      {
        "name": "Ban-etsu West Line",
        "detail": "From Koriyama to Aizu-Wakamatsu Station, about 65 minutes.",
        "price": ""
      },
      {
        "name": "Haikara-san and Akabe loop buses",
        "detail": "Between the castle and the station, for the way back.",
        "price": "¥250 a ride, ¥700 for a day pass"
      }
    ]
  },
  "studio": {
    "at": "2026-12-26T00:33:06.576Z"
  }
}, (ref) => PHOTOS[ref])
