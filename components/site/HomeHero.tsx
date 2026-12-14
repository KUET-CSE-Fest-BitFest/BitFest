import CseLogo from "@/components/redesign/ui/CseLogo";
import { fest } from "@/lib/fest";
import DatePanel from "./DatePanel";
import EventChip from "./EventChip";
import Icon from "./Icons";
import LiveCounts from "./LiveCounts";

/* The first screen, in three tiers read from the top:
   1. The name: the CSE logo, the festival's title, its motto and the dates on one line.
   2. The ledger: two cards side by side, the counts and the important dates, in one format.
   3. The events: the chip and the lit event's card, joined as one panel.
   The bar's own CSE logo waits until this one has scrolled away (SiteNav). */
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
              <p className="bf-when"><span><Icon name="calendar" />{fest.dates}</span></p>
            </div>
          </div>
        </header>
        <div className="bf-ledger">
          <LiveCounts />
          <DatePanel />
        </div>
        <EventChip />
      </div>
    </section>
  );
}
