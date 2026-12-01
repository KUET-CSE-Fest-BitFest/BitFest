import type { ReactNode } from "react";
import EventSidebar from "@/components/event/EventSidebar";
import HomeFooter from "@/components/redesign/HomeFooter";
import EventPrizes from "@/components/event/EventPrizes";
import EventSteps from "@/components/event/EventSteps";
import { EventEvaluation, EventGlance, EventWho } from "@/components/event/EventDetails";
import EventCta from "@/components/event/EventCta";
import { registerCta, type EventPage } from "@/lib/eventPages";

/* Every contest page, in the landing page's slate blue and green (.rd-theme): the side panel with every
   contest and the home page's links (no top nav), the contest's own hero, About with the timeline, prize money (while SHOW_PRIZES), questions and the closing call, then the
   footer revealed underneath. */
export default function EventPageLayout({ page, name, hero }: { page: EventPage; name: string; hero: ReactNode }) {
  return (
    <div className="rd-theme contents">
      <EventSidebar slug={page.slug} register={{ href: registerCta(page.registerHref).href, label: registerCta(page.registerHref).label }} />
      {/* Wide screens: the page sits to the right of the side panel. */}
      <div className="lg:pl-[304px]">
      <main className="rd-main rd-main-home relative z-10 bg-bg">
        {/* The hero; contest links on the home page open these pages. */}
        <div id="hero">{hero}</div>
        <EventGlance slug={page.slug} n="01" />
        <EventWho slug={page.slug} n="02" />
        <EventSteps page={page} n="03" />
        <EventEvaluation slug={page.slug} n="04" />
        {/* While SHOW_PRIZES is off the prize section says "Coming soon". */}
        <EventPrizes page={page} />
        {/* The organiser is named in At a glance ("Event organised by"); its own section is off. */}
        {/* The questions section (EventFaq) is off the contest pages for now. */}
        <section className="relative pb-10 pt-8 md:pb-12 md:pt-12">
          <div className="mx-auto max-w-[1440px] px-6 md:px-14">
            <EventCta page={page} />
          </div>
        </section>
      </main>
      <HomeFooter />
      </div>
    </div>
  );
}
