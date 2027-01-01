// src/data/events-2027.ts — v8.B, the 2027 calendar.
//
// Source of record: data/monterey_santacruz_events_jan_jul_2027.csv. When the
// two disagree the CSV wins, and src/__tests__/events2027.test.js fails the
// build if they drift (same rule as events-2026.ts).
//
// Same row shape as the 2026 dataset (RegionalEvent), with two differences:
//   - `months` are 2027 months, and their hubs live at /events/2027/<month>/
//     (operator decision 2026-12-18: the year-less /events/<month>/ pages stay
//     exactly as they are; 2027 gets new year-in-URL hubs).
//   - `year: 2027` marks the row, so shared templates can tell the two apart.
//
// Data rules (unchanged from 2026):
//   - every fact from the organiser's own page or an official body; the
//     per-event research, with a claim → URL map, is in data/research/v8b/
//   - no date the organiser has not published: undated rows carry no start/end
//     and render "Date not yet announced", and get no Event JSON-LD
//   - expected_visitor_level never reaches the site (the 2027 CSV leaves it blank)
import { regionalEvents, eventHref, type RegionalEvent } from "./events-2026";

export type MonthKey2027 =
  | "january" | "february" | "march" | "april" | "may" | "june"
  | "july" | "august" | "september" | "october" | "november" | "december";

export type RegionalEvent2027 = Omit<RegionalEvent, "months"> & {
  months: MonthKey2027[];
  year: 2027;
};

const NAMES: MonthKey2027[] = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
];

export const MONTHS_2027: { key: MonthKey2027; label: string; iso: string }[] = NAMES.map((key, i) => ({
  key,
  label: `${key[0]!.toUpperCase()}${key.slice(1)} 2027`,
  iso: `2027-${String(i + 1).padStart(2, "0")}`,
}));

export const monthMeta2027 = (key: MonthKey2027) => {
  const m = MONTHS_2027.find((x) => x.key === key);
  if (!m) throw new Error(`Unknown 2027 month "${key}"`);
  return m;
};

export const monthHref2027 = (key: MonthKey2027) => `/events/2027/${key}/`;
export const EVENTS_2027_HREF = "/events/2027/";

export const regionalEvents2027: RegionalEvent2027[] = [
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/santa-cruz-fungus-fair.json (confidence: medium).
    // 2027 date source: https://www.ffsc.us/santa-cruz-fungus-fair
    //   https://buytickets.at/ffsc/2391260/r/ffsc
    //   https://www.ffsc.us/fair-schedule/2027
    //   https://www.ffsc.us/fungus-fair-info/faqs-and-directions-to-the-fungus-fair
    //   https://www.ffsc.us/news/santa-cruz-fungus-fair-logo-design-contest-2027
    //   https://www.ffsc.us/santa-cruz-fungus-fair
    //   https://www.santacruzca.gov/Government/City-Departments/Parks-Recreation/Community-Spaces/London-Nelson-Community-Center/Events/2026-Fungus-Fair
    slug: "santa-cruz-fungus-fair",
    name: "Santa Cruz Fungus Fair",
    county: "Santa Cruz",
    cityText: "London Nelson Community Center, Santa Cruz",
    city: "Santa Cruz",
    venue: "London Nelson Community Center",
    streetAddress: "301 Center St",
    postalCode: "95060",
    months: [
      "january"
    ],
    dateText: "January 8-10, 2027",
    start: "2027-01-08",
    end: "2027-01-10",
    times: [
      {
        "day": "Friday 8 January 2027",
        "hours": "2pm–5pm"
      },
      {
        "day": "Saturday 9 and Sunday 10 January 2027",
        "hours": "9am–5pm"
      }
    ],
    timesConfidence: "official",
    startTime: "14:00",
    category: "Nature / Science Festival",
    officialWebsite: "https://www.ffsc.us/santa-cruz-fungus-fair",
    referenceUrls: [
      "https://www.ffsc.us/santa-cruz-fungus-fair",
      "https://www.ffsc.us/fungus-fair-info/faqs-and-directions-to-the-fungus-fair",
      "https://buytickets.at/ffsc/2391260/r/ffsc"
    ],
    description: "A mushroom fair at London Nelson Community Center with a recreated fungi forest, identification help, talks, crafts and mushroom food.",
    seoTitle: "Santa Cruz Fungus Fair 2027: Dates, Tickets & Parking",
    headline: "Santa Cruz Fungus Fair 2027 at London Nelson Community Center",
    metaDescription: "Santa Cruz Fungus Fair 2027 is January 8–10 at London Nelson Community Center: hours, ticket prices, free areas, talks and parking.",
    intro: "The 2027 Santa Cruz Fungus Fair runs from Friday 8 to Sunday 10 January 2027 at London Nelson Community Center in downtown Santa Cruz: 2pm to 5pm on Friday, then 9am to 5pm on Saturday and Sunday. It is a ticketed fair run by the Fungus Federation of Santa Cruz and the Santa Cruz Museum of Natural History: advance general admission starts at $10, children under 12 get in free, and the hallway exhibits and vendor areas are free to browse.",
    sections: [
      {
        "heading": "Tickets: what's free and what needs a ticket",
        "body": [
          "A general admission ticket gets you into the fungi forest and mushroom displays, the craft room, and the open talks and demos, space permitting. The box office sells timed-entry tickets: $12 for adults on Friday, $17 for adults on later days, and $10 for students and seniors. Children under 12 are free.",
          "Headliner talks in Room 3 need a general admission ticket plus a $5 talk ticket each; children under 12 still need a free talk ticket. The vendor areas in Laurel Park, plus the indoor vendor rooms, food court and hallway art, are free (space permitting). Once your hand is stamped you can stay for the rest of that day."
        ]
      },
      {
        "heading": "Inside the fair: mushroom displays, talks and crafts",
        "body": [
          "The centrepiece is the Great Hall, a recreated woodland where volunteers lay out hundreds of species of local fungi, collected and labelled in the days before the fair. Science advisors are on hand to answer questions and to identify mushrooms you bring in.",
          "The 2027 talk schedule runs across Friday, Saturday and Sunday, starting on Friday afternoon. The smaller Room 1 talks are free with a general admission stamp on a first-come basis. There are also mushroom crafts such as fabric dyeing, and food and craft vendors on Saturday and Sunday. A separate-ticket After Hours Dinner is on Friday 8 January, 5:30–9pm."
        ]
      },
      {
        "heading": "Getting to London Nelson Community Center and parking",
        "body": [
          "The fair is at London Nelson Community Center, 301 Center Street, at Laurel Park, a short walk from downtown Santa Cruz. The organiser points to nearby street parking (check signs), extra spaces on Center Street near the police station, and downtown lots a few minutes' walk away. A few disabled-placard spaces are next to the building.",
          "The closest Santa Cruz Metro stop is Laurel & Center. If you want to see a talk, the organiser recommends arriving at least 30 minutes early, as entry lines grow before each talk."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Santa Cruz Fungus Fair 2027?",
        "a": "Friday 8 to Sunday 10 January 2027: 2pm to 5pm on Friday and 9am to 5pm on Saturday and Sunday."
      },
      {
        "q": "How much are Santa Cruz Fungus Fair tickets?",
        "a": "Advance general admission is $12 for adults on Friday, $17 for adults on later days, and $10 for students and seniors. Children under 12 are free. Headliner talks are $5 each on top of admission."
      },
      {
        "q": "Is any of the Fungus Fair free?",
        "a": "Yes. The vendor areas in Laurel Park, the indoor vendor rooms, the food court and the hallway artwork are free. The mushroom displays, craft room and talks need a ticket."
      },
      {
        "q": "Where do you park for the Santa Cruz Fungus Fair?",
        "a": "Use street parking near London Nelson Community Center (check signs), extra parking on Center Street near the police station, or downtown lots a few minutes' walk away."
      },
      {
        "q": "Can I bring a mushroom to be identified?",
        "a": "Yes. Science advisors and experienced club members identify wild mushrooms that visitors bring in."
      }
    ],
    admission: {
      "kind": "ticketed",
      "from": 10,
      "currency": "USD"
    },
    organizer: {
      "type": "Organization",
      "name": "Fungus Federation of Santa Cruz",
      "url": "https://www.ffsc.us/"
    },
    recurrence: "The organisers call it the annual Santa Cruz Fungus Fair, held each January; the 2027 theme is \"Entangled Beauty: The Art & Science of Fungi\".",
    updated: "2026-12-31",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/big-sur-foragers-festival.json (confidence: medium).
    //   https://www.bigsurforagersfestival.org/
    slug: "big-sur-foragers-festival",
    name: "Big Sur Foragers Festival",
    county: "Monterey",
    cityText: "Big Sur Lodge, Big Sur",
    city: "Big Sur",
    venue: "Big Sur Lodge",
    months: [
      "january"
    ],
    dateText: "",
    category: "Food & Drink",
    officialWebsite: "https://www.bigsurforagersfestival.org/",
    referenceUrls: [
      "https://www.bigsurforagersfestival.org/"
    ],
    description: "A four-day festival of foraged-mushroom dinners, guided hikes and a chef competition in Big Sur, raising money for the Big Sur Health Center.",
    seoTitle: "Big Sur Foragers Festival 2027: Dates & Fungus Face Off",
    headline: "Big Sur Foragers Festival: Mushrooms, Hikes and a Chef Face-Off",
    metaDescription: "Big Sur Foragers Festival 2027 dates aren't announced yet. What the festival is, the Fungus Face Off, and who it supports.",
    intro: "The organisers have not announced dates for a 2027 Big Sur Foragers Festival yet; the most recent edition ran from 22 to 25 January 2026, with Big Sur Lodge as host venue. The four-day festival pairs foraged-mushroom cooking at Big Sur restaurants with guided hikes and mushroom education, and its ticketed Fungus Face Off chef competition sold out in 2026. Proceeds go to the Big Sur Health Center. Ticket prices have not been published for 2027.",
    sections: [
      {
        "heading": "The Fungus Face Off",
        "body": [
          "The festival's centrepiece is the Fungus Face Off, an afternoon where Big Sur chefs and wineries serve dishes built around foraged ingredients. The 2026 Face Off sold out, and awards went to Wild Plum Café, Big Sur River Inn, Deetjen's and Terry's Restaurant + Lounge.",
          "Tickets have been sold through Eventbrite, linked from the festival website. No 2027 ticket details are out yet."
        ]
      },
      {
        "heading": "Hikes, mushroom education and the health center",
        "body": [
          "Guided hikes and mushroom education are a core part of the festival, and Big Sur Lodge hosts the event and houses the hike leaders and mushroom experts.",
          "The festival has traditionally raised money for the Big Sur Health Center, the coast's non-profit clinic, which receives the proceeds to support local health care."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Big Sur Foragers Festival 2027?",
        "a": "Dates have not been announced. The last festival ran 22–25 January 2026."
      },
      {
        "q": "Where is the Big Sur Foragers Festival held?",
        "a": "Big Sur Lodge is the festival's host venue, with events at Big Sur area restaurants."
      },
      {
        "q": "Is the Big Sur Foragers Festival free?",
        "a": "No. The Fungus Face Off is ticketed, and 2027 prices have not been published."
      },
      {
        "q": "Who benefits from the festival?",
        "a": "Proceeds go to the Big Sur Health Center, the non-profit clinic on the Big Sur coast."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "Big Sur Foragers Festival",
      "url": "https://www.bigsurforagersfestival.org/"
    },
    recurrence: "The organisers describe it as a four-day festival that has traditionally served as a fundraiser for the Big Sur Health Center; they publish no annual-schedule wording.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/att-pebble-beach-pro-am.json (confidence: high).
    // 2027 date source: https://www.attpbgolf.com/content/uploads/2026/05/2027-ATT-Pebble-Beach-Pro-Am-Fact-Sheet_5.15.pdf
    //   https://www.attpbgolf.com/content/uploads/2026/05/2027-ATT-Pebble-Beach-Pro-Am-Fact-Sheet_5.15.pdf
    //   https://www.attpbgolf.com/faqs/
    //   https://www.attpbgolf.com/spectators/transportation
    //   https://www.attpbgolf.com/tickets/
    //   https://www.attpbgolf.com/tournament/
    slug: "att-pebble-beach-pro-am",
    name: "AT&T Pebble Beach Pro-Am",
    county: "Monterey",
    cityText: "Pebble Beach (Pebble Beach Golf Links & Spyglass Hill)",
    city: "Pebble Beach",
    venue: "Pebble Beach Golf Links and Spyglass Hill Golf Course",
    months: [
      "february"
    ],
    dateText: "February 1-7, 2027",
    start: "2027-02-01",
    end: "2027-02-07",
    times: [
      {
        "day": "Monday 1 – Wednesday 3 February",
        "hours": "Practice rounds 7:10am–4pm, closed to spectators"
      },
      {
        "day": "Thursday 4 February",
        "hours": "Round 1 from about 8:45am to 4pm; gates 7am"
      },
      {
        "day": "Friday 5 February",
        "hours": "Round 2 from about 8:45am to 4pm; gates 7am"
      },
      {
        "day": "Saturday 6 February",
        "hours": "Round 3 from 8:27am to 4pm; gates 7am"
      },
      {
        "day": "Sunday 7 February",
        "hours": "Final round from about 7:57am to 3:30pm; gates 7am"
      }
    ],
    timesConfidence: "official",
    startTime: "07:10",
    endTime: "16:00",
    category: "Sports / Golf",
    officialWebsite: "https://www.attpbgolf.com/",
    referenceUrls: [
      "https://www.attpbgolf.com/content/uploads/2026/05/2027-ATT-Pebble-Beach-Pro-Am-Fact-Sheet_5.15.pdf",
      "https://www.attpbgolf.com/tournament/",
      "https://www.attpbgolf.com/tickets/"
    ],
    description: "PGA Tour Signature Event pairing 80 professionals with 80 amateurs at Pebble Beach Golf Links and Spyglass Hill.",
    seoTitle: "Pebble Beach Pro-Am 2027: Dates, Tickets, Parking & Shuttles",
    headline: "AT&T Pebble Beach Pro-Am, February 1–7, 2027",
    metaDescription: "AT&T Pebble Beach Pro-Am runs February 1–7, 2027. Round-by-round schedule, free CSUMB parking and shuttles, kids' tickets and bag rules.",
    intro: "The 2027 AT&T Pebble Beach Pro-Am runs Monday 1 February to Sunday 7 February 2027, with practice rounds Monday to Wednesday and tournament rounds Thursday to Sunday. The practice days are closed to the public, so spectators can go Thursday 4 to Sunday 7 February only; gates open at 7am. Play is split between Pebble Beach Golf Links and Spyglass Hill on Thursday and Friday, then moves to Pebble Beach alone for the weekend. It is a ticketed PGA Tour Signature Event with 80 professionals and 80 amateurs; tickets are on sale now at demand-based prices, and children 15 and under get in free with a ticketed adult. There is no spectator parking inside Pebble Beach: park free at CSU Monterey Bay in Marina and take the shuttle.",
    sections: [
      {
        "heading": "Round-by-round schedule for 2027",
        "body": [
          "Monday 1 to Wednesday 3 February are practice days, 7:10am to 4pm, and the organiser says they are closed to the public: there are no spectator tickets for those days.",
          "The first and second rounds on Thursday 4 and Friday 5 February are played over both Pebble Beach Golf Links and Spyglass Hill, with first tee times at 8:45am on the tournament fact sheet and 8:50am on its spectators page; play runs to about 4pm. The third round on Saturday 6 February tees off at 8:27am, and the final round on Sunday 7 February is estimated to start at 7:57am and finish around 3:30pm — both at Pebble Beach Golf Links.",
          "The purse is $20 million. If the event is tied after 72 holes, a sudden-death playoff starts on the 18th hole. Collin Morikawa is the defending champion from 2026. Pairings are released after 6pm on the Tuesday of tournament week.",
          "On TV (Pacific time): Golf Channel 12pm–4pm Thursday and Friday; Saturday Golf Channel 10am–12pm then CBS 12pm–4pm; Sunday Golf Channel 10am–12pm then CBS 12pm–3:30pm."
        ]
      },
      {
        "heading": "Tickets, kids and military passes",
        "body": [
          "General admission on Thursday and Friday covers both Pebble Beach and Spyglass Hill; on Saturday and Sunday it covers Pebble Beach only. Tickets are sold through Ticketmaster and are dynamically priced, so the organiser does not publish a fixed price.",
          "Children 15 and under are admitted free to the grounds with a ticketed adult; anyone two or older needs a ticket for hospitality venues. Clint's is the hospitality ticket, open 9am to 4pm and including general admission. Discounted tickets are offered to students and educators with a .edu email address.",
          "Active, reserve, retired and veteran military, National Guard members and first responders can get up to two one-day tickets (Thursday to Sunday) for a nominal fee."
        ]
      },
      {
        "heading": "Gates and opening times",
        "body": [
          "All spectator gates open at 7am. The Pebble Beach Main Entrance on Forest Lake Road and the Carmel Entrance on 17-Mile Drive close at 4pm Thursday to Saturday and 3pm on Sunday. The Spyglass Hill gate on Stevenson Drive is open Thursday and Friday only, 7am to 3pm. The organiser says times may change.",
          "Grandstands at Pebble Beach (holes 7, 8 and 13 to 18) are open seating. Fans 18 and under can ask for autographs in designated zones. The spectator guide goes up on the Monday of tournament week."
        ]
      },
      {
        "heading": "Parking at CSUMB and spectator shuttles",
        "body": [
          "There is no general-admission parking inside Pebble Beach and none at Spyglass Hill. Free spectator parking is at CSU Monterey Bay in Marina (Highway 1 Exit 406), near 2nd and 5th Street, with free shuttles to the Pebble Beach Main Gate from 6:30am Thursday to Sunday. The organiser's transportation page says the last shuttle runs at 6:30pm and its FAQ says 5:30pm, so plan on the earlier time. Strollers are allowed on the shuttles.",
          "For 2027 the organiser says the City of Pacific Grove is running free shuttles every half hour from the Pacific Grove Museum of Natural History at 165 Forest Avenue (its FAQ still says there is a fee; hours are not published). Carmel offers parking and express shuttles for a fee; the price and times are not on the tournament's pages.",
          "ADA parking is at Bird Rock on 17-Mile Drive, with free shuttles to the courses and dedicated viewing areas. Rideshare drop-off and pick-up is only on Forest Lake Road near the main shuttle stop, and drivers may not wait there. On Thursday and Friday a free course-to-course shuttle links Pebble Beach Golf Links and Spyglass Hill, 6am to 5pm."
        ]
      },
      {
        "heading": "Bag, camera, food and pet rules",
        "body": [
          "Opaque bags bigger than 6 x 6 x 6 inches, including backpacks, camera bags and chair bags, are not allowed in, and everything is searched. The organiser's pages differ on clear bags, so check its FAQ before bringing one.",
          "Cameras are not allowed, but phone photos are fine with the phone on silent and the flash off; live streaming is prohibited. Outside food and drink are not allowed; food and drink are sold on the course, and there is an ATM in the Pebble Beach Golf Links pro shop by the 1st tee. Pets are banned except service dogs."
        ]
      },
      {
        "heading": "Fan events and getting around Pebble Beach",
        "body": [
          "Après at The Hay, the Pebble Beach short course, is open to all fans on Friday and Saturday from 2pm to 5pm and on Sunday from 1pm to 4pm. There is also a fan zone with golf simulators at The Triangle.",
          "17-Mile Drive normally opens sunrise to sunset at $12.50 a car, and Pebble Beach Company says its hours can change during the Pro-Am. No 2027 closures or restrictions have been published. Separately, Pebble Beach says its Pacific Grove Gate is currently closed to cars, bikes and pedestrians. Neither Caltrans nor MST had posted tournament-week advisories when we checked on 1 January."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the AT&T Pebble Beach Pro-Am 2027?",
        "a": "February 1–7, 2027. Practice rounds run Monday to Wednesday and tournament rounds Thursday 4 to Sunday 7 February."
      },
      {
        "q": "Can you watch the Pebble Beach Pro-Am practice rounds?",
        "a": "No. The Monday to Wednesday practice rounds are closed to the public. Spectator days are Thursday to Sunday."
      },
      {
        "q": "What time do the Pro-Am gates open?",
        "a": "7am every spectator day. Gates close at 4pm Thursday to Saturday and 3pm on Sunday; the Spyglass Hill gate is open Thursday and Friday only."
      },
      {
        "q": "How much are Pebble Beach Pro-Am tickets?",
        "a": "The organiser uses demand-based pricing through Ticketmaster and does not publish a fixed price. Children 15 and under get in free with a ticketed adult."
      },
      {
        "q": "Where do you park for the Pebble Beach Pro-Am?",
        "a": "Not inside Pebble Beach. Park free at CSU Monterey Bay in Marina (Exit 406) and take the free shuttle from 6:30am, Thursday to Sunday. Pacific Grove runs free shuttles from 165 Forest Avenue, and Carmel has paid parking with shuttles."
      },
      {
        "q": "Which courses host the 2027 Pro-Am?",
        "a": "Pebble Beach Golf Links and Spyglass Hill Golf Course share the first two rounds; Saturday and Sunday are played at Pebble Beach Golf Links only."
      },
      {
        "q": "Can I bring a bag or camera to the Pebble Beach Pro-Am?",
        "a": "Opaque bags larger than 6 x 6 x 6 inches are not allowed, and all items are searched. Cameras are banned; phone photos are allowed on silent with no flash."
      },
      {
        "q": "Can you bring dogs to the Pebble Beach Pro-Am?",
        "a": "No. Pets are not allowed on any course; only service dogs are permitted."
      }
    ],
    guideLink: { href: "/17-mile-drive/", label: "17-Mile Drive guide", blurb: "The road through Pebble Beach: gates, the $12.50 fee and refund, stops and the map." },
    organizer: {
      "type": "Organization",
      "name": "Monterey Peninsula Foundation",
      "url": "https://www.attpbgolf.com/"
    },
    recurrence: "The organiser describes 2027 as the tournament's fourth year as a PGA Tour Signature Event.",
    updated: "2027-01-01",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/santa-cruz-clam-chowder-cook-off.json (confidence: medium).
    // 2027 date source: https://beachboardwalk.com/clam-chowder-cook-off/
    //   https://beachboardwalk.com/
    //   https://beachboardwalk.com/clam-chowder-cook-off/
    //   https://beachboardwalk.com/clam-chowder-cook-off/team-info/
    //   https://beachboardwalk.com/events/
    //   https://www.santacruzca.gov/City-News-Press-Releases/New-page-5
    slug: "santa-cruz-clam-chowder-cook-off",
    name: "Santa Cruz Clam Chowder Cook-Off",
    county: "Santa Cruz",
    cityText: "Santa Cruz Beach Boardwalk, Santa Cruz",
    city: "Santa Cruz",
    venue: "Santa Cruz Beach Boardwalk",
    months: [
      "february"
    ],
    dateText: "February 20-21, 2027",
    start: "2027-02-20",
    end: "2027-02-21",
    category: "Food / Competition",
    officialWebsite: "https://beachboardwalk.com/clam-chowder-cook-off/",
    referenceUrls: [
      "https://beachboardwalk.com/clam-chowder-cook-off/",
      "https://beachboardwalk.com/clam-chowder-cook-off/team-info/",
      "https://www.santacruzca.gov/City-News-Press-Releases/New-page-5"
    ],
    description: "A two-day clam chowder competition at the Santa Cruz Beach Boardwalk, where the public buys tasting kits and votes for a People's Choice winner.",
    seoTitle: "Santa Cruz Clam Chowder Cook-Off 2027: Dates & Tasting Kits",
    headline: "Clam Chowder Cook-Off 2027 at the Santa Cruz Beach Boardwalk",
    metaDescription: "Santa Cruz Clam Chowder Cook-Off 2027 is February 20–21 at the Beach Boardwalk. Tasting kit price, what's in a kit, where to buy, and how the day runs.",
    intro: "The Santa Cruz Clam Chowder Cook-Off returns to the Santa Cruz Beach Boardwalk on Saturday 20 and Sunday 21 February 2027, rain or shine. Amateur and professional teams cook chowder for judges, and visitors taste with a paid tasting kit, listed at $18 on the Boardwalk's page. The cook-off is run by the City of Santa Cruz Parks & Recreation with the Boardwalk, and proceeds go to city Parks & Recreation programs.",
    sections: [
      {
        "heading": "Tasting kits: price, what's inside and where to buy",
        "body": [
          "The Boardwalk lists tasting kits at $18. Each comes with six taste tickets, a spoon, a cup and a People's Choice ballot, and a kit is good on either day. Kits are non-refundable.",
          "Kits can be bought online in advance until a cut-off date, then only on the day from booths at the Boardwalk's Main Entrance, Entrance 3 and Entrance 5. The Boardwalk page currently gives two different online cut-off dates (7 and 17 February 2027), so check the page before relying on either."
        ]
      },
      {
        "heading": "How the cook-off weekend runs",
        "body": [
          "The Boardwalk says amateur teams cook on Saturday and professional teams on Sunday. Tasting-kit sales open at 10am and winners are announced at 4pm. Full 2027 day-by-day times have not been confirmed.",
          "In 2026, the 45th edition, the City's schedule had sales tents opening at 10am, cooking starting at 11am and public tasting from 1pm. Entries span classic New England-style and Manhattan-inspired chowders."
        ]
      },
      {
        "heading": "Entering a chowder team",
        "body": [
          "Teams enter through the Boardwalk's team information page, which says the event is held rain or shine. The Boardwalk's homepage gives 7 February 2027 as the team entry deadline."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Santa Cruz Clam Chowder Cook-Off 2027?",
        "a": "Saturday 20 and Sunday 21 February 2027 at the Santa Cruz Beach Boardwalk, rain or shine."
      },
      {
        "q": "How much are tasting kits at the Clam Chowder Cook-Off?",
        "a": "The Boardwalk lists kits at $18, each with six taste tickets, a spoon, a cup and a People's Choice ballot."
      },
      {
        "q": "Can I buy tasting kits on the day?",
        "a": "Yes. After online sales close, kits are sold at booths at the Main Entrance, Entrance 3 and Entrance 5."
      },
      {
        "q": "Which day do the professionals cook?",
        "a": "Amateur teams cook on Saturday and professional teams on Sunday, according to the Boardwalk."
      },
      {
        "q": "Who benefits from the cook-off?",
        "a": "Proceeds go to City of Santa Cruz Parks & Recreation programs."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "City of Santa Cruz Parks & Recreation and the Santa Cruz Beach Boardwalk",
      "url": "https://beachboardwalk.com/clam-chowder-cook-off/"
    },
    recurrence: "The City called the February 2026 cook-off the 45th annual; the Boardwalk's events page calls 2027 the 46th.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/watsonville-film-festival.json (confidence: high).
    // 2027 date source: https://watsonvillefilmfest.org/submissions
    //   https://watsonvillefilmfest.org/
    //   https://watsonvillefilmfest.org/submissions
    //   https://watsonvillefilmfest.org/vision
    slug: "watsonville-film-festival",
    name: "Watsonville Film Festival",
    county: "Santa Cruz",
    cityText: "Watsonville",
    city: "Watsonville",
    months: [
      "march"
    ],
    dateText: "March 4-13, 2027",
    start: "2027-03-04",
    end: "2027-03-13",
    category: "Film Festival",
    officialWebsite: "https://watsonvillefilmfest.org/",
    referenceUrls: [
      "https://watsonvillefilmfest.org/submissions",
      "https://watsonvillefilmfest.org/vision",
      "https://watsonvillefilmfest.org/"
    ],
    description: "A ten-day festival of Latine and Indigenous film, run by a Watsonville nonprofit, marking its 15th edition in March 2027.",
    seoTitle: "Watsonville Film Festival 2027: Dates, Passes & Program",
    headline: "Watsonville Film Festival 2027: The 15th Anniversary Edition",
    metaDescription: "Watsonville Film Festival 2027 runs March 4–13, its 15th anniversary. What it screens, where passes are sold, and what hasn't been announced yet.",
    intro: "The 15th Watsonville Film Festival runs from Thursday 4 to Saturday 13 March 2027, the festival's 15th anniversary, which it calls its Quinceañera. It screens films by and about Latine and Indigenous people, from indie features to student shorts. 2027 passes are on sale through the festival's box office, but venues, the film line-up and ticket prices have not been published yet.",
    sections: [
      {
        "heading": "What the festival screens",
        "body": [
          "The festival centres Latine filmmakers and stories, and its programme covers narrative, documentary, animation, experimental and youth-made work from new and established directors. For 2027 its short-film call invites work by Latine and Indigenous filmmakers, or films about their experience.",
          "It began in 2012, when Watsonville filmmakers, educators and activists came together to show stories about their own community. It has since grown into a nonprofit with programming all year, including a free Día de Muertos celebration at the Watsonville Plaza."
        ]
      },
      {
        "heading": "2027 passes and tickets",
        "body": [
          "The festival's website links to a 2027 box office where passes are on sale. Pass and single-ticket prices, venues and the screening schedule are not yet published on the festival's website. The organiser says youth are always free at its programmes and no one is turned away for lack of funds."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Watsonville Film Festival 2027?",
        "a": "Thursday 4 to Saturday 13 March 2027. It is the festival's 15th edition."
      },
      {
        "q": "Where is the Watsonville Film Festival held?",
        "a": "The festival is based in Watsonville. Venues for 2027 have not been announced."
      },
      {
        "q": "How much are Watsonville Film Festival tickets?",
        "a": "2027 passes are on sale through the festival's box office, but prices have not been published on its website. The organiser says youth are always free."
      },
      {
        "q": "Can I submit a film to the Watsonville Film Festival?",
        "a": "Yes. Short-film submissions for 2027 go through FilmFreeway, in three categories: indie filmmakers, university and college filmmakers, and elementary to high school student filmmakers."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "Watsonville Film Festival",
      "url": "https://watsonvillefilmfest.org/"
    },
    recurrence: "The organiser calls 2027 its 15th Annual Festival and its 15th Anniversary (Quinceañera); the festival began in 2012.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/roaring-camp-winter-warmer-festival.json (confidence: high).
    // 2027 date source: https://winterwarmer831.com/
    //   https://winterwarmer831.com/
    //   https://winterwarmer831.com/about
    //   https://winterwarmer831.com/home-1-1
    //   https://winterwarmer831.com/home-1-1-1
    //   https://winterwarmer831.com/home-2
    slug: "roaring-camp-winter-warmer-festival",
    name: "Roaring Camp Winter Warmer Festival",
    county: "Santa Cruz",
    cityText: "Felton (Bret Harte Hall, Roaring Camp Railroads)",
    city: "Felton",
    venue: "Bret Harte Hall, Roaring Camp Railroads",
    streetAddress: "5401 Graham Hill Road",
    postalCode: "95018",
    months: [
      "march"
    ],
    dateText: "March 6-7, 2027",
    start: "2027-03-06",
    end: "2027-03-07",
    times: [
      {
        "day": "Saturday 6 March",
        "hours": "2pm–8pm"
      },
      {
        "day": "Sunday 7 March",
        "hours": "1pm–7pm"
      }
    ],
    timesConfidence: "official",
    startTime: "14:00",
    endTime: "19:00",
    category: "Seasonal festival",
    officialWebsite: "https://winterwarmer831.com/",
    referenceUrls: [
      "https://winterwarmer831.com/",
      "https://winterwarmer831.com/home-2",
      "https://winterwarmer831.com/home-1-1"
    ],
    description: "A two-day winter music and artisan festival in Bret Harte Hall at Roaring Camp in Felton, benefiting the Zayante Fire Protection District.",
    seoTitle: "Winter Warmer Festival 2027: Dates, Lineup, Tickets",
    headline: "Winter Warmer Festival at Roaring Camp, March 2027",
    metaDescription: "Winter Warmer Festival 2027 is March 6–7 at Roaring Camp, Felton: hours, lineup, $100 early-bird pass, $10 parking, dogs and kids info.",
    intro: "The third Winter Warmer Festival is on Saturday 6 March 2027 from 2pm to 8pm and Sunday 7 March 2027 from 1pm to 7pm. It is held in Bret Harte Hall at Roaring Camp Railroads, 5401 Graham Hill Road, Felton. Expect two days of live music indoors with artisans, food and drink outside, and proceeds supporting the Zayante Fire Protection District. It is ticketed, with $100 early-bird weekend passes for the first 100 buyers; other ticket prices are not yet listed.",
    sections: [
      {
        "heading": "2027 lineup and the setting",
        "body": [
          "Announced acts for 2027 include Hot Buttered Rum, The Great North Special, Dusk Dept., Love Mischief, Matt Jaffe, Painted Mandolin, Scott Pemberton O Theory and Sgt. Splendor, with Dan \"Lebo\" Lebowitz joining sets through the weekend as artist-at-large.",
          "All the music is indoors in Bret Harte Hall, a timber barn-style hall at Roaring Camp. Artisan vendors, food trucks and the kids' zone are outdoors and go ahead rain or shine, so dress for March weather in the mountains. Food and artisan vendors have not been announced yet."
        ]
      },
      {
        "heading": "Tickets, parking and accessibility",
        "body": [
          "The organisers are offering $100 early-bird weekend passes covering both days, limited to the first 100 sold. Single-day and standard prices are not listed on the site yet.",
          "On-site parking at Roaring Camp costs $10, with disabled parking close to the hall. The venue entrance and restrooms are ADA accessible, and there is seating for guests who need it. The festival has a discount arrangement with the Hilton Santa Cruz/Scotts Valley for people staying overnight."
        ]
      },
      {
        "heading": "Kids, dogs and what to bring",
        "body": [
          "The festival is family friendly and has a kids' zone. Service animals are welcome inside; well-behaved dogs are allowed in the outdoor areas only. The organisers suggest bringing layers and a reusable cup.",
          "The festival is presented by The Crepe Place, and the Zayante Volunteer Firefighters Association fundraises at the event for training and equipment for local firefighters."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Winter Warmer Festival 2027?",
        "a": "Saturday 6 March 2027 (2pm–8pm) and Sunday 7 March 2027 (1pm–7pm)."
      },
      {
        "q": "Where is the Winter Warmer Festival?",
        "a": "In Bret Harte Hall at Roaring Camp Railroads, 5401 Graham Hill Road, Felton, CA 95018."
      },
      {
        "q": "How much are Winter Warmer Festival tickets?",
        "a": "Early-bird weekend passes are $100 for the first 100 buyers. Other prices are not yet published."
      },
      {
        "q": "Is the Winter Warmer Festival indoors or outdoors?",
        "a": "Both. The music is inside Bret Harte Hall; vendors, food trucks and kids' activities are outside, rain or shine."
      },
      {
        "q": "Can I bring my dog to the Winter Warmer Festival?",
        "a": "Well-behaved dogs are allowed in the outdoor areas. Only service animals may go indoors."
      },
      {
        "q": "How much is parking at the Winter Warmer Festival?",
        "a": "On-site parking at Roaring Camp is $10."
      }
    ],
    admission: {
      "kind": "ticketed",
      "from": 100,
      "currency": "USD"
    },
    organizer: {
      "type": "Organization",
      "name": "No Brainer Productions (founder Andrew Myers)",
      "url": "https://winterwarmer831.com/"
    },
    recurrence: "The organisers bill 2027 as the third annual Winter Warmer Festival.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/roaring-camp-eggstraordinary-easter-egg-hunt.json (confidence: medium).
    //   https://roaringcamp.com/event
    slug: "roaring-camp-eggstraordinary-easter-egg-hunt",
    name: "Roaring Camp Eggstraordinary Easter Egg Hunt",
    county: "Santa Cruz",
    cityText: "Felton (Roaring Camp Railroads)",
    city: "Felton",
    venue: "Roaring Camp Railroads",
    streetAddress: "5401 Graham Hill Road",
    postalCode: "95018",
    months: [
      "march"
    ],
    dateText: "",
    category: "Holiday / family",
    officialWebsite: "https://roaringcamp.com/event",
    referenceUrls: [
      "https://roaringcamp.com/event"
    ],
    description: "An Easter weekend at Roaring Camp in Felton with a steam-train ride to an egg hunt on Bear Mountain and Easter activities in the town.",
    seoTitle: "Roaring Camp Easter Egg Hunt 2027: Steam Train & Activities",
    headline: "Eggstraordinary Easter Egg Hunt at Roaring Camp, Felton",
    metaDescription: "Roaring Camp's Eggstraordinary Easter Egg Hunt in Felton: steam train to a Bear Mountain egg hunt, crafts and activities. 2027 details not yet confirmed.",
    intro: "Roaring Camp Railroads in Felton runs an Easter weekend called the Eggstraordinary Easter Egg Hunt. Families ride the Redwood Forest Steam Train up to Bear Mountain for an egg hunt, and there are Easter activities back in the town. It is a ticketed train event. Roaring Camp has not confirmed the 2027 dates or ticket prices.",
    sections: [
      {
        "heading": "Train ride and egg hunt on Bear Mountain",
        "body": [
          "The hunt is reached by the Redwood Forest Steam Train, a ride of about 75 minutes on the Forest Train from Roaring Camp to Bear Mountain and back. Roaring Camp says prizes include toys, candy and free train rides.",
          "Back in the Town of Roaring Camp, the listed activities include live music, Easter crafts, ride-along tractors, a blacksmith, gold panning and candle making."
        ]
      },
      {
        "heading": "Dates and booking",
        "body": [
          "Roaring Camp's events page lists the egg hunt for 27–28 March but gives no year, so the 2027 dates are not confirmed. Tickets are booked through Roaring Camp's online schedule; prices have not been published. Roaring Camp is at 5401 Graham Hill Road, Felton, CA 95018."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Roaring Camp Easter egg hunt in 2027?",
        "a": "Roaring Camp has not confirmed the 2027 dates. Its events page lists 27–28 March without a year."
      },
      {
        "q": "How does the Roaring Camp egg hunt work?",
        "a": "You ride the Redwood Forest Steam Train to Bear Mountain for the egg hunt, then join Easter activities in the Town of Roaring Camp."
      },
      {
        "q": "Is the Roaring Camp Easter egg hunt free?",
        "a": "No. It is a ticketed train event. 2027 prices have not been published."
      },
      {
        "q": "What else is there to do at the Easter event?",
        "a": "Roaring Camp lists live music, Easter crafts, ride-along tractors, a blacksmith, gold panning and candle making."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "Roaring Camp Railroads",
      "url": "https://roaringcamp.com/"
    },
    recurrence: "Roaring Camp lists the Eggstraordinary Easter Egg Hunt in its annual events calendar.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/pebble-beach-food-wine.json (confidence: high).
    // 2027 date source: https://www.pebblebeachfoodandwine.com/
    //   https://www.pebblebeachfoodandwine.com/
    //   https://www.pebblebeachfoodandwine.com/about-us/
    //   https://www.pebblebeachfoodandwine.com/events/
    //   https://www.pebblebeachfoodandwine.com/faq/
    //   https://www.pebblebeachfoodandwine.com/realm-the-art-of-the-extraordinary/
    //   https://www.pebblebeachfoodandwine.com/saturday-tasting-pavilion/
    //   https://www.pebblebeachfoodandwine.com/sunday-tasting-pavilion/
    slug: "pebble-beach-food-wine",
    name: "Pebble Beach Food & Wine",
    county: "Monterey",
    cityText: "Pebble Beach Resorts, Pebble Beach",
    city: "Pebble Beach",
    venue: "Pebble Beach Resorts (The Inn at Spanish Bay, The Lodge at Pebble Beach and other resort venues)",
    months: [
      "april"
    ],
    dateText: "April 1-4, 2027",
    start: "2027-04-01",
    end: "2027-04-04",
    category: "Food & Wine",
    officialWebsite: "https://www.pebblebeachfoodandwine.com/",
    referenceUrls: [
      "https://www.pebblebeachfoodandwine.com/",
      "https://www.pebblebeachfoodandwine.com/events/",
      "https://www.pebblebeachfoodandwine.com/saturday-tasting-pavilion/"
    ],
    description: "Four-day, 21-and-over food and wine festival with tastings, chef-hosted meals, wine seminars and a golf event across Pebble Beach Resorts.",
    seoTitle: "Pebble Beach Food & Wine 2027: Dates, Tickets & Schedule",
    headline: "Pebble Beach Food & Wine, April 1–4, 2027",
    metaDescription: "Pebble Beach Food & Wine runs April 1–4, 2027. Event schedule, Tasting Pavilion times and prices, 21+ rule, parking and resort shuttle details.",
    intro: "Pebble Beach Food & Wine returns Thursday 1 April to Sunday 4 April 2027, with every event held on the grounds of Pebble Beach Resorts. The festival lists more than 50 ticketed events — walk-around tastings, chef-hosted lunches and dinners, wine and spirit seminars, a golf invitational and the weekend Tasting Pavilion. Tickets are on sale now, with 2027 prices starting at $205 plus taxes and fees, and no one under 21 is admitted.",
    sections: [
      {
        "heading": "What's on each day in 2027",
        "body": [
          "Thursday 1 April opens with the Pebble Beach Food & Wine Golf Invitational at Pebble Beach Golf Links (7:30am–1:30pm), afternoon seminars, and the Opening Night walk-around tasting at The Inn at Spanish Bay, hosted by Maneet Chauhan and Andrew Zimmern (VIP entry 6pm, general admission 6:45pm).",
          "Friday 2 April is built around morning wine and spirit seminars at The Inn at Spanish Bay and The Lodge, chef-hosted lunches, an early-evening walk-around tasting and a run of chef dinners, including the Foundation Table Dinner at The Beach & Tennis Club.",
          "On Saturday 3 and Sunday 4 April the Tasting Pavilion fills the Special Events Field: VIP entry at noon, Capital One Access Pass at 12:45pm and general admission at 1pm, closing at 4pm. The organiser promises more than 40 chefs alongside wines, champagnes, spirits and cocktails."
        ]
      },
      {
        "heading": "Ticket prices and the 21+ rule",
        "body": [
          "Each event is ticketed separately. Wine and spirit seminars are listed at $205, the lowest 2027 price on the organiser's event pages. Saturday Tasting Pavilion general admission and the Capital One Access Pass are $415, and VIP is $605, all plus taxes and fees.",
          "Everyone must be 21 or over with valid ID — the organiser states this includes infants in carriers or strollers. Tickets are non-refundable, and pets are not allowed apart from service animals."
        ]
      },
      {
        "heading": "Parking, shuttles and dress code",
        "body": [
          "Parking is spread across the resort: valet and self-parking at The Inn at Spanish Bay, The Lodge at Pebble Beach, The Beach & Tennis Club and Casa Palmero, and self-parking at the Equestrian Center. A free shuttle loops every half hour from 6am to 11pm daily, with the last departures from The Inn at Spanish Bay and The Lodge at 11pm.",
          "The organiser suggests smart-casual clothes and comfortable shoes for walk-around tastings. Golf events require golf shirts, and denim is not allowed on the course.",
          "Walk-around and package credentials are collected at the Inn at Spanish Bay Credential Center from Wednesday to Friday, moving to the Tasting Pavilion on Saturday and Sunday."
        ]
      }
    ],
    faq: [
      {
        "q": "When is Pebble Beach Food & Wine 2027?",
        "a": "Thursday 1 April to Sunday 4 April 2027, at Pebble Beach Resorts."
      },
      {
        "q": "How much are Pebble Beach Food & Wine tickets?",
        "a": "Events are ticketed individually. 2027 seminars start at $205, and Saturday Tasting Pavilion tickets are $415 for general admission or $605 for VIP, plus taxes and fees."
      },
      {
        "q": "Can kids go to Pebble Beach Food & Wine?",
        "a": "No. Every guest must be 21 or older with valid ID, including babies in carriers or strollers."
      },
      {
        "q": "Where do you park for Pebble Beach Food & Wine?",
        "a": "Valet and self-parking are offered at The Inn at Spanish Bay, The Lodge at Pebble Beach, The Beach & Tennis Club and Casa Palmero, with self-parking at the Equestrian Center. A free shuttle runs every 30 minutes from 6am to 11pm."
      },
      {
        "q": "What time is the Tasting Pavilion?",
        "a": "On Saturday 3 and Sunday 4 April 2027: VIP from noon, Capital One Access Pass from 12:45pm, general admission from 1pm, closing at 4pm."
      },
      {
        "q": "Are Pebble Beach Food & Wine tickets refundable?",
        "a": "No. The organiser states all tickets are non-refundable."
      }
    ],
    admission: {
      "kind": "ticketed",
      "from": 205,
      "currency": "USD"
    },
    organizer: {
      "type": "Organization",
      "name": "Pebble Beach Company Foundation",
      "url": "https://www.pebblebeach.com/pbc-foundation/"
    },
    recurrence: "The organiser says the festival \"returns April 1–4, 2027\"; it does not state an edition number.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/whalefest-monterey.json (confidence: high).
    // 2027 date source: https://whalefest.org/activities-schedule
    //   https://whalefest.org/
    //   https://whalefest.org/activities-schedule
    //   https://whalefest.org/symposium
    //   https://whalefest.org/what-is-whalefest
    slug: "whalefest-monterey",
    name: "Whalefest Monterey",
    county: "Monterey",
    cityText: "Old Fisherman's Wharf & Custom House Plaza, Monterey",
    city: "Monterey",
    venue: "Old Fisherman's Wharf and Custom House Plaza",
    months: [
      "april"
    ],
    dateText: "April 10-11, 2027",
    start: "2027-04-10",
    end: "2027-04-11",
    times: [
      {
        "day": "Saturday 10 April",
        "hours": "10am–5pm"
      },
      {
        "day": "Sunday 11 April",
        "hours": "10am–5pm"
      }
    ],
    timesConfidence: "official",
    startTime: "10:00",
    endTime: "17:00",
    category: "Wildlife / marine festival",
    officialWebsite: "https://whalefest.org/",
    referenceUrls: [
      "https://whalefest.org/",
      "https://whalefest.org/activities-schedule",
      "https://whalefest.org/what-is-whalefest"
    ],
    description: "A free two-day marine science and whale festival on Old Fisherman's Wharf and Custom House Plaza in Monterey.",
    seoTitle: "Whalefest Monterey 2027: Dates, Schedule & Free Events",
    headline: "Whalefest Monterey 2027 on Old Fisherman's Wharf",
    metaDescription: "Whalefest Monterey 2027 is 10–11 April, 10am–5pm, free. Walk-in inflatable humpback, research vessels, abalone races and a scientist talk series.",
    intro: "Whalefest Monterey returns on Saturday 10 and Sunday 11 April 2027, from 10am to 5pm both days, on Old Fisherman's Wharf and Custom House Plaza. It is free, runs rain or shine, and brings together more than 40 marine exhibitors, research boats and a talk series by local scientists. The 2027 symposium speakers have not been announced yet.",
    sections: [
      {
        "heading": "What's on at the wharf and Custom House Plaza",
        "body": [
          "More than 40 marine and environmental exhibitors set up on Custom House Plaza and the wharf causeway from 10am to 5pm. Under the large white tent on the plaza is Dee, a 43-foot inflatable humpback whale that visitors can walk inside.",
          "Abalone races run at 11:30am and 1:30pm each day at the end of the wharf, and gyotaku, origami and scrimshaw crafts run from noon to 3pm near Abalonetti Bar & Grill. Plein air painters work along the wharf all day, and live music plays at the head of the wharf.",
          "Research and rescue vessels are on display at California Dock at the end of the wharf. The organiser lists different boats each day and notes the line-up may change."
        ]
      },
      {
        "heading": "Scientist talks at the Stanton Center",
        "body": [
          "The free Speaker Symposium runs from 11am to 4pm both days in the 90-seat Stanton Center theatre, inside the Monterey Museum of History & Art on Custom House Plaza. Speakers are due to be announced in early 2027."
        ]
      },
      {
        "heading": "Beach clean-up and wharf history walk",
        "body": [
          "A beach and street clean-up runs from 11am to 1pm on Sunday 11 April, weather permitting, with supplies provided; it meets at the Marine Life Studies booth on the causeway. A historian-led wharf walk is also on the schedule at 11am and 12:30pm.",
          "The organiser publishes a parking map and a printable event-day checklist on its website."
        ]
      }
    ],
    faq: [
      {
        "q": "When is Whalefest Monterey 2027?",
        "a": "Saturday 10 and Sunday 11 April 2027, 10am to 5pm both days."
      },
      {
        "q": "Is Whalefest Monterey free?",
        "a": "Yes. The organiser describes it as a free community event, and the scientist talks are free too."
      },
      {
        "q": "Where is Whalefest held?",
        "a": "On Old Fisherman's Wharf and Custom House Plaza in Monterey, with talks at the Stanton Center on the plaza."
      },
      {
        "q": "Does Whalefest go ahead in the rain?",
        "a": "The exhibitors run rain or shine, though some activities such as the beach clean-up depend on the weather."
      },
      {
        "q": "Who is speaking at the 2027 Whalefest symposium?",
        "a": "Speakers have not been named yet; the organiser plans to announce them in early 2027."
      }
    ],
    admission: "free",
    organizer: {
      "type": "Organization",
      "name": "Whalefest Monterey",
      "url": "https://whalefest.org/"
    },
    recurrence: "The organiser calls 2027 the 17th annual Whalefest Monterey.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/sea-otter-classic.json (confidence: high).
    // 2027 date source: https://www.seaotterclassic.com/
    //   https://weathertechraceway.com/pages/season-events
    //   https://www.seaotterclassic.com/
    //   https://www.seaotterclassic.com/festival-info/
    //   https://www.seaotterclassic.com/getting-around/
    //   https://www.seaotterclassic.com/wp-content/uploads/2025/05/2026-Exhibitor-Service-Manual.pdf
    slug: "sea-otter-classic",
    name: "Life Time Sea Otter Classic",
    county: "Monterey",
    cityText: "WeatherTech Raceway Laguna Seca, near Monterey",
    city: "Salinas",
    venue: "WeatherTech Raceway Laguna Seca",
    streetAddress: "1021 Monterey Salinas Hwy",
    postalCode: "93908",
    months: [
      "april"
    ],
    dateText: "April 15-18, 2027",
    start: "2027-04-15",
    end: "2027-04-18",
    times: [
      { "day": "Thursday 15 – Saturday 17 April 2027", "hours": "Festival and expo 9am–5pm" },
      { "day": "Sunday 18 April 2027", "hours": "Festival and expo 9am–2pm" }
    ],
    timesConfidence: "official",
    startTime: "09:00",
    endTime: "14:00",
    category: "Cycling / Sports",
    officialWebsite: "https://www.seaotterclassic.com/",
    referenceUrls: [
      "https://www.seaotterclassic.com/",
      "https://www.seaotterclassic.com/festival-info/",
      "https://www.seaotterclassic.com/getting-around/"
    ],
    description: "A four-day cycling festival at Laguna Seca with races across road, gravel and mountain-bike disciplines, Gran Fondo rides, a trail run and a large bike expo.",
    seoTitle: "Sea Otter Classic 2027: Dates, Passes, Parking & Shuttles",
    headline: "Life Time Sea Otter Classic at Laguna Seca, April 2027",
    metaDescription: "Sea Otter Classic 2027 runs April 15–18 at Laguna Seca. 2027 festival pass prices, free entry for kids 12 and under, parking, shuttles and dog rules.",
    intro: "The Life Time Sea Otter Classic runs from Thursday 15 to Sunday 18 April 2027, based at WeatherTech Raceway Laguna Seca near Monterey. It is a cycling festival with 14 races, long Gran Fondo rides, a trail run and a bike expo of more than 1,000 brands. Spectators need a festival pass: 2027 adult day passes start at $20 for Sunday bought online, and children 12 and under get in free. The 2027 schedule is out, camping starts at $120 a night with a three-night minimum, and the family zone, kids' races and egg hunt are free.",
    sections: [
      {
        "heading": "Races, rides and the bike expo",
        "body": [
          "Life Time, which produces the event, lists 14 races across gravel, cross country, downhill, dual slalom, enduro and eMTB, plus a Brompton World Championship. Non-racers can ride the Gran Fondo Pacifico (50 miles), the Gran Fondo Carmelo (90 miles) or the Off-Road Tour on the Fort Ord trails, and a trail run is offered at two distances, with strollers allowed on the 6k.",
          "The expo is the centre of the festival, with exhibitors selling and demonstrating bikes and gear, four demo ride zones, stunt and trials shows and athlete autograph sessions. A family zone has kids' races, a pump track, carnival games and an egg hunt. Race and ride registration is open now; there is no same-day registration."
        ]
      },
      {
        "heading": "2027 festival passes and hours",
        "body": [
          "Adult passes for 2027 cost $35 for a single Thursday, Friday or Saturday and $20 for Sunday if bought online before 15 April; on site they are $45 and $25. A four-day adult pass is $125, online in advance only. Teens aged 13–17 pay $25 for a Thursday–Saturday day or $10 for Sunday online ($30 and $15 on site), or $80 for four days online. Children 12 and under are free. The Sea Otter Club hospitality pass is $290 a day or $800 for four days.",
          "Passes are not mailed: collect them at Will Call or any festival entrance. Will Call 1 on South Boundary Road opens 6am (to 2:30pm Thursday to Saturday, 2pm Sunday); Will Call 2 on A Road opens 8am (to 5pm, 2pm Sunday). On-site sales start at 8am at the expo entrance gates.",
          "The festival and expo are open 9am to 5pm Thursday to Saturday and 9am to 2pm on Sunday, and the day-by-day 2027 schedule is now on the organiser's site. Racers and riders get a four-day festival pass with their entry. Race and ride prices go up on 2 March 2027, and there is no same-day registration."
        ]
      },
      {
        "heading": "Parking, shuttles and dogs at Laguna Seca",
        "body": [
          "General parking is free and is all on Wolf Hill; overnight camping is not allowed there. The organiser warns of special traffic patterns, says event signs override your GPS, and suggests allowing 45 minutes or more from the highway. Reserved parking costs $80 per day, must be bought in advance and is not sold on site. Ride-share drop-off and pick-up is also at Wolf Hill. A free shuttle links Wolf Hill (lot Red 9), the Lakebed festival entrance and the Tire Bridge entrance from 8am to 6pm, Thursday to Sunday, about every half hour. ADA parking with a placard is at Wolf Hill, the Paddock lot and Turn 2 by the Lakebed entrance.",
          "Cycling in? A free bike valet sits in the Paddock Parking area next to the expo entrance, 6:30am to 6pm Thursday to Saturday; the organiser's pages give two different Sunday closing times (3pm and 5pm). The organiser says MST runs only limited weekday service to Laguna Seca. Dogs are not allowed in the festival, expo or Sea Otter Village areas, though service animals are. Leashed dogs may stay at the owner's campsite."
        ]
      },
      {
        "heading": "Camping at Laguna Seca during Sea Otter",
        "body": [
          "The organiser books its own campgrounds for the festival, with a three-night minimum and up to two sites per booking. The booking page lists areas E to L, N (new for 2027), O and R; area P is sold on site only, weather permitting. The price sheet also lists areas A to D, which the booking page does not show.",
          "Early-bird prices per night: $120 for G (RVs and trailers), H and I (mostly tents and small trailers) and the family quiet areas L and O; $130 for E, F, J and K; $160 for R (RVs and trailers only); $165 for A and D; and $175–190 for B and C, the only areas with electric hookups. N has no published price.",
          "Camping opens at noon on Wednesday 14 April; check-out is 1pm on Sunday 18 April. Up to 8 people and 2 vehicles per site. Quiet hours are 10pm to 7am (9pm in family area L), generators included. Campground water is not drinkable, so bring your own; a free dump station is at the top of A Road. Up to two leashed dogs per site, campgrounds only. Cancel by 14 March for a $100 fee; after that, no refunds."
        ]
      },
      {
        "heading": "Kids at Sea Otter: all free",
        "body": [
          "Children 12 and under get in free, and everything for them is free without registration (a parent signs a waiver and the child wears a wristband and a helmet). The Family Zone, in the Ride Zone, has an enclosed skills course and a learn-to-ride area, open festival hours.",
          "Kids' races run daily at 1pm in the Family Zone by age group. Track races for ages 6 to 10 start at 11:30am Friday to Sunday, a quarter mile from Turn 4. A balance-bike rally for ages 2 to 5 is at 12:30pm on Sunday, and the egg hunt for ages 8 and under is at 10am every day. Strollers are allowed on the 6k trail run."
        ]
      },
      {
        "heading": "Food, drones and e-bikes",
        "body": [
          "There are four food courts, including a beer garden (21 and over). Recreational drones are banned at Laguna Seca Recreation Area during the event. E-bikes must meet California's 750-watt limit; Class 3 e-bikes and electric motorcycles are banned, and e-bikes must be walked with the motor off in the expo. The organiser does not publish rules on outside food, re-entry or rain."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Sea Otter Classic 2027?",
        "a": "Thursday 15 to Sunday 18 April 2027, at WeatherTech Raceway Laguna Seca near Monterey."
      },
      {
        "q": "How much is a Sea Otter Classic festival pass?",
        "a": "For 2027, an adult day pass is $35 (Thursday–Saturday) or $20 (Sunday) online before 15 April, and $45 or $25 on site. A four-day adult pass is $125 online only. Teens 13–17 pay less, and kids 12 and under are free."
      },
      {
        "q": "Is parking free at the Sea Otter Classic?",
        "a": "General parking on Wolf Hill is free, with a free shuttle to the festival entrances. Reserved parking is $80 per day and must be bought in advance."
      },
      {
        "q": "How much is camping at the Sea Otter Classic?",
        "a": "Early-bird prices run from $120 to $190 a night depending on the area, with a three-night minimum. Only areas B and C have electric hookups. Book through the organiser's camping site; cancel by 14 March for a $100 fee."
      },
      {
        "q": "Is the Sea Otter Classic good for kids?",
        "a": "Yes. Kids 12 and under get in free, and the Family Zone, daily kids' races, track races for ages 6–10, the Sunday balance-bike rally and the daily egg hunt are all free with no registration."
      },
      {
        "q": "Can I bring my dog to the Sea Otter Classic?",
        "a": "No. Dogs are not allowed in the festival, expo or village areas; service animals are allowed. Leashed dogs may stay at your campsite."
      },
      {
        "q": "What are the Sea Otter Classic hours?",
        "a": "9am to 5pm Thursday to Saturday and 9am to 2pm on Sunday. The day-by-day 2027 schedule is on the organiser's site."
      }
    ],
    guideLink: { href: "/laguna-seca/camping/", label: "Laguna Seca camping guide", blurb: "The raceway's campgrounds: areas, access and what Laguna Seca does not publish." },
    moreLinks: [{ href: "/laguna-seca-map/", label: "Laguna Seca map: turns, gates, parking and campgrounds" }],
    admission: {
      "kind": "ticketed",
      "from": 20,
      "currency": "USD"
    },
    organizer: {
      "type": "Organization",
      "name": "Life Time",
      "url": "https://www.seaotterclassic.com/"
    },
    recurrence: "Held each April at Laguna Seca; the 2026 edition ran 16–19 April 2026.",
    updated: "2027-01-01",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/earth-day-santa-cruz.json (confidence: high).
    // 2027 date source: https://earthdaysc.org/
    //   https://earthdaysc.org/
    //   https://earthdaysc.org/about/
    //   https://earthdaysc.org/booth-registration/
    //   https://www.santacruzca.gov/City-News-Press-Releases/Earth-Day-2026
    //   https://www.santacruzca.gov/Government/City-Departments/Public-Works/Earth-Day-2026
    slug: "earth-day-santa-cruz",
    name: "Earth Day Santa Cruz",
    county: "Santa Cruz",
    cityText: "Downtown Santa Cruz (Pacific Ave, Cooper St & Abbott Square)",
    city: "Santa Cruz",
    venue: "Cooper St, Pacific Ave & Abbott Square Market",
    months: [
      "april"
    ],
    dateText: "April 17, 2027",
    start: "2027-04-17",
    times: [
      {
        "day": "Saturday 17 April",
        "hours": "11:30am–4pm"
      }
    ],
    timesConfidence: "official",
    startTime: "11:30",
    endTime: "16:00",
    category: "Community / Environment",
    officialWebsite: "https://earthdaysc.org/",
    referenceUrls: [
      "https://earthdaysc.org/",
      "https://earthdaysc.org/booth-registration/",
      "https://www.santacruzca.gov/City-News-Press-Releases/Earth-Day-2026"
    ],
    description: "A one-afternoon Earth Day street festival in downtown Santa Cruz with environmental exhibitors, live music and family activities.",
    seoTitle: "Earth Day Santa Cruz 2027: Date, Time & Location",
    headline: "Earth Day Santa Cruz 2027 in Downtown Santa Cruz",
    metaDescription: "Earth Day Santa Cruz 2027 is Saturday April 17, 11:30am–4pm downtown on Cooper St, Pacific Ave and Abbott Square. What to expect and booth sign-up.",
    intro: "Earth Day Santa Cruz 2027 takes place on Saturday 17 April 2027, from 11:30am to 4pm, on Cooper Street, Pacific Avenue and Abbott Square Market downtown. The festival, backed by the City and County of Santa Cruz, brings together local businesses and environmental groups with music and family activities. The City described the 2026 event as free; 2027 activities and admission wording have not been posted yet.",
    sections: [
      {
        "heading": "What the 2026 festival included",
        "body": [
          "The 2026 line-up gives a sense of the day: live music from SambaDá at Abbott Square Market, a sing-along with Miss Brooke, free face painting and a free photo booth, and a floral crown workshop run by the Santa Cruz Children's Museum of Discovery and the Santa Cruz Museum of Natural History.",
          "There were also Composting 101 workshops every half hour and a children's passport programme. The 2027 programme has not been announced."
        ]
      },
      {
        "heading": "Booths for local groups and businesses",
        "body": [
          "Vendor booth registration for 2027 opens in February 2027. Spaces are 10 by 10 feet, first come, first served, with no waitlist once full, and there is no power at the site.",
          "The event runs zero waste: each exhibitor must show an environmental message or product, everything handed out must be recyclable or compostable, and plastic water bottles and single-use plastic bags are banned."
        ]
      }
    ],
    faq: [
      {
        "q": "When is Earth Day Santa Cruz 2027?",
        "a": "Saturday 17 April 2027, 11:30am to 4pm, in downtown Santa Cruz."
      },
      {
        "q": "Where is Earth Day Santa Cruz held?",
        "a": "On Cooper Street, Pacific Avenue and Abbott Square Market in downtown Santa Cruz."
      },
      {
        "q": "Is Earth Day Santa Cruz free?",
        "a": "The City of Santa Cruz described the 2026 festival as free. Admission wording for 2027 has not been published yet."
      },
      {
        "q": "How do I get a booth at Earth Day Santa Cruz?",
        "a": "Booth registration for 2027 opens in February 2027 on the festival website. Spaces are first come, first served."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "City of Santa Cruz",
      "url": "https://www.santacruzca.gov/"
    },
    recurrence: "The organisers call it their annual Earth Day Santa Cruz celebration.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/big-sur-international-marathon.json (confidence: high).
    // 2027 date source: https://www.bigsurmarathon.org/races/marathon/
    //   https://www.bigsurmarathon.org/bus-pick-up-locations/
    //   https://www.bigsurmarathon.org/races/11-miler/
    //   https://www.bigsurmarathon.org/races/12k/
    //   https://www.bigsurmarathon.org/races/5k/
    //   https://www.bigsurmarathon.org/races/marathon/
    //   https://www.bigsurmarathon.org/register/
    //   https://www.bigsurmarathon.org/spectator-guidelines/
    //   https://www.bigsurmarathon.org/traffic-information/
    slug: "big-sur-international-marathon",
    name: "Big Sur International Marathon",
    county: "Monterey",
    cityText: "Big Sur to Carmel (Highway 1)",
    city: "Carmel-by-the-Sea",
    venue: "Highway 1, Big Sur Station to Highway 1 at Rio Road, Carmel",
    months: [
      "april"
    ],
    dateText: "April 25, 2027",
    start: "2027-04-25",
    times: [
      {
        "day": "Sunday 25 April",
        "hours": "Marathon 6:45am start; 11-Miler 7:00am; 12K and 5K 7:35am; course reopens 1:00pm"
      }
    ],
    timesConfidence: "official",
    startTime: "06:45",
    endTime: "13:00",
    category: "Running / Sports",
    officialWebsite: "https://www.bigsurmarathon.org/",
    referenceUrls: [
      "https://www.bigsurmarathon.org/races/marathon/",
      "https://www.bigsurmarathon.org/register/",
      "https://www.bigsurmarathon.org/races/5k/"
    ],
    description: "A point-to-point road marathon along Highway 1 from Big Sur to Carmel, with shorter races on the same morning.",
    seoTitle: "Big Sur Marathon 2027: Date, Course, Road Closure & Entry",
    headline: "Big Sur International Marathon on Sunday 25 April 2027",
    metaDescription: "Big Sur Marathon 2027 is Sunday 25 April. Start times, course, 2027 entry fees, Highway 1 closure times and where spectators can park.",
    intro: "The Big Sur International Marathon runs on Sunday 25 April 2027, starting at Big Sur Station at 6:45am and finishing in Carmel. Runners cover Highway 1 past Bixby Bridge, which sits at the halfway point. Entry is paid and general registration for most 2027 distances has sold out, though some charity and travel-package places remain. Watching is open to anyone, but spectators cannot drive down Highway 1 on race morning.",
    sections: [
      {
        "heading": "Race-day start times and the course",
        "body": [
          "The marathon starts at 6:45am at Big Sur Station and follows Highway 1 north to Carmel. The 11-Miler starts at 7:00am, and the 12K and 5K both start at 7:35am from the marathon finish line on Highway 1 at Rio Road.",
          "The organiser describes the marathon course as challenging: it starts at 356 ft and finishes at 10 ft, with about 2,182 ft of climbing along the way. Marathoners have six hours, the road reopens at 1:00pm, and there are cut-offs at mile 15.2 (10:30am) and mile 21.2 (11:50am)."
        ]
      },
      {
        "heading": "2027 registration and entry fees",
        "body": [
          "The 2027 marathon random drawing has closed, and remaining marathon places are first-come, first-served through charity, Marathon Tours & Travel and Boston 2 Big Sur. The VIP and Race Benefactor routes are marked sold out.",
          "The shorter races opened on 10 September 2026 and the Relay, 21-Miler, 12K and 5K are sold out; the 11-Miler still has charity entries. Published 2027 fees include $325 for drawing winners in the marathon, $225 for the 11-Miler, $149 for the 12K, and $68 adult or $25 youth for the 5K."
        ]
      },
      {
        "heading": "Highway 1 closure and getting to the start",
        "body": [
          "Highway 1 is closed to private vehicles on race morning. The organiser advises avoiding the road until after 1pm; between 4am and 1pm, travel is limited to CHP-led caravans at 25 mph. Northbound drivers must be past the Carmel River Bridge by 7am, and the first public caravan from Point Sur to Carmel leaves at 10:00am.",
          "There is no parking or drop-off at any start area. Marathon, Relay, 21-Miler and 11-Miler runners must take the free race buses unless they are staying in Big Sur, and return shuttles leave the finish village between 9:30am and 2pm."
        ]
      },
      {
        "heading": "Watching from the finish in Carmel",
        "body": [
          "Spectators can watch at the finish or at points along the course they can reach on foot or by bike. The organiser recommends parking at The Crossroads Carmel, which fills early, and asks visitors not to park at the Barnyard unless shopping there.",
          "Dogs are not allowed at the finish festival; service animals in a vest are welcome. Balloons, confetti cannons and drones are not permitted."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Big Sur Marathon 2027?",
        "a": "Sunday 25 April 2027. The marathon starts at 6:45am at Big Sur Station."
      },
      {
        "q": "Can I still register for the 2027 Big Sur Marathon?",
        "a": "The random drawing has closed. Remaining marathon places are through charity, Marathon Tours & Travel and Boston 2 Big Sur. Most shorter races are sold out; the 11-Miler has charity entries."
      },
      {
        "q": "How much does the Big Sur Marathon cost?",
        "a": "The 2027 marathon fee for drawing winners is $325. Shorter races range from $25 (youth 5K) to $225 (11-Miler)."
      },
      {
        "q": "Is Highway 1 closed for the Big Sur Marathon?",
        "a": "Yes. Between 4am and 1pm only emergency vehicles and CHP-led caravans use the road, and the organiser advises avoiding it until after 1pm."
      },
      {
        "q": "Where do spectators park for the Big Sur Marathon?",
        "a": "The organiser recommends The Crossroads Carmel. Parking is limited, so arrive early, and avoid the Barnyard unless you are shopping there."
      },
      {
        "q": "Can I bring my dog to the Big Sur Marathon finish?",
        "a": "No. Dogs are not allowed at the finish festival, though service animals wearing a vest are welcome."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "Big Sur Marathon Foundation",
      "url": "https://www.bigsurmarathon.org/"
    },
    recurrence: "The organiser was established in 1986 and stages the race each spring on Highway 1.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/monterey-sportscar-championship.json (confidence: high).
    // 2027 date source: https://weathertechraceway.com/pages/imsa-monterey-sportscar-championship
    //   https://tickets.weathertechraceway.com/categories/imsa
    //   https://tickets.weathertechraceway.com/event/3-day-grounds-and-paddock-pass-imsa-april-30-may-2-2027
    //   https://tickets.weathertechraceway.com/event/friday-grounds-and-paddock-pass-imsa-april-30-2027
    //   https://tickets.weathertechraceway.com/event/saturday-grounds-and-paddock-pass-imsa-may-1-2027
    //   https://tickets.weathertechraceway.com/event/sunday-grounds-and-paddock-pass-imsa-may-2-2027
    //   https://weathertechraceway.com/pages/imsa-monterey-sportscar-championship
    //   https://weathertechraceway.com/pages/season-events
    //   https://weathertechraceway.com/pages/ticket-information
    //   https://www.imsa.com/news/2026/05/03/last-lap-pass-sends-heinrich-jdc-miller-motorsports-back-to-victory-lane-at-weathertech-raceway-laguna-seca/
    //   https://www.imsa.com/wp-content/uploads/sites/32/2026/05/09/2026_IWSC_LagunaSeca_OfficialResults.pdf
    slug: "monterey-sportscar-championship",
    name: "Monterey SportsCar Championship (IMSA)",
    county: "Monterey",
    cityText: "WeatherTech Raceway Laguna Seca, near Monterey",
    city: "Monterey",
    venue: "WeatherTech Raceway Laguna Seca",
    months: [
      "april"
    ],
    dateText: "April 30-May 2, 2027",
    start: "2027-04-30",
    end: "2027-05-02",
    category: "Motorsports",
    officialWebsite: "https://weathertechraceway.com/pages/imsa-monterey-sportscar-championship",
    referenceUrls: [
      "https://weathertechraceway.com/pages/imsa-monterey-sportscar-championship",
      "https://weathertechraceway.com/pages/season-events",
      "https://tickets.weathertechraceway.com/categories/imsa"
    ],
    description: "The IMSA WeatherTech SportsCar Championship's annual race weekend at WeatherTech Raceway Laguna Seca, with prototypes and GT cars racing together.",
    seoTitle: "IMSA Laguna Seca 2027: Dates, Tickets & Camping",
    headline: "Monterey SportsCar Championship at Laguna Seca, April–May 2027",
    metaDescription: "Monterey SportsCar Championship 2027 is April 30–May 2 at Laguna Seca. Ticket prices from $25, kids 15 and under free, paddock access and camping.",
    intro: "The Monterey SportsCar Championship, the IMSA WeatherTech SportsCar Championship round at WeatherTech Raceway Laguna Seca, runs from Friday 30 April to Sunday 2 May 2027. Prototypes and GT cars race on track together, and the raceway is giving the 2027 weekend a throwback theme. Tickets are on sale now: a Friday grounds pass is $25, Saturday or Sunday is $90, and children 15 and under get in free with a paying adult. Session times for 2027 have not been published.",
    sections: [
      {
        "heading": "What you see on track and in the paddock",
        "body": [
          "The headline series is the IMSA WeatherTech SportsCar Championship, where several classes share the track at once, from prototypes to GT cars, through corners including the Corkscrew. The raceway says the 2027 weekend will celebrate the history of sports car racing with a throwback theme.",
          "Laguna Seca's paddock is open, so ticket holders can get close to the cars and teams. General admission includes the paddock (the cold garage area) but not the hot pits. In 2026 the main race ran for 2 hours 40 minutes on Sunday 3 May, according to IMSA's official results."
        ]
      },
      {
        "heading": "2027 tickets and what they include",
        "body": [
          "Grounds and paddock passes for 2027 cost $25 for Friday, $90 for Saturday, $90 for Sunday or $140 for all three days. Each includes grandstand seating near Turn 4 or Turn 11 and general parking for the days covered. The ticket pages say prices go up on 16 April at 5pm.",
          "Children 15 and under are free with a paying adult. For more comfort, the raceway sells two hospitality packages: Champions Club in Suite 12 above the main straight and pit lane, and VIP Club in the paddock next to Turn 3. Both include meals."
        ]
      },
      {
        "heading": "Parking, camping and what to bring",
        "body": [
          "General parking comes with each grounds pass, and preferred parking is sold separately. Staying overnight in the park requires a camping pass: for this weekend the raceway sells general tent camping for four nights (29 April to 3 May) plus event camping at Turn 9/10/11 and in the Chaparral, CanAm and Grand Prix areas.",
          "Small ice chests are allowed but glass is not. The raceway's ticket information page directs will-call collection to the South Boundary Road entrance."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the IMSA race at Laguna Seca in 2027?",
        "a": "The Monterey SportsCar Championship runs Friday 30 April to Sunday 2 May 2027 at WeatherTech Raceway Laguna Seca."
      },
      {
        "q": "How much are tickets for the Monterey SportsCar Championship?",
        "a": "For 2027, a Friday grounds and paddock pass is $25, Saturday or Sunday is $90, and a three-day pass is $140. Prices go up on 16 April at 5pm."
      },
      {
        "q": "Are kids free at the IMSA race at Laguna Seca?",
        "a": "Yes. Children 15 and under get in free with a paying adult."
      },
      {
        "q": "Does a ticket include paddock access and parking?",
        "a": "Yes. Grounds passes include paddock access (not the hot pits), grandstand seating near Turn 4 or Turn 11, and general parking for the days covered."
      },
      {
        "q": "Can you camp at Laguna Seca for the IMSA weekend?",
        "a": "Yes. The raceway sells four-night general tent camping (29 April–3 May 2027) and event camping at Turn 9/10/11 and in the Chaparral, CanAm and Grand Prix areas."
      }
    ],
    admission: {
      "kind": "ticketed",
      "from": 25,
      "currency": "USD"
    },
    organizer: {
      "type": "Organization",
      "name": "WeatherTech Raceway Laguna Seca",
      "url": "https://weathertechraceway.com/"
    },
    recurrence: "The raceway describes the 2027 weekend as the championship's return to Laguna Seca; the 2026 race was held on Sunday 3 May 2026.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/pacific-grove-quilt-show.json (confidence: high).
    // 2027 date source: https://www.mpqg.org/quiltshow
    //   https://www.mpqg.org/quiltshow
    slug: "pacific-grove-quilt-show",
    name: "Quilts by the Bay (Monterey Peninsula Quilters Guild Quilt Show)",
    county: "Monterey",
    cityText: "Pacific Grove (Chautauqua Hall)",
    city: "Pacific Grove",
    venue: "Chautauqua Hall, 16th Street at Central Avenue",
    months: [
      "april"
    ],
    dateText: "April 30-May 2, 2027",
    start: "2027-04-30",
    end: "2027-05-02",
    category: "Art / craft show",
    officialWebsite: "https://www.mpqg.org/quiltshow",
    referenceUrls: [
      "https://www.mpqg.org/quiltshow",
      "https://www.mpqg.org/"
    ],
    description: "The Monterey Peninsula Quilters Guild's annual three-day quilt show at Chautauqua Hall in Pacific Grove.",
    seoTitle: "Pacific Grove Quilt Show 2027: Dates, Hours & Tickets",
    headline: "Quilts by the Bay at Chautauqua Hall",
    metaDescription: "Pacific Grove quilt show 2027: Quilts by the Bay runs April 30–May 2 at Chautauqua Hall. What's on show, and what's still to be announced.",
    intro: "Quilts by the Bay, the Monterey Peninsula Quilters Guild's 47th annual quilt show, runs Friday 30 April to Sunday 2 May 2027 at Chautauqua Hall in Pacific Grove. The guild has not yet published 2027 opening hours or ticket prices. In 2026 it was open to the public for $10, and visitors under 18 got in free with an adult.",
    sections: [
      {
        "heading": "What's on display",
        "body": [
          "The guild's 2026 show hung more than 200 quilts. They ranged from miniatures to bed-sized pieces, in traditional, modern and art styles. Visitors could vote for a favourite, and there was a mini-quilt raffle and a room of fabric for sale.",
          "The guild uses a judge and awards ribbons, including Best of Show. A new judge, Julie Curry, has been named for 2027."
        ]
      },
      {
        "heading": "Hours, tickets and Good Old Days",
        "body": [
          "The guild has not posted 2027 hours or prices. In 2026 the hall was open 10am to 5pm on Friday and Saturday and 10am to 4pm on Sunday, with a Saturday-evening After Party.",
          "Chautauqua Hall is at the corner of 16th Street and Central Avenue. In 2026 the show fell on the same weekend as Pacific Grove's Good Old Days, so expect a busier town if that pairing repeats."
        ]
      },
      {
        "heading": "Entering a quilt",
        "body": [
          "For 2027 the guild wants a paper entry form for each quilt, plus a judging form where needed. Every entry also needs a photograph. The forms are linked from the guild's quilt show page."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Pacific Grove quilt show in 2027?",
        "a": "Friday 30 April to Sunday 2 May 2027, at Chautauqua Hall in Pacific Grove."
      },
      {
        "q": "How much does it cost to get in?",
        "a": "2027 prices are not yet published. In 2026 admission was $10, and under-18s accompanied by an adult were free."
      },
      {
        "q": "What are the opening hours?",
        "a": "2027 hours have not been announced. In 2026 the show opened 10am–5pm Friday and Saturday and 10am–4pm Sunday."
      },
      {
        "q": "Where is Chautauqua Hall?",
        "a": "At the corner of 16th Street and Central Avenue in Pacific Grove."
      },
      {
        "q": "Can I enter a quilt?",
        "a": "Yes. Entries need a paper entry form and a photograph, and some need a judging form. The forms are on the guild's quilt show page."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "Monterey Peninsula Quilters Guild",
      "url": "https://www.mpqg.org/"
    },
    recurrence: "The guild bills the 2027 show as the MPQG 47th Annual Quilt Show.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/salinas-asian-cultural-fair.json (confidence: medium).
    //   https://acesalinaschinatown.substack.com/p/16th-annual-salinas-asian-cultural
    //   https://acesalinaschinatown.substack.com/p/17th-annual-asian-cultural-fair
    //   https://acesalinaschinatown.substack.com/p/fall-2026
    //   https://acesalinaschinatown.substack.com/p/summer-2026
    //   https://salinasace.org/
    slug: "salinas-asian-cultural-fair",
    name: "Salinas Asian Cultural Fair",
    county: "Monterey",
    cityText: "Salinas Chinatown (California St and Soledad St)",
    city: "Salinas",
    venue: "Salinas Chinatown",
    months: [
      "april"
    ],
    dateText: "",
    category: "Cultural festival",
    officialWebsite: "https://salinasace.org/",
    referenceUrls: [
      "https://acesalinaschinatown.substack.com/p/fall-2026",
      "https://acesalinaschinatown.substack.com/p/17th-annual-asian-cultural-fair",
      "https://acesalinaschinatown.substack.com/p/summer-2026"
    ],
    description: "A one-day spring fair in Salinas Chinatown with performances, exhibits, food and temple sales hosted by the neighbourhood's Chinese, Japanese and Filipino community groups.",
    seoTitle: "Salinas Asian Cultural Fair 2027: Date, Parking & What's On",
    headline: "Salinas Asian Cultural Fair in Chinatown",
    metaDescription: "Salinas Asian Cultural Fair 2027 in Chinatown: what ACES has confirmed for April, what happens on the day, and the parking and shuttle setup.",
    intro: "The Salinas Asian Cultural Fair is a one-day spring festival in Salinas Chinatown, organised by Asian Cultural Experience of Salinas (ACES) with the neighbourhood's Chinese, Japanese and Filipino community organisations. ACES says it is planning the next fair for April 2027 but has not announced the exact day, hours or any charge. The 2026 fair, the 17th, was held on Saturday 25 April.",
    sections: [
      {
        "heading": "What happens around Chinatown",
        "body": [
          "The fair spreads across several Chinatown buildings and streets rather than one site. In 2026 it opened with a ceremony at 11am at the Confucius Church, 1 California Street. The Chinese Association of Salinas put on performances, Chinese food and a history exhibit there.",
          "The Buddhist Temple of Salinas at 14 California Street holds an Asian artifact sale. In 2026 the temple's Bonsai Club gave a demonstration, and its Kendo Club sold ramen. A classic car show sat on California and Lake Streets, and dance performances took place inside the community halls and outdoors.",
          "In 2025, food vendors were in the Filipino Community Center parking lot, and craft and non-profit tables lined California Street near the Confucius Church."
        ]
      },
      {
        "heading": "Exhibits planned for 2027",
        "body": [
          "ACES says it will show a new exhibit, Latinos in Salinas Chinatown, during the 2027 fair. It will be at the Urban Arts Collaborative Gallery, 21 Soledad Street, Suite C. A second exhibit on Asian American history and culture is planned for the ACES office and gallery at 21 Soledad Street, Suite A."
        ]
      },
      {
        "heading": "Parking and the shuttle",
        "body": [
          "ACES says many visitors park at the Cristo Rey Catholic Church lot, which fills quickly. In 2026 it added free parking at Salinas Adult School, 20 Sherwood Place, with a free shuttle to Chinatown and back. ACES has not yet said whether the shuttle will return in 2027.",
          "ACES suggests starting at its information booth on California Street, which has brochures and maps of what is on."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Salinas Asian Cultural Fair in 2027?",
        "a": "ACES says the fair is being planned for April 2027 but has not announced the exact date. The 2026 fair was on Saturday 25 April."
      },
      {
        "q": "Where is the fair held?",
        "a": "In Salinas Chinatown, around California Street, Soledad Street and Lake Street. It uses the Confucius Church, the Buddhist Temple of Salinas, the Filipino Community Center and the ACES gallery."
      },
      {
        "q": "Where do you park for the Salinas Asian Cultural Fair?",
        "a": "Many visitors use the Cristo Rey Catholic Church lot, which fills quickly. In 2026 there was also free parking at Salinas Adult School, 20 Sherwood Place, with a free shuttle. 2027 parking has not been announced."
      },
      {
        "q": "Is the Salinas Asian Cultural Fair free?",
        "a": "ACES has not published 2027 admission details."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "Asian Cultural Experience of Salinas (ACES)",
      "url": "https://salinasace.org/"
    },
    recurrence: "ACES numbers the fair annually: 2026 was the 17th Annual Salinas Asian Cultural Fair, and it is planning the next one for April 2027.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/salinas-valley-fair.json (confidence: high).
    // 2027 date source: https://www.salinasvalleyfair.com/p/fair/fair-entertainment
    //   https://www.cdfa.ca.gov/Fairs_&_Expositions/Fair_Information/Fair_Dates_and_Information.asp?i=07
    //   https://www.salinasvalleyfair.com/
    //   https://www.salinasvalleyfair.com/directions.aspx
    //   https://www.salinasvalleyfair.com/p/fair/fair-entertainment
    //   https://www.salinasvalleyfair.com/p/fair/kickoff
    slug: "salinas-valley-fair",
    name: "Salinas Valley Fair",
    county: "Monterey",
    cityText: "Salinas Valley Fairgrounds, King City",
    city: "King City",
    venue: "Salinas Valley Fairgrounds",
    streetAddress: "625 Division Street",
    postalCode: "93930",
    months: [
      "may"
    ],
    dateText: "May 13-16, 2027",
    start: "2027-05-13",
    end: "2027-05-16",
    category: "County / community fair",
    officialWebsite: "https://www.salinasvalleyfair.com/",
    referenceUrls: [
      "https://www.salinasvalleyfair.com/p/fair/fair-entertainment",
      "https://www.cdfa.ca.gov/Fairs_&_Expositions/Fair_Information/Fair_Dates_and_Information.asp?i=07",
      "https://www.salinasvalleyfair.com/"
    ],
    description: "A four-day agricultural fair in King City with a junior livestock show and auction, carnival and stage and arena entertainment.",
    seoTitle: "Salinas Valley Fair 2027: Dates, Kick-Off & Parking",
    headline: "Salinas Valley Fair 2027 in King City",
    metaDescription: "Salinas Valley Fair 2027 runs 13–16 May in King City. What's at the fair, the April kick-off, on-site parking rules and what's not announced yet.",
    intro: "The Salinas Valley Fair runs from Thursday 13 to Sunday 16 May 2027 at the fairgrounds at 625 Division Street, King City. Both the fair's own 2027 schedule page and the state fairs listing from the California Department of Food and Agriculture give these dates. Admission prices, daily hours and the entertainment line-up for 2027 have not been published yet.",
    sections: [
      {
        "heading": "Livestock, carnival and arena shows",
        "body": [
          "The fair centres on its Junior Livestock Show and the 2027 Junior Livestock Auction, alongside a carnival, still exhibits and competitions, vendors, and stage and arena entertainment. Some special events need a separate ticket. The 2027 Miss Salinas Valley Fair is also part of the programme.",
          "The 2027 Fair Kick-Off is on Saturday 17 April 2027 at the fairgrounds."
        ]
      },
      {
        "heading": "Hours, parking and getting to King City",
        "body": [
          "The fairgrounds are at 625 Division Street in King City. Parking on site is limited, and during the fair you need credentials to park inside the grounds; the public lot at the same address is used at fair time. Riders with trucks and trailers enter at Livestock Road.",
          "The fair's hours page currently lists fair-time hours of 11am to 10pm but does not say which year they apply to, so check again before you go."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Salinas Valley Fair 2027?",
        "a": "Thursday 13 to Sunday 16 May 2027, in King City."
      },
      {
        "q": "Where is the Salinas Valley Fair?",
        "a": "At the fairgrounds at 625 Division Street, King City, CA 93930."
      },
      {
        "q": "How much are Salinas Valley Fair tickets in 2027?",
        "a": "Prices have not been published yet."
      },
      {
        "q": "Where do you park for the Salinas Valley Fair?",
        "a": "Parking is limited. On-site parking during the fair requires credentials; the public lot at 625 Division Street is used at fair time."
      },
      {
        "q": "When is the 2027 Salinas Valley Fair Kick-Off?",
        "a": "Saturday 17 April 2027 at the fairgrounds."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "Salinas Valley Fair, Inc.",
      "url": "https://www.salinasvalleyfair.com/"
    },
    recurrence: "CDFA, the state fairs agency, lists the Salinas Valley Fair among California's fairs, with its 2027 dates published.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/carmel-art-festival.json (confidence: high).
    // 2027 date source: https://www.carmelartfestivalcalifornia.art/
    //   https://www.carmelartfestivalcalifornia.art/
    //   https://www.carmelartfestivalcalifornia.art/2026event
    //   https://www.carmelartfestivalcalifornia.art/2027-gala-1
    slug: "carmel-art-festival",
    name: "Carmel Art Festival",
    county: "Monterey",
    cityText: "Devendorf Park, Carmel-by-the-Sea",
    city: "Carmel-by-the-Sea",
    venue: "Devendorf Park",
    months: [
      "may"
    ],
    dateText: "May 14-16, 2027",
    start: "2027-05-14",
    end: "2027-05-16",
    times: [
      {
        "day": "Friday 14 May",
        "hours": "Art arrives 10am–2pm; awards 4pm; Opening Night Gala 6pm–9pm"
      },
      {
        "day": "Saturday 15 May",
        "hours": "Quick Draw auction from 11am on Mission Street; paint-off in the afternoon"
      },
      {
        "day": "Sunday 16 May",
        "hours": "Studio sales day; youth activities in the morning"
      }
    ],
    timesConfidence: "official",
    startTime: "10:00",
    category: "Art / Plein Air",
    officialWebsite: "https://www.carmelartfestivalcalifornia.art/",
    referenceUrls: [
      "https://www.carmelartfestivalcalifornia.art/",
      "https://www.carmelartfestivalcalifornia.art/2027-gala-1",
      "https://www.carmelartfestivalcalifornia.art/2026event"
    ],
    description: "Three-day juried plein air painting festival in Devendorf Park, with 60 artists, a Quick Draw auction and an opening-night gala.",
    seoTitle: "Carmel Art Festival 2027: Dates, Schedule & Gala Tickets",
    headline: "Carmel Art Festival, May 14–16, 2027 in Devendorf Park",
    metaDescription: "Carmel Art Festival runs May 14–16, 2027 in Devendorf Park: day-by-day schedule, Quick Draw auction, $100 opening gala and where to watch artists paint.",
    intro: "The 34th Carmel Art Festival runs Friday 14 May to Sunday 16 May 2027 in Devendorf Park, Carmel-by-the-Sea. Sixty juried plein air artists paint around the Monterey Peninsula and Big Sur, then show and sell their work in the park, with a Quick Draw auction on Saturday and studio sales on Sunday. The Opening Night Gala is ticketed at $100; the organiser has not yet said whether the rest of the 2027 festival is free, though it described the 2026 edition as free apart from the gala and workshops.",
    sections: [
      {
        "heading": "Day-by-day schedule for 2027",
        "body": [
          "Friday 14 May is opening day. Artists bring their new paintings into Devendorf Park between 10am and 2pm, judging follows, and the awards ceremony is at 4pm. Work is sold on a buy-now basis from the start.",
          "Saturday 15 May is Quick Draw on the Avenue: artists get two hours to paint, mostly around town, and the results are auctioned on a closed-off stretch of Mission Street next to the park from 11am. In the afternoon an expanded team paint-off takes place in Devendorf Park.",
          "Sunday 16 May is studio sales day, when artists may sell work they painted beforehand at home. Sunday morning has youth activities including dance, interactive art and young songwriters, and live music runs through much of the weekend."
        ]
      },
      {
        "heading": "Watching the artists paint from 10 May",
        "body": [
          "New for 2027, the juried artists may start painting on Monday 10 May, giving them four days instead of two. Through that week they can be spotted around the Monterey Peninsula and Big Sur — the organiser names Point Lobos, Bixby Bridge and the town beach among the spots — with a sign on the easel marking them as festival painters.",
          "Bill Cone is the 2027 judge for the plein air competition."
        ]
      },
      {
        "heading": "Opening Night Gala tickets",
        "body": [
          "The Opening Night Gala is on Friday 14 May 2027 from 6pm to 9pm in Devendorf Park. Tickets are $100 per person, capped at 500, and on sale now through the festival website.",
          "The organiser says Nora's will cater, with wines from Folktale and Scheid, live music, and an etched commemorative wine glass. The festival also advises booking hotels early, as Carmel fills up that weekend."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Carmel Art Festival 2027?",
        "a": "Friday 14 May to Sunday 16 May 2027, in Devendorf Park, Carmel-by-the-Sea. Artists start painting around the area from Monday 10 May."
      },
      {
        "q": "Is the Carmel Art Festival free?",
        "a": "The organiser has not yet stated 2027 admission. In 2026 it described the festival as free except the gala and workshops. The 2027 Opening Night Gala costs $100."
      },
      {
        "q": "Where is the Carmel Art Festival held?",
        "a": "In Devendorf Park, Carmel-by-the-Sea, with Saturday's Quick Draw auction on Mission Street beside the park."
      },
      {
        "q": "What is the Quick Draw at the Carmel Art Festival?",
        "a": "On Saturday 15 May 2027, artists have two hours to paint around town, then the paintings are auctioned on Mission Street next to Devendorf Park from 11am."
      },
      {
        "q": "Can you buy paintings at the Carmel Art Festival?",
        "a": "Yes. Art is sold on a buy-now basis from Friday, and on Sunday artists may also sell studio work brought from home."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "Carmel Gallery Alliance / Carmel Art Festival",
      "url": "https://www.carmelartfestivalcalifornia.art/"
    },
    recurrence: "The organiser bills the 2027 event as the 34th Annual Carmel Art Festival.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/california-roots-music-arts-festival.json (confidence: high).
    // 2027 date source: https://californiarootsfestival.com/
    //   https://californiarootsfestival.com/
    //   https://californiarootsfestival.com/about-us/
    //   https://californiarootsfestival.com/bike-and-skate-valet/
    //   https://californiarootsfestival.com/general-info/
    slug: "california-roots-music-arts-festival",
    name: "California Roots Music & Arts Festival",
    county: "Monterey",
    cityText: "Monterey (Monterey County Fairgrounds)",
    city: "Monterey",
    venue: "Monterey County Fairgrounds",
    streetAddress: "2004 Fairgrounds Rd",
    postalCode: "93940",
    months: [
      "may"
    ],
    dateText: "May 28-30, 2027",
    start: "2027-05-28",
    end: "2027-05-30",
    category: "Music festival (reggae / roots)",
    officialWebsite: "https://californiarootsfestival.com/",
    referenceUrls: [
      "https://californiarootsfestival.com/",
      "https://californiarootsfestival.com/general-info/",
      "https://californiarootsfestival.com/about-us/"
    ],
    description: "A three-day reggae, roots and rock festival at the Monterey County Fairgrounds, known as Cali Roots.",
    seoTitle: "Cali Roots 2027: Dates, Tickets, Parking & Bag Policy",
    headline: "California Roots Music & Art Festival in Monterey, May 2027",
    metaDescription: "Cali Roots 2027 runs May 28–30 at the Monterey County Fairgrounds. Dates, ticket status, parking at Monterey Pines, bag rules and kids' entry.",
    intro: "The 16th California Roots Music & Art Festival, better known as Cali Roots, runs Friday 28 to Sunday 30 May 2027. The organiser lists the Monterey County Fairgrounds at 2004 Fairgrounds Road in Monterey as the venue. It is a ticketed three-day festival of reggae, rock, folk and conscious hip hop. Tickets are on sale through the festival's ticket link, but the 2027 lineup and ticket prices have not been published.",
    sections: [
      {
        "heading": "Lineup and the kind of music",
        "body": [
          "Cali Roots books reggae rock, island and roots reggae, folk and conscious hip hop. Past bills have included Rebelution, SOJA, Dirty Heads, Slightly Stoopid, Stick Figure, Iration, Damian Marley and Michael Franti. The 2027 lineup has not been announced; the festival keeps a past-lineups page on its site."
        ]
      },
      {
        "heading": "Parking and getting to the fairgrounds",
        "body": [
          "The festival's info page points drivers to Monterey Pines Golf Club, 1250 Garden Road, which is within walking distance of the fairgrounds. Overnight parking, tailgating and RVs are not allowed there, and cars left after hours are towed.",
          "If you ride in, a free bike and skate valet run by Green Peddler Couriers operates by Gate 8. Accessible parking is very limited and first come, first served, and needs a valid state placard or plate with the holder in the vehicle."
        ]
      },
      {
        "heading": "Bags, kids and what not to bring",
        "body": [
          "Clear bags up to 12 x 6 x 12 inches are allowed, plus a small clutch, and every bag is searched at the gate. Lockers can be rented on site. Chairs, tents, coolers, outside food and drink, glass, pets (service animals excepted), drones, GoPros and selfie sticks are on the prohibited list.",
          "The organiser's current info page says children 10 and under get in free on general admission with a paying adult. Bars are 21 and over. Re-entry is allowed as long as you keep your wristband on; a lost or broken wristband means buying a new ticket. Treat these as the most recent rules until 2027 policies are confirmed."
        ]
      }
    ],
    faq: [
      {
        "q": "When is Cali Roots 2027?",
        "a": "Friday 28 to Sunday 30 May 2027, per the festival's website. Daily hours for 2027 have not been posted."
      },
      {
        "q": "Where is the California Roots festival held?",
        "a": "The organiser lists the Monterey County Fairgrounds, 2004 Fairgrounds Road, Monterey, CA 93940."
      },
      {
        "q": "Who is playing Cali Roots 2027?",
        "a": "The 2027 lineup has not been announced yet."
      },
      {
        "q": "How much are Cali Roots 2027 tickets?",
        "a": "Tickets are sold through the festival's own ticket link, but 2027 prices are not listed on the organiser's site."
      },
      {
        "q": "Where do you park for Cali Roots?",
        "a": "The festival directs drivers to Monterey Pines Golf Club, 1250 Garden Road, a short walk from the fairgrounds. There is also a free bike and skate valet at Gate 8."
      },
      {
        "q": "Do kids need a ticket for Cali Roots?",
        "a": "Under the organiser's current rules, children 10 and under get free general admission with a paying adult. The 2027 policy has not been separately confirmed."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "Good Vibez Presents",
      "url": "https://californiarootsfestival.com/"
    },
    recurrence: "The organiser calls 2027 the 16th annual festival; it has run since 2010.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/spartan-race-monterey.json (confidence: high).
    // 2027 date source: https://www.spartan.com/en/races/monterey-california
    //   https://www.spartan.com/en/races/monterey-california
    slug: "spartan-race-monterey",
    name: "Spartan Race Monterey",
    county: "Monterey",
    cityText: "Toro Park, Salinas (Monterey–Salinas Highway)",
    city: "Salinas",
    venue: "Toro Park",
    streetAddress: "1021 Monterey Salinas Hwy",
    postalCode: "93908",
    months: [
      "may"
    ],
    dateText: "May 29-30, 2027",
    start: "2027-05-29",
    end: "2027-05-30",
    times: [
      {
        "day": "Saturday 29 May",
        "hours": "Super: elite 7am, age group 7:15–7:45am, open 8am–11:59am"
      },
      {
        "day": "Sunday 30 May",
        "hours": "Sprint: elite 7am, age group 7:15–7:45am, open 8am–11:59am"
      }
    ],
    timesConfidence: "official",
    startTime: "07:00",
    category: "Running / Sports",
    officialWebsite: "https://www.spartan.com/en/races/monterey-california",
    referenceUrls: [
      "https://www.spartan.com/en/races/monterey-california"
    ],
    description: "Weekend of Spartan obstacle course races at Toro Park: a 10K Super on Saturday, a 5K Sprint on Sunday and kids' races both days.",
    seoTitle: "Spartan Race Monterey 2027: Dates, Races & Start Times",
    headline: "Spartan Race Monterey at Toro Park, May 29–30, 2027",
    metaDescription: "Spartan Race Monterey is May 29–30, 2027 at Toro Park: Super 10K Saturday, Sprint 5K Sunday, kids' races, start times and spectator passes.",
    intro: "Spartan's Monterey weekend takes place on Saturday 29 and Sunday 30 May 2027 at Toro Park, 1021 Monterey Salinas Highway, between Monterey and Salinas. Saturday is the Super (10K, 25 obstacles), Sunday is the Sprint (5K, 20 obstacles), and kids' races of 1 to 3km run both days. It is a paid-entry event; Spartan says prices rise at the end of the year but does not list fixed amounts on the race page.",
    sections: [
      {
        "heading": "Super, Sprint and kids' races by day",
        "body": [
          "Saturday 29 May 2027 is the Super, a 10K course with 25 obstacles. Sunday 30 May is the Sprint, 5K with 20 obstacles. Spartan Trail Races are also scheduled that weekend.",
          "On both days, elite waves start at 7am and age-group waves between 7:15am and 7:45am. Open heats, including doubles, go off between 8am and 11:59am; your exact start time is on your ticket in your Spartan account."
        ]
      },
      {
        "heading": "Spartan Kids start times",
        "body": [
          "Kids' races for ages 4 to 14 run both days. The competitive 3km race (age groups 9–11 and 12–14) starts at 9am for boys and 9:15am for girls; the open 3km race for ages 9–14 starts at noon.",
          "The 1.5km race for ages 7–9 starts at 10am and 11am, and the 1km race for ages 4–6 at 10:30am and 11:30am. A 1km Special Spartans inclusive heat for ages 4 and up runs on Sunday at 11:30am.",
          "Children must be with an adult at all times. Each kids' registration includes two free spectator passes per family, found in your Spartan account."
        ]
      },
      {
        "heading": "Spectating and race-day information",
        "body": [
          "Saturday and Sunday spectator passes are sold as add-ons. Spectators can see some obstacles and the finish line, and use the vendor tents and food stalls on the festival grounds.",
          "Spartan emails a Race Day Program to racers about seven days before the event and posts it on the race page. It covers the updated schedule, course and festival details, and parking instructions; the race page lists the parking address as 1021 Monterey Salinas Hwy, Salinas."
        ]
      }
    ],
    faq: [
      {
        "q": "When is Spartan Race Monterey 2027?",
        "a": "Saturday 29 and Sunday 30 May 2027 at Toro Park — the Super on Saturday and the Sprint on Sunday."
      },
      {
        "q": "Where is the Monterey Spartan Race held?",
        "a": "At Toro Park, 1021 Monterey Salinas Hwy, Salinas, CA 93908."
      },
      {
        "q": "How long is the Spartan Sprint and Super at Monterey?",
        "a": "The Sprint is 5K with 20 obstacles; the Super is 10K with 25 obstacles."
      },
      {
        "q": "Is there a kids' Spartan race in Monterey?",
        "a": "Yes. Spartan Kids races of 1km, 1.5km and 3km run both days for ages 4 to 14, plus a Sunday inclusive heat for ages 4 and up."
      },
      {
        "q": "Can spectators attend the Monterey Spartan Race?",
        "a": "Yes, with a Saturday or Sunday spectator pass. Kids' race registrations include two free spectator passes per family."
      },
      {
        "q": "Where do you park for Spartan Race Monterey?",
        "a": "Spartan lists the parking address as 1021 Monterey Salinas Hwy, Salinas. Full parking instructions come in the Race Day Program about a week before the race."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "Spartan Race",
      "url": "https://www.spartan.com/"
    },
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/good-old-days-street-festival.json (confidence: medium).
    //   https://business.pacificgrove.org/events/Details/67th-annual-good-old-days-street-festival-1452305
    //   https://fbs.advantageinc.com/pacificgrove/guide2026/
    //   https://files.cityofpacificgrove.org/Document_Center/Departments/Recreation/Special%20Events/2025-2026%20Special%20Events%20Master%20Calendar%20-%20Updated%202025-06-25.pdf
    //   https://pacificgrove.org/assets/pdf/WHEN+I%27M+64
    slug: "good-old-days-street-festival",
    name: "Good Old Days Street Festival",
    county: "Monterey",
    cityText: "Downtown Pacific Grove (Lighthouse Avenue and Jewell Park)",
    city: "Pacific Grove",
    venue: "Lighthouse Avenue, downtown Pacific Grove",
    postalCode: "93950",
    months: [
      "may"
    ],
    dateText: "",
    category: "Street festival",
    officialWebsite: "https://business.pacificgrove.org/events/Details/67th-annual-good-old-days-street-festival-1452305",
    referenceUrls: [
      "https://business.pacificgrove.org/events/Details/67th-annual-good-old-days-street-festival-1452305",
      "https://files.cityofpacificgrove.org/Document_Center/Departments/Recreation/Special%20Events/2025-2026%20Special%20Events%20Master%20Calendar%20-%20Updated%202025-06-25.pdf",
      "https://pacificgrove.org/assets/pdf/WHEN+I%27M+64"
    ],
    description: "Pacific Grove's free weekend street festival of arts and crafts, food, live music, carnival rides and a hometown parade on Lighthouse Avenue.",
    seoTitle: "Good Old Days Pacific Grove 2027: Date, Parade & Hours",
    headline: "Good Old Days Street Festival in Pacific Grove",
    metaDescription: "Good Old Days 2027 in Pacific Grove: date not yet announced. Free street fair on Lighthouse Ave with crafts, parade, pancake breakfast and live music.",
    intro: "Good Old Days is a free street festival run by the Pacific Grove Chamber of Commerce on Lighthouse Avenue in downtown Pacific Grove, on the first weekend of May. The Chamber has not announced the 2027 dates yet. The most recent festival, the 67th, was on Saturday 2 and Sunday 3 May 2026, running 9am–6pm on Saturday and 9am–5pm on Sunday, rain or shine.",
    sections: [
      {
        "heading": "Craft booths and food on Lighthouse Avenue",
        "body": [
          "The Chamber bills it as the largest gathering of arts and crafts vendors in Monterey County. Sellers come from several states, and food booths run along historic Lighthouse Avenue, with activity also at Jewell Park. A Chamber column on the 64th festival counted nearly 200 booths.",
          "The same column describes carnival rides, face painting, a bounce house and a petting zoo for children, and more than 55 musical performances across six stages, with wine and beer gardens run by the Pacific Grove Rotary Club."
        ]
      },
      {
        "heading": "The parade, pancake breakfast and Firefighter Challenge",
        "body": [
          "Alongside the street fair, the weekend includes the PG Kiwanis pancake breakfast, the PG Rotary Good Old Days Parade and a Kids Firefighter Challenge. The Chamber's column says the parade, along Pine Avenue, opens the festival, with classic cars, youth groups, dancers and a marching band."
        ]
      }
    ],
    faq: [
      {
        "q": "When is Good Old Days 2027 in Pacific Grove?",
        "a": "The Chamber of Commerce has not announced the 2027 dates yet. The festival is held on the first Saturday and Sunday in May; in 2026 it was on 2–3 May."
      },
      {
        "q": "Is Good Old Days free?",
        "a": "Yes. The Chamber describes it as a free event."
      },
      {
        "q": "Where is Good Old Days held?",
        "a": "On Lighthouse Avenue in downtown Pacific Grove, with the city also listing Jewell Park as an event location."
      },
      {
        "q": "What time does Good Old Days start?",
        "a": "2027 hours are not out yet. In 2026 it ran 9am–6pm on Saturday and 9am–5pm on Sunday."
      }
    ],
    admission: "free",
    organizer: {
      "type": "Organization",
      "name": "Pacific Grove Chamber of Commerce",
      "url": "https://pacificgrove.org/"
    },
    recurrence: "The Chamber calls it Pacific Grove's annual spring tradition, held on the first Saturday and Sunday in May; 2026 was the 67th festival.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/the-quail-motofest.json (confidence: low).
    //   http://web.archive.org/web/20260421173615/https://www.peninsula.com/en/signature-events/events/motorcycle
    //   https://powersportsbusiness.com/news/motorcycle/2025/09/30/quail-moto-fest-adopts-biennial-format-will-return-2027/
    slug: "the-quail-motofest",
    name: "The Quail MotoFest (formerly Quail Motorcycle Gathering)",
    county: "Monterey",
    cityText: "Carmel Valley (The Quail)",
    city: "Carmel",
    venue: "The Quail, Carmel",
    months: [
      "may"
    ],
    dateText: "",
    category: "Motorcycle show",
    officialWebsite: "https://www.peninsula.com/en/signature-events/events/motorcycle",
    referenceUrls: [
      "https://www.peninsula.com/en/signature-events/events/motorcycle",
      "http://web.archive.org/web/20260421173615/https://www.peninsula.com/en/signature-events/events/motorcycle",
      "https://powersportsbusiness.com/news/motorcycle/2025/09/30/quail-moto-fest-adopts-biennial-format-will-return-2027/"
    ],
    description: "A vintage and modern motorcycle show with judged classes, run by The Peninsula Signature Events at The Quail in Carmel, now held every other year.",
    seoTitle: "The Quail MotoFest 2027: Date, Tickets & What to Expect",
    headline: "The Quail MotoFest Returns to Carmel",
    metaDescription: "The Quail MotoFest returns in 2027 after moving to an every-other-year format. What the organiser has said so far and what the last show included.",
    intro: "The Quail MotoFest, formerly the Quail Motorcycle Gathering, is a show of vintage and modern motorcycles at The Quail in Carmel, run by The Peninsula Signature Events. The organiser skipped 2026 when it moved the show to an every-other-year schedule, and says it will return in 2027. No 2027 date, schedule or ticket prices have been announced yet.",
    sections: [
      {
        "heading": "What the last MotoFest included",
        "body": [
          "The most recent edition, the 15th, was on Saturday 17 May 2025. Alongside judged classes of rare and vintage machines, it had motorcycle exhibitors, lifestyle vendors, a beer garden, food trucks, live music and activities for children.",
          "Bikes compete in classes such as Antique, Japanese, British, Italian, Custom/Modified, Choppers and Competition. Feature classes change each year, and a Legend of the Sport is honoured."
        ]
      },
      {
        "heading": "The move to every other year",
        "body": [
          "In September 2025 the organiser said the show would not run in 2026 and would come back in 2027 in a reworked form. It said it would share exact dates and details when they are ready. Ticket prices have not been published."
        ]
      }
    ],
    faq: [
      {
        "q": "When is The Quail MotoFest 2027?",
        "a": "The organiser says the show returns in 2027 but has not announced the date. The last edition was on Saturday 17 May 2025."
      },
      {
        "q": "Is there a Quail MotoFest in 2026?",
        "a": "No. The organiser moved the show to an every-other-year format and skipped 2026."
      },
      {
        "q": "Where is The Quail MotoFest held?",
        "a": "At The Quail in Carmel, run by The Peninsula Signature Events."
      },
      {
        "q": "How much are tickets?",
        "a": "2027 ticket prices are not yet published."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "The Peninsula Signature Events",
      "url": "https://www.peninsula.com/en/signature-events/about-signature-events"
    },
    recurrence: "The organiser has moved the show to a biennial format; 2025 was billed as the 15th annual and the next edition is 2027.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/carmel-by-the-sea-culinary-week.json (confidence: high).
    // 2027 date source: https://www.carmelcalifornia.com/carmel-by-the-sea-culinary-week/
    //   https://www.carmelcalifornia.com/carmel-by-the-sea-culinary-week/
    //   https://www.carmelcalifornia.com/carmel-by-the-sea-culinary-week/faq/
    slug: "carmel-by-the-sea-culinary-week",
    name: "Carmel-by-the-Sea Culinary Week",
    county: "Monterey",
    cityText: "Restaurants and venues across Carmel-by-the-Sea",
    city: "Carmel-by-the-Sea",
    months: [
      "june"
    ],
    dateText: "June 4-13, 2027",
    start: "2027-06-04",
    end: "2027-06-13",
    times: [
      {
        "day": "Friday 4 June",
        "hours": "Party at The Plaza 3:30pm–6pm (VIP 3pm)"
      },
      {
        "day": "Tuesday 8 June",
        "hours": "La Dolce Vita 6pm–8:30pm (VIP 5:30pm)"
      },
      {
        "day": "Thursday 10 June",
        "hours": "Boho Bites & Beats 6pm–9pm (VIP 5:30pm)"
      }
    ],
    timesConfidence: "official",
    category: "Food & Drink",
    officialWebsite: "https://www.carmelcalifornia.com/carmel-by-the-sea-culinary-week/",
    referenceUrls: [
      "https://www.carmelcalifornia.com/carmel-by-the-sea-culinary-week/",
      "https://www.carmelcalifornia.com/carmel-by-the-sea-culinary-week/faq/"
    ],
    description: "A village-wide food and wine week in Carmel-by-the-Sea with ticketed evening events and special menus at more than 30 restaurants.",
    seoTitle: "Carmel Culinary Week 2027: Dates, Events & Tickets",
    headline: "Carmel-by-the-Sea Culinary Week 2027: The Art of the Plate",
    metaDescription: "Carmel Culinary Week 2027 runs June 4–13. The four signature events, ticket on-sale timing, free parking lots and what your ticket includes.",
    intro: "The 7th annual Carmel-by-the-Sea Culinary Week runs from Friday 4 to Sunday 13 June 2027 under the theme \"Art of the Plate\", presented by Visit Carmel. More than 30 restaurants offer curated menus and special deals, and four ticketed signature events take place at locations around the village. Tickets go on sale in early 2027; prices are not yet published.",
    sections: [
      {
        "heading": "The four signature events",
        "body": [
          "Party at The Plaza opens the week on Friday 4 June, 3:30pm to 6pm. La Dolce Vita follows on Tuesday 8 June, 6pm to 8:30pm, and Boho Bites & Beats runs Thursday 10 June, 6pm to 9pm. VIP ticket holders get in 30 minutes early.",
          "Soirée By The Sea is listed for 6pm to 8:30pm, but its 2027 date is unclear on the organiser's page, so check before booking. Each ticket covers the chosen event plus its tastings, drinks or entertainment, and you check in with your confirmation email and driver's licence to collect a wristband and wine glass."
        ]
      },
      {
        "heading": "Restaurants and food tours",
        "body": [
          "Beyond the signature events, more than 30 participating restaurants run special menus, offers and their own events during the week. \"The Art of the Plate\" Food Tours take in four restaurants and four cuisines in one afternoon; 2027 tour details are still to come."
        ]
      },
      {
        "heading": "Parking and getting around the village",
        "body": [
          "Visit Carmel warns that parking is limited during the week. Free two-hour curbside parking covers the central business district, the Vista Lobos and Sunset Center lots are free with no time limit, and Carmel Plaza has paid parking.",
          "The organisers suggest parking once and walking, or using a ride-share or taxi. Signature events usually admit service animals only, and alcohol is for on-site consumption with photo ID."
        ]
      }
    ],
    faq: [
      {
        "q": "When is Carmel Culinary Week 2027?",
        "a": "Friday 4 to Sunday 13 June 2027 in Carmel-by-the-Sea."
      },
      {
        "q": "When do Carmel Culinary Week tickets go on sale?",
        "a": "Visit Carmel says 2027 tickets go on sale early in the year. Prices have not been published."
      },
      {
        "q": "Where do you park for Carmel Culinary Week?",
        "a": "Free two-hour street parking downtown, free all-day lots at Vista Lobos and Sunset Center, and paid parking at Carmel Plaza."
      },
      {
        "q": "Can you bring dogs to Culinary Week events?",
        "a": "Ticketed signature events typically allow only service animals unless stated otherwise."
      },
      {
        "q": "Are Carmel Culinary Week tickets refundable?",
        "a": "Generally no; tickets are non-refundable and non-transferable unless stated otherwise."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "Visit Carmel-by-the-Sea",
      "url": "https://www.carmelcalifornia.com/"
    },
    recurrence: "Visit Carmel calls the 2027 event the 7th annual Carmel-by-the-Sea Culinary Week.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/redwood-mountain-faire.json (confidence: high).
    // 2027 date source: https://redwoodmountainfaire.com/
    //   https://redwoodmountainfaire.com/
    //   https://redwoodmountainfaire.com/activities
    //   https://redwoodmountainfaire.com/directions
    //   https://redwoodmountainfaire.com/faq
    //   https://redwoodmountainfaire.com/purchasetickets
    slug: "redwood-mountain-faire",
    name: "Redwood Mountain Faire",
    county: "Santa Cruz",
    cityText: "Felton (Roaring Camp Railroads)",
    city: "Felton",
    venue: "Roaring Camp Railroads",
    streetAddress: "5401 Graham Hill Road",
    postalCode: "95018",
    months: [
      "june"
    ],
    dateText: "June 5-6, 2027",
    start: "2027-06-05",
    end: "2027-06-06",
    category: "Music festival",
    officialWebsite: "https://redwoodmountainfaire.com/",
    referenceUrls: [
      "https://redwoodmountainfaire.com/",
      "https://redwoodmountainfaire.com/faq",
      "https://redwoodmountainfaire.com/directions"
    ],
    description: "A two-day community music and arts festival in a redwood meadow at Roaring Camp in Felton that raises money for San Lorenzo Valley nonprofits.",
    seoTitle: "Redwood Mountain Faire 2027: Dates, Tickets & Parking",
    headline: "Redwood Mountain Faire at Roaring Camp, June 2027",
    metaDescription: "Redwood Mountain Faire 2027 is June 5–6 at Roaring Camp, Felton. Tickets on sale January 2027, parking prices, pet and cooler rules.",
    intro: "The Redwood Mountain Faire returns on Saturday 5 and Sunday 6 June 2027 at Roaring Camp Railroads, 5401 Graham Hill Road in Felton. It is a ticketed, family-friendly weekend of live music, local food, Santa Cruz Mountains wine and local beer, with proceeds going to local nonprofit and service groups. Tickets go on sale in January 2027; admission prices and the 2027 hours and lineup have not been published yet.",
    sections: [
      {
        "heading": "What happens at the Faire",
        "body": [
          "Music runs all day on two stages, the Meadow stage and the Creekside stage, with separate Saturday and Sunday lineups. Around the music there is a children's area with a bounce house and face painting, booths selling locally made arts and crafts, food stalls, and wine and beer from local producers.",
          "The Faire is put on by a volunteer steering committee and presented by the Valley Women's Club. The organisers say the 2026 Faire raised $75,000 for local nonprofits and that the event has raised more than $675,000 since it returned in 2010."
        ]
      },
      {
        "heading": "Tickets, parking and the train",
        "body": [
          "Tickets are sold online only through the Faire's own ticket link, and the organisers say sales open in January 2027. Ticket prices for 2027 are not yet published.",
          "Parking is at Roaring Camp: a prepaid parking pass is $20 and is strongly encouraged, or $25 cash on the day. Follow the signs on the approach. The organiser's pages do not say which year these parking prices apply to.",
          "Roaring Camp's steam trains keep running during the Faire, but Faire admission does not include a train ride. Train tickets can be bought online in advance or on the day if seats remain."
        ]
      },
      {
        "heading": "Rules worth knowing before you go",
        "body": [
          "No pets of any kind are allowed at Roaring Camp on Faire days, and coolers and outside food or drink are not permitted. Food and drink are sold on site, including vegan and gluten-free options.",
          "The event goes ahead rain or shine. Bring a low-back beach chair or a blanket, sun protection and an empty water bottle to refill with free filtered water; canopies, tents and pop-up shades are not allowed. You may bring a Faire glass from a previous year for beer or wine. Roaring Camp is wheelchair accessible."
        ]
      },
      {
        "heading": "Getting to Roaring Camp",
        "body": [
          "From San Jose or San Francisco, take Highway 17 towards Santa Cruz and exit at Mt. Hermon Road in Scotts Valley. Follow Mt. Hermon Road for 3.6 miles, turn left on Graham Hill Road, and Roaring Camp is 0.6 miles along on the right. From Monterey, take Highway 1 north and then Highway 17 north to the same exit."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Redwood Mountain Faire 2027?",
        "a": "Saturday 5 and Sunday 6 June 2027, according to the organiser's website. Hours for 2027 have not been posted yet."
      },
      {
        "q": "Where is the Redwood Mountain Faire held?",
        "a": "At Roaring Camp Railroads, 5401 Graham Hill Road, Felton, CA 95018, in the Santa Cruz Mountains."
      },
      {
        "q": "How much are Redwood Mountain Faire tickets?",
        "a": "Prices for 2027 are not yet published. The organisers say tickets go on sale online in January 2027."
      },
      {
        "q": "Where do you park for the Redwood Mountain Faire?",
        "a": "At Roaring Camp. A prepaid parking pass is $20, or it is $25 cash on the day."
      },
      {
        "q": "Can I bring my dog to the Redwood Mountain Faire?",
        "a": "No. Pets are not allowed at Roaring Camp on Faire days."
      },
      {
        "q": "Does a Faire ticket include a train ride?",
        "a": "No. Roaring Camp's trains run during the Faire, but train tickets are bought separately."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "Redwood Mountain Faire Steering Committee (presented by the Valley Women's Club)",
      "url": "https://redwoodmountainfaire.com/"
    },
    recurrence: "The organiser describes it as an annual faire that returned in 2010 and is held at Roaring Camp each year.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/monterey-bay-jade-festival.json (confidence: high).
    // 2027 date source: https://montereybayjadefestival.org/
    //   https://montereybayjadefestival.org/
    //   https://montereybayjadefestival.org/directions/
    //   https://montereybayjadefestival.org/jade-carving-exhibition/
    //   https://www.montereyhistory.org/event/monterey-bay-jade-festival-2025/
    slug: "monterey-bay-jade-festival",
    name: "Monterey Bay Jade Festival",
    county: "Monterey",
    cityText: "Custom House Plaza, Monterey",
    city: "Monterey",
    venue: "Custom House Plaza, Monterey State Historic Park",
    streetAddress: "20 Custom House Plaza",
    postalCode: "93940",
    months: [
      "june"
    ],
    dateText: "June 11-13, 2027",
    start: "2027-06-11",
    end: "2027-06-13",
    times: [
      {
        "day": "Friday 11 June",
        "hours": "12pm–6pm"
      },
      {
        "day": "Saturday 12 June",
        "hours": "10am–6pm"
      },
      {
        "day": "Sunday 13 June",
        "hours": "10am–4pm"
      }
    ],
    timesConfidence: "official",
    startTime: "12:00",
    endTime: "16:00",
    category: "Arts / Gem & Mineral",
    officialWebsite: "https://montereybayjadefestival.org/",
    referenceUrls: [
      "https://montereybayjadefestival.org/",
      "https://montereybayjadefestival.org/directions/",
      "https://montereybayjadefestival.org/jade-carving-exhibition/"
    ],
    description: "A three-day outdoor market and exhibition of nephrite and jadeite carvings, jewellery and rough stone at Custom House Plaza in Monterey.",
    seoTitle: "Monterey Bay Jade Festival 2027: Dates, Hours & Parking",
    headline: "Monterey Bay Jade Festival 2027 at Custom House Plaza",
    metaDescription: "Monterey Bay Jade Festival 2027 runs June 11–13 at Custom House Plaza. Daily hours, the carving exhibition, Jade Summit and parking.",
    intro: "The 8th annual Monterey Bay Jade Festival runs from Friday 11 to Sunday 13 June 2027 at Custom House Plaza in Monterey State Historic Park. Around 50 vendors from around the world sell jade carvings, jewellery, sculpture and rough stone, alongside an international jade carving exhibition and a one-day Jade Summit of talks. The festival's 2027 site does not yet state whether entry to the plaza is free; the 2025 festival was advertised with free admission.",
    sections: [
      {
        "heading": "Vendors and what's for sale on the plaza",
        "body": [
          "The organisers promise about 50 vendors and describe the selection of nephrite and jadeite as the largest for sale in North America. Stock ranges from carvings, pendants, bangles and earrings to sculptures, carving tools, rough blocks, river and ocean cobbles, and suiseki stones.",
          "Material comes from British Columbia and the Yukon, Wyoming, California, Guatemala, Russia and Burma, according to the festival's list of jade types on sale."
        ]
      },
      {
        "heading": "Jade Carving Exhibition and the 2027 Jade Summit",
        "body": [
          "The 5th annual Georg Schmerholz Jade Carving Exhibition, named after the master sculptor, is open to carvers of every level and takes place at the Stanton Center on Custom House Plaza, the former Dali Museum site. Entries are judged by the participating artists, and awards are announced at the Friends of Jade Dinner on the Saturday evening.",
          "The 2027 International Jade Summit is a day of 50-minute lectures on the science, history and value of jadeite and nephrite, held at the Stanton Center, with breaks left for shopping. Sign-up is through the festival website."
        ]
      },
      {
        "heading": "Hours, address and parking",
        "body": [
          "The festival publishes these 2027 hours: Friday noon to 6pm, Saturday 10am to 6pm and Sunday 10am to 4pm. The address is 20 Custom House Plaza, Monterey, CA 93940.",
          "The organisers point visitors to the Waterfront Lot, which they say has plenty of parking."
        ]
      },
      {
        "heading": "Where the money goes",
        "body": [
          "Net proceeds go to schools serving children in Palo Colorado, the Big Sur Valley and the south Big Sur coast, and to the Monterey History & Art Association. The organisers say the 2026 festival raised $38,000."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Monterey Bay Jade Festival 2027?",
        "a": "Friday 11 to Sunday 13 June 2027 at Custom House Plaza in Monterey."
      },
      {
        "q": "What are the festival hours?",
        "a": "Friday noon to 6pm, Saturday 10am to 6pm and Sunday 10am to 4pm, as published by the organisers for 2027."
      },
      {
        "q": "Is the Monterey Bay Jade Festival free?",
        "a": "The 2027 festival site does not say yet. The 2025 festival was advertised with free admission; the Jade Summit has its own sign-up."
      },
      {
        "q": "Where do you park for the Jade Festival?",
        "a": "The organisers recommend the Waterfront Lot near Custom House Plaza."
      },
      {
        "q": "Where is the jade carving exhibition?",
        "a": "At the Stanton Center on Custom House Plaza, the former Dali Museum site."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "Monterey Bay Jade Festival",
      "url": "https://montereybayjadefestival.org/"
    },
    recurrence: "The organisers bill 2027 as the 8th annual Monterey Bay Jade Festival.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/woodies-on-the-wharf.json (confidence: high).
    // 2027 date source: https://www.santacruzwoodies.com/june-20-23-2024-woodies-on-the-wharf/
    //   https://www.santacruzca.gov/Government/City-Departments/Parks-Recreation/2026-Woodies-on-the-Wharf
    //   https://www.santacruzwoodies.com/30th-annual-woodies-on-the-wharf/
    //   https://www.santacruzwoodies.com/june-20-23-2024-woodies-on-the-wharf/
    slug: "woodies-on-the-wharf",
    name: "Woodies on the Wharf",
    county: "Santa Cruz",
    cityText: "Santa Cruz Wharf, Santa Cruz",
    city: "Santa Cruz",
    venue: "Santa Cruz Wharf",
    months: [
      "june"
    ],
    dateText: "June 26, 2027",
    start: "2027-06-26",
    category: "Car Show",
    officialWebsite: "https://www.santacruzwoodies.com/",
    referenceUrls: [
      "https://www.santacruzwoodies.com/june-20-23-2024-woodies-on-the-wharf/",
      "https://www.santacruzwoodies.com/30th-annual-woodies-on-the-wharf/",
      "https://www.santacruzwoodies.com/"
    ],
    description: "A free one-day show of wood-bodied classic cars on the Santa Cruz Wharf, run by the Santa Cruz Woodies club and ending with a parade off the wharf.",
    seoTitle: "Woodies on the Wharf 2027: Date, Parade & Free Entry",
    headline: "Woodies on the Wharf 2027: Santa Cruz's Woodie Car Show",
    metaDescription: "Woodies on the Wharf 2027 is Saturday June 26 on the Santa Cruz Wharf. Free to attend; club weekend runs June 24–27. What.s on and what.s not announced.",
    intro: "Woodies on the Wharf 2027 is on Saturday 26 June 2027 on the Santa Cruz Wharf, part of a club weekend the Santa Cruz Woodies are planning from Thursday 24 to Sunday 27 June. The show gathers wood-bodied classic cars, and the club says there is no cost for the public to attend. Show hours for 2027 have not been published yet.",
    sections: [
      {
        "heading": "What happens at the show",
        "body": [
          "The Santa Cruz Woodies bill the show as Northern California's largest woodie show. The 2027 plans include music, prize drawings and Santa Cruz Woodies merchandise on sale on the wharf on Saturday, with the show ending in a parade off the wharf.",
          "The 2026 show, the club's 30th annual, drew just under 150 cars by the club's own count."
        ]
      },
      {
        "heading": "The wider Woodies weekend, 24–27 June 2027",
        "body": [
          "Club events run from Thursday 24 to Sunday 27 June. Alongside Saturday's show there is a Saturday tailgate party and dinner and a Sunday cruise. The club says it will post updates as planning goes on."
        ]
      },
      {
        "heading": "Bringing a woodie, or just visiting",
        "body": [
          "Woodie owners do not need to register and pay no entry fee. Visitors attend free, and a free bike valet is available on the wharf. The club has not published 2027 show hours or a parade time."
        ]
      }
    ],
    faq: [
      {
        "q": "When is Woodies on the Wharf 2027?",
        "a": "The show is on Saturday 26 June 2027 on the Santa Cruz Wharf. Club events run from Thursday 24 to Sunday 27 June."
      },
      {
        "q": "Is Woodies on the Wharf free?",
        "a": "Yes. The Santa Cruz Woodies say there is no cost for the public to attend, and woodie owners pay no entry fee."
      },
      {
        "q": "Do I need to register my woodie?",
        "a": "No. The club says no registration is required for woodie owners."
      },
      {
        "q": "What time is the Woodies on the Wharf parade?",
        "a": "The club has not published 2027 times yet. The show ends with a parade off the wharf."
      },
      {
        "q": "Can I bike to Woodies on the Wharf?",
        "a": "Yes. The club says a free bike valet is available on the wharf."
      }
    ],
    admission: "free",
    organizer: {
      "type": "Organization",
      "name": "Santa Cruz Woodies",
      "url": "https://www.santacruzwoodies.com/"
    },
    recurrence: "The Santa Cruz Woodies called the June 2026 show their 30th annual Woodies on the Wharf.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/capitola-rod-custom-classic-car-show.json (confidence: medium).
    //   https://mccmeetingspublic.blob.core.usgovcloudapi.net/capitolaca-meet-841d9a4a369c435f83fd91a615a32a9c/ITEM-Attachment-003-5120641f27854bb1968f0d571d34c0e6.pdf
    //   https://www.capitolafoundation.com/
    //   https://www.capitolafoundation.com/events
    //   https://www.capitolafoundation.com/group-events
    slug: "capitola-rod-custom-classic-car-show",
    name: "Capitola Rod & Custom Classic Car Show",
    county: "Santa Cruz",
    cityText: "Capitola Village (the Esplanade)",
    city: "Capitola",
    venue: "The Esplanade, Capitola Village",
    months: [
      "june"
    ],
    dateText: "",
    category: "Car show",
    officialWebsite: "https://www.capitolafoundation.com/group-events",
    referenceUrls: [
      "https://www.capitolafoundation.com/group-events",
      "https://www.capitolafoundation.com/",
      "https://www.capitolafoundation.com/events"
    ],
    description: "A June car show of hot rods, customs and classics on the Esplanade in Capitola Village, run by the Capitola Foundation to raise money for local public safety.",
    seoTitle: "Capitola Car Show 2027: Rod & Custom Classic Car Show",
    headline: "Rod & Custom Classic Car Show in Capitola Village",
    metaDescription: "Capitola Rod & Custom Classic Car Show 2027 on the Esplanade: what the Capitola Foundation has confirmed so far and how car registration works.",
    intro: "The Rod & Custom Classic Car Show is an annual June show on the Esplanade in Capitola Village, run by the all-volunteer Capitola Foundation. The 2026 show was on Saturday 13 June. The Foundation has not yet announced the 2027 date, hours or any spectator charge.",
    sections: [
      {
        "heading": "Who runs it and where the money goes",
        "body": [
          "The Capitola Foundation is a volunteer non-profit that puts on the car show each June alongside an autumn golf tournament. The money it raises supports the Capitola Police Department, its community partners and other local non-profits.",
          "The City of Capitola lists the show among its recurring major special events, a category for events with more than 200 people or a major street closure."
        ]
      },
      {
        "heading": "Showing a car",
        "body": [
          "Car owners register through the Foundation's car show page. For 2026, online registration closed before the show, but owners could still sign up in person on the day. The Foundation has not yet opened 2027 registration or published fees. Questions go to the Foundation on 831-477-6011."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Capitola car show in 2027?",
        "a": "The Capitola Foundation has not announced the 2027 date. It holds the show every June, and the 2026 show was on Saturday 13 June."
      },
      {
        "q": "Where is the Capitola Rod & Custom Classic Car Show?",
        "a": "On the Esplanade in Capitola Village."
      },
      {
        "q": "How do I register my car?",
        "a": "Through the Capitola Foundation's car show page once 2027 registration opens. In 2026, owners could also register in person on the day after online registration closed."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "Capitola Foundation",
      "url": "https://www.capitolafoundation.com/"
    },
    recurrence: "The Capitola Foundation says it hosts a car show on the Esplanade every year in June.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/motoamerica-superbike-speedfest-at-monterey.json (confidence: high).
    // 2027 date source: https://weathertechraceway.com/pages/motoamerica-superbike-speedfest-at-monterey
    //   https://motoamericatickets.com/superbikeslaguna/
    //   https://weathertechraceway.com/pages/contact
    //   https://weathertechraceway.com/pages/motoamerica-superbike-speedfest-at-monterey
    //   https://weathertechraceway.com/pages/season-events
    slug: "motoamerica-superbike-speedfest-at-monterey",
    name: "MotoAmerica Superbike Speedfest at Monterey",
    county: "Monterey",
    cityText: "WeatherTech Raceway Laguna Seca, between Monterey and Salinas",
    city: "Salinas",
    venue: "WeatherTech Raceway Laguna Seca",
    streetAddress: "1021 Monterey Salinas Highway",
    postalCode: "93908",
    months: [
      "july"
    ],
    dateText: "July 9-11, 2027",
    start: "2027-07-09",
    end: "2027-07-11",
    category: "Motorsports",
    officialWebsite: "https://weathertechraceway.com/pages/motoamerica-superbike-speedfest-at-monterey",
    referenceUrls: [
      "https://weathertechraceway.com/pages/motoamerica-superbike-speedfest-at-monterey",
      "https://motoamericatickets.com/superbikeslaguna/",
      "https://weathertechraceway.com/pages/season-events"
    ],
    description: "A three-day MotoAmerica national championship motorcycle road-racing weekend at WeatherTech Raceway Laguna Seca.",
    seoTitle: "MotoAmerica Laguna Seca 2027: Dates, Tickets & Camping",
    headline: "MotoAmerica Superbike Speedfest at Monterey, July 2027",
    metaDescription: "MotoAmerica Superbike Speedfest at Monterey 2027 is July 9–11 at Laguna Seca. Ticket prices from $39, kids 12 and under free, parking and camping.",
    intro: "The MotoAmerica Superbike Speedfest at Monterey returns to WeatherTech Raceway Laguna Seca from Friday 9 to Sunday 11 July 2027. It is a ticketed weekend of AMA- and FIM-sanctioned motorcycle road racing across seven classes, led by Superbike. General admission starts at $39 for Friday, and children 12 and under get in free with a paying adult; a 2027 session schedule has not been published yet.",
    sections: [
      {
        "heading": "Classes racing at Laguna Seca in 2027",
        "body": [
          "The raceway lists seven MotoAmerica classes for 2027: Superbike, Supersport, King of the Baggers, Talent Cup, Stock 1000, Twins Cup and Mini Cup. The series is sanctioned by the American Motorcyclist Association and the FIM.",
          "Hour-by-hour practice, qualifying and race times for 2027 are not out yet."
        ]
      },
      {
        "heading": "2027 ticket prices",
        "body": [
          "On the official MotoAmerica ticket site, general admission is $39 for Friday, $79 for Saturday or Sunday, $89 for Saturday and Sunday together and $99 for all three days, plus booking fees. Every general admission ticket includes paddock access, and an unused Saturday ticket is honoured on Sunday.",
          "Military and veteran tickets cost $29 to $69 with valid military ID. Children 12 and under are free with a paying adult on general admission; VIP packages are priced separately, with under-4s free and ages 5 to 12 at 20% off. All sales are final, and receipts are exchanged for wristbands at the gate."
        ]
      },
      {
        "heading": "Parking and camping at the track",
        "body": [
          "The ticket site says vehicle parking must be bought online in advance for the 2027 season, while motorcycle parking is free for everyone. Admission tickets are grouped under headings that say parking is included, so check what your ticket covers at checkout.",
          "Several campgrounds around the circuit sell tent and RV sites, with camping from Thursday night. Each adult camper needs a 3-day admission ticket, and tent sites are first come, first served unless marked reserved."
        ]
      }
    ],
    faq: [
      {
        "q": "When is MotoAmerica at Laguna Seca in 2027?",
        "a": "Friday 9 to Sunday 11 July 2027 at WeatherTech Raceway Laguna Seca."
      },
      {
        "q": "How much are MotoAmerica Laguna Seca tickets?",
        "a": "General admission is $39 for Friday, $79 for Saturday or Sunday, $89 for both weekend days and $99 for all three days, before fees."
      },
      {
        "q": "Do kids get in free?",
        "a": "Yes. Children 12 and under are free with a paying adult on general admission. VIP rules differ."
      },
      {
        "q": "Do I need to buy parking in advance?",
        "a": "The ticket site says vehicle parking must be bought online in advance for 2027. Motorcycle parking is free."
      },
      {
        "q": "Can you camp at Laguna Seca for MotoAmerica?",
        "a": "Yes. Tent and RV camping is sold around the circuit from Thursday night, and each adult camper needs a 3-day ticket."
      }
    ],
    admission: {
      "kind": "ticketed",
      "from": 39,
      "currency": "USD"
    },
    organizer: {
      "type": "Organization",
      "name": "MotoAmerica",
      "url": "https://motoamerica.com/"
    },
    recurrence: "The raceway says the Speedfest 'returns to WeatherTech Raceway Laguna Seca in 2027'.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/carmel-bach-festival.json (confidence: high).
    // 2027 date source: https://bachfestival.org/
    //   https://bachfestival.org/
    //   https://bachfestival.org/faqs-and-policies/
    //   https://bachfestival.org/our-venues/
    //   https://bachfestival.org/season-calendar/
    slug: "carmel-bach-festival",
    name: "Carmel Bach Festival",
    county: "Monterey",
    cityText: "Carmel-by-the-Sea (Sunset Center and venues around the Peninsula)",
    city: "Carmel-by-the-Sea",
    venue: "Sunset Center",
    months: [
      "july"
    ],
    dateText: "Opens July 10, 2027",
    start: "2027-07-10",
    category: "Music / Classical",
    officialWebsite: "https://bachfestival.org/",
    referenceUrls: [
      "https://bachfestival.org/",
      "https://bachfestival.org/season-calendar/",
      "https://bachfestival.org/our-venues/"
    ],
    description: "Two-week classical music festival in Carmel-by-the-Sea each July; 2027 is its 90th season.",
    seoTitle: "Carmel Bach Festival 2027: Dates, Tickets & Venues",
    headline: "Carmel Bach Festival's 90th Season Opens July 10, 2027",
    metaDescription: "Carmel Bach Festival 2027 opens July 10 for its 90th season. Ticket on-sale dates, venues, free February concerts, parking and age advice.",
    intro: "The Carmel Bach Festival's 90th season opens on Saturday 10 July 2027 in Carmel-by-the-Sea; the organiser has not yet published the closing date or the full programme. The festival describes itself as a two-week classical music festival held each July, with its main concerts at Sunset Center. The 2027 season will be announced online on 15 January 2027 and tickets go on general sale on 15 March 2027, so prices are not yet published.",
    sections: [
      {
        "heading": "2027 announcement and ticket on-sale dates",
        "body": [
          "The 2027 season announcement goes online on Friday 15 January 2027 at 9am. Early-access tickets open on Monday 1 March at 9am for patrons with at least $500 in lifetime donations or $500 in 2026 ticket purchases.",
          "Season tickets and packages go on sale to everyone on Monday 15 March 2027 at 10am. The box office is in Cottage 16 at the north-west corner of 10th and Mission in Carmel, open weekdays 10am to 4pm."
        ]
      },
      {
        "heading": "Free concerts in February 2027",
        "body": [
          "Ahead of the summer festival, the organiser lists two free events: Neural Symphony at Sunset Center's Carpenter Hall on Thursday 25 February 2027 at 7pm, and an organ recital by Jonathan Dimmock at St. Dunstan's Episcopal Church on Friday 26 February 2027 at 7pm."
        ]
      },
      {
        "heading": "Festival venues, parking and age advice",
        "body": [
          "Sunset Center in Carmel-by-the-Sea is the main venue, with performances in its theatre, Studio 105, foyer and terrace. Other festival venues are the Carmel Mission Basilica, Church in the Forest in Pebble Beach, San Carlos Cathedral in Monterey, and All Saints' Episcopal and Carmel Presbyterian churches in Carmel-by-the-Sea.",
          "Main Concerts at Sunset Center come with free valet parking, though the lot has limited spaces, so allow extra time. Drop-off is in the Sunset Center parking circle in front of the box office, and all venues are wheelchair and walker accessible.",
          "Most concerts are not recommended for children under 12, though they may attend with a ticket; the Family Concert is open to all ages. All sales are final, but tickets can be exchanged for a concert of equal value with at least 24 hours' notice."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Carmel Bach Festival 2027?",
        "a": "Opening night is Saturday 10 July 2027. The organiser has not yet announced the closing date; the full season is announced on 15 January 2027."
      },
      {
        "q": "When do Carmel Bach Festival 2027 tickets go on sale?",
        "a": "Early access opens 1 March 2027 for qualifying donors and past buyers; general sale of season tickets and packages starts 15 March 2027 at 10am. Prices are not yet published."
      },
      {
        "q": "Where is the Carmel Bach Festival held?",
        "a": "Mainly at Sunset Center in Carmel-by-the-Sea, with concerts also at the Carmel Mission Basilica, Church in the Forest, San Carlos Cathedral and two Carmel churches."
      },
      {
        "q": "Is there parking at the Carmel Bach Festival?",
        "a": "Yes — free valet parking is offered for Main Concerts at Sunset Center, but spaces are limited, so arrive early."
      },
      {
        "q": "Are there free Carmel Bach Festival concerts?",
        "a": "The organiser lists two free events in February 2027: Neural Symphony on 25 February at Sunset Center and an organ recital at St. Dunstan's Episcopal Church on 26 February."
      },
      {
        "q": "Can children attend the Carmel Bach Festival?",
        "a": "Children under 12 may attend with a ticket, but most concerts are not recommended for them; the Family Concert is open to all ages."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "Carmel Bach Festival",
      "url": "https://bachfestival.org/"
    },
    recurrence: "The organiser calls itself a two-week classical music festival held each year in July; 2027 is billed as the 90th season.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/california-rodeo-salinas.json (confidence: high).
    // 2027 date source: https://www.carodeo.com/events/2027/kick-off-concert-2027rcs
    //   https://www.carodeo.com/
    //   https://www.carodeo.com/events/2027/clemalbertonicowboygathering
    //   https://www.carodeo.com/events/2027/kick-off-concert-2027rcs
    //   https://www.carodeo.com/p/about-us/history
    //   https://www.carodeo.com/p/about-us/knowbeforeyougoandparking/clearbagpolicy
    //   https://www.carodeo.com/p/about-us/knowbeforeyougoandparking/frequently-asked-questions
    //   https://www.carodeo.com/p/about-us/knowbeforeyougoandparking/parkinginfo
    //   https://www.carodeo.com/p/tickets
    slug: "california-rodeo-salinas",
    name: "California Rodeo Salinas",
    county: "Monterey",
    cityText: "Salinas Sports Complex, Salinas",
    city: "Salinas",
    venue: "Salinas Sports Complex",
    streetAddress: "1034 N. Main Street",
    postalCode: "93906",
    months: [
      "july"
    ],
    dateText: "July 15-18, 2027",
    start: "2027-07-15",
    end: "2027-07-18",
    category: "Rodeo",
    officialWebsite: "https://www.carodeo.com/",
    referenceUrls: [
      "https://www.carodeo.com/events/2027/kick-off-concert-2027rcs",
      "https://www.carodeo.com/p/tickets",
      "https://www.carodeo.com/p/about-us/knowbeforeyougoandparking/frequently-asked-questions"
    ],
    description: "A four-day professional rodeo at the Salinas Sports Complex, the centrepiece of Salinas's 'Big Week' each July.",
    seoTitle: "California Rodeo Salinas 2027: Dates, Tickets & Parking",
    headline: "The 117th California Rodeo Salinas, 15–18 July 2027",
    metaDescription: "California Rodeo Salinas 2027 runs 15–18 July at the Salinas Sports Complex. Kick-off concert, ticket timing, kids' ticket rules and shuttle parking.",
    intro: "The 117th California Rodeo Salinas runs from Thursday 15 to Sunday 18 July 2027 at the Salinas Sports Complex, 1034 N. Main Street. It is a ticketed event; 2027 rodeo ticket prices and on-sale dates have not been published yet. Big Week opens on Saturday 10 July 2027 with a kick-off concert by The Red Clay Strays.",
    sections: [
      {
        "heading": "Big Week 2027: kick-off concert and rodeo dates",
        "body": [
          "The rodeo has called the week around it 'Big Week' since its 1911 beginnings as a week-long Wild West Show. For 2027, The Red Clay Strays headline the Big Week Kick Off Concert on Saturday 10 July at the Salinas Sports Complex; tickets go on sale at 10am on 13 January 2027.",
          "Earlier in the year, the Clem Albertoni Cowboy Gathering of cowboy poetry and western music is set for Saturday 3 April 2027 at the same venue."
        ]
      },
      {
        "heading": "Tickets and who needs one",
        "body": [
          "Prices for the 2027 rodeo have not been published. In 2026, rodeo tickets went on sale online in early May.",
          "Everyone aged 2 and over needs a ticket. Children under 2 are free if they sit on a lap, and discounted tickets for ages 2 to 12 are offered when available. Box seats are held by annual season ticket holders, with a waiting list for 2027. A clear bag policy applies at the gates."
        ]
      },
      {
        "heading": "Parking and the free shuttle",
        "body": [
          "In 2026 the rodeo ran free off-site parking at 1440 Constitution Blvd in Salinas, with a shuttle to the Sports Complex of roughly 15 minutes each way and no buses after the rodeo ends. The organiser asks visitors not to park at Sherwood Gardens, across the street from the venue. The 2027 parking plan has not been posted."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the California Rodeo Salinas 2027?",
        "a": "Thursday 15 to Sunday 18 July 2027 at the Salinas Sports Complex."
      },
      {
        "q": "When do 2027 California Rodeo tickets go on sale?",
        "a": "The rodeo has not announced it yet. In 2026, rodeo tickets went on sale online in early May. Kick-off concert tickets go on sale on 13 January 2027."
      },
      {
        "q": "Do kids need a ticket for the California Rodeo Salinas?",
        "a": "Yes, from age 2. Under-2s are free on a lap, and discounted tickets for ages 2 to 12 are sold when available."
      },
      {
        "q": "Where do you park for the California Rodeo Salinas?",
        "a": "The 2027 plan isn't posted. In 2026 there was free parking at 1440 Constitution Blvd with a shuttle to the venue, and visitors were asked not to park at Sherwood Gardens."
      },
      {
        "q": "Who is playing the 2027 Big Week Kick Off Concert?",
        "a": "The Red Clay Strays, on Saturday 10 July 2027 at the Salinas Sports Complex."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "California Rodeo Salinas",
      "url": "https://www.carodeo.com/"
    },
    recurrence: "The organiser calls 2027 the 117th California Rodeo Salinas, a Big Week tradition dating to 1911.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/carmel-jewish-food-festival.json (confidence: high).
    // 2027 date source: https://jewishfoodfestivalcarmel.org/about/
    //   https://jewishfoodfestivalcarmel.org/
    //   https://jewishfoodfestivalcarmel.org/about/
    //   https://jewishfoodfestivalcarmel.org/activities-schedule/
    //   https://jewishfoodfestivalcarmel.org/parking/
    //   https://jewishfoodfestivalcarmel.org/pre-order-menu/
    slug: "carmel-jewish-food-festival",
    name: "Carmel Jewish Food Festival",
    county: "Monterey",
    cityText: "Congregation Beth Israel, Carmel Valley Road, Carmel",
    city: "Carmel",
    venue: "Congregation Beth Israel",
    streetAddress: "5716 Carmel Valley Rd",
    months: [
      "july"
    ],
    dateText: "July 25, 2027",
    start: "2027-07-25",
    times: [
      {
        "day": "Sunday 25 July",
        "hours": "10am–3pm"
      }
    ],
    timesConfidence: "official",
    startTime: "10:00",
    endTime: "15:00",
    category: "Food & Drink",
    officialWebsite: "https://jewishfoodfestivalcarmel.org/",
    referenceUrls: [
      "https://jewishfoodfestivalcarmel.org/",
      "https://jewishfoodfestivalcarmel.org/about/",
      "https://jewishfoodfestivalcarmel.org/parking/"
    ],
    description: "A one-day festival of traditional and modern Jewish food, music and family activities at Congregation Beth Israel in Carmel.",
    seoTitle: "Carmel Jewish Food Festival 2027: Date, Menu & Parking",
    headline: "Jewish Food Festival at Congregation Beth Israel, Carmel",
    metaDescription: "Carmel Jewish Food Festival 2027 is Sunday July 25, 10am–3pm at Congregation Beth Israel. Menu, activities, parking and festival gelt.",
    intro: "The Carmel Jewish Food Festival is on Sunday 25 July 2027, from 10am to 3pm, at Congregation Beth Israel, 5716 Carmel Valley Road. The congregation serves traditional and modern Jewish dishes, from matzo ball soup and latkes to babka and rugelach, alongside music and family activities. The festival site does not state an admission charge.",
    sections: [
      {
        "heading": "What's on the menu",
        "body": [
          "The sample menu runs from a bakery of rugelach, babka, hamantaschen, strudel, black-and-white cookies, challah and seeded rye to savoury dishes such as chicken soup with matzo balls, chopped liver and sweet potato knishes. More items are sold on the day than appear on the menu.",
          "Food is bought with festival \"gelt\" from the Gelt Booth, which takes cash or card. A limited bakery menu can also be pre-ordered for pickup; 2027 pre-order dates have not been posted."
        ]
      },
      {
        "heading": "Activities beyond the food",
        "body": [
          "The festival's activities page lists storytelling for all ages and for children, Israeli folk dancing, sanctuary tours, a Jewish humour session, a screening of the Jewish food film \"Breaking Bread\" and ongoing kids' crafts, with a gift shop inside the building. The page notes times are subject to change and does not yet show a 2027 schedule."
        ]
      },
      {
        "heading": "Parking at Congregation Beth Israel",
        "body": [
          "Parking is free in the lower lot behind the synagogue, and the organisers suggest trying there first. If you park on the street, take care walking down the busy driveway.",
          "Disabled parking is available, and a golf cart with driver carries anyone who needs help up and down the driveway. Parking attendants are on hand."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Carmel Jewish Food Festival 2027?",
        "a": "Sunday 25 July 2027, 10am to 3pm, at Congregation Beth Israel, 5716 Carmel Valley Road."
      },
      {
        "q": "Is the Jewish Food Festival in Carmel free to enter?",
        "a": "The festival site does not state an admission charge. Food is paid for with festival gelt bought on site by cash or card."
      },
      {
        "q": "Where do you park for the Jewish Food Festival?",
        "a": "Free parking is in the lower lot behind the synagogue. Disabled parking and a golf-cart shuttle up the driveway are available."
      },
      {
        "q": "Can you pre-order food from the festival?",
        "a": "Yes, a limited bakery menu is offered for pre-order and pickup. The 2027 ordering window has not been posted."
      },
      {
        "q": "How long has the festival been running?",
        "a": "Congregation Beth Israel held its first Jewish Food Festival in June 1988."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "Congregation Beth Israel",
      "url": "https://jewishfoodfestivalcarmel.org/"
    },
    recurrence: "The congregation calls it the annual Jewish Food Festival and says the first one was held in June 1988.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/aptos-4th-of-july-parade.json (confidence: low).
    //   https://parks.santacruzcountyca.gov/Home/ExploreOurParksBeaches/AllCountyParks/AptosVillageCountyPark.aspx
    //   https://www.aptoschamber.com/
    //   https://www.aptoschamber.com/events-2
    slug: "aptos-4th-of-july-parade",
    name: "Aptos 4th of July Parade (\"World's Shortest Parade\")",
    county: "Santa Cruz",
    cityText: "Aptos (Aptos Village)",
    city: "Aptos",
    months: [
      "july"
    ],
    dateText: "",
    category: "Fourth of July / parade",
    officialWebsite: "https://www.aptoschamber.com/events-2",
    referenceUrls: [
      "https://www.aptoschamber.com/events-2",
      "https://parks.santacruzcountyca.gov/Home/ExploreOurParksBeaches/AllCountyParks/AptosVillageCountyPark.aspx"
    ],
    description: "Aptos's Fourth of July parade, billed as the World's Shortest Parade, followed by a Party in the Park at Aptos Village Park.",
    seoTitle: "Aptos 4th of July Parade 2027: World's Shortest Parade",
    headline: "Aptos Fourth of July Parade and Party in the Park",
    metaDescription: "Aptos 4th of July parade, the World's Shortest Parade: what the Chamber has confirmed for 2027 so far and where the Party in the Park is held.",
    intro: "The Aptos Chamber of Commerce runs the Fourth of July parade it calls the World's Shortest Parade, with floats, vintage cars and bands in the heart of Aptos. A Party in the Park follows at Aptos Village Park. The Chamber has not yet published 2027 details: there is no confirmed start time, route or schedule, and it has not said what the party costs.",
    sections: [
      {
        "heading": "Parade and Party in the Park",
        "body": [
          "The Chamber describes the parade as a community event of floats, vintage cars and bands. Afterwards, the Party in the Park at Aptos Village Park has live music, children's activities, craft vendors and food. The park is a Santa Cruz County park at 100 Aptos Creek Road.",
          "The Chamber's events page does not yet give a 2027 start time, route, road closures or parking advice. For parade-entry or vendor questions, the Chamber can be reached on 831-688-1467."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Aptos 4th of July parade in 2027?",
        "a": "The Aptos Chamber of Commerce has not yet published 2027 details, including the start time."
      },
      {
        "q": "Where is the Party in the Park?",
        "a": "At Aptos Village Park, a county park at 100 Aptos Creek Road, Aptos. The Chamber lists live music, kids' activities, craft vendors and food."
      },
      {
        "q": "How do I enter a float or group in the parade?",
        "a": "Contact the Aptos Chamber of Commerce on 831-688-1467. It has not posted 2027 entry details on its site yet."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "Aptos Chamber of Commerce",
      "url": "https://www.aptoschamber.com/"
    },
    recurrence: "The Chamber lists the 4th of July Parade and Party in the Park among its annual community events and calls the party an 'annual tradition'.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/city-of-monterey-4th-of-july-parade-celebration.json (confidence: medium).
    //   https://files.monterey.gov/News-Releases/2025/25_0623-Independence-Day-Celebrations-in-Monterey.pdf
    //   https://monterey.gov/community/community_engagement/fourth_of_july.php
    //   https://www.oldmonterey.org/news/2026/03/volunteer-montereys-4th-july-parade-2026
    slug: "city-of-monterey-4th-of-july-parade-celebration",
    name: "City of Monterey 4th of July Parade & Celebration",
    county: "Monterey",
    cityText: "Downtown Monterey (Alvarado St & Colton Hall)",
    city: "Monterey",
    venue: "Alvarado Street and Calle Principal; Colton Hall lawn",
    months: [
      "july"
    ],
    dateText: "",
    category: "Fourth of July / parade",
    officialWebsite: "https://monterey.gov/community/community_engagement/fourth_of_july.php",
    referenceUrls: [
      "https://monterey.gov/community/community_engagement/fourth_of_july.php",
      "https://files.monterey.gov/News-Releases/2025/25_0623-Independence-Day-Celebrations-in-Monterey.pdf",
      "https://www.oldmonterey.org/news/2026/03/volunteer-montereys-4th-july-parade-2026"
    ],
    description: "Monterey's Independence Day parade through downtown, followed by a free family celebration on the Colton Hall lawn.",
    seoTitle: "Monterey 4th of July Parade 2027: Times, Route & Parking",
    headline: "Monterey's 4th of July Parade and Colton Hall Celebration",
    metaDescription: "Monterey 4th of July 2027: what to expect from the downtown parade and Colton Hall food fest, recent times, best garages to park in, and fireworks rules.",
    intro: "Monterey marks Independence Day with a morning parade through downtown and a free afternoon celebration on the Colton Hall lawn. The City has not yet published its 2027 schedule; in 2026 the parade started at 10am sharp and the lawn party ran from 11am to 4:30pm. Both are free to watch. Fireworks are banned in the city.",
    sections: [
      {
        "heading": "Parade route and best places to watch",
        "body": [
          "The parade is produced by the Old Monterey Business Association with the City of Monterey and the Old Monterey Foundation. In 2025 the City's release told spectators to line Alvarado Street and Calle Principal to see floats, bands and costumed entries.",
          "The association says the parade draws thousands of locals and visitors and relies on volunteers on the morning itself."
        ]
      },
      {
        "heading": "Big 4th of July Celebration on the Colton Hall lawn",
        "body": [
          "After the parade, the City hosts its Big 4th of July Celebration and Backyard Food Fest on the Colton Hall lawn, with live bands on the Colton Hall stage and City Hall steps. In 2026 it ran from 11am to 4:30pm.",
          "Entry is free. In 2025 the City described it as alcohol-free, with food vendors along the block and picnics welcome. Earlier in the morning, Monterey firefighters hold a charity pancake breakfast at Fire Station 11 (7:30 to 10:30am in 2026), which needs a ticket."
        ]
      },
      {
        "heading": "Parking downtown and the fireworks ban",
        "body": [
          "For the 2025 parade, the City recommended the West Garage, East Garage or Lot 7 as the best places to park.",
          "Fireworks of any kind, including 'safe and sane' types, are prohibited in the City of Monterey; the 2025 release put the fine at $1,000."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Monterey 4th of July parade 2027?",
        "a": "The City has not published the 2027 schedule yet. In 2026 the parade began at 10am sharp on July 4."
      },
      {
        "q": "Is the Monterey 4th of July celebration free?",
        "a": "Yes. Watching the parade and attending the Colton Hall lawn celebration are free; the firefighters' pancake breakfast is ticketed."
      },
      {
        "q": "Where do you park for the Monterey 4th of July parade?",
        "a": "In 2025 the City pointed people to the West Garage, East Garage and Lot 7."
      },
      {
        "q": "Are there fireworks in Monterey on the 4th of July?",
        "a": "No. All fireworks, including 'safe and sane' ones, are banned in the City of Monterey and carry a $1,000 fine."
      },
      {
        "q": "Where does the Monterey parade go?",
        "a": "Spectators line Alvarado Street and Calle Principal in downtown Old Monterey."
      }
    ],
    admission: "free",
    organizer: {
      "type": "Organization",
      "name": "City of Monterey",
      "url": "https://monterey.gov/community/community_engagement/fourth_of_july.php"
    },
    recurrence: "The City calls it Monterey's annual 4th of July Parade, held on Independence Day.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/hop-n-barley-beer-festival.json (confidence: medium).
    //   https://buytickets.at/kameleonlp/2056669
    //   https://hopnbarley.org/
    slug: "hop-n-barley-beer-festival",
    name: "Hop N' Barley Beer Festival",
    county: "Santa Cruz",
    cityText: "Scotts Valley (Skypark)",
    city: "Scotts Valley",
    venue: "Skypark",
    postalCode: "95066",
    months: [
      "july"
    ],
    dateText: "",
    category: "Beer festival",
    officialWebsite: "https://hopnbarley.org/",
    referenceUrls: [
      "https://hopnbarley.org/",
      "https://buytickets.at/kameleonlp/2056669"
    ],
    description: "A one-day craft beer and cider tasting festival at Skypark in Scotts Valley, benefiting the Homeless Garden Project.",
    seoTitle: "Hop N' Barley Festival 2027: Date, Tickets & Skypark Info",
    headline: "Hop N' Barley Beer Festival at Skypark, Scotts Valley",
    metaDescription: "Hop N' Barley Festival at Skypark, Scotts Valley: how the tasting ticket works, the 2026 date and hours, the charity it supports and 2027 status.",
    intro: "Hop N' Barley is a one-day craft beer and cider festival at Skypark in Scotts Valley, with live music, games and food trucks. The 2026 edition was on Saturday 11 July, 11:30am to 5pm. The organisers haven't announced a 2027 date or published 2027 ticket prices. Entry is ticketed, and proceeds go to the Homeless Garden Project.",
    sections: [
      {
        "heading": "How the tasting ticket works",
        "body": [
          "Each ticket comes with a wristband and a 5oz glass. You can fill it with pours from over 50 breweries and cideries until 4:30pm. The festival advertised more than 100 beers in 2026, with live bands on two stages, lawn games and food trucks.",
          "The 2026 ticketing page said presale packages were limited. Prices for 2027 haven't been published yet."
        ]
      },
      {
        "heading": "Who the festival supports",
        "body": [
          "Ticket sales benefit the Homeless Garden Project, a Santa Cruz organisation that runs an organic farm and a paid job-training and transitional employment programme for people experiencing homelessness."
        ]
      }
    ],
    faq: [
      {
        "q": "When is Hop N' Barley 2027?",
        "a": "The organisers haven't announced the 2027 date. The 2026 festival was on Saturday 11 July at Skypark, 11:30am to 5pm."
      },
      {
        "q": "Is Hop N' Barley free?",
        "a": "No. Entry is by ticket, which includes a wristband and a 5oz tasting glass. 2027 prices haven't been published."
      },
      {
        "q": "Can you bring kids or dogs?",
        "a": "The organisers' 2026 page said there is no charge for children or dogs."
      },
      {
        "q": "Where is the festival held?",
        "a": "At Skypark in Scotts Valley (95066)."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "Hop N' Barley Festival",
      "url": "https://hopnbarley.org/"
    },
    recurrence: "The organiser's site carries a 2009–2026 copyright line; it does not state an edition number.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/moss-landing-antique-street-fair.json (confidence: high).
    //   https://mosslandingchamber.com/2026-annual-street-fair/
    //   https://mosslandingchamber.com/calendar-of-events/
    //   https://mosslandingharbor.specialdistrict.org/antiques-collectibles
    slug: "moss-landing-antique-street-fair",
    name: "Moss Landing Antique Street Fair",
    county: "Monterey",
    cityText: "Moss Landing (village streets)",
    city: "Moss Landing",
    venue: "Moss Landing village",
    months: [
      "july"
    ],
    dateText: "",
    category: "Antique / street fair",
    officialWebsite: "https://mosslandingchamber.com/2026-annual-street-fair/",
    referenceUrls: [
      "https://mosslandingchamber.com/2026-annual-street-fair/",
      "https://mosslandingchamber.com/calendar-of-events/",
      "https://mosslandingharbor.specialdistrict.org/antiques-collectibles"
    ],
    description: "An all-day outdoor antique and collectibles fair in the streets of Moss Landing, run by the Moss Landing Chamber of Commerce.",
    seoTitle: "Moss Landing Antique Street Fair 2027: Date, Entry, Parking",
    headline: "Moss Landing Antique Street Fair",
    metaDescription: "Moss Landing Antique Street Fair: when it's held, the $5 entry and free under-12s from 2026, parking, the no-dogs rule and what's confirmed for 2027.",
    intro: "The Moss Landing Chamber of Commerce fills the village streets with nearly 200 booths of antiques, vintage pieces, collectibles and artisan goods for one Sunday each July. The Harbor District says the fair is always held on the last Sunday in July. The Chamber hasn't announced the 2027 date or prices yet. In 2026 the fair ran on Sunday 26 July, 8am to 3:30pm, and cost $5 for adults, with children under 12 free.",
    sections: [
      {
        "heading": "Booths, food and the antique shops",
        "body": [
          "The Chamber describes nearly 200 booths of antique, vintage, collectible and artisan goods, with food and drink sold all day. According to the Harbor District, the fair also takes in Moss Landing's permanent antique shops and opens with a pancake breakfast.",
          "Money raised goes to community charities and to the Chamber of Commerce."
        ]
      },
      {
        "heading": "Parking, entry and the no-dogs rule",
        "body": [
          "For 2026 the Chamber offered free parking in designated areas at the fair's south entrance. The Harbor District's lot is pay-to-park only, and the Chamber says it takes cash only.",
          "Dogs aren't allowed, apart from service dogs, and you can't ride bicycles or skateboards inside the fair. The 2026 entry price was $5 for adults, with children under 12 free. Prices for 2027 haven't been published."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Moss Landing Antique Street Fair in 2027?",
        "a": "The Chamber hasn't announced the 2027 date. The Harbor District says the fair is always held on the last Sunday in July; in 2026 that was Sunday 26 July."
      },
      {
        "q": "How much does it cost to get in?",
        "a": "In 2026 adults paid $5 and children under 12 got in free. Prices for 2027 haven't been published yet."
      },
      {
        "q": "Where do you park for the Moss Landing street fair?",
        "a": "In 2026 there was free parking in designated areas at the south entrance. The Harbor District lot is pay-to-park only and takes cash."
      },
      {
        "q": "Can you bring dogs?",
        "a": "No. Only service dogs are allowed."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "Moss Landing Chamber of Commerce",
      "url": "https://mosslandingchamber.com/"
    },
    recurrence: "The Moss Landing Harbor District says the fair is 'always held the Last Sunday in July'.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/pacific-grove-4th-of-july-celebration.json (confidence: medium).
    //   https://files.cityofpacificgrove.org/Document_Center/Departments/Recreation/Special%20Events/2025-2026%20Special%20Events%20Master%20Calendar%20-%20Updated%202025-06-25.pdf
    //   https://www.cityofpacificgrove.org/living/recreation/FY%2026-27%20Special%20Event%20Master%20Calendar%20UPDATED%209-30-26.pdf
    //   https://www.cityofpacificgrove.org/living/recreation/parks/jewell-park
    //   https://www.cityofpacificgrove.org/living/recreation/special-events
    slug: "pacific-grove-4th-of-july-celebration",
    name: "Pacific Grove 4th of July Celebration",
    county: "Monterey",
    cityText: "Pacific Grove (Jewell Park)",
    city: "Pacific Grove",
    venue: "Jewell Park, Central Avenue and Grand Avenue",
    postalCode: "93950",
    months: [
      "july"
    ],
    dateText: "",
    category: "Fourth of July",
    officialWebsite: "https://www.cityofpacificgrove.org/living/recreation/special-events",
    referenceUrls: [
      "https://www.cityofpacificgrove.org/living/recreation/FY%2026-27%20Special%20Event%20Master%20Calendar%20UPDATED%209-30-26.pdf",
      "https://files.cityofpacificgrove.org/Document_Center/Departments/Recreation/Special%20Events/2025-2026%20Special%20Events%20Master%20Calendar%20-%20Updated%202025-06-25.pdf",
      "https://www.cityofpacificgrove.org/living/recreation/special-events"
    ],
    description: "Pacific Grove's Independence Day celebration at Jewell Park, run by the Pacific Grove Chamber of Commerce.",
    seoTitle: "Pacific Grove 4th of July 2027: Jewell Park Celebration",
    headline: "Pacific Grove Independence Day Celebration at Jewell Park",
    metaDescription: "Pacific Grove 4th of July at Jewell Park: who runs it, the 11am start from past years, and why the 2027 date isn't on the city calendar yet.",
    intro: "The Pacific Grove Chamber of Commerce holds the town's Independence Day celebration in Jewell Park, at Central and Grand Avenues. On the city's special events calendar, the 2025 and 2026 celebrations both started at 11am on July 4. The 2027 event isn't listed yet, because that calendar runs from July to June and the July 2027–June 2028 edition hasn't been published. The city calendar doesn't say whether it's free.",
    sections: [
      {
        "heading": "Jewell Park and the city calendar",
        "body": [
          "Jewell Park is a small city park in central Pacific Grove, a block bounded by Park Place and Central, Grand and Forest Avenues. It has a lawn, specimen trees and a gazebo used for outdoor performances.",
          "The city lists the celebration on its Special Events Master Calendar: on 4 July 2025 with the Chamber of Commerce and Youth Ambassadors as organisers, and on Saturday 4 July 2026 with the Chamber. Both editions started at 11am. The city's events calendar covers 1 July to 30 June each year, so the 2027 celebration will show up on the July 2027–June 2028 calendar."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Pacific Grove 4th of July celebration in 2027?",
        "a": "It hasn't been announced. The city's calendars show the 2025 and 2026 celebrations on July 4, starting at 11am."
      },
      {
        "q": "Where is it held?",
        "a": "Jewell Park, at Central Avenue and Grand Avenue in Pacific Grove."
      },
      {
        "q": "Who organises it?",
        "a": "The Pacific Grove Chamber of Commerce. The city's 2025 calendar also named the Youth Ambassadors."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "Pacific Grove Chamber of Commerce",
      "url": "https://www.pacificgrove.org/"
    },
    recurrence: "The City of Pacific Grove's special events calendars list the Chamber's Independence Day celebration at Jewell Park on July 4 in both 2025 and 2026.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/salinas-obon-festival.json (confidence: medium).
    //   https://www.btsalinas.org/
    //   https://www.btsalinas.org/calendar-page
    //   https://www.btsalinas.org/cultural-activities
    //   https://www.btsalinas.org/events
    slug: "salinas-obon-festival",
    name: "Salinas Obon Festival",
    county: "Monterey",
    cityText: "Salinas (Buddhist Temple of Salinas)",
    city: "Salinas",
    venue: "Buddhist Temple of Salinas",
    streetAddress: "14 California St",
    postalCode: "93901",
    months: [
      "july"
    ],
    dateText: "",
    category: "Cultural (Japanese) festival",
    officialWebsite: "https://www.btsalinas.org/events",
    referenceUrls: [
      "https://www.btsalinas.org/events",
      "https://www.btsalinas.org/calendar-page",
      "https://www.btsalinas.org/special-observances"
    ],
    description: "The Buddhist Temple of Salinas's annual Obon festival, with Japanese food, cultural demonstrations, San Jose Taiko and the Obon Odori dance.",
    seoTitle: "Salinas Obon Festival 2027: Date, Schedule & What to Expect",
    headline: "Obon Festival at the Buddhist Temple of Salinas",
    metaDescription: "Salinas Obon Festival at the Buddhist Temple of Salinas: usual last-Sunday-in-July timing, the 2026 schedule from taiko to Bon Odori, and 2027 status.",
    intro: "The Buddhist Temple of Salinas, at 14 California St, opens to the public each summer for its Obon festival. Expect Japanese food, cultural demonstrations and taiko, finishing with the Obon Odori dance. The temple says it is held on the last Sunday of July, noon to 5pm, but it hasn't published a 2027 date yet. Its pages don't say whether entry is free.",
    sections: [
      {
        "heading": "The 2026 schedule, hour by hour",
        "body": [
          "The temple's 2026 programme ran from noon to 5pm. It opened with a tea ceremony and a jazz set, then moved through an ikebana demonstration, an introduction to Buddhism, Chinese dance and kendo. A bonsai demonstration and a San Jose Taiko performance came at 3pm.",
          "After an Obon service in the main hall at 3:45pm, the Obon Odori dance on the outdoor stage ran from 4pm to 4:30pm, and the day ended with a raffle draw. Ikebana and bonsai exhibits, games outside the hall and food sales in the food court and gym ran all day."
        ]
      },
      {
        "heading": "Why the temple holds Obon",
        "body": [
          "Obon is a Japanese Buddhist observance that honours ancestors, and the temple notes it has been celebrated in Japan for more than 500 years. The festival is separate from the temple's own Obon services. It is the temple's main public event and its largest fundraiser of the year.",
          "San Jose Taiko plays every year, and volunteers spend many hours making the food. The local Urasenke tea group gives the tea demonstration."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Salinas Obon Festival in 2027?",
        "a": "The temple hasn't announced a 2027 date. It says the festival is held on the last Sunday of July from noon to 5pm; in 2026 that was Sunday 26 July."
      },
      {
        "q": "Where is the Salinas Obon Festival?",
        "a": "At the Buddhist Temple of Salinas, 14 California St, Salinas."
      },
      {
        "q": "What time is the Bon Odori dance?",
        "a": "In 2026 the Obon Odori dance was 4pm to 4:30pm on the outdoor stage, after a 3:45pm Obon service."
      },
      {
        "q": "Is there taiko?",
        "a": "Yes. The temple says San Jose Taiko performs every year; in 2026 they were on at 3pm."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "Buddhist Temple of Salinas",
      "url": "https://www.btsalinas.org/"
    },
    recurrence: "The temple says the festival 'is held on the last Sunday of July from 12 pm to 5 pm every year'.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/spirit-of-watsonville-4th-of-july-parade.json (confidence: medium).
    //   https://watsonville.gov/364/Spirit-of-Watsonville-4th-of-July-Parade
    //   https://watsonville.gov/Calendar.aspx?EID=7427
    slug: "spirit-of-watsonville-4th-of-july-parade",
    name: "Spirit of Watsonville 4th of July Parade",
    county: "Santa Cruz",
    cityText: "Downtown Watsonville (Main Street)",
    city: "Watsonville",
    venue: "Main Street, Historic Downtown Watsonville",
    months: [
      "july"
    ],
    dateText: "",
    category: "Fourth of July / parade",
    officialWebsite: "https://watsonville.gov/364/Spirit-of-Watsonville-4th-of-July-Parade",
    referenceUrls: [
      "https://watsonville.gov/364/Spirit-of-Watsonville-4th-of-July-Parade",
      "https://watsonville.gov/Calendar.aspx?EID=7427"
    ],
    description: "Watsonville's city-run Independence Day parade along Main Street through the historic downtown.",
    seoTitle: "Spirit of Watsonville 4th of July Parade 2027: Route & Time",
    headline: "Watsonville's Independence Day Parade on Main Street",
    metaDescription: "Spirit of Watsonville 4th of July Parade: the Main Street route, where to watch, and what the city has (and hasn't) confirmed for 2027.",
    intro: "The Spirit of Watsonville 4th of July Parade is the City of Watsonville's own Independence Day parade, run by its Parks and Community Services department along Main Street in the historic downtown. The 2026 parade started at 12:30pm on July 4 and was listed as running until 2pm. The city has not yet posted a 2027 start time or route, and its pages do not mention any charge to watch.",
    sections: [
      {
        "heading": "The Main Street route",
        "body": [
          "In 2026 the city described the route as running down Main Street from St. Patrick's Church to First Street. In its detailed directions, the parade formed at the corner of Freedom Boulevard and Main Street and finished at the corner of First Street and Rodriguez Street.",
          "The city has not said whether the 2027 route will be the same. Check its parade page closer to July before planning where to sit."
        ]
      },
      {
        "heading": "Getting a spot along the route",
        "body": [
          "The city says thousands of spectators turn out, standing five to six deep along the route. Its advice for a front-row view is to put chairs out early on the morning of the parade.",
          "The city's pages do not give 2027 parking or road-closure details yet."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Spirit of Watsonville 4th of July Parade in 2027?",
        "a": "The City of Watsonville has not yet published a 2027 start time. In 2026 the parade began at 12:30pm on July 4."
      },
      {
        "q": "What is the parade route?",
        "a": "In 2026 it ran down Main Street from Freedom Boulevard, by St. Patrick's Church, to First Street and Rodriguez Street. The 2027 route has not been announced."
      },
      {
        "q": "How early should I get there?",
        "a": "The city says crowds stand five to six deep. For a front-row view it suggests putting chairs out early on the morning of the parade."
      },
      {
        "q": "Who runs the parade?",
        "a": "The City of Watsonville's Parks and Community Services department."
      }
    ],
    organizer: {
      "type": "GovernmentOrganization",
      "name": "City of Watsonville Parks and Community Services",
      "url": "https://watsonville.gov/364/Spirit-of-Watsonville-4th-of-July-Parade"
    },
    recurrence: "The city calls it its annual Spirit of Watsonville 4th of July Parade, and its 2026 thank-you page ends 'See you next year!'",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/watsonville-obon-festival.json (confidence: medium).
    //   https://www.wbtemple.org/
    //   https://www.wbtemple.org/event-details-registration/2026-obon-festival
    //   https://www.wbtemple.org/event-details-registration/watsonville-2025-obon-festival
    slug: "watsonville-obon-festival",
    name: "Watsonville Obon Festival",
    county: "Santa Cruz",
    cityText: "Watsonville (Watsonville Buddhist Temple)",
    city: "Watsonville",
    venue: "Watsonville Buddhist Temple",
    streetAddress: "423 Bridge St",
    postalCode: "95076",
    months: [
      "july"
    ],
    dateText: "",
    category: "Cultural (Japanese) festival",
    officialWebsite: "https://www.wbtemple.org/event-details-registration/2026-obon-festival",
    referenceUrls: [
      "https://www.wbtemple.org/event-details-registration/2026-obon-festival",
      "https://www.wbtemple.org/event-details-registration/watsonville-2025-obon-festival",
      "https://www.wbtemple.org/"
    ],
    description: "The Watsonville Buddhist Temple's summer Obon festival, with Watsonville Taiko, vendors, children's games and an afternoon of Bon Odori folk dancing.",
    seoTitle: "Watsonville Obon Festival 2027: Date, Hours & Bon Odori",
    headline: "Obon Festival at the Watsonville Buddhist Temple",
    metaDescription: "Watsonville Obon Festival at the Buddhist Temple on Bridge St: 2025 and 2026 dates and hours, when the dancing starts, and what's known for 2027.",
    intro: "The Watsonville Buddhist Temple at 423 Bridge St holds its Obon festival on a Sunday in July, honouring ancestors with an afternoon of folk dancing. The 2026 festival was on Sunday 19 July, noon to 6pm, and the 2025 one on Sunday 20 July, noon to 5pm. The temple hasn't posted a 2027 date yet, and its event pages don't say whether entry is free.",
    sections: [
      {
        "heading": "What happens on the day",
        "body": [
          "The temple asks people to come early to shop local vendors, let children play games and watch Watsonville Taiko. In both 2025 and 2026 the dancing started at 4pm. The 2025 listing also mentioned food, arts and craft vendors and a food truck.",
          "Obon at the temple is a day to remember loved ones and ancestors through dance. The temple's 2026 page frames it as joyful dancing in their honour."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Watsonville Obon Festival in 2027?",
        "a": "The temple hasn't posted a 2027 date. The 2026 festival was Sunday 19 July (noon–6pm) and the 2025 festival was Sunday 20 July (noon–5pm)."
      },
      {
        "q": "What time does the Bon Odori dancing start?",
        "a": "At 4pm in both 2025 and 2026."
      },
      {
        "q": "Where is the Watsonville Obon Festival?",
        "a": "At the Watsonville Buddhist Temple, 423 Bridge St, Watsonville, CA 95076."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "Watsonville Buddhist Temple",
      "url": "https://www.wbtemple.org/"
    },
    recurrence: "The temple has posted an Obon festival event for 2024, 2025 and 2026, each on a Sunday in July.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.B 2026-12-18. Research + claim→URL map: data/research/v8b/wharf-to-wharf-race.json (confidence: high).
    //   https://wharftowharf.com/
    //   https://wharftowharf.com/our-story/
    //   https://wharftowharf.com/wharf-to-wharf-race/
    slug: "wharf-to-wharf-race",
    name: "Wharf to Wharf Race",
    county: "Santa Cruz",
    cityText: "Santa Cruz Eastside to Capitola Village",
    city: "Capitola",
    venue: "Start on Portola Drive, Santa Cruz; finish at Cliff Drive & Wharf Road by the Capitola Wharf",
    months: [
      "july"
    ],
    dateText: "",
    category: "Running / Sports",
    officialWebsite: "https://wharftowharf.com/",
    referenceUrls: [
      "https://wharftowharf.com/wharf-to-wharf-race/",
      "https://wharftowharf.com/our-story/",
      "https://wharftowharf.com/"
    ],
    description: "A six-mile coastal road race from Santa Cruz's Eastside to Capitola Village, capped at 16,000 runners and held each July.",
    seoTitle: "Wharf to Wharf Race 2027: Date, Registration & Parking",
    headline: "Wharf to Wharf Race 2027: Santa Cruz to Capitola, Six Miles by the Sea",
    metaDescription: "Wharf to Wharf Race 2027: date not yet announced. How registration windows work, 2026 entry fee, start-line parking, shuttles and course rules.",
    intro: "The Wharf to Wharf Race organiser has not yet published the 2027 race date; its history page says the race is run each year on the fourth Sunday in July, and the 2026 race was on Sunday 26 July. It is a six-mile road race that starts on Portola Drive on Santa Cruz's Eastside and finishes by the Capitola Wharf. Entry is paid and limited to 16,000 in-person runners; 2027 registration dates and fees are not yet published.",
    sections: [
      {
        "heading": "How Wharf to Wharf registration works",
        "body": [
          "Registration is online only through the race website, and the field is capped at 16,000 in-person runners. In 2026 entry cost $57, or $62.97 once the registration provider's fees were added. All entry fees are non-refundable, even if the race is changed or cancelled. 2027 prices are not yet published.",
          "In 2026 registration opened in stages: a loyalty window from 25 March for runners invited by code, a 15-hour window on 31 March for Santa Cruz County residents with a county billing zip code, and general registration from 1 April at 7am. The organiser says loyalty status is based on registering for at least 6 of the past 10 live races, or for the previous year's Little Wharf 3-Miler. Runners could also switch an in-person entry to the virtual race up to 1 June."
        ]
      },
      {
        "heading": "Parking, drop-off and shuttles on race morning",
        "body": [
          "For the 2026 race the start moved to Portola Drive on the Eastside, and the organiser advised being in Santa Cruz by 6–6:30am because street parking near the start is very limited and many roads close. It offered three options: be dropped off behind the start on Portola Drive between 38th and 41st Avenues; park in Capitola Village and ride a pre-race shuttle to 41st Avenue and Portola Drive (6–7:30am), so your car is waiting at the finish; or park in the neighbourhoods around the start and take a post-race shuttle back from 45th Avenue and Capitola Road (9–11:30am).",
          "Your race bib is your shuttle pass. Capitola Village closed to traffic at 5am in 2026, and the organiser said there is no race parking in Pleasure Point near the ocean. 2027 parking plans have not been published."
        ]
      },
      {
        "heading": "The six-mile course and race-day rules",
        "body": [
          "The 2026 course started on Portola Drive, passed Twin Lakes Beach and wrapped around the harbour before joining the traditional route along the coast past The Hook and Pleasure Point, then finished at Cliff Drive and Wharf Road by the Capitola Wharf. The start was at 8am, and finishers collect a giftpak with the race T-shirt on Capitola Beach.",
          "The organiser bans pets, jogging strollers, bikes and skates on the course, requires a 17-minute-per-mile pace, and reopens the course to traffic at 10:30am. There is no gear check at the start, and only runners with bibs may enter the start corrals."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Wharf to Wharf Race 2027?",
        "a": "The organiser has not announced the 2027 date yet. Its history page says the race is run on the fourth Sunday in July; the 2026 race was on Sunday 26 July."
      },
      {
        "q": "How much does Wharf to Wharf cost to enter?",
        "a": "2027 fees are not yet published. In 2026 entry was $57, or $62.97 with the registration provider's fees, and fees are non-refundable."
      },
      {
        "q": "Where do you park for Wharf to Wharf?",
        "a": "In 2026 the organiser offered drop-off behind the start on Portola Drive, parking in Capitola Village with a pre-race shuttle to the start, or parking near the start with a post-race shuttle back. Arrive early: Capitola Village closed to traffic at 5am."
      },
      {
        "q": "Can I bring my dog or a jogging stroller?",
        "a": "No. The organiser prohibits pets and jogging strollers on the course, and strollers may not enter the start corrals."
      },
      {
        "q": "Where does the Wharf to Wharf Race start and finish?",
        "a": "In 2026 it started on Portola Drive between 26th and 38th Avenues in Santa Cruz and finished at Cliff Drive and Wharf Road by the Capitola Wharf."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "Wharf to Wharf Race Inc.",
      "url": "https://wharftowharf.com/"
    },
    recurrence: "The organiser says the race is held each year on the fourth Sunday in July; it was first run on 28 July 1973.",
    updated: "2026-12-18",
    year: 2027,
  },
  {
    // v8.F 2026-12-31. Research: data/research/v8f-jan-feb/results.json (not committed).
    //   https://raceroster.com/events/2027/164965/carmel-by-the-sea-5k
    slug: "carmel-by-the-sea-5k",
    name: "Carmel-by-the-Sea 5K",
    county: "Monterey",
    cityText: "Carmel-by-the-Sea",
    city: "Carmel",
    venue: "San Carlos Street & 9th Avenue (start)",
    months: [
      "january"
    ],
    dateText: "January 9, 2027",
    start: "2027-01-09",
    times: [
      {
        "day": "Saturday 9 January 2027",
        "hours": "Race starts 8:30am"
      }
    ],
    timesConfidence: "official",
    startTime: "08:30",
    category: "Running / 5K",
    officialWebsite: "https://raceroster.com/events/2027/164965/carmel-by-the-sea-5k",
    referenceUrls: [
      "https://raceroster.com/events/2027/164965/carmel-by-the-sea-5k"
    ],
    description: "A January 5K through Carmel-by-the-Sea, from San Carlos Street past Carmel Mission and along Scenic Drive to the foot of Ocean Avenue.",
    seoTitle: "Carmel-by-the-Sea 5K 2027: January 9 Start, Course & Fees",
    headline: "Carmel-by-the-Sea 5K on Saturday 9 January 2027",
    metaDescription: "Carmel-by-the-Sea 5K 2027 is Saturday January 9 at 8:30am. Entry fees, kids under 5 free, dogs allowed, the course past Carmel Mission and Scenic Drive.",
    intro: "The Carmel-by-the-Sea 5K starts at 8:30am on Saturday 9 January 2027 at San Carlos Street and 9th Avenue in Carmel-by-the-Sea. The organiser's course runs past Carmel Mission and along Scenic Drive and finishes at the bottom of Ocean Avenue, with a festival at the finish line. It is hosted by Girls on the Run Central Coast. Entry is $60.83 for adults and $39.44 for under-18s, fees included, and children under 5 run free with a paid adult. Registration on Race Roster stays open until race day.",
    sections: [
      {
        "heading": "Entry fees, kids and dogs",
        "body": [
          "The organiser's registration page lists three categories: General at $60.83, Youth Under 18 at $39.44, and Kids Under 5, who register free with a paid adult. Those prices include fees. The early-bird rate of $50.14 ended on 16 December.",
          "Dogs are welcome: one dog per participant can be added at checkout. Registration is open on Race Roster until 9 January."
        ]
      },
      {
        "heading": "The course and the finish",
        "body": [
          "The start is at San Carlos Street and 9th Avenue in the village. The organiser describes the route as passing Carmel Mission and running along Scenic Drive, then finishing at the bottom of Ocean Avenue, where the post-race finish line festival is held."
        ]
      },
      {
        "heading": "Who runs it",
        "body": [
          "The race is hosted by Girls on the Run Central Coast,. The registration page links results from the 2026 race, so this is a repeat event."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Carmel-by-the-Sea 5K 2027?",
        "a": "Saturday 9 January 2027, starting at 8:30am at San Carlos Street and 9th Avenue."
      },
      {
        "q": "How much does the Carmel 5K cost?",
        "a": "$60.83 for adults and $39.44 for under-18s, fees included. Children under 5 register free with a paid adult."
      },
      {
        "q": "Can I run the Carmel 5K with my dog?",
        "a": "Yes. One dog per participant can be added when you register."
      },
      {
        "q": "Where does the Carmel 5K finish?",
        "a": "At the bottom of Ocean Avenue, after a course past Carmel Mission and along Scenic Drive."
      }
    ],
    guideLink: { href: "/carmel-beach/", label: "Carmel Beach guide", blurb: "The beach at the foot of Ocean Avenue: parking, off-leash dogs and the fire rules." },
    admission: {
      "kind": "ticketed",
      "from": 39.44,
      "currency": "USD"
    },
    organizer: {
      "type": "Organization",
      "name": "Girls on the Run Central Coast"
    },
    recurrence: "The organiser's registration page links results from the 2026 race.",
    updated: "2026-12-31",
    year: 2027,
  },
  {
    // v8.F 2026-12-31. Research: data/research/v8f-jan-feb/results.json (not committed).
    //   https://ultrasignup.com/register.aspx?eid=3675
    //   https://insidetrail.com/events/fort-ord-trail-run/
    //   https://insidetrail.com/calendar/monterey-ultra-50m/
    slug: "fort-ord-trail-run",
    name: "Fort Ord Trail Run & Monterey Ultra",
    county: "Monterey",
    cityText: "Laguna Seca Recreation Area, near Monterey",
    city: "Salinas",
    venue: "Laguna Seca Recreation Area",
    streetAddress: "1025 Monterey Salinas Hwy",
    months: [
      "february"
    ],
    dateText: "February 6-7, 2027",
    start: "2027-02-06",
    end: "2027-02-07",
    times: [
      {
        "day": "Saturday 6 February 2027",
        "hours": "50-mile 6:30am, 50K 7:30am"
      },
      {
        "day": "Sunday 7 February 2027",
        "hours": "25K 8am, 10K 8:30am"
      }
    ],
    timesConfidence: "official",
    startTime: "06:30",
    category: "Running / Trail race",
    officialWebsite: "https://insidetrail.com/events/fort-ord-trail-run/",
    referenceUrls: [
      "https://insidetrail.com/events/fort-ord-trail-run/",
      "https://ultrasignup.com/register.aspx?eid=3675"
    ],
    description: "A two-day trail race on the Fort Ord National Monument trails, starting and finishing at Laguna Seca Recreation Area: 50 miles, 50K, 25K and 10K.",
    seoTitle: "Fort Ord Trail Run 2027: Feb 6–7 Distances, Fees & Start Times",
    headline: "Fort Ord Trail Run and Monterey Ultra, 6–7 February 2027",
    metaDescription: "Fort Ord Trail Run 2027 is February 6–7 at Laguna Seca Recreation Area: 50-mile, 50K, 25K and 10K start times, entry fees, deadlines and the 600-runner cap.",
    intro: "The Fort Ord Trail Run and Monterey Ultra is a two-day trail race on Saturday 6 and Sunday 7 February 2027, starting and finishing at Laguna Seca Recreation Area and running on the trails of Fort Ord National Monument. Saturday has the 50-mile Monterey Ultra (6:30am) and the 50K (7:30am); Sunday has the 25K (8am) and the 10K (8:30am). Entry is $85 for the 10K, $115 for the 25K and $155 for the 50K before fees, rising after 26 January. It is run by Inside Trail Racing and has results going back to 2013.",
    sections: [
      {
        "heading": "Distances and start times",
        "body": [
          "Saturday 6 February: the Monterey Ultra 50-mile at 6:30am and the 50K at 7:30am. Sunday 7 February: the 25K at 8am and the 10K at 8:30am. Each day is capped at 600 runners.",
          "All races start and finish at Laguna Seca Recreation Area, the county park beside the raceway on Highway 68 (Monterey Salinas Highway)."
        ]
      },
      {
        "heading": "Entry fees and deadlines",
        "body": [
          "On UltraSignup the 10K is $85 ($92.81 with fees), the 25K $115 ($125.97) and the 50K $155 ($168.57); prices go up after 26 January. Register by 21 January to be sure of your shirt size. Registration closes at 11:59pm Pacific on Friday 5 February.",
          "The youngest age group in the results is 13 and under; the organiser publishes no minimum age on the registration page."
        ]
      },
      {
        "heading": "Who runs it",
        "body": [
          "Inside Trail Racing organises it. UltraSignup lists results for every year from 2013 to 2026. This is a race for entrants rather than a spectator event."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Fort Ord Trail Run 2027?",
        "a": "Saturday 6 and Sunday 7 February 2027: the 50-mile and 50K on Saturday, the 25K and 10K on Sunday."
      },
      {
        "q": "How much is the Fort Ord Trail Run?",
        "a": "$85 for the 10K, $115 for the 25K and $155 for the 50K, plus fees, until 26 January, when prices rise."
      },
      {
        "q": "Where does the Fort Ord Trail Run start?",
        "a": "At Laguna Seca Recreation Area, 1025 Monterey Salinas Highway, next to WeatherTech Raceway Laguna Seca."
      },
      {
        "q": "When does registration close?",
        "a": "11:59pm Pacific on Friday 5 February 2027, or earlier if a day reaches its 600-runner cap."
      }
    ],
    guideLink: { href: "/laguna-seca-map/", label: "Laguna Seca map", blurb: "The raceway next door: gates, parking areas and campgrounds." },
    moreLinks: [{ href: "/laguna-seca/camping/", label: "Laguna Seca camping" }],
    admission: {
      "kind": "ticketed",
      "from": 85,
      "currency": "USD"
    },
    organizer: {
      "type": "Organization",
      "name": "Inside Trail Racing",
      "url": "https://insidetrail.com/"
    },
    recurrence: "UltraSignup lists results for every year from 2013 to 2026.",
    updated: "2026-12-31",
    year: 2027,
  },
  {
    // v8.F 2026-12-31. Research: data/research/v8f-jan-feb/results.json (not committed).
    //   https://santacruzmuseum.org/event/migration-festival-2027/
    //   https://www.parks.ca.gov/naturalbridges
    //   https://thatsmypark.org/event/migration-festival-2/
    slug: "migration-festival-natural-bridges",
    name: "Migration Festival at Natural Bridges",
    county: "Santa Cruz",
    cityText: "Natural Bridges State Beach, Santa Cruz",
    city: "Santa Cruz",
    venue: "Natural Bridges State Beach",
    streetAddress: "2531 W Cliff Dr",
    postalCode: "95060",
    months: [
      "february"
    ],
    dateText: "February 13, 2027",
    start: "2027-02-13",
    times: [
      {
        "day": "Saturday 13 February 2027",
        "hours": "11am–4pm"
      }
    ],
    timesConfidence: "official",
    startTime: "11:00",
    endTime: "16:00",
    category: "Nature / Family festival",
    officialWebsite: "https://www.parks.ca.gov/naturalbridges",
    referenceUrls: [
      "https://www.parks.ca.gov/naturalbridges",
      "https://santacruzmuseum.org/event/migration-festival-2027/"
    ],
    description: "A free, family day at Natural Bridges State Beach with booths, live music, crafts and games.",
    seoTitle: "Migration Festival 2027 at Natural Bridges: Feb 13, Free Entry",
    headline: "Migration Festival at Natural Bridges State Beach, 13 February 2027",
    metaDescription: "Migration Festival 2027 is Saturday February 13, 11am–4pm, at Natural Bridges State Beach, Santa Cruz. Free entry, $10 parking, family booths and crafts.",
    intro: "The Migration Festival is a free, family day at Natural Bridges State Beach in Santa Cruz, on Saturday 13 February 2027 from 11am to 4pm. Expect booths, live music, sweets, crafts and games. Entry is free and parking at the park is $10, which goes to the park. California State Parks lists the festival on 13 February on its Natural Bridges page, and the Santa Cruz Museum of Natural History, which has a booth, gives the time and the free entry.",
    sections: [
      {
        "heading": "Free entry, $10 parking",
        "body": [
          "The Santa Cruz Museum of Natural History says the event is free and that parking is $10, which supports the park. No registration is mentioned.",
          "Natural Bridges State Beach is at 2531 West Cliff Drive, at the western end of West Cliff in Santa Cruz."
        ]
      },
      {
        "heading": "What's on",
        "body": [
          "The museum describes it as an annual, family-friendly event with booths, live music, sweets, crafts and games. A fuller programme for 2027 has not been published."
        ]
      },
      {
        "heading": "Check the park is open",
        "body": [
          "In late December 2026 the State Parks page said Natural Bridges was closed for storm conditions, with reopening expected on 31 December. Check the park page before you go."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the Migration Festival 2027?",
        "a": "Saturday 13 February 2027, 11am to 4pm, at Natural Bridges State Beach in Santa Cruz."
      },
      {
        "q": "Is the Migration Festival free?",
        "a": "Yes. Entry is free; parking at the park is $10."
      },
      {
        "q": "Is the Migration Festival good for kids?",
        "a": "Yes. It's billed as a family-friendly day with crafts, games, sweets, booths and live music."
      },
      {
        "q": "Where is Natural Bridges State Beach?",
        "a": "2531 West Cliff Drive, Santa Cruz, at the western end of West Cliff."
      }
    ],
    admission: "free",
    organizer: {
      "type": "Organization",
      "name": "California State Parks, Natural Bridges State Beach",
      "url": "https://www.parks.ca.gov/naturalbridges"
    },
    recurrence: "Friends of Santa Cruz State Parks billed the 2023 edition as the 36th annual Migration Festival.",
    updated: "2026-12-31",
    year: 2027,
  },
  {
    // v8.F 2026-12-31. Research: data/research/v8f-jan-feb/results.json (not committed).
    //   https://winesofthesantacruzmountains.com/event/passport/
    slug: "santa-cruz-mountains-wine-passport",
    name: "Santa Cruz Mountains Wine Passport Day",
    county: "Santa Cruz",
    cityText: "Santa Cruz Mountains wineries",
    venue: "Participating Santa Cruz Mountains wineries",
    months: [
      "february"
    ],
    dateText: "February 20, 2027",
    start: "2027-02-20",
    category: "Wine tasting",
    officialWebsite: "https://winesofthesantacruzmountains.com/event/passport/",
    referenceUrls: [
      "https://winesofthesantacruzmountains.com/event/passport/"
    ],
    description: "A Celebration Day when 30-plus Santa Cruz Mountains wineries pour a complimentary flight for passport holders, some opening only that day.",
    seoTitle: "Santa Cruz Mountains Wine Passport 2027: Feb 20, Price & Dates",
    headline: "Santa Cruz Mountains Wine Passport Day, 20 February 2027",
    metaDescription: "Santa Cruz Mountains Wine Passport Day is February 20, 2027; later days June 19 and October 16. The $95 booklet, how it works and wineries open only that day.",
    intro: "The Santa Cruz Mountains Wine Passport has three Celebration Days in 2027: Saturday 20 February, 19 June and 16 October. On those days 30-plus wineries across the Santa Cruz Mountains pour a complimentary flight for anyone with a passport, and some wineries open to visitors only on Celebration Days. A passport booklet is $95 plus tax, or $160 plus tax for two, and is valid for a year from purchase. The organiser recommends ordering booklets at least two weeks ahead.",
    sections: [
      {
        "heading": "How the passport works",
        "body": [
          "You buy a booklet (or the mobile passport) and take it to participating wineries, where each stop gives you a complimentary flight. The booklet is valid for one year from purchase, so one passport can cover more than one Celebration Day.",
          "A single booklet is $95 plus tax and a two-pack is $160 plus tax. The mobile passport is an in-app purchase; its price isn't shown on the page. The organiser says it has run the passport programme for more than 30 years."
        ]
      },
      {
        "heading": "The 2027 Celebration Days",
        "body": [
          "Saturday 20 February, Saturday 19 June and Saturday 16 October 2027. The organiser's listing shows 12pm for the February day; each winery's own hours are not published on the passport page.",
          "The wineries are spread across the Santa Cruz Mountains appellation, which covers parts of three counties, so plan a route rather than trying to visit them all."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the next Santa Cruz Mountains Passport day?",
        "a": "Saturday 20 February 2027. The other 2027 Celebration Days are 19 June and 16 October."
      },
      {
        "q": "How much is the Santa Cruz Mountains Wine Passport?",
        "a": "$95 plus tax for one booklet, or $160 plus tax for a two-pack."
      },
      {
        "q": "How long is a passport valid?",
        "a": "One year from the date you buy it."
      },
      {
        "q": "Do I need to order ahead?",
        "a": "The organiser recommends ordering booklets at least two weeks before a Celebration Day."
      }
    ],
    admission: {
      "kind": "ticketed",
      "from": 95,
      "currency": "USD"
    },
    organizer: {
      "type": "Organization",
      "name": "Wines of the Santa Cruz Mountains",
      "url": "https://winesofthesantacruzmountains.com/"
    },
    recurrence: "The organiser says the passport programme has run for more than 30 years, with Celebration Days several times a year.",
    updated: "2026-12-31",
    year: 2027,
  },
  {
    // v8.I 2027-01-01. Research: data/research/v8i/us-open.json (not committed). Official sites block fetches;
    // facts from domain-limited search of the cited official URLs.
    //   https://www.usopen.com/2027/tickets.html
    //   https://www.usga.org/content/usga/home-page/championships/2027/fast-facts-2027-us-open-pebble-beach-california.html
    //   https://www.usopen.com/volunteers/2027-volunteers.html
    //   https://www.mst.org/news_items/us-open-traffic-and-transit-information/ (2019)
    slug: "us-open-pebble-beach",
    name: "2027 U.S. Open at Pebble Beach",
    county: "Monterey",
    cityText: "Pebble Beach Golf Links, Pebble Beach",
    city: "Pebble Beach",
    venue: "Pebble Beach Golf Links",
    months: [
      "june"
    ],
    dateText: "June 14-20, 2027",
    start: "2027-06-14",
    end: "2027-06-20",
    category: "Sports / Golf",
    officialWebsite: "https://www.usopen.com/",
    referenceUrls: [
      "https://www.usopen.com/2027/tickets.html",
      "https://www.usopen.com/volunteers/2027-volunteers.html",
      "https://www.pebblebeach.com/plan-my-trip/frequently-asked-questions/"
    ],
    description: "The 127th U.S. Open, the seventh at Pebble Beach Golf Links: championship rounds Thursday 17 to Sunday 20 June 2027, practice days from Monday 14 June.",
    seoTitle: "2027 U.S. Open at Pebble Beach: Dates, Tickets, Local Impact",
    headline: "The 2027 U.S. Open at Pebble Beach, 14–20 June",
    metaDescription: "2027 U.S. Open at Pebble Beach: practice days June 14–16, rounds June 17–20. Ticket types on sale, what's sold out, and what isn't published yet on parking and roads.",
    intro: "The 2027 U.S. Open, the 127th, is at Pebble Beach Golf Links in the week of Monday 14 to Sunday 20 June 2027, with the four championship rounds from Thursday 17 to Sunday 20 June. It is the seventh U.S. Open at Pebble Beach. Spectators can go on all seven days: the USGA's weekly package includes a Gallery ticket for each day, Monday to Sunday, so the Monday to Wednesday practice days are open to ticket holders. Daily tickets are on sale through usopen.com; the USGA publishes ticket types but no prices. Spectator parking, shuttles and any 17-Mile Drive or road restrictions for 2027 have not been published yet.",
    sections: [
      {
        "heading": "Practice days and championship rounds",
        "body": [
          "Monday 14 to Wednesday 16 June are practice days; ticket holders can attend. The championship itself is four rounds of stroke play from Thursday 17 to Sunday 20 June: 156 players, with the top 60 and ties making the cut after 36 holes. The USGA lists the course at 7,124 yards, par 71, subject to change.",
          "Daily hours and the practice-day schedule have not been published. Player entries open on 24 February 2027 and close on 7 April, with local qualifying in late April and early May."
        ]
      },
      {
        "heading": "Tickets: what's on sale and what's sold out",
        "body": [
          "The USGA sells tickets on usopen.com, and it says daily tickets are now available. The ticket types are Gallery (grounds access, daily or weekly), Trophy Club, Reserved Grandstand (two-day packages with food and soft drinks included), Lodge Premier, Champions Pavilion and the 1895 Club, the last two as five-day packages from Wednesday to Sunday.",
          "Reserved Grandstand weekend packages (Saturday and Sunday) are sold out; the Thursday–Friday packages were still listed when we checked on 1 January. The USGA does not publish ticket prices on its tickets page, and we have not found a 2027 junior or military policy yet. In 2026 the USGA let juniors 12 and under in free with a ticketed adult; whether that carries over to 2027 is not stated.",
          "If you are buying from anyone other than usopen.com, check first: we found no USGA page naming an official resale partner."
        ]
      },
      {
        "heading": "Parking, shuttles and roads: not published yet",
        "body": [
          "For 2027 the only parking the USGA and Pebble Beach have published comes with premium tickets: Lodge Premier and the 1895 Club include parking inside the Del Monte Forest with a shuttle to the course. General spectator lots, shuttles, rideshare and ADA arrangements have not been announced.",
          "No 2027 plan for 17-Mile Drive, the Pebble Beach gates, Highway 1 or Highway 68, MST buses or the airport has been published. Pebble Beach's standing rule is that its gates open sunrise to sunset and that hours can change during special events.",
          "What happened last time, as a guide only: for the 2019 U.S. Open, 17-Mile Drive was closed to tourist traffic from 9 to 16 June, vehicles entering were limited in size, residents were asked to avoid peak arrival and departure times, and MST published special transit information. That was 2019's plan, not 2027's."
        ]
      },
      {
        "heading": "Bags, phones and volunteers",
        "body": [
          "The 2027 fan guide is not out. The USGA's 2025 and 2026 rules banned backpacks and bags larger than 6 x 6 x 6 inches, allowed clear bags up to 12 x 12 x 6 inches, and allowed phones under 7 inches on silent with no flash and no live-streaming of play. Check the 2027 guide when it is published.",
          "All volunteer positions for 2027 are filled; the USGA is keeping a first-come, first-served waitlist. The volunteer package costs $245 plus tax and covers at least four shifts of about five to six hours."
        ]
      },
      {
        "heading": "Pebble Beach and the U.S. Open",
        "body": [
          "Pebble Beach has hosted the U.S. Open in 1972 (Jack Nicklaus), 1982 (Tom Watson), 1992 (Tom Kite), 2000 (Tiger Woods, by a record 15 strokes), 2010 (Graeme McDowell) and 2019 (Gary Woodland), and the U.S. Women's Open in 2023. It is scheduled to host the U.S. Open again in 2032, 2037 and 2044."
        ]
      }
    ],
    faq: [
      {
        "q": "When is the 2027 U.S. Open at Pebble Beach?",
        "a": "Championship week is Monday 14 to Sunday 20 June 2027, with practice days Monday to Wednesday and the four championship rounds Thursday 17 to Sunday 20 June."
      },
      {
        "q": "Can you watch the U.S. Open practice rounds?",
        "a": "Yes. The USGA's weekly package includes a Gallery ticket for every day from Monday to Sunday, so ticket holders can attend the practice days."
      },
      {
        "q": "How much are 2027 U.S. Open tickets?",
        "a": "The USGA does not publish prices on its tickets page. Daily tickets are on sale on usopen.com; Reserved Grandstand weekend packages are sold out."
      },
      {
        "q": "Where do you park for the U.S. Open at Pebble Beach?",
        "a": "Not announced yet for general spectators. Only premium ticket packages (Lodge Premier and the 1895 Club) include parking, inside the Del Monte Forest with a shuttle."
      },
      {
        "q": "Will 17-Mile Drive be closed during the U.S. Open?",
        "a": "No 2027 plan has been published. In 2019, 17-Mile Drive was closed to tourist traffic for the championship week, so expect restrictions, but wait for Pebble Beach's notice."
      },
      {
        "q": "How many times has Pebble Beach hosted the U.S. Open?",
        "a": "Six before 2027: 1972, 1982, 1992, 2000, 2010 and 2019. The 2027 championship is the seventh."
      }
    ],
    organizer: {
      "type": "Organization",
      "name": "USGA",
      "url": "https://www.usga.org/"
    },
    recurrence: "The USGA has scheduled Pebble Beach for the U.S. Open in 2027, 2032, 2037 and 2044.",
    guideLink: { href: "/17-mile-drive/", label: "17-Mile Drive guide", blurb: "The private road through Pebble Beach: gates, the fee and refund, stops and the map." },
    moreLinks: [{ href: "/event/att-pebble-beach-pro-am/", label: "AT&T Pebble Beach Pro-Am, February 2027" }],
    updated: "2027-01-01",
    year: 2027,
  },
];

/** Every 2027 row has its own /event/ page (no Car Week cross-links yet). */
export const regionalEventPages2027 = regionalEvents2027;

// ── v8.D: the Aug–Dec 2026 events, carried into the 2027 calendar ─────────
// A 2026 row joins the 2027 calendar when it is shown to recur: it has an
// organiser- or official-body-published 2027 date (`nextEdition`), or a
// `recurrence` line from the organiser's own wording. It keeps its existing
// page (no new URL) and its 2026 description is dropped, since that text is
// about the 2026 edition; so is its admission. Undated rows sit in their 2026 month, marked "not
// announced", exactly like undated 2027 rows.
//
// Car Week has no `recurrence` field (it is a hub row), but its hub already
// carries the organiser-stated 2027 Concours date, so it is carried undated.
const CARRY_ALSO = new Set(["monterey-car-week"]);

/** A row as it appears in a 2027 list: its own page or the 2026 page it continues. */
export type Listing2027 = RegionalEvent2027 & { href: string; carriedFrom2026?: true };

const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const md = (iso: string) => `${MONTH_NAMES[+iso.slice(5, 7) - 1]} ${+iso.slice(8, 10)}`;
/** "September 2-6, 2027" / "September 30 - October 3, 2027", the CSV's style. */
export function dateText2027(start: string, end?: string): string {
  if (!end || end === start) return `${md(start)}, 2027`;
  return start.slice(5, 7) === end.slice(5, 7)
    ? `${md(start)}-${+end.slice(8, 10)}, 2027`
    : `${md(start)} - ${md(end)}, 2027`;
}

export const carried2027: Listing2027[] = regionalEvents
  .filter((e) => !e.hiatus)
  .filter((e) => (e.nextEdition?.start.startsWith("2027") || (!e.nextEdition && e.recurrence) || CARRY_ALSO.has(e.slug)))
  .map((e) => {
    const ne = e.nextEdition?.start.startsWith("2027") ? e.nextEdition : undefined;
    const month = ne ? (NAMES[+ne.start.slice(5, 7) - 1] as MonthKey2027) : (e.months[0] as MonthKey2027);
    return {
      ...e,
      // Edition-specific qualifiers ("(45th Annual)", "(MJF69)", a 2026 theme)
      // are about 2026; a year in the name moves to 2027.
      name: e.name.replace(/\s*\([^)]*(\d|Annual|')[^)]*\)\s*$/, "").replace(/\b2026\b/g, "2027"),
      months: [month],
      year: 2027 as const,
      start: ne?.start,
      end: ne?.end,
      dateText: ne ? dateText2027(ne.start, ne.end) : "",
      description: "",
      // 2026 admission is not carried: the organiser has not said 2027's.
      admission: undefined,
      href: eventHref(e),
      carriedFrom2026: true as const,
    };
  });

/** Every 2027 listing: the new 2027 rows plus the carried 2026 rows. */
export const listings2027: Listing2027[] = [
  ...regionalEvents2027.map((e) => ({ ...e, href: `/event/${e.slug}/` })),
  ...carried2027,
];

/** Listings in a 2027 month, earliest first; undated rows last, by name. */
export function eventsInMonth2027(key: MonthKey2027): Listing2027[] {
  return listings2027
    .filter((e) => e.months.includes(key))
    .sort((a, b) =>
      a.start && b.start
        ? a.start.localeCompare(b.start) || a.name.localeCompare(b.name)
        : a.start ? -1 : b.start ? 1 : a.name.localeCompare(b.name),
    );
}

export function is2027(e: { year?: number }): e is RegionalEvent2027 {
  return e.year === 2027;
}

// ── v8.F: month guides (top picks + free/family tags) ─────────────────────
// Only months listed here get the picks block and tags; every other month's
// page renders exactly as before. Each tag is from the organiser's own page:
// free "yes" = everything free, "part" = some areas or ages free.
export type MonthGuide2027 = {
  picks: { slug: string; why: string }[];
  tags: Record<string, { free?: "yes" | "part" | "no"; family?: boolean }>;
};
export const MONTH_GUIDE_2027: Partial<Record<MonthKey2027, MonthGuide2027>> = {
  // v8.F 2026-12-31. Tags from data/research/v8f-jan-feb/results.json (not committed).
  january: {
    picks: [
      { slug: "santa-cruz-fungus-fair", why: "hundreds of local fungi laid out as a woodland, mushroom ID and talks; under-12s free and the vendor areas free to browse." },
      { slug: "carmel-by-the-sea-5k", why: "a Saturday-morning 5K through the village to the foot of Ocean Avenue; dogs welcome, under-5s run free." },
    ],
    tags: {
      "santa-cruz-fungus-fair": { free: "part", family: true },
      "carmel-by-the-sea-5k": { family: true },
    },
  },
  february: {
    picks: [
      { slug: "att-pebble-beach-pro-am", why: "PGA Tour golf at Pebble Beach and Spyglass Hill; tournament rounds Thursday to Sunday, children 15 and under free with a ticketed adult." },
      { slug: "migration-festival-natural-bridges", why: "a free family day at Natural Bridges with crafts, games and live music; parking $10." },
      { slug: "santa-cruz-clam-chowder-cook-off", why: "amateur and pro chowder teams at the Boardwalk; taste and vote with a kit." },
    ],
    tags: {
      "att-pebble-beach-pro-am": { free: "part", family: true },
      "migration-festival-natural-bridges": { free: "yes", family: true },
    },
  },
};
