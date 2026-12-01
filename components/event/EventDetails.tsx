import SectionHead from "@/components/ui/SectionHead";
import { dayLabel, events, fest, schedule } from "@/lib/fest";
import { evaluation, whoCanEnter } from "@/lib/eventDetails";

/* The contest page's plain-facts sections: who can take part (individual, or a team and its limit),
   how entries are evaluated, and the club that organises it. */

const card = "lidx relative rounded-[16px] p-5 md:p-6";

/** Who can take part: a short eligibility notice, left-aligned label and answer rows. */
export function EventWho({ slug, n }: { slug: string; n: string }) {
  const e = events.find((x) => x.slug === slug)!;
  const free = e.fee.includes("Free prelim");
  const entry =
    e.slug === "gaming" ? "Valorant: teams of five. FIFA and Clash Royale: one player."
    : e.team === "1" ? "Individual. One person per entry."
    : `Team of up to ${e.team.replace(/^Up to /i, "").replace(" + coach", "")} members${e.team.includes("coach") ? ", plus one coach" : ""}.`;
  const rows = [
    { k: "Who can enter", v: `${whoCanEnter(e).short}.` },
    { k: "Entry", v: entry },
    { k: "Fee", v: free ? `The online round is free. Teams in the final pay ${e.fee.split("·")[1]?.trim().replace(" onsite", "")}.` : /per|·|paid/.test(e.fee) ? `${e.fee}.` : `${e.fee} per team.` },
    { k: "Seats", v: e.onsite === "Open" ? "No limit." : `${e.onsite} in the final at KUET.` },
  ];
  return (
    <section id="who" className="relative scroll-mt-20 py-14 md:py-20">
      {/* Option A: the four facts side by side under a centred heading (2 by 2 on phones). */}
      <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-8 px-6 md:px-14">
        <SectionHead n={n} eyebrow="Who can take part" title="Eligibility" />
        {/* Hairlines between the facts come from a 1px gap over the line colour. One column on the
            narrowest phones, 2 by 2 up to wide screens, and four across only where each has room. */}
        <dl data-reveal className="grid w-full grid-cols-1 gap-px border-y border-line bg-line text-center min-[400px]:grid-cols-2 xl:grid-cols-4">
          {rows.map((r) => (
            <div key={r.k} className="flex flex-col gap-1.5 bg-bg px-4 py-5 md:px-5">
              <dt className="text-[14px] font-medium text-muted md:text-[15px]">{r.k}</dt>
              <dd className="text-balance text-[16px] leading-relaxed text-cream-hi md:text-[17px]">{r.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** How entries are evaluated. */
export function EventEvaluation({ slug, n }: { slug: string; n: string }) {
  const ev = evaluation[slug];
  if (!ev) return null;
  return (
    <section id="evaluation" className="relative scroll-mt-20 py-14 md:py-20">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-8 px-6 md:px-14">
        <SectionHead n={n} eyebrow="Evaluation procedure" title="How entries are judged" sub={`${ev.method} The full scoring rules come with the rulebook.`} />
        <ol className="grid w-full gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {ev.criteria.map((c, i) => (
            <li key={c} data-reveal className={`${card} flex flex-col items-center gap-3 text-center`}>
              <span aria-hidden className="lx lx-rim" />
              <span className="relative z-[4] text-[13px] font-medium tabular-nums text-orange">{String(i + 1).padStart(2, "0")}</span>
              <span className="relative z-[4] text-[20px] font-semibold leading-snug tracking-[-0.02em] text-cream-hi">{c}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** The club that organises the contest. */
export function EventOrganiser({ slug, n }: { slug: string; n: string }) {
  const e = events.find((x) => x.slug === slug)!;
  const club = e.club;
  return (
    <section id="organiser" className="relative scroll-mt-20 py-14 md:py-20">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-8 px-6 md:px-14">
        <SectionHead n={n} eyebrow="Organised by" title={club} />
        <div data-reveal className={`${card} max-w-[760px] text-center`}>
          <span aria-hidden className="lx lx-rim" />
          <p className="relative z-[4] text-[17px] leading-relaxed text-soft">
            {e.name} is run by {club === "CSEFest team" ? "the CSEFest team" : club} for {fest.name} {fest.year}, the {fest.edition}, organised by the Department of Computer Science and Engineering, KUET. Questions about this contest: <a href={`mailto:${fest.email}`} className="font-medium text-ink underline decoration-line-2 underline-offset-4 hover:decoration-orange">{fest.email}</a>.
          </p>
        </div>
      </div>
    </section>
  );
}

/* Small line icons for the At a glance cards (24px grid, drawn in currentColor). */
const ICONS: Record<string, string> = {
  what: "M12 3v3M12 18v3M3 12h3M18 12h3M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z",
  who: "M4 21v-1a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v1M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
  team: "M2 20v-1a4 4 0 0 1 4-4h5a4 4 0 0 1 4 4v1M8.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM17 11a3 3 0 1 0 0-6M22 20v-1a4 4 0 0 0-3-3.9",
  fee: "M3 7h18v12H3zM3 11h18M7 15h3",
  reg: "M4 6h16v14H4zM4 10h16M9 3v4M15 3v4",
  round: "M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z",
  final: "M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  places: "M4 8a2 2 0 0 0 0 4v4h16v-4a2 2 0 0 1 0-4V4H4zM10 4v12",
  judge: "M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0zM8 21h8",
  org: "M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6",
};
function Icon({ k }: { k: string }) {
  return (
    <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-[12px] bg-orange/12 text-orange shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--color-orange)_28%,transparent)]">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={ICONS[k]} /></svg>
    </span>
  );
}
function Fact({ icon, label, children, wide = false, full = false }: { icon: string; label: string; children: React.ReactNode; wide?: boolean; full?: boolean }) {
  return (
    <div data-reveal className={`lidx relative flex gap-4 rounded-[16px] p-5 ${full ? "md:col-span-2 xl:col-span-4" : wide ? "md:col-span-2" : ""}`}>
      <span aria-hidden className="lx lx-rim" />
      <span className="relative z-[4]"><Icon k={icon} /></span>
      <div className="relative z-[4] flex min-w-0 flex-col gap-1.5">
        <span className="text-[14px] font-medium text-cream/75 md:text-[15px]">{label}</span>
        <div className="text-[18px] font-medium leading-snug text-cream-hi md:text-[19px]">{children}</div>
      </div>
    </div>
  );
}

/** At a glance: every key fact as short cards in plain English, the key part of each in green. */
export function EventGlance({ slug, n }: { slug: string; n: string }) {
  const e = events.find((x) => x.slug === slug)!;
  const rounds = (schedule[slug] ?? []).filter((m) => m.kind === "round");
  const club = e.club;
  const hi = "text-orange";
  const sub = "mt-1 text-[15px] font-normal leading-relaxed text-soft md:text-[16px]";
  // Team or alone, said simply.
  const team =
    e.slug === "gaming" ? { v: <><span className={hi}>1 to 5</span> players</>, d: "Valorant: teams of five. FIFA and Clash Royale: play alone." }
    : e.team === "1" ? { v: <span className={hi}>Individual</span>, d: "One person per entry." }
    : e.team === "3 + coach" ? { v: <>Team of up to <span className={hi}>3</span></>, d: "Plus 1 coach." }
    : { v: <>Team of up to <span className={hi}>{e.team.replace(/^Up to /i, "")}</span></>, d: "Smaller teams are fine." };
  const singles = 7 + rounds.length;
  return (
    <section id="glance" className="relative scroll-mt-20 pb-14 pt-8 md:pb-20 md:pt-12">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-8 px-6 md:px-14">
        <SectionHead n={n} eyebrow="At a glance" title="The contest in short" />
        <div className="grid w-full gap-3 md:grid-cols-2 xl:grid-cols-4">
          <Fact icon="what" label="What will you do?" full>
            {e.line}.
          </Fact>
          <Fact icon={e.team === "1" ? "who" : "team"} label="Team or Individual?">{team.v}<p className={sub}>{team.d}</p></Fact>
          <Fact icon="who" label="Who can join?"><span className={hi}>{whoCanEnter(e).short}</span><p className={sub}>{whoCanEnter(e).note}</p></Fact>
          <Fact icon="fee" label="Entry fee"><span className={hi}>{e.fee}</span></Fact>
          <Fact icon="reg" label="Registration"><span className={hi}>Opens soon</span><p className={sub}>Online. Last date: 19 January 2027.</p></Fact>
          {rounds.map((r) => (
            <Fact key={r.label} icon="round" label="Online round"><span className={hi}>{dayLabel(r.from)} to {dayLabel(r.to ?? r.from)}</span><p className={sub}>{r.label}.</p></Fact>
          ))}
          {e.day === "Online" ? (
            <Fact icon="final" label="When is it?"><>Submit by <span className={hi}>25 January</span></><p className={sub}>All online. Winners named on 6 February.</p></Fact>
          ) : (
            <Fact icon="final" label="Final day"><span className={hi}>{e.day} 2027</span><p className={sub}>At KUET campus, Khulna.</p></Fact>
          )}
          <Fact icon="places" label="How many can take part">{e.onsite === "Open" ? <span className={hi}>No limit</span> : <><span className={hi}>{e.onsite}</span><p className={sub}>At the final at KUET.</p></>}</Fact>
          <Fact icon="org" label="Event organised by" wide={singles % 4 !== 0 && singles % 2 === 1}><span className={hi}>{club}</span><p className={sub}>For the CSE Association, Department of CSE, KUET.</p></Fact>
        </div>
      </div>
    </section>
  );
}
