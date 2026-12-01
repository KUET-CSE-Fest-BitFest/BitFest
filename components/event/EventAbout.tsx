import SectionHead from "@/components/ui/SectionHead";
import type { EventPage } from "@/lib/eventPages";
import { events } from "@/lib/fest";

/* About the contest: what it is, in a short paragraph, and its three steps side by side. The key
   facts (fee, dates, team) are in At a glance above, so they are not repeated here. */
export default function EventAbout({ page, n }: { page: EventPage; n: string }) {
  return (
    <section id="about" className="relative scroll-mt-20 py-12 md:py-16">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-8 px-6 md:px-14">
        <SectionHead n={n} eyebrow="About the contest" title={`About ${events.find((x) => x.slug === page.slug)?.name ?? "the contest"}`} />
        <p data-reveal className="max-w-[760px] text-center text-[17px] leading-relaxed text-soft md:text-[18px]">{page.about}</p>
        <ol className="grid w-full gap-4 md:grid-cols-3">
          {page.points.map((p, i) => (
            <li key={p.t} data-reveal className="lidx relative flex flex-col items-center gap-2 rounded-[16px] p-6 text-center">
              <span aria-hidden className="lx lx-rim" />
              <span className="relative z-[4] text-[13px] font-medium tabular-nums text-orange">Step {i + 1}</span>
              <span className="relative z-[4] text-[20px] font-semibold tracking-[-0.02em] text-cream-hi">{p.t}</span>
              <span className="relative z-[4] text-[16px] leading-relaxed text-soft">{p.d}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
