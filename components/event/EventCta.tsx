import { TextLink } from "@/components/ui/Button";
import { events } from "@/lib/fest";
import type { EventPage } from "@/lib/eventPages";
import RegisterButton from "./RegisterButton";

/* A contest page's closing call: centred, in the same size as the other section headings, and worded
   for the contest (a team, or one person, online or at KUET). */
export default function EventCta({ page }: { page: EventPage }) {
  const e = events.find((x) => x.slug === page.slug)!;
  const solo = e.team === "1" || e.slug === "gaming";
  const title = e.day === "Online" ? "Send in your entry" : solo ? "Take part at KUET" : "Bring your team to KUET";
  const sub = `Registration opens soon and closes on 19 January 2027.${e.day === "Online" ? " Entries are due on 25 January." : ` The final is on ${e.day} 2027 at KUET campus, Khulna.`}`;
  return (
    <div data-reveal className="lidx relative mx-auto flex max-w-[1100px] flex-col items-center gap-4 rounded-[20px] px-6 py-10 text-center md:px-10 md:py-12">
      <span aria-hidden className="lx lx-rim" />
      <p className="relative z-[4] text-[15px] font-medium text-orange">Ready to join?</p>
      <h2 className="relative z-[4] text-balance text-[clamp(26px,2.5vw,38px)] font-semibold leading-[1.1] tracking-[-0.03em]">{title}</h2>
      <p className="relative z-[4] max-w-[560px] text-[16px] leading-relaxed text-soft md:text-[17px]">{sub}</p>
      <div className="relative z-[4] mt-2 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
        <RegisterButton href={page.registerHref} />
        <TextLink href="/">See all contests</TextLink>
      </div>
    </div>
  );
}
