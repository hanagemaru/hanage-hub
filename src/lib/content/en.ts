import type { Content } from "./types";

/**
 * 英語版の文章。
 *
 * 日本語からの逐語訳にしない。同じことを英語として自然な言い方で書く。
 * 法務ページだけは原文の意味を動かさないよう、構成と主張を保ったまま訳す。
 */
export const en: Content = {
  htmlLang: "en",
  ogLocale: "en_US",

  siteTagline: "I make and publish browser games and web apps.",
  footerTagline: "I make and publish browser games and web apps.",
  siteDescription:
    "Browser games and web apps made by one person. Free to play, nothing to install.",

  nav: {
    home: "Home",
    games: "Games",
    updates: "Updates",
    notes: "Notes",
    about: "About",
    privacy: "Privacy",
    terms: "Terms",
    contact: "Contact",
    otherLocaleLabel: "日本語",
    mainNavLabel: "Main navigation",
    footerNavLabel: "Footer navigation",
    brandHomeLabel: "hanage.app home",
  },

  home: {
    gamesHeading: "Games",
    gamesMore: "See all",
    updatesHeading: "Updates",
    updatesMore: "See all",
    notesHeading: "Notes",
    notesMore: "See all",
  },

  gamesPage: {
    title: "Games",
    metaDescription: "Every browser game published on hanage.app.",
    listLabel: "Game list",
  },

  gameDetail: {
    specsLabel: "Game details",
    howToPlayLabel: "How to play",
    howToPlayTitle: "How to play",
    makerNoteHeading: "About development",
    readNoteLabel: "Notes",
  },

  updatesPage: {
    title: "Updates",
    description: "What changed on the site and in the games.",
    metaDescription: "Release notes and site updates for hanage.app.",
  },

  notesPage: {
    title: "Notes",
    description: "How I started making each game and what I tried during development.",
    metaDescription: "Background on the games published at hanage.app, including prototypes and design changes.",
    listLabel: "Notes",
    backLabel: "All notes",
    gameLinkLabel: "About the game",
  },

  notFound: {
    title: "Page not found",
    body: "The URL may have changed, or the page may be gone.",
    homeLabel: "Go to the home page",
  },

  aboutPage: {
    title: "About",
    description: "A site for browser games and web apps built by one person.",
    metaDescription: "About hanage.app, a place for browser games and web apps made by one person.",
    bodyHeading: "About hanage.app",
    ownerHeading: "Who runs this",
    ownerRole: "design, development, and operation",
    contactLabel: "Contact",
  },

  contactPage: {
    title: "Contact",
    description: "How to reach me about the games and the site.",
    metaDescription: "How to get in touch about hanage.app and its games.",
    reachHeading: "Get in touch",
    reachBody: "For questions about the games or the site, please contact the X account.",
    bugsHeading: "Report a bug",
    bugsBody:
      "You can report bugs through GitHub Issues. Include what happened and how to reproduce it if possible. Issues are public, so do not include personal information.",
    siteLabel: "Site",
  },

  privacyPage: {
    title: "Privacy Policy",
    description: "How information is handled on hanage.app and in the games published here.",
    revision: "Effective 13 August 2026. Last updated 22 December 2026.",
    translationNote:
      "This is a translation provided for convenience. The Japanese version is the authoritative text.",
    sections: [
      {
        heading: "Scope",
        paragraphs: [
          "This policy covers hanage.app and the games it links to that I operate. It applies to each game's subdomain, as well as temporary URLs such as workers.dev and GitHub Pages used before a full release. Where an external service shows its own policy, that service's policy applies instead.",
        ],
      },
      {
        heading: "What is collected",
        list: [
          "Server access logs (IP address, browser type, time of access, and similar)",
          "Data stored on your device, such as local storage holding settings and progress",
          "If you submit a ranking score: the display name, the score, and a per-device anonymous ID",
          "Play data used to verify scores (information needed to reconstruct the board, the opening position, the sequence of moves, in-game elapsed time, and the rule and application versions)",
          "A hashed signal derived from network information, used to limit abuse and excessive requests",
        ],
        paragraphs: [
          "Raw IP addresses are not stored in the ranking database. No account is required, and no name, address, email address, or social media account is collected.",
        ],
      },
      {
        heading: "How it is used",
        paragraphs: [
          "Collected information is used to run the service, keep your settings and progress, operate the rankings, verify scores, prevent abuse, investigate faults, and improve quality.",
        ],
      },
      {
        heading: "Rankings",
        paragraphs: [
          "Titles with rankings do not ask for a name when you start playing. You choose a display name only when you submit a score. Display names are shown to other players, so do not enter your real name or contact details.",
          "Players are identified by an anonymous ID with no login, together with a random credential stored on the device. The server stores a hash of that credential, never the credential itself.",
        ],
      },
      {
        heading: "PUTT rankings",
        paragraphs: [
          "When you submit a score, we store a per-device anonymous ID, a hash of your credential, your display name, total and per-hole strokes, hole-out information, the speed and direction of each shot, and the submission time. Shot data is used to check for impossible scores. Data is stored in Cloudflare D1.",
          "Raw IP addresses are not stored in the ranking database. A hashed signal is used to limit excessive submissions. Rate-limit data older than 24 hours is removed when a subsequent score is submitted.",
          "Use Delete my records on the ranking screen to delete your display name, scores, and shots. Deletion cannot be undone. The credential for accessing your records stays on your device; transferring it to another device is not supported.",
        ],
      },
      {
        heading: "Horse Pedigree Puzzle rankings",
        paragraphs: [
          "When you submit a score, the game stores an anonymous player ID, credential hash, display name, difficulty, adjusted score, horse IDs, action history, and submission time in a separate Cloudflare D1 database. The action history is used to validate ranked scores.",
          "You can delete your display name and ranking records from the ranking screen. This cannot be undone, and records cannot be transferred between devices.",
        ],
      },
      {
        heading: "Service providers",
        paragraphs: [
          "The site, the games, the ranking API, and the database are served through hosting providers including Cloudflare, GitHub Pages, and Netlify, depending on the title. These providers may process access information for delivery, security, and fault investigation.",
        ],
      },
      {
        heading: "Cookies and advertising",
        paragraphs: [
          "As of this page's last update, no advertising is served on this site or in the games published here. Google AdSense and H5 Games Ads are planned. Once advertising is introduced, Google and other advertising providers may use cookies, web beacons, and IP addresses to serve ads, measure their performance, and show ads based on your interests.",
          "When that happens, this page will be updated to name the advertising services actually in use and describe how information is handled. In regions where consent is required by law or by the advertising provider, consent will be requested before any advertising-related processing, and the choice can be changed later.",
          {
            before: "For how Google uses information, see ",
            link: { label: "Google's explanation", url: "https://policies.google.com/technologies/partner-sites?hl=en" },
            after: ".",
          },
        ],
      },
      {
        heading: "Analytics",
        paragraphs: [
          "Cloudflare Web Analytics is used on the hub and on production game pages where measurement is enabled. It collects aggregate information such as the pages visited, the referring source, browser and device type, and approximate region.",
          "The service uses no cookies or local storage and creates no identifier that follows a person across devices. The information it collects does not identify individuals.",
          "PUTT, Multicolor Sweeper, Horse Pedigree Puzzle and Thoroughbred Pedigree Puzzle record a temporary visit ID, acquisition category, gameplay progress and measurement time to improve the game.",
          "To measure active browsers and return rates, each game uses a randomly generated anonymous browser ID in local storage for up to 90 days. The server stores a hashed ID, a Japan-time date and whether gameplay occurred, for a 90-day reporting window. Visit events have a 30-day reporting window. Older records are deleted on subsequent measurement. These IDs are not linked to ranking accounts or personal data and do not track across devices or sites.",
          "The international edition collects its own gameplay analytics only if you choose to allow them. You can change your choice in Analytics settings and play without allowing analytics.",
          "Open a game URL with ?analytics=off to stop game measurement on that site and remove stored anonymous browser IDs. Use ?analytics=on to resume. This setting applies only to the game's own measurement, not Cloudflare Web Analytics.",
        ],
      },
      {
        heading: "Retention and deletion",
        paragraphs: [
          "Ranking display names and scores are kept for as long as the ranking feature needs them. Access logs are retained according to each hosting provider's own settings and policies.",
          "In Multicolor Sweeper, delete your display name and records from Settings. In PUTT, use \"Delete my records\" on the ranking screen. If you cannot reach that screen, or want to discuss deletion, get in touch through the contact page.",
        ],
      },
      {
        heading: "External sites",
        paragraphs: [
          "This site is not responsible for how third-party sites handle information once you leave. Please check each site's own policy.",
        ],
      },
      {
        heading: "Changes to this policy",
        paragraphs: [
          "This policy may be revised as the law or the service changes. Significant changes will be announced on the site.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          {
            before: "For anything about this policy, use the ",
            link: { label: "contact", route: "/contact/" },
            after: " page.",
          },
        ],
      },
    ],
  },

  termsPage: {
    title: "Terms of Use",
    description: "The conditions for using hanage.app and the works published here.",
    revision: "Effective 13 August 2026. Last updated 4 September 2026.",
    translationNote:
      "This is a translation provided for convenience. The Japanese version is the authoritative text.",
    sections: [
      {
        heading: "Using the service",
        paragraphs: [
          "This site and the works published here are for personal enjoyment. Do not use them in ways that break the law, interfere with the operation of the service, or infringe the rights of other users or third parties.",
        ],
      },
      {
        heading: "Rankings",
        paragraphs: [
          "In titles with rankings, submit only scores achieved through normal play. Scores obtained by modifying the program or automating input, and display names that other players would find offensive, may be removed without notice.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "Rights in the text, images, programs, and other content on this site belong to their respective owners. They may not be reproduced, copied, or redistributed without permission.",
        ],
      },
      {
        heading: "Disclaimer",
        paragraphs: [
          "This site makes no guarantee that its content is accurate or complete, or that it will remain available. To the extent permitted by law, no liability is accepted for damages arising from use of this site or the works published here.",
        ],
      },
      {
        heading: "Changes and suspension",
        paragraphs: [
          "The service may be changed, suspended, or discontinued without prior notice. These terms may also be revised as needed.",
        ],
      },
    ],
  },

  games: {
    horsePedigreeInternational: {
      subtitle: "International thoroughbred pedigrees",
      description: "Connect 12 thoroughbreds in a pedigree puzzle featuring North America, Europe, Australia and New Zealand. Choose from three regions and three difficulty levels, with 27 puzzles in this English-language beta.",
      status: "Beta",
      playLabel: "Open the game ↗",
      specs: { price: "Free", content: "12 horses / up to 4 generations", devices: "Phone and desktop" },
      shotAlts: ["Choose a region and difficulty", "Connect color-coded horse cards on the board", "Completed pedigree"],
      shotsLabel: "International edition screenshots",
      metaDescription: "Free English-language thoroughbred pedigree puzzle. Connect 12 horses from three racing regions and share your clear time.",
    },
    horsePedigree: {
      subtitle: "Connect the bloodlines of famous racehorses",
      description: "Build a pedigree by placing 12 connected thoroughbreds in their correct generations. Pick a difficulty based on how famous the horses are and race against the clock. The game is currently available in Japanese only.",
      status: null,
      playLabel: "Open the game ↗",
      specs: { price: "Free", content: "12 horses / up to 4 generations", devices: "Phone and desktop" },
      shotAlts: ["The grassy board with blue and pink pedigree cards", "Completed pedigree revealed by giving up"],
      shotsLabel: "Horse pedigree puzzle screenshots",
      metaDescription: "A browser game about thoroughbred pedigrees. Connect 12 horses in a four-generation family tree, with three difficulty modes.",
    },
    multicolorSweeper: {
      subtitle: "Minesweeper with colored bombs",
      description:
        "A 9×9 Minesweeper game with colored bombs. The clue numbers show how many bombs of each color are nearby, helping you work out which tiles are safe.",
      status: null,
      playLabel: "Open the game ↗",
      specs: { price: "Free", content: "9×9 time attack", devices: "Phone and desktop" },
      shotAlts: [
        "A 9×9 board with clue numbers split by color",
        "The moment a bomb is opened and the tiles blow apart",
        "The finished board with every bomb revealed",
        "A sample clear result with the X post button",
      ],
      shotsLabel: "Multicolor Sweeper screenshots",
      metaDescription:
        "A 9×9 Minesweeper game with colored bombs. The clue numbers show how many bombs of each color are nearby, helping you work out which tiles are safe.",
    },
    putt: {
      subtitle: "Putting on sloped greens",
      description:
        "Read the slope of the green and choose your aim, then swipe across the screen to swing the putter. The speed of your swipe determines how hard the ball rolls.",
      status: null,
      playLabel: "Open the game ↗",
      specs: { price: "Free", content: "9-hole stroke play", devices: "Phone only" },
      shotAlts: [
        "The green and the cup, seen from behind the ball",
        "Reading the slope from a low viewpoint",
        "The map seen from directly above",
        "A sample nine-hole scorecard with the X post button",
      ],
      shotsLabel: "PUTT screenshots",
      metaDescription:
        "Read the slope of the green and choose your aim, then swipe across the screen to swing the putter. The speed of your swipe determines how hard the ball rolls.",
    },
  },

  howToPlay: {
    horsePedigreeInternational: {
      metaTitle: "How to play Thoroughbred Pedigree Puzzle",
      metaDescription: "Choose a racing region, connect related horses, and share your clear time.",
      heroDescription: "Connect the 12 racehorses in your hand and on the board.",
      backLabel: "Back to game details",
      sections: [
        { heading: "How to play", kind: "steps", steps: [
          { title: "Choose a region and difficulty", body: "Select North America, Europe, or Australia and New Zealand, then Easy, Normal, or Hard." },
          { title: "Connect the cards", body: "Drag a hand card onto a related horse, or tap both cards. Choose Parent, Offspring, or Sibling." },
          { title: "Complete all 12 horses", body: "Blue indicates male, pink female, and teal gelding. Pinch or use the board buttons to zoom." },
        ] },
        { heading: "Time and hints", kind: "list", items: ["Your score is play time plus penalties.", "A hint adds 10 seconds; a wrong answer adds 15 seconds.", "Give up reveals the full pedigree without recording a personal best."] },
        { heading: "Share your result", kind: "prose", body: "After clearing the puzzle, preview a result card and post it to X. Personal bests stay on your device. This beta has no online leaderboard or horse photos." },
      ],
    },
    horsePedigree: {
      metaTitle: "How to play the Horse Pedigree Puzzle",
      metaDescription: "Connect famous racehorses by parentage, with hints and time penalties.",
      heroDescription: "Build a 12-horse pedigree by connecting the cards in your hand to related horses. The game itself is currently Japanese-only.",
      backLabel: "Back to game details",
      sections: [
        { heading: "How to play", kind: "steps", steps: [
          { title: "Choose a difficulty", body: "Beginner, Intermediate, or Advanced changes how recognizable the horses are." },
          { title: "Connect cards", body: "Select a hand card, choose a horse on the board, and identify the relationship (parent, offspring, or sibling). Dragging also works." },
          { title: "Complete all 12 horses", body: "Finish a connected pedigree spanning up to four generations." },
        ] },
        { heading: "Scoring", kind: "list", items: [
          "Your ranked time is play time plus penalties.",
          "Hint: +10 seconds for the name of a connected horse.",
          "Wrong answer: +15 seconds per attempt.",
          "Give up to reveal the complete pedigree. This ends the run without recording a ranked time or personal best.",
          "The leaderboard has one personal-best entry per player for each difficulty.",
        ] },
        { heading: "Share your result", kind: "prose", body: "After completing the puzzle, preview your corrected time before posting to X." },
      ],
    },
    multicolorSweeper: {
      metaTitle: "How to play Multicolor Sweeper",
      metaDescription:
        "How to play Multicolor Sweeper: finding colored bombs from clue numbers split by color.",
      heroDescription:
        "In this version of Minesweeper, bombs have colors and the clue numbers count them separately.",
      backLabel: "Back to the game",
      sections: [
        {
          heading: "The basics",
          kind: "steps",
          steps: [
            {
              title: "Choose the number of bombs and colors",
              body: "15, 20, or 25 bombs, in three or four colors.",
            },
            {
              title: "Open any tile to start",
              body: "Your first tile and the eight around it are always safe.",
            },
            {
              title: "Read the numbers by color",
              body: "Each number counts the bombs of that color among the eight neighboring tiles.",
            },
            { title: "Open every tile without a bomb", body: "That clears the board." },
          ],
        },
        {
          heading: "Flags",
          kind: "defs",
          intro: "Slide your finger across a tile. The direction you slide picks the flag color.",
          items: [
            { term: "Up-left:", body: "red" },
            { term: "Up-right:", body: "blue" },
            { term: "Down-left:", body: "green" },
            { term: "Down-right:", body: "yellow (four-color games only)" },
            { term: "Up:", body: "a flag with no color" },
          ],
          note: "Placing the same flag again removes it.",
        },
        {
          heading: "Opening several at once",
          kind: "prose",
          body: "Tap a tile you have already opened. If the flags around it match its numbers, every unflagged neighbor opens at once. If a flag is wrong, it blows up.",
        },
        {
          heading: "Rankings",
          kind: "prose",
          body: "Clear times are ranked in three brackets: 15, 20, and 25 bombs. You choose a display name when submitting a personal best.",
        },
        { heading: "Share your result", kind: "prose", body: "After clearing the board, preview the time and board image before posting to X." },
        {
          heading: "Add it to your home screen",
          kind: "defs",
          intro:
            "Open it from your home screen like any other app. The game uses more of your screen and also works offline.",
          items: [
            { term: "iPhone:", body: "use the Share button, then Add to Home Screen." },
            { term: "Android:", body: "open the browser menu, then Install app." },
          ],
          note: "Submitting a time to the rankings needs a connection. On iPhone the app keeps records separately from the browser, so earlier ones do not carry over.",
        },
      ],
    },
    putt: {
      metaTitle: "How to play PUTT",
      metaDescription:
        "How to play PUTT: read the green, swing the putter, and sink it in as few strokes as you can.",
      heroDescription: "Hold your phone vertically and try to get the ball into the cup in as few strokes as possible.",
      backLabel: "Back to the game",
      sections: [
        {
          heading: "Modes",
          kind: "defs",
          items: [
            { term: "Tour:", body: "choose BEGINNER, STANDARD, ADVANCED, or EXPERT and play nine holes." },
            {
              term: "Practice:",
              body: "replay a single hole as many times as you like. NEW HOLE swaps in a different one.",
            },
          ],
        },
        {
          heading: "One stroke, step by step",
          kind: "steps",
          steps: [
            {
              title: "Look at the hole",
              body: "Use the view buttons and the map to see the slope and the shape of the line to the cup.",
            },
            {
              title: "Set your aim",
              body: "In the ball and low views, swipe left or right to adjust your aim.",
            },
            { title: "Address the ball", body: "Tap the screen to take your stance." },
            {
              title: "Swing",
              body: "Move your finger right to pull the putter back, then swipe left to swing. The speed of your swipe affects how hard the ball rolls.",
            },
          ],
        },
        {
          heading: "Your first hole",
          kind: "prose",
          body: "Start in Practice mode and compare how far the ball rolls when you swing slowly and quickly. Check the route on the map, then read the slope from the low view before aiming. Once the ball stops, compare its trail with the direction you intended.",
        },
        {
          heading: "Rankings",
          kind: "prose",
          body: "Each tour course has its own ranking. After nine holes, choose a display name and submit your personal best. Practice does not count toward the rankings. Submitting a score requires a connection.",
        },
        {
          heading: "Putters",
          kind: "prose",
          body: "CHOOSE PUTTER on the top menu offers a pin, a blade, a mallet, and a fang. The putters look different but all have the same performance.",
        },
        {
          heading: "Rules",
          kind: "list",
          items: [
            "You are scored on total strokes. The rough, second cut, and bunkers change how the ball rolls.",
            "Water and out of bounds cost one stroke. You replay from where you last hit.",
            "On tour, if you stop mid-round you resume from the start of that hole. Progress in Practice mode is not saved.",
          ],
        },
        { heading: "Share your result", kind: "prose", body: "After finishing a tour, preview the scorecard before posting to X." },
        {
          heading: "Add it to your home screen",
          kind: "defs",
          intro:
            "Open it from your home screen like any other app. The game uses more of your screen and also works offline.",
          items: [
            { term: "iPhone:", body: "use the Share button, then Add to Home Screen." },
            { term: "Android:", body: "open the browser menu, then Install app." },
          ],
          note: "On iPhone the app keeps records separately from the browser, so earlier ones do not carry over.",
        },
      ],
    },
  },

  updates: {
    "horse-pedigree-international-release": { title: "Thoroughbred Pedigree Puzzle released", items: ["English-language beta with 27 puzzles across three racing regions and levels", "Share results on X with a preview card"] },
    "putt-x-share": { title: "Updated result sharing for PUTT", items: ["Share a tour scorecard with individual hole results", "Preview the image before posting to X"] },
    "horse-pedigree-v7": { title: "Updated the Horse Pedigree Puzzle", items: ["Refined the grassy board and racehorse cards", "Expanded the puzzle data and reduced repeated horse combinations", "Added a result preview for posting to X"] },
    "sweeper-x-share": { title: "Updated result sharing for Multicolor Sweeper", items: ["Share an image of the clear time and board on X", "Preview the image before posting"] },
    "horse-pedigree-release": {
      title: "Horse Pedigree Puzzle released",
      items: [
        "Connect 12 racehorses across up to four generations in a new card puzzle",
        "Three randomized difficulty modes, hints, corrected-time scoring, and online rankings",
      ],
    },
    "putt-ranking": {
      title: "Online rankings for PUTT",
      items: [
        "Separate rankings for each tour course",
        "Submit a personal best with a display name after nine holes",
      ],
    },
    "putt-four-courses": {
      title: "PUTT's tour is now four courses",
      items: [
        "Expanded tour mode from three to four courses: BEGINNER / STANDARD / ADVANCED / EXPERT",
        "Adjusted hazards and course widths for each course",
        "Updated the scenery for each course the following day",
      ],
    },
    "bgm": {
      title: "Music in both games",
      items: [
        "Added background music to PUTT and Multicolor Sweeper",
        "Updated PUTT's stroke sound so it changes with shot strength",
      ],
    },
    "putt-putters": {
      title: "Four putters in PUTT",
      items: [
        "Added four putter shapes: pin, blade, mallet, and fang",
        "All four have the same performance",
      ],
    },
    "putt-release": {
      title: "PUTT is out",
      items: [
        "Released a putting game controlled by swiping",
        "Launched with three courses of nine holes each",
      ],
    },
    "mcs-release": {
      title: "Multicolor Sweeper is out",
      items: [
        "Released a Minesweeper game with colored bombs",
        "Added online clear-time rankings for boards with 15, 20, or 25 bombs",
      ],
    },
    "site-start": {
      title: "hanage.app was started",
      items: [
        "Launched a site for my independently developed games and web apps",
      ],
    },
  },
};
