// Fest-wide facts and the 14 competitions in 9 categories, from the BitFest 4.0 sponsorship proposal
// (final, Dept. of CSE, KUET, November 2026): dates, formats, team sizes, fees, prize money and the
// organizing clubs. Venues are not in it ("final clock times and venues are published with each
// event's rulebook"). Prize money is kept here but hidden on the site (SHOW_PRIZES).

export const fest = {
  name: "BitFest",
  /** The edition, shown after the name: "BitFest 4.0". The dates carry the year. */
  year: "4.0",
  edition: "4th KUET CSE Innovation Festival 2027",
  kicker: "4th KUET CSE Innovation Festival 2027",
  motto: "AI for Humanity, Society, and Sustainable Development",
  blurb: "14 competitions in 9 categories: artificial intelligence, innovation, programming, research, cybersecurity, entrepreneurship, robotics, AI and ICT olympiads and esports gaming. Online rounds in January, then two days of finals on the KUET campus, Khulna.",
  dates: "5–6 February 2027",
  venue: "KUET campus, Khulna",
  /** The total shown on the hero chip: the updated proposal (December 2026) totals BDT 8,25,000
      across the 14 competitions and headlines it as 800K+. */
  prizePool: "800K",
  email: "csefest@kuet.ac.bd",
  facebook: "https://www.facebook.com/BitFestCSE",
  /** Where the home page reads its live counts: a public URL that returns
      {"participants": 833, "universities": 103}. Totals only, never personal data, and it must allow
      other sites to read it (CORS). While it is empty the page shows sampleCounts. */
  countsUrl: "",
  /** Sample figures shown until countsUrl is set: they show how the counts will move once registration
      feeds them. They are not real registrations: set countsUrl before launch. */
  sampleCounts: { participants: 367, universities: 42 },
};

/** Social preview card for a page (public/og). Served from the Vercel site for now: KUET's server
    (csefest.kuet.ac.bd) still has the old cards until it pulls the cpanel branch. Switch back to a
    relative "/og/..." path once it does. `v` makes WhatsApp and Facebook fetch the new image instead
    of a cached old one; raise it whenever the cards are redrawn. */
export const ogImage = (name: string) => `https://bitfest2027.vercel.app/og/${name}.jpg?v=6`;

/** An event's banner (public/banners): 960px wide, and 1600px for large screens. Browsers keep these
    for a week, so raise `v` whenever the banners are redrawn. */
const bannerVersion = "?v=2";
export const banner = (slug: string) => ({
  src: `/banners/${slug}-md.webp${bannerVersion}`,
  srcSet: `/banners/${slug}-md.webp${bannerVersion} 960w, /banners/${slug}.webp${bannerVersion} 1600w`,
});

export type FestEvent = {
  slug: string;
  name: string;
  /** Short form for tight spaces (chips, LED board). */
  short: string;
  /** Readable short name, for the home page's chip. */
  label: string;
  kind: string;
  line: string;
  /** The onsite day: Friday 5 or Saturday 6 February 2027 (IUPC's mock contest is on the 5th), or
      "Online" for the two online-only AI competitions (entries due 25 January). */
  day: string;
  venue: string;
  pool: string;
  /** The KUET club (or the CSEFest team) that runs it, named as in the proposal. */
  club: string;
  team: string;
  fee: string;
  onsite: string;
  href: string;
};

// Names that need shortening on the chip; the rest are short already.
const LABEL: Record<string, string> = {
  "ai-solutions": "AI-Driven Solutions", "imagine-ai": "Imagine with AI", iupc: "IUPC", "3mt": "Three-Minute Thesis", ctf: "Capture the Flag",
  "it-case": "Business Case", lfr: "Line-Following Robot", "inter-college-ai-ict-olympiad": "College Olympiad", "inter-school-ai-ict-olympiad": "School Olympiad", gaming: "Gaming",
};
// Every contest has its own page at /events/<slug>.
const E = (e: Omit<FestEvent, "venue" | "href" | "label"> & { href?: string }): FestEvent => ({ venue: "KUET campus", href: `/events/${e.slug}`, label: LABEL[e.slug] ?? e.name, ...e });

// In the final proposal's order: 1 Artificial intelligence, 2 Innovation, 3 Programming, 4 Research,
// 5 Cybersecurity, 6 Entrepreneurship, 7 Robotics, 8 AI & ICT Olympiad, 9 Esports gaming. `onsite` is the capacity.
export const events: FestEvent[] = [
  E({ slug: "ai-solutions", name: "AI-Driven Solutions for Bangladesh’s Needs", short: "AI SOLUTIONS", kind: "Artificial intelligence", line: "Propose a practical AI solution to a real problem in Bangladesh, as a poster", day: "Online", pool: "20K", club: "IEEE Computer Society KUET Student Branch Chapter", team: "1", fee: "BDT 500 per person", onsite: "Open" }),
  E({ slug: "ai-hackathon", name: "AI Hackathon", short: "AI HACK", kind: "Artificial intelligence", line: "Build a working AI solution in a day", day: "5 Feb", pool: "100K", club: "Bit2Byte (Software Research & Development Community of KUET)", team: "3", fee: "Free prelim · BDT 2,500 onsite", onsite: "40 teams" }),
  E({ slug: "imagine-ai", name: "Imagine the Future with AI", short: "IMAGINE AI", kind: "Artificial intelligence", line: "Write about how AI could change life, society and the world", day: "Online", pool: "10K", club: "CSEFest team", team: "1", fee: "BDT 500 per person", onsite: "Open" }),
  E({ slug: "project-showcase", name: "Project Showcase", short: "SHOWCASE", kind: "Innovation", line: "Exhibit working projects and prototypes", day: "5 Feb", pool: "50K", club: "Bit2Byte (Software Research & Development Community of KUET)", team: "Up to 3", fee: "BDT 1,500", onsite: "35 teams" }),
  E({ slug: "iupc", name: "Inter-University Programming Contest (IUPC)", short: "IUPC", kind: "Programming", line: "University teams solve algorithmic problems under ICPC rules", day: "6 Feb", pool: "170K", club: "Special Group Interested in Programming Contest (SGIPC)", team: "3 + coach", fee: "BDT 5,500", onsite: "140 teams" }),
  E({ slug: "3mt", name: "Three-Minute Thesis (3MT)", short: "3MT", kind: "Research", line: "Your research in three minutes, for a non-specialist audience", day: "6 Feb", pool: "40K", club: "Machine Intelligence and Data Science Community (KMiNDS)", team: "Up to 2", fee: "BDT 1,000", onsite: "30 teams" }),
  E({ slug: "datathon", name: "Datathon", short: "DATATHON", kind: "Research", line: "Real datasets, an online preliminary, then the final", day: "6 Feb", pool: "100K", club: "Machine Intelligence and Data Science Community (KMiNDS)", team: "3", fee: "BDT 1,000, paid at the preliminary", onsite: "30 teams" }),
  E({ slug: "ctf", name: "Capture the Flag (CTF)", short: "CTF", kind: "Cybersecurity", line: "Security challenges on a live scoreboard", day: "6 Feb", pool: "75K", club: "KUET Cyber Security Club (KCSC)", team: "4", fee: "Free prelim · BDT 1,000 onsite", onsite: "40 teams" }),
  E({ slug: "it-case", name: "Tech Business Case Competition", short: "BUSINESS CASE", kind: "Entrepreneurship", line: "Analyse a technology business case, then defend your strategy", day: "6 Feb", pool: "100K", club: "CSEFest team", team: "3", fee: "BDT 1,000", onsite: "10 teams" }),
  E({ slug: "lfr", name: "Line-Following Robot Competition (LFR)", short: "LFR", kind: "Robotics", line: "Autonomous robots race a predefined track", day: "5 Feb", pool: "45K", club: "Hardware Acceleration Club of KUET (HACK)", team: "3", fee: "BDT 2,000", onsite: "30 teams" }),
  E({ slug: "soccer-bot", name: "Soccer Bot", short: "SOCCER BOT", kind: "Robotics", line: "Robot soccer, groups then knockouts", day: "5 Feb", pool: "45K", club: "Hardware Acceleration Club of KUET (HACK)", team: "4", fee: "BDT 2,000", onsite: "30 teams" }),
  E({ slug: "inter-college-ai-ict-olympiad", name: "Inter-College AI & ICT Olympiad", short: "COLLEGE OLYMPIAD", kind: "AI & ICT Olympiad", line: "For college students: AI, ICT, computing and logical problem-solving", day: "5 Feb", pool: "15K", club: "IEEE Computer Society KUET Student Branch Chapter", team: "1", fee: "BDT 350 per person", onsite: "100 students" }),
  E({ slug: "inter-school-ai-ict-olympiad", name: "Inter-School AI & ICT Olympiad", short: "SCHOOL OLYMPIAD", kind: "AI & ICT Olympiad", line: "For school students: AI, ICT, computing and logical problem-solving", day: "5 Feb", pool: "15K", club: "IEEE Computer Society KUET Student Branch Chapter", team: "1", fee: "BDT 350 per person", onsite: "100 students" }),
  E({ slug: "gaming", name: "Gaming Tournament (Valorant, FIFA, NFS)", short: "GAMING", kind: "Esports Gaming", line: "Group stages and finals in Valorant, FIFA and NFS", day: "5 Feb", pool: "40K", club: "CSEFest team", team: "1–5", fee: "Valorant BDT 1,500 per team · FIFA BDT 400 · NFS BDT 300 per person", onsite: "80 entries" }),
];

/** The two online-only AI competitions (entries due 25 January, winners at the closing ceremony). */
export const isOnline = (e: FestEvent) => e.day === "Online";

export const pad2 = (n: number) => String(n).padStart(2, "0");

/** Every contest now has its own page; the 2025 pages stay mapped for any contest set back to "#". */
const OLD: Record<string, string> = { iupc: "iupc", "ai-hackathon": "hackathon", lfr: "lfr", "project-showcase": "project-showcase", gaming: "gaming", "it-case": "it-case" };
export const oldSite = (slug: string) => (OLD[slug] ? `https://bitfest2025.netlify.app/${OLD[slug]}` : "/");
/** Contest pages are not public yet: contest names keep their hover but do not link anywhere. Set to
    true when the pages are ready and every contest name links to its page again. */
export const CONTEST_PAGES_LIVE = true;
/** Prize money is hidden everywhere on the site for now (the hero's pool line, prize rows on the
    contest cards, each contest page's prize section, descriptions and FAQ answers). Set to true to
    bring it all back; PRIZES_ANNOUNCED then decides whether each contest's own figure shows or "??". */
export const SHOW_PRIZES = false;
/** Each contest's prize money is not announced yet: those amounts show as "??". */
export const PRIZES_ANNOUNCED = false;
/** A contest's prize amount ready to show ("175K"), or "??" until those are announced. */
export const money = (amount: string) => (PRIZES_ANNOUNCED ? amount : "??");
/** The fest in one line, for search results and link previews. */
export const festDescription = `14 competitions in 9 categories: artificial intelligence, innovation, programming, research, cybersecurity, entrepreneurship, robotics, AI and ICT olympiads and esports gaming. ${fest.dates} at KUET, Khulna.${SHOW_PRIZES ? ` ${fest.prizePool} BDT in prizes.` : ""}`;

export const eventHref = (e: FestEvent) => (e.href !== "#" ? e.href : oldSite(e.slug));
/** The 9 categories, in the proposal's order, each with its contests (also in order). Category names
    are headings only: they have no page of their own. */
const CATEGORY_NAME: Record<string, string> = {
  "Artificial intelligence": "Artificial Intelligence", Innovation: "Innovation", Programming: "Programming", "AI & ICT Olympiad": "AI & ICT Olympiad", Research: "Research",
  Cybersecurity: "Cybersecurity", Entrepreneurship: "Entrepreneurship", Robotics: "Robotics", "Esports Gaming": "Esports Gaming",
};
export const categories: { name: string; events: FestEvent[] }[] = [...new Set(events.map((e) => e.kind))].map((kind) => ({
  name: CATEGORY_NAME[kind] ?? kind,
  events: events.filter((e) => e.kind === kind),
}));

/** A category's place in the address: /events#robotics. */
export const categoryId = (name: string) => name.toLowerCase().replace(/[^a-z]+/g, "-");

export const isExternal = (e: FestEvent) => e.href === "#" && Boolean(OLD[e.slug]);

// The roadmap: registration 7 Dec 2026 – 19 Jan 2027, online rounds 20–29 Jan (online-only entries due
// 25 Jan), finalists on 31 Jan, onsite finals on Fri 5 and Sat 6 Feb. Dates are day offsets from
// 7 Dec 2026 (43 = 19 Jan, 49 = 25 Jan, 60 = 5 Feb, 61 = 6 Feb).
export type Milestone = { kind: "window" | "deadline" | "round" | "shortlist" | "final"; from: number; to?: number; label: string; open?: boolean };
export const SCHEDULE_START = new Date(2026, 11, 7);
export const SCHEDULE_DAYS = 62;
const REG: Milestone = { kind: "window", from: 0, to: 43, label: "Registration" };
export const schedule: Record<string, Milestone[]> = {
  "ai-solutions": [
    REG,
    { kind: "deadline", from: 49, label: "Posters due online" },
    { kind: "final", from: 61, label: "Winners announced at the closing ceremony" },
  ],
  "ai-hackathon": [
    REG,
    { kind: "round", from: 44, to: 53, label: "Online preliminary, free to enter" },
    { kind: "shortlist", from: 55, label: "Top 40 announced" },
    { kind: "final", from: 60, label: "Onsite final, 10 am – 7 pm" },
  ],
  "imagine-ai": [
    REG,
    { kind: "deadline", from: 49, label: "Entries due online" },
    { kind: "final", from: 61, label: "Winners announced at the closing ceremony" },
  ],
  "project-showcase": [REG, { kind: "final", from: 60, label: "Exhibition and judging, 10 am – 5 pm" }],
  iupc: [REG, { kind: "final", from: 60, to: 61, label: "Mock contest Fri 3 pm, main contest Sat (5 hours)" }],
  "inter-college-ai-ict-olympiad": [REG, { kind: "final", from: 60, label: "Olympiad, 10 am – 12 pm" }],
  "inter-school-ai-ict-olympiad": [REG, { kind: "final", from: 60, label: "Olympiad, 10 am – 12 pm" }],
  "3mt": [REG, { kind: "final", from: 61, label: "Presentations, 10 am – 3 pm" }],
  datathon: [
    REG,
    { kind: "round", from: 44, to: 53, label: "Online preliminary on a leaderboard" },
    { kind: "shortlist", from: 55, label: "Top 30 announced" },
    { kind: "final", from: 61, label: "Onsite final, 9 am – 3 pm" },
  ],
  ctf: [
    REG,
    { kind: "round", from: 44, to: 53, label: "Online preliminary, free to enter" },
    { kind: "shortlist", from: 55, label: "Top 40 announced" },
    { kind: "final", from: 61, label: "Onsite final on a live scoreboard, 10 am – 3 pm" },
  ],
  "it-case": [
    REG,
    { kind: "round", from: 44, to: 53, label: "Written online round" },
    { kind: "shortlist", from: 55, label: "Top 10 announced" },
    { kind: "final", from: 61, label: "Case final before the jury, 10 am – 3 pm" },
  ],
  lfr: [REG, { kind: "final", from: 60, label: "Timed runs and knockout, 10 am – 5 pm" }],
  "soccer-bot": [REG, { kind: "final", from: 60, label: "Group matches and knockout, 10 am – 5 pm" }],
  gaming: [REG, { kind: "final", from: 60, label: "Group stages and finals, 10 am – 5 pm" }],
};

// "5 Feb" for a day offset. Formatted by hand and cached: the schedule asks for these labels hundreds of
// times while the home page starts up, and toLocaleDateString is slow on budget devices.
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const dayLabels = new Map<number, string>();
export const dayLabel = (d: number) => {
  let label = dayLabels.get(d);
  if (label === undefined) {
    const t = new Date(SCHEDULE_START);
    t.setDate(t.getDate() + d);
    label = `${t.getDate()} ${MONTHS[t.getMonth()]}`;
    dayLabels.set(d, label);
  }
  return label;
};

// Prize money in thousands of BDT. The proposal gives each contest's total only; the split between
// places comes with each rulebook, so `top` stays empty.
export const prizes: Record<string, { top: [number, number, number] | null; extra?: string; total: number | null }> = Object.fromEntries(
  events.map((e) => [e.slug, { top: null, total: parseInt(e.pool, 10) }]),
);

// BitFest 4.0's sponsors, in the organizers' order; logos in public/sponsors (from each sponsor's own site,
// or supplied). `dark`: the logo has white lettering, so it sits on a dark tile. A sponsor with no logo file yet
// shows its name in type.
export const currentSponsors: { name: string; logo?: string; w?: number; h?: number; href?: string; dark?: boolean }[] = [
  { name: "The Black Onion", logo: "/sponsors/the-black-onion.webp", w: 900, h: 103, href: "https://www.theblackonion.org/" },
  { name: "Phitron", logo: "/sponsors/phitron.webp", w: 800, h: 171, href: "https://phitron.io/" },
  { name: "West Zone Power Distribution Company Ltd. (WZPDCL)", logo: "/sponsors/wzpdcl.webp", w: 320, h: 320 },
  { name: "ConneQted Agents", logo: "/sponsors/conneqted-agents-ink.svg", w: 99, h: 49, href: "https://conneqtedagents.ai/" },
  { name: "Teletalk", logo: "/sponsors/teletalk.webp", w: 235, h: 118, href: "https://www.teletalk.com.bd/bn/" },
  { name: "Star Tech", logo: "/sponsors/star-tech.webp", w: 640, h: 282, href: "https://www.startech.com.bd/" },
  { name: "Algo Oasis", logo: "/sponsors/algo-oasis-ink.svg", w: 1560, h: 296, href: "https://algo-oasis.com/" },
];

// The clubs that run the events, with their own logos (public/clubs: from the clubs' LinkedIn pages, KMiNDS from
// its website, KCSC from a partner page; the CSEFest team uses the department's logo).
export const clubLogos: Record<string, { short: string; logo: string; w: number; h: number }> = {
  "IEEE Computer Society KUET Student Branch Chapter": { short: "IEEE CS KUET", logo: "/clubs/ieee-cs.webp", w: 179, h: 79 },
  "Bit2Byte (Software Research & Development Community of KUET)": { short: "Bit2Byte", logo: "/clubs/bit2byte.webp", w: 200, h: 200 },
  "CSEFest team": { short: "CSEFest team", logo: "/clubs/cse.webp", w: 526, h: 299 },
  "Special Group Interested in Programming Contest (SGIPC)": { short: "SGIPC", logo: "/clubs/sgipc.webp", w: 115, h: 139 },
  "Machine Intelligence and Data Science Community (KMiNDS)": { short: "KMiNDS", logo: "/clubs/kminds.webp", w: 405, h: 220 },
  "KUET Cyber Security Club (KCSC)": { short: "KCSC", logo: "/clubs/kcsc.webp", w: 159, h: 200 },
  "Hardware Acceleration Club of KUET (HACK)": { short: "HACK", logo: "/clubs/hack.webp", w: 149, h: 115 },
};
export const clubOf = (e: FestEvent) => clubLogos[e.club];

// The events with a sponsor of their own; their logos are on those events' banners (public/banners).
export const eventSponsor: Record<string, string> = { iupc: "Phitron", ctf: "The Black Onion", "ai-hackathon": "ConneQted Agents" };

// BitFest 2025's sponsors and media partner, as listed in the proposal.
export const sponsors: { name: string; note?: string }[] = [
  { name: "MIAKI" },
  { name: "Brain Station 23" },
  { name: "City Group" },
  { name: "Apsis" },
  { name: "MicroMac" },
  { name: "NRBC Bank" },
  { name: "Suffix IT" },
  { name: "MSI" },
  { name: "Jamuna TV", note: "Media partner" },
];

// The KUET clubs and societies (and the CSEFest team) that run the contests, as the proposal names them.
export const clubs = [
  { name: "Special Group Interested in Programming Contest (SGIPC)", runs: "Inter-University Programming Contest (IUPC)" },
  { name: "IEEE Computer Society KUET Student Branch Chapter", runs: "AI-Driven Solutions for Bangladesh’s Needs, Inter-College AI & ICT Olympiad, Inter-School AI & ICT Olympiad" },
  { name: "Bit2Byte (Software Research & Development Community of KUET)", runs: "AI Hackathon, Project Showcase" },
  { name: "Machine Intelligence and Data Science Community (KMiNDS)", runs: "Three-Minute Thesis (3MT), Datathon" },
  { name: "Hardware Acceleration Club of KUET (HACK)", runs: "Line-Following Robot Competition (LFR), Soccer Bot" },
  { name: "KUET Cyber Security Club (KCSC)", runs: "Capture the Flag (CTF)" },
  { name: "CSEFest team", runs: "Imagine the Future with AI, Tech Business Case Competition, Gaming Tournament (Valorant, FIFA, NFS)" },
];

// The festival's public dates, from the proposal's roadmap (sponsor-only dates left out). Registration's
// opening day is not announced on the site yet. `start`/`end` are ISO dates; `slugs` link the events concerned.
export type ImportantDate = { start?: string; end?: string; when: string; day: string; title: string; text?: string; slugs?: string[]; final?: boolean };
export const importantDates: ImportantDate[] = [
  { when: "Soon", day: "Date to be announced", title: "Registration opens" },
  { start: "2027-01-19", when: "19 Jan", day: "Tuesday", title: "Registration closes" },
  { start: "2027-01-20", end: "2027-01-29", when: "20–29 Jan", day: "Wednesday to Friday", title: "Online rounds", slugs: ["ai-hackathon", "datathon", "ctf", "it-case"] },
  { start: "2027-01-25", when: "25 Jan", day: "Monday", title: "Online entries due", slugs: ["ai-solutions", "imagine-ai"] },
  { start: "2027-01-30", when: "30 Jan", day: "Saturday", title: "Flash mob on the KUET campus" },
  { start: "2027-01-31", when: "31 Jan", day: "Sunday", title: "Onsite finalists announced", slugs: ["ai-hackathon", "datathon", "ctf", "it-case"] },
  { start: "2027-02-04", when: "4 Feb", day: "Thursday", title: "Photo exhibition set up on campus" },
  { start: "2027-02-05", end: "2027-02-06", when: "5–6 Feb", day: "Friday and Saturday", title: "BitFest 4.0 at KUET", text: "Onsite finals on both days, then the closing ceremony and CSE Night on Saturday.", final: true },
];
