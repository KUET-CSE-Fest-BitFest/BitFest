import { evaluation, feeLines, teamLine, whoCanEnter } from "@/lib/eventDetails";
import { hasRulebook, registerCta, type EventPage as Page } from "@/lib/eventPages";
import { eventSponsor, fest, money, PRIZES_ANNOUNCED, SHOW_PRIZES, type FestEvent } from "@/lib/fest";
import ClubMark from "./ClubMark";
import EventsShell from "./EventsShell";
import SiteShell from "./SiteShell";

/* A contest page: what it is, the facts once, the steps, how it is judged, and one closing call. */

const PLACES = ["Champion", "1st runner-up", "2nd runner-up"];

export default function EventPage({ e, page }: { e: FestEvent; page: Page }) {
  const cta = registerCta(page.registerHref);
  const live = cta.href !== "#timeline";
  const who = whoCanEnter(e);
  const team = teamLine(e);
  const ev = evaluation[e.slug];
  const prize = page.prizes.places;
  const facts: { k: string; v: React.ReactNode; d?: string }[] = [
    { k: "Who can enter", v: who.short, d: who.note },
    { k: "Team", v: team.v, d: team.d },
    { k: "Fee", v: feeLines(e).map((p) => <span key={p} className="block">{p}</span>) },
    { k: "Registration", v: "Opens soon", d: "Closes 19 January 2027." },
    e.day === "Online" ? { k: "When", v: "Entries due 25 January", d: "Online. Winners named on 6 February." } : { k: "Final", v: `${e.day} 2027`, d: fest.venue },
    { k: "Places", v: e.onsite === "Open" ? "No limit" : e.onsite, d: e.onsite === "Open" ? "" : "In the final at KUET." },
    { k: "Prize money", v: !SHOW_PRIZES ? "Coming soon" : prize && PRIZES_ANNOUNCED ? prize.map((p, i) => <span key={i} className="block">{PLACES[i]}: {p},000 BDT</span>) : `${money(e.pool)} BDT in total` },
    { k: "Organised by", v: <ClubMark e={e} full /> },
    ...(eventSponsor[e.slug] ? [{ k: "Sponsored by", v: eventSponsor[e.slug] }] : []),
  ];
  return (
    <SiteShell>
      <EventsShell slug={e.slug}>
        <article className="bf-ev">
          <div className="bf-titlebox"><p className="bf-title !text-[min(5cqw,24px)] text-[var(--emerald)]">{fest.edition}</p></div>
          <h1 className="bf-h1 mt-3">{e.name}</h1>
          <span aria-hidden className="bf-rule" />
          <div className="mt-5"><ClubMark e={e} size="md" /></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="bf-ev-banner" src={`/banners/${e.slug}-md.webp`} srcSet={`/banners/${e.slug}-md.webp 960w, /banners/${e.slug}.webp 1600w`} sizes="(min-width: 1024px) 900px, 100vw" width={1600} height={900} alt="" />
          <p className="bf-lead mt-6">{page.about.split(/(?<=\.)\s/)[0]}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
            {live ? <a href={cta.href} className="bf-btn">{cta.label}</a> : <span className="bf-soon">Registration form: coming soon</span>}
            {hasRulebook(page.rulebookHref) ? <a href={page.rulebookHref} className="bf-btn bf-btn-line">Read the rulebook</a> : <span className="bf-soon">Rulebook: coming soon</span>}
          </div>

          <section aria-labelledby="facts-h" className="mt-10">
            <h2 id="facts-h" className="bf-h3 mb-5">At a glance</h2>
            <dl className="bf-facts">
              {facts.map((f) => (
                <div key={f.k}><dt>{f.k}</dt><dd>{f.v}{f.d && <small>{f.d}</small>}</dd></div>
              ))}
            </dl>
          </section>

          <section id="timeline" aria-labelledby="steps-h" className="mt-16 scroll-mt-[140px]">
            <h2 id="steps-h" className="bf-h2">From registration to the final</h2>
            <span aria-hidden className="bf-rule mb-9" />
            <ol className="bf-road">
              {page.timeline.map((t) => (
                <li key={t.t}>
                  <span aria-hidden className="bf-mark" />
                  <div className="bf-road-body">
                    <div className="bf-road-when"><b>{t.when}</b></div>
                    <div className="bf-road-what"><h3>{t.t}</h3><p className="text-soft">{t.d}</p></div>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {ev && (
            <section aria-labelledby="judge-h" className="mt-16">
              <h2 id="judge-h" className="bf-h2">How entries are judged</h2>
              <span aria-hidden className="bf-rule" />
              <p className="mt-6">{ev.method}</p>
              <ul className="bf-list mt-2 text-[18px] font-medium">{ev.criteria.map((c) => <li key={c}>{c}</li>)}</ul>
              <p className="bf-note mt-4">The full scoring rules come with the rulebook.</p>
            </section>
          )}

          <section aria-labelledby="call-h" className="bf-panel bf-dark mt-16">
            <h2 id="call-h" className="bf-h2">{live ? "Registration is open" : "Registration opens soon"}</h2>
            <p className="bf-lead mt-4">It closes on 19 January 2027. Questions about this event: <a className="underline underline-offset-4" href={`mailto:${fest.email}`}>{fest.email}</a></p>
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
              {live ? <a href={cta.href} className="bf-btn">{cta.label}</a> : <a href={fest.facebook} target="_blank" rel="noreferrer" className="bf-btn">Follow on Facebook</a>}
              {e.day !== "Online" && <a href="/about#reach" className="bf-link">How to reach KUET</a>}
            </div>
          </section>
        </article>
      </EventsShell>
    </SiteShell>
  );
}
