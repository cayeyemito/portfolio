import type { Messages } from './es'

// English strings: same shape as es.ts, enforced by the Messages type.
export const en: Messages = {
  nav: {
    label: 'Sections',
    projects: 'Projects',
    build: 'How it is built',
    experience: 'Experience',
    stack: 'Stack',
    contact: 'Contact',
    switchLanguage: 'Leer en español',
    menu: 'Menu',
    openMenu: 'Open menu',
    close: 'Close',
    closeMenu: 'Close menu',
  },
  theme: {
    light: 'Light theme',
  },
  profile: {
    focus: 'Backend and DevOps',
    intro:
      'I am a junior full stack developer based in Barcelona. I started out looking after *the machines that build and ship the code*, and over time I moved on to writing *the code that reaches production*, so I know deployment from both sides.',
    tags: ['Java', 'Spring Boot', 'TypeScript', 'Next.js', 'Azure', 'Terraform', 'Docker'],
    available: 'Open to work',
    languages: [
      { name: 'Spanish · Catalan', level: 'Native' },
      { name: 'English', level: 'Advanced' },
    ],
  },
  // Only English CVs on the English site.
  cvs: [
    {
      label: 'Full Stack / Backend',
      short: 'Full Stack CV',
      href: '/cv/Cayetano_Yeste_CV_FullStack_EN.pdf',
    },
    {
      label: 'DevOps / IT Operations',
      short: 'DevOps CV',
      href: '/cv/Cayetano_Yeste_CV_DevOps_EN.pdf',
    },
  ],
  experience: [
    {
      company: 'EY',
      role: 'Junior IT Consultant',
      period: 'Oct 2025 — Jun 2026',
      kind: 'Training contract · Barcelona, hybrid',
      points: [
        'I built new features and fixed bugs in the NH Hotels website, from the requirements analysis through to deployment with Jenkins, in Scrum sprints.',
        'On the backend, with Spring Boot, I wrote REST API endpoints, business logic and data access with JPA/Hibernate, plus the SQL queries that had to be written by hand.',
        'On the frontend, with Vue, I extended components, connected them to the API and brought in the content from the Tridion CMS.',
        'The project had no tests, so I wrote my own, with JUnit and on the frontend, with the help of generative AI.',
      ],
    },
    {
      company: 'Itequia',
      role: 'DevOps Engineer · intern',
      period: 'Mar 2021 — Jun 2022',
      kind: 'Internship · IT consultancy of about 35 people',
      points: [
        'Together with a colleague, I looked after the Azure DevOps Pipelines build agents, on Windows machines both in Azure and on our own servers, so that every push got built and deployed.',
        'When an agent or a pipeline failed, I looked for the cause in the logs.',
        'I wrote PowerShell and Bash scripts for maintenance, such as the daily backups, cleaning up old files and jobs on the SQL database.',
      ],
    },
    {
      company: 'Little Suite',
      role: 'Data analyst',
      period: 'Feb 2019 — Aug 2020',
      kind: 'Part time',
      points: [
        'I kept the MySQL databases running and looked after their integrity and security.',
        'I prepared Excel reports and presentations for management and for clients.',
      ],
    },
  ],
  education: {
    title: 'Education',
    items: [
      { period: '2024 — 2026', name: 'DAW · Web Application Development (VET diploma) · IFP' },
      {
        period: '2020 — 2022',
        name: "DAM · Multiplatform Application Development (VET diploma) · IES Joan d'Àustria",
      },
    ],
  },
  projects: {
    title: 'Projects',
    path: '~/work',
    part: 'My part',
    caseStudy: 'Read the case',
    repo: 'View the repository',
    workflows: {
      caption: 'GitHub Actions · workflows',
      rows: [
        { label: 'Pull request', steps: ['lint', 'test', 'build', 'terraform plan'] },
        { label: 'Push to main', steps: ['build', 'deploy · OIDC → Azure', 'smoke test'] },
      ],
      scheduled: 'Scheduled',
      scheduledNote: 'daily check of the site',
    },
    booking: {
      caption: 'PostgreSQL · exclusion constraint',
      note: 'Two confirmed bookings of the same room cannot overlap, and it is the database itself that enforces it, not the code.',
    },
    frimeeVideo: {
      src: '/projects/frimee/frimee-anuncio-en.mp4',
      poster: '/projects/frimee/frimee-anuncio-en-poster.webp',
      label:
        'Frimee promo: a trip itinerary, the route of the day on the map and the app on a phone.',
    },
  },
  home: {
    experienceTitle: 'Experience',
    experiencePath: 'CHANGELOG.md',
    stackTitle: 'Stack',
    stackNote: 'Technology → where I used it',
    stack: [
      {
        title: 'Backend and data',
        items: [
          { name: '*Java · Spring Boot*', where: 'EY · 03' },
          { name: 'Supabase', where: '01' },
          { name: 'LiveKit', where: '01' },
          { name: 'Python', where: '02' },
          { name: 'SQL', where: 'Itequia' },
          { name: 'MySQL', where: 'Little Suite' },
        ],
      },
      {
        title: 'Frontend and mobile',
        items: [
          { name: 'Vue', where: 'EY · 02' },
          { name: 'React · Next.js', where: '01' },
          { name: 'TypeScript', where: '01 · 02' },
          { name: 'Capacitor', where: '01' },
        ],
      },
      {
        title: 'DevOps and cloud',
        items: [
          { name: '*GitHub Actions*', where: '02' },
          { name: 'Azure', where: 'Itequia · 02' },
          { name: 'Terraform · OIDC', where: '02' },
          { name: 'Azure DevOps · Jenkins', where: 'Itequia · EY' },
          { name: 'Docker · Linux', where: '01 · DAW' },
        ],
      },
    ],
    stackAlso: 'Also: PowerShell and Bash (Itequia) · Git and Jira (EY, Itequia)',
    contactLabel: 'Contact',
    contactTitle: "Let's talk",
    email: 'Email',
    copy: 'Copy',
    copied: 'Copied',
    copiedMessage: 'Email copied to the clipboard',
  },
  status: {
    allOk: 'All systems operational',
    failed: 'Some checks failed',
    justNow: 'just now',
    loading: 'Loading the latest report…',
    missing: 'No report yet: it is generated once a day.',
    error: 'The status report could not be read.',
    summaryOk: 'All good',
    checks: 'checks',
    check: 'Check',
    result: 'Result',
    fail: 'Failed',
    fullReport: 'See the full report →',
  },
  footer: {
    madeWith: 'Vue · Azure · Terraform · GitHub Actions',
    status: 'Status',
    source: 'Source code',
  },
  diagram: {
    title: 'Portfolio architecture',
    desc: 'A push to GitHub triggers GitHub Actions, which gets temporary access from Entra ID through OIDC and uploads the site with azcopy to an Azure Storage account with a static website. Visitors reach cayeyeste.com over HTTPS through Cloudflare, where a Worker fetches each page from Azure. Every read is logged in Log Analytics.',
    caption:
      'Deployments and visits end up in the same place, the Azure Storage account. GitHub stores no Azure credential.',
    you: 'You',
    repository: 'repository',
    temporary: 'OIDC, temporary',
    visitor: 'Visitor',
    browser: 'browser',
    site: 'static website + /status',
    deployLabel: 'Deployment',
    trafficLabel: 'Traffic',
  },
  frimee: {
    open: 'frimee.es',
    guestCta: 'Try it as a guest',
    guestHref: 'https://frimee.es/invitado',
    landing: 'landing.frimee.es',
    lead: 'A group trip ends up scattered across a chat, a spreadsheet of expenses, a map, a folder of photos and screenshots of tickets. Frimee puts it all in a single plan.',
    guest:
      'You can get in without signing up or giving your email. You will find a trip to Lisbon in progress, a birthday coming up and a finished trip to Rome with its album, all with fictional friends and with sample chats, expenses, polls and tickets. The guest account is deleted after seven days and can be turned into a real one without losing anything.',
    facts: [
      { label: 'Web', value: 'Live' },
      { label: 'Android', value: 'Test APK' },
      { label: 'iOS', value: 'Ready, not published' },
      { label: 'Hosting', value: 'Vercel · every merge to main' },
      { label: 'Team · started', value: '2 people · 2026' },
    ],
    code: 'Code',
    video: {
      soon: 'The explainer video is in development.',
      pause: 'Pause the video',
      play: 'Play the video',
    },
    piecesTitle: 'What you will find',
    piecesNote: 'An itinerary with 8 stops',
    board: {
      label: 'Parts of Frimee',
      title: 'Departures',
      subtitle: '',
      terminal: 'Frimee · terminal 2',
      flight: 'Flight',
      destination: 'Destination',
      gate: 'Gate',
      stop: 'Stop',
    },
    see: 'What you see',
    hood: 'Under the hood',
    viewLabel: 'View on',
    views: { web: 'Web', mobile: 'Mobile' },
    pieces: [
      {
        id: 'planes',
        name: 'Plans and itinerary',
        gate: 'Google Maps',
        see: [
          'A plan is a trip or a get-together with dates, a destination and members. The itinerary goes day by day, with activities, restaurants, stays and transport; a hotel for several nights shows up on every day it covers, and anything without a time does not get one made up.',
          'Between two consecutive activities you get the leg, with the mode, the time and the distance, and each day has its map with numbered stops. Everything can also be checked in a year, month, week and day calendar.',
        ],
        hood: [
          'Google Maps routes are computed once and stored',
          'Creating a plan is a three-step wizard that warns you if a similar plan already exists on those dates',
          'The home screen sums up what is happening and what each person still has to decide',
        ],
        shots: {
          web: {
            src: '/projects/frimee/plan-web.webp',
            width: 976,
            height: 900,
            alt: 'Itinerary of the Lisbon getaway: the day’s activities with times, the travel between them and the route on the map',
          },
          mobile: {
            src: '/projects/frimee/movil-plan.webp',
            width: 350,
            height: 720,
            alt: 'Itinerary of the Lisbon getaway on a phone: the flight and the hotel check-in of the first day, with the travel between them',
          },
        },
      },
      {
        id: 'gastos',
        name: 'Expenses and payments',
        gate: 'Receipt reading',
        see: [
          'Each expense records who paid and how it is split, which can be equally, by percentages, by amounts or following the lines of the receipt. Debts are simplified so there are as few payments as possible, payments can be partial and the person who gets paid confirms them.',
          'Each plan can have a budget and each person a limit of their own. “My expenses” gathers what you owe and are owed across all your trips, with reminders so nobody has to chase anyone.',
        ],
        hood: [
          'Receipts are read with the camera so you do not type the amount',
          'The plan summary can be exported to PDF',
        ],
        shots: {
          web: {
            src: '/projects/frimee/web-gastos.webp',
            width: 1240,
            height: 600,
            alt: '“My expenses” on the guest account: what you are owed, what you owe and the payments still to settle across two plans',
          },
          mobile: {
            src: '/projects/frimee/movil-gastos.webp',
            width: 350,
            height: 625,
            alt: '“My expenses” on a phone: what you are owed, what you owe and the pending payment to Sara',
          },
        },
      },
      {
        id: 'album',
        name: 'Album and route',
        gate: 'MapLibre',
        see: [
          'Photos and videos place themselves in the activity or leg where they were taken. Whatever cannot be placed with confidence stays in “Unsorted”, and each photo shows whether it was placed automatically or by hand.',
          'With that, the album becomes a route on the map, day by day, with each photo at the point of the trip where it was taken.',
        ],
        hood: [
          'The time comes from the photo’s metadata and, if missing, from other file data',
          '41 automated tests on the time, the placement and the grouping',
          'The map uses MapLibre and videos can reach 100 MB',
        ],
        shots: {
          web: {
            src: '/projects/frimee/web-album.webp',
            width: 1440,
            height: 900,
            alt: 'Album of the trip to Rome: the route of the trip drawn on the map, with the title, the days and the photos',
          },
          mobile: {
            src: '/projects/frimee/movil-album.webp',
            width: 350,
            height: 760,
            alt: 'Album of the trip to Rome on a phone: the route on the map with the title and the trip details',
          },
        },
      },
      {
        id: 'chat',
        name: 'Trip chat',
        gate: 'Realtime',
        see: [
          'The chat is closer to a travel journal than to a list of bubbles, because days appear as chapters and important decisions are marked as milestones you can scrub through with a side ruler.',
          'Besides text, you can send photos, videos, documents, voice notes and locations. When a poll ends in a tie, it reopens for whoever had not voted or the winner is drawn at random. And each chat keeps a panel with the photos, links, places and decisions.',
        ],
        hood: [
          'Messages arrive in real time with Supabase Realtime',
          'A process marks with a diamond the messages that look like a plan, a place or an expense, to turn them into an activity with one tap',
          'From a chat with no plan you can create one and take the conversation with you',
        ],
        shots: {
          web: {
            src: '/projects/frimee/chat-web.webp',
            width: 960,
            height: 540,
            alt: 'The plan’s chat on desktop: the group’s conversation with a quoted reply and the side ruler to scrub through it',
          },
          mobile: {
            src: '/projects/frimee/chat-movil.webp',
            width: 360,
            height: 800,
            alt: 'The plan’s chat on a phone: day 1 as a chapter, a reaction and the side ruler to scrub through the conversation',
          },
        },
      },
      {
        id: 'asistente',
        name: '@frimee',
        gate: 'Claude Haiku',
        see: [
          'An assistant you mention in any plan chat. It answers questions about the trip, recommends places and proposes changes, such as adding an activity, logging an expense or opening a poll.',
          'The assistant never changes anything on its own, it is the group that accepts or dismisses each proposal.',
        ],
        hood: [
          'It runs on Claude Haiku, called from a Supabase function',
          'It has a rate limit and a daily quota, per person and for the whole service',
        ],
        shots: {
          web: {
            src: '/projects/frimee/asistente-web.webp',
            width: 960,
            height: 540,
            alt: 'Lisbon plan chat: the assistant suggests four places for fado dinner and a poll the group can create or dismiss',
          },
          mobile: {
            src: '/projects/frimee/movil-asistente.webp',
            width: 350,
            height: 800,
            alt: 'The assistant’s reply in the chat on a phone: four places for fado dinner and the poll proposal',
          },
        },
      },
      {
        id: 'llamadas',
        name: 'Calls',
        gate: 'LiveKit',
        see: [
          'One-to-one and group voice and video calls, with screen sharing on desktop.',
          'On Android they ring like a real call, with a full-screen alert even when the app is closed, their own ringtone and a notification while the call lasts.',
        ],
        hood: [
          'They run on LiveKit, and `/api/livekit/token` only hands the token to people who are in the chat',
          'I wrote my own Capacitor plugins for the native parts',
        ],
        shots: {
          web: null,
          mobile: null,
        },
      },
      {
        id: 'cartera',
        name: 'Wallet and flights',
        gate: 'Vault + zxing',
        see: [
          'Tickets and passes with paper and inks that look like the real thing, grouped by plan and split into upcoming and used. When you upload the photo or the PDF, the type, dates, route, booking reference, seat and holder fill themselves in.',
          'If you allow it, your friends see the flight you are on in your chat, with the route and how far along it is, but never the booking reference, the seat or the holder.',
        ],
        hood: [
          'Read by an OpenAI vision model that does not store the requests',
          'QR, Aztec and PDF417 codes are read on the device itself with zxing-wasm',
          'The code is stored encrypted in Supabase Vault; the files, privately and behind links that expire after five minutes',
          'On Android, while you show it, the screen goes to full brightness and cannot be captured',
        ],
        shots: {
          web: {
            src: '/projects/frimee/web-cartera.webp',
            width: 1240,
            height: 690,
            alt: 'Wallet on the guest account: an upcoming entry ticket and flight, with the paper ticket and its booking reference',
          },
          mobile: {
            src: '/projects/frimee/movil-cartera.webp',
            width: 350,
            height: 594,
            alt: 'Wallet on a phone: the fado night entry ticket with its booking reference and the plan’s tickets',
          },
        },
      },
      {
        id: 'pasaporte',
        name: 'Passport',
        gate: 'PostGIS',
        see: [
          'A booklet with a page per year. Each finished trip leaves a stamp per country, and there are milestone stamps: the first trip, the tenth, twenty-fifth or fiftieth country, going back to a country or a route through three countries or more.',
          'Stamps arrive the day after the trip ends, with a notification. The passport can be shown to everyone, only to friends or to nobody.',
        ],
        hood: [
          'Each stop’s country is decided with our own borders in PostGIS',
          'Google’s geocoder only steps in when a place has no coordinates',
          'Stamps are created by a scheduled job in the database',
        ],
        shots: {
          web: {
            src: '/projects/frimee/web-pasaporte.webp',
            width: 1010,
            height: 690,
            alt: 'Passport open on desktop: the 2026 page with the stamps for Rome, the Vatican, Italy and the first trip',
          },
          mobile: {
            src: '/projects/frimee/movil-pasaporte.webp',
            width: 350,
            height: 770,
            alt: 'Passport on a phone: the 2026 page with the stamps for Rome, the Vatican, Italy and the first trip',
          },
        },
      },
    ],
    extraLabel: 'Also',
    extra:
      'There are also invitations with a short code or a QR, with a limit on attempts per hour, and you can block other people. If someone deletes their account, their data is anonymised so it leaves no holes in other people’s plans.',
    howTitle: 'How it works',
    howNote: 'Next.js 16 · Supabase · Capacitor 8',
    architecture: {
      caption: 'Which part talks to which service · three paths',
      clients: 'Clients',
      web: 'Web',
      browser: 'browser',
      app: 'Android app',
      appNote: 'Capacitor · same code',
      onDevice: 'On the device: ticket codes read with zxing-wasm',
      direct: 'A · Direct',
      directNote: 'with public keys, because security lives in the database',
      server: 'B · Through /api',
      serverNote: 'only what needs a secret',
      background: 'C · In the background',
      backgroundNote: 'Supabase functions and scheduled jobs that run on their own',
      directBoxes: [
        { name: 'Supabase', note: 'data · auth · realtime', strong: true },
        { name: 'Firebase', note: 'files · push', strong: false },
        { name: 'LiveKit', note: 'call room', strong: false },
        { name: 'Google Maps', note: 'maps · places', strong: false },
        { name: 'MapLibre', note: 'album map', strong: false },
      ],
      serverBoxes: [
        { name: 'LiveKit token', note: 'livekit/token', strong: true },
        { name: 'Pass reading', note: 'OpenAI vision', strong: true },
        { name: 'Routes', note: 'Google · server key', strong: true },
        { name: 'Firebase tokens', note: 'signed on the server', strong: true },
        { name: 'Delete account', note: 'service key', strong: true },
      ],
      backgroundBoxes: [
        { name: '@frimee', note: 'Claude Haiku', strong: false },
        { name: 'Push alerts', note: 'Cloud Messaging', strong: false },
        { name: 'Stamps', note: 'passport', strong: false },
        { name: 'Guests', note: 'cleanup after 7 days', strong: false },
        { name: 'Tickets', note: 'moved to used', strong: false },
      ],
      sentry: 'errors on the client, the server and the edge',
      hosting: 'deploys on every merge to main, with the frimee.es domain at IONOS',
    },
    principles: [
      {
        name: 'The web and the app come from the same project',
        text: 'I only maintain one project, and the `BUILD_TARGET` variable decides what gets built. It can be the web with its API, the static export that Capacitor puts inside the Android or iOS app, or a Docker image.',
      },
      {
        name: 'How the data is protected',
        text: 'Knowing a route should not give anyone access to anything, so the protection sits in the database itself, with policies that decide row by row what each person can see. Some functions need to bypass those policies, which is why they check who is calling before doing anything else.',
      },
      {
        name: 'What happens on the server',
        text: 'The assistant, the alerts, the passport stamps and the cleanups run in Supabase functions and in jobs inside the database, so they do not depend on anyone having the app open at that moment.',
      },
    ],
    workTitle: 'How it was built',
    workNote: 'Figures linked to the repo',
    stats: [
      {
        value: '126',
        label: 'pull requests merged into main',
        note: 'main history',
        href: 'https://github.com/FrimeeApp/Frimee/commits/main',
      },
      {
        value: '49',
        label: 'automated tests of the pure logic',
        note: 'fremee/tests',
        href: 'https://github.com/FrimeeApp/Frimee/tree/main/fremee/tests',
      },
      {
        value: '2',
        label: 'Supabase projects: staging and production',
        note: 'every migration goes through both',
        href: '',
      },
    ],
    work: [
      'I work in small changes, one per branch, and I do not call anything done until I have seen it with real data, on a phone and with several accounts. Screens are designed before they are coded, and every change leaves its tests behind.',
      'Anything that touches the database goes through the staging project first and then production, with a query that confirms each step. I give security the same weight as cost, which is why there is row-level security, tickets are encrypted and everything paid per use has a daily quota. And I prefer to finish a whole block before opening another.',
      'I use AI to write and review code and to speed up the design, but the technical and design decisions are mine, and I am the one who tests, reviews and deploys.',
    ],
    flowTitle: 'The order of every change',
    flow: [
      'Small branch',
      'Migration on the staging project',
      'A query that checks the step',
      'Migration in production',
      'Merge to main',
      'Vercel deploys',
    ],
    flowNote:
      'Database first, code second, because merging to main already deploys. What cannot be tested with code is checked by hand on a board of several hundred checks, locally and in production, starting with what needs a real account, a phone or a notification.',
    story: 'Story',
    stories: [
      {
        tag: 'security · Nov 2026',
        title: 'Reviewing the database table by table',
        text: [
          'In November I went through every policy and function. I found functions anyone could call without a session and Firebase rules that allowed listing and downloading files. I closed them, and since then Firebase only accepts tokens the server signs from the Supabase session.',
          'That is why the schema, policies and functions live in a private repository, since they describe in detail what is there and how it is protected.',
        ],
        code: false,
      },
      {
        tag: 'authentication',
        title: 'The session did not reach the server from the mobile app',
        text: [
          'On the web, the `/api` routes read the session from the cookie. But the app is a static export inside a WebView: the Supabase client keeps the session in localStorage and requests do not carry that cookie, so everything that went through the server returned 401 from the phone.',
          'I fixed it by having the clients send the access token in the `Authorization: Bearer` header, and each route validates it against Supabase. On the web the cookie still works as before.',
        ],
        code: true,
      },
      {
        tag: 'costs',
        title: 'What costs money every time it is used',
        text: [
          'The assistant, ticket reading, routes and calls are paid per use. The routes that call them have a rate limit and a daily quota per person and for the service as a whole, smaller for guests, and route legs are computed once and stored instead of being recalculated every time someone opens a screen.',
        ],
        code: false,
      },
    ],
    codeNote:
      'The highlighted line validates the token by asking Supabase instead of decoding it locally, so an expired or revoked token does not get through.',
    statusTitle: 'What it does not do yet',
    statusNote: 'Work in progress',
    todayTitle: 'Limits today',
    today: [
      'It is not in any store yet. On Android it installs from a test APK, and the iOS version is ready but not published.',
      'Friends’ flights do not yet alert about delays, cancellations, take-offs or landings.',
      'Activities assume the whole group is going; they do not have their own participants yet.',
      'The social side, with the feed, likes, comments and followers, is written but closed for now. A social network has to meet certain security conditions, so I have parked it while I polish the most important parts of the app.',
      'Google Calendar sync is disabled, because Google requires the app to be verified before it can use the calendar permission, and until then it cannot be opened to everyone.',
    ],
    nextTitle: 'What comes next',
    next: [
      'Flights with delays, cancellations and alerts when a friend takes off or lands.',
      'Proposals to the group that get sealed into the plan when most accept them.',
      'Searching places with Google Places from the chat itself.',
      'Participants per activity.',
      'Publishing the Android app as a stable release.',
      'An optional task board for each plan. Groups that want to get organised will be able to switch on cards that drag between columns, with everything to sort out before the trip and each task assigned to one or more members. When it is switched on, the app itself could suggest the starting tasks, such as booking the stay or settling the transport.',
    ],
    costTitle: 'What opening it to anyone would cost',
    cost: [
      'Right now Frimee is free to use. The catch is that some things cost me money every time someone uses them, like asking the assistant something, reading a ticket, working out a route or making a call, so I have put a daily limit on them to avoid a nasty surprise on the bill. Flight status will be the same.',
      'If I opened it to the public it would need subscriptions. Planning the trip, chatting, tracking expenses and saving tickets by hand would stay free, and the payment would be for using more of what costs me money. There would be a plan for one person, which works everywhere, and one for a trip, paid by one member and used by the whole group.',
    ],
    plans: [
      {
        name: 'Free',
        price: '€0',
        text: 'All the basics and a little of what costs money, to try it.',
      },
      {
        name: 'Individual',
        price: '≈ €5 a month',
        text: 'More assistant, more tickets read automatically and flight alerts.',
      },
      {
        name: 'Individual plus',
        price: '≈ €10 a month',
        text: 'The same with much higher limits.',
      },
      {
        name: 'Group',
        price: '≈ €13 a month',
        text: 'One trip of up to about 8 people, with a shared quota.',
      },
      { name: 'Large group', price: '≈ €20 a month', text: 'One trip of up to about 20 people.' },
    ],
    costNote:
      'Take these prices as a rough guide, because I am not selling anything. To get to them I worked out that keeping the app open would cost me a fixed €100 to €150 a month, added what each external service charges for its use, and allowed for 21% VAT and the 15% or so that the app stores keep. I also assumed that one person in 25 would pay. I have not measured real usage yet, so the figures could change quite a lot.',
    other: 'Next',
  },
  build: {
    toc: 'Case contents',
    status: 'Status',
    lastDeploy: 'Last deploy',
    runs: 'See its runs on GitHub Actions',
    facts: [
      { label: 'Hosting', value: 'Azure Storage and Cloudflare' },
      { label: 'Region', value: 'Spain Central' },
      { label: 'Team', value: 'Solo project' },
      { label: 'Stack', value: 'Vue 3 · Vite · Terraform · GitHub Actions · Python' },
    ],
    repo: 'View the repository',
    other: 'Other project',
    lead: 'This is a static site. It is built with Vue 3 and Vite, served from Azure Storage and has Cloudflare in front for the domain and HTTPS. The Azure side is described in Terraform, GitHub Actions deploys it without storing any Azure credential and a Python script checks it once a day. [The code is on GitHub.](https://github.com/cayeyemito/portfolio)',
    architecture: 'Architecture',
    pipeline: 'Pipeline',
    pipelineText:
      'There are three GitHub Actions workflows, and the name of each one links to its real runs, so the ticks can be checked. They sign in to Azure with OIDC: on every run, Entra ID swaps the GitHub token for temporary access, and only when it comes from this repository and the branch or pull request it expects. The only stored secret is the Cloudflare token, which can do nothing but publish the Worker.',
    workflows: [
      {
        file: 'ci.yml',
        trigger: 'on every pull request',
        steps: [
          { name: 'npm ci' },
          { name: 'lint', detail: 'oxlint, ESLint and Prettier' },
          { name: 'tests', detail: 'Vitest, the Worker included' },
          { name: 'build' },
          { name: 'pytest · shellcheck', detail: 'operations script' },
          { name: 'terraform fmt · validate · plan', detail: 'plan posted on the PR' },
        ],
      },
      {
        file: 'deploy.yml',
        trigger: 'on every push to main',
        steps: [
          { name: 'tests', detail: 'Vitest' },
          { name: 'build' },
          { name: 'azure/login', detail: 'OIDC with Entra ID, no secrets' },
          { name: 'azcopy copy · sync', detail: 'long cache for assets, short for HTML' },
          { name: 'smoke test', detail: 'the site answers 200' },
          { name: 'wrangler deploy', detail: 'Cloudflare Worker' },
        ],
      },
      {
        file: 'health.yml',
        trigger: 'once a day',
        steps: [
          { name: 'site_health.py', detail: 'HTTP, TLS, files and logs with KQL' },
          { name: 'publish /status', detail: 'report.html and report.json' },
        ],
      },
    ],
    iacTitle: 'Infrastructure as code',
    iacText:
      'The Azure side lives in `infra/azure/`, and the Terraform state is kept in a versioned storage account. Only three things were done by hand: that account, which has to exist before Terraform can start, the overall budget of the subscription and the Cloudflare setup.',
    iacItems: [
      'A storage account with the static website, which serves the `index.html` of every folder and `404.html` when a path does not exist. It only accepts HTTPS with TLS 1.2 and has no access keys, so everything that gets in does so with an identity.',
      'Two Entra ID identities with *federated credentials* for GitHub. The deploy one can only write to that account, and the one used by the pull request plan can only read.',
      'Access logs, kept in Log Analytics for 30 days with a daily cap so the cost cannot run away.',
      'A budget that warns at 50 % and 100 %, and also when the forecast for the month goes over the limit.',
    ],
    domainTitle: 'Domain and security',
    domainText:
      'Cloudflare sits in front of Azure, on the free plan, and handles the DNS of `cayeyeste.com` and the certificate. Between the two there is a Worker (`infra/cloudflare/worker.js`) that receives every visit and asks Azure for the page.',
    domainItems: [
      'It adds the security headers, including HSTS and the ones that stop the site being framed inside another page, and drops the ones that give Azure away.',
      'It only accepts read requests, and sends `www` and any other alias to the main domain.',
      'It has its own tests, which run on every pull request, and the pipeline publishes it with every change to main.',
    ],
    problemsTitle: 'Problems I ran into',
    problems: [
      {
        title: 'HTTPS on my own domain',
        text: 'Azure Storage accepts a custom domain, but it gives it no HTTPS unless you pay for Front Door. I solved it by letting Cloudflare handle the certificate and writing the Worker, which asks Azure for the pages under their original name because the free Cloudflare plan cannot change the Host header.',
      },
      {
        title: 'File caching',
        text: 'I wanted hashed files to be cached for a year and the HTML to be checked every time, but `azcopy sync` has no way to set the cache. The deployment now copies first with `azcopy copy`, which does, and then uses `sync` only to delete what no longer exists.',
      },
      {
        title: 'The repository name was not enough',
        text: 'For Entra ID to accept the GitHub token, the credential has to match exactly the identifier GitHub sends, and that includes more than the repository name, since it also carries a fixed number for the user and another for the repository. The upside is that nobody can impersonate it by creating another one with the same name.',
      },
    ],
    opsTitle: 'Operations',
    opsText:
      'Once a day, a scheduled workflow runs `ops/site_health.py`. It checks that the pages and the project links respond, how many days the certificate has left, that the account holds the files it should and which 4xx and 5xx errors have shown up in the logs, the last part with a KQL query to Log Analytics. The report is published at [/status](/status/), and if anything fails the job turns red and GitHub sends me an email. Almost all the 4xx errors in it come from bots trying WordPress paths and PHP files that do not exist here, so the check only fails on 5xx.',
    fromAwsTitle: 'From AWS to Azure',
    fromAwsText:
      'I first designed it for AWS. That version is in `infra/aws/` and passes `terraform validate`, but it was never deployed, because the AWS account verification dragged on and I ended up building it on Azure. The architecture is the same and only the pieces change:',
    fromAwsHead: ['AWS', 'Azure'],
    fromAwsRows: [
      ['Private S3', 'Storage with a static website'],
      ['CloudFront and a CloudFront Function', 'Cloudflare and a Worker'],
      ['IAM roles with OIDC', 'Entra ID with federated credentials'],
      ['CloudFront logs', 'Log Analytics'],
      ['AWS Budgets', 'Azure budgets'],
    ],
    notCoveredTitle: 'What it does not cover',
    notHaveTitle: 'What it does not have',
    notHave: [
      'Kubernetes, which would make no sense for a static site.',
      'Real high availability, since everything is in a single subscription and a single region.',
      'A staging environment, so each pull request is reviewed with the build and the Terraform plan.',
    ],
    wouldDoTitle: 'What I would do in production',
    wouldDo: [
      'Split the environments into separate subscriptions.',
      'Bring Cloudflare into Terraform too, since today it is set up in its dashboard.',
      'Run `terraform apply` from the pipeline, with manual approval, instead of locally.',
      'Add Azure Monitor alerts on 5xx errors instead of relying on the GitHub email.',
    ],
  },
}
