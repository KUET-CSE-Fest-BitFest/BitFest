# Bitfest2027

The website for BitFest 4.0, the 4th KUET CSE Innovation Festival 2027 (5–6 February 2027, KUET campus, Khulna).

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · GSAP ScrollTrigger · Lenis

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Pages

- `/`: the home page: live counts, important dates, the event chip and its banners, announcements, BitFest 2025 photos, About preview, questions, sponsors, register.
- `/events`: every event, all together or one category at a time (`/events#robotics`), and the dates by event, with the event list down the side.
- `/announcements`: every announcement; the home page shows the first three. Add one in `lib/announcements.ts`.
- `/faq`: the general questions and each event's own (`lib/faqs.ts`, `lib/eventPages.ts`).
- `/about`: the festival, the CSE Association and clubs behind it, why come to Khulna, how to reach KUET (train, bus, air) and photo credits.
- `/contact`: the organisers, the map, event coordinators (`lib/contact.ts`), questions and social links.
- `/classic`, `/r4`, `/redesign`, `/redesign/centre`: earlier home pages, kept as backups and out of search results.
- `/events/<slug>`: one page per contest (14 in all; slugs in `lib/fest.ts`).

## Where things live

| Path | What it is |
| --- | --- |
| `lib/fest.ts` | Fest facts, the 14 contests (team size, fee, prize, club), the important dates, current sponsors (logos in `public/sponsors`) and past ones |
| `lib/khulna.ts` | The About page's Khulna photos (with their required credits), train times and campus location |
| `lib/eventPages.ts` | Each contest page's copy: about, facts, timeline, prizes, FAQ. Details not given yet read "coming soon" |
| `components/site/*` | The live site: nav, footer, home page, events section, contest page, travel guide |
| `app/site.css` | The live theme (ivory, emerald, gold), scoped to `.bf` |
| `components/home/*`, `components/redesign/*`, `components/event/*`, `components/contests/*` | The earlier dark designs, used by the backup pages |
| `app/globals.css` | Tailwind and the earlier designs' styles |
| `public/banners/*.webp` | The 14 event banners (1600 and 960 wide), drawn from the BitFest 2025 posters in the 4.0 theme; the facts over them are live text |
| `public/og/*.jpg` | Social preview cards (1200×630): `home.jpg` and one per contest slug |

## Live counts

The home page's participant and university counts come from `fest.countsUrl` in `lib/fest.ts`. Set it to a public URL
that returns `{"participants": 833, "universities": 103}` (totals only, never personal data) and sends
`Access-Control-Allow-Origin` for the site. The page reads it on load and every minute. Until it is set, the page shows `fest.sampleCounts`, sample figures (not real registrations), plus one for
each visit made in that browser: set it before launch. The prize pool is `fest.prizePool`, shown as "Coming soon" everywhere until `SHOW_PRIZES` is turned on.

Content comes from the BitFest 4.0 sponsorship proposal (Department of CSE, KUET).

## Deploy (cPanel)

The site is a static export (`output: "export"` → `out/`) hosted on the BdREN cPanel account `csefestkuet`,
live at https://csefest.kuet.ac.bd.

1. Push to `main`. The **Build for cPanel** workflow (`.github/workflows/cpanel-build.yml`) builds the site and
   commits the result to the `cpanel` branch (about 2 minutes). Never edit `cpanel` by hand.
2. In cPanel → Git Version Control → `BitFest` → Manage → Pull or Deploy: **Update from Remote**, then
   **Deploy HEAD Commit**. `.cpanel.yml` (from `deploy/cpanel.yml`) copies the build into `public_html`.

Server rules (clean URLs, 404 page, caching, compression) are in `public/.htaccess`, with longer cache times
in `public/past/.htaccess`, `public/og/.htaccess` and the `_next/static/.htaccess` the workflow writes.
SEO lives in `app/layout.tsx` (site-wide metadata, `metadataBase`), `app/robots.ts`, `app/sitemap.ts`, the
JSON-LD in `app/page.tsx`, and each contest's `generateMetadata`. Set `NEXT_PUBLIC_SITE_URL` to change the domain.
