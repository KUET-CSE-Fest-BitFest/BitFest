import CseLogo from "@/components/redesign/ui/CseLogo";
import { fest } from "@/lib/fest";
import DatePanel from "./DatePanel";
import EventChip from "./EventChip";
import Icon from "./Icons";
import LiveCounts from "./LiveCounts";

/* The first screen. The CSE logo and the festival's name are its one title. Under it, on the left, a slim row of counts and then the chip; on the
   right, the important dates and the lit event's banner (phones: counts, chip, banner, dates). The bar's own CSE logo waits
   until this one has scrolled away (SiteNav). */
export default function HomeHero() {
  return (
    <section id="hero" aria-label={`${fest.name} ${fest.year}`} className="bf-open">
      <div className="bf-wrap">
        <header className="bf-mast">
          <div id="cse-mark" className="bf-mast-logo"><CseLogo className="bf-mast-img" /></div>
          <div className="bf-mast-text">
            <div className="bf-titlebox"><h1 className="bf-title">{fest.edition}</h1></div>
            <div className="bf-mast-sub">
              <p className="bf-motto">{fest.motto}</p>
              <p className="bf-when">
                <span><Icon name="calendar" />{fest.dates}</span>
                <span><Icon name="pin" />{fest.venue}</span>
              </p>
            </div>
          </div>
        </header>
        <EventChip counts={<LiveCounts />} dates={<DatePanel />} />
      </div>
    </section>
  );
}
