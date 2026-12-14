import CseAssociationLogo from "@/components/redesign/ui/CseAssociationLogo";
import CseLogo from "@/components/redesign/ui/CseLogo";
import KuetLogo from "@/components/redesign/ui/KuetLogo";
import Icon from "./Icons";
import { fest } from "@/lib/fest";

/* The foot of every page, in two rows: who organises the festival and how to reach them, then only the
   pages the bar at the top does not have. */
export default function SiteFooter() {
  return (
    <footer className="bf-foot bf-dark">
      <div className="bf-wrap">
        <div className="bf-foot-main">
          <div className="bf-foot-org">
            <KuetLogo className="h-[52px] w-auto" />
            <CseLogo alt="" priority={false} className="h-[56px] w-auto" />
            <CseAssociationLogo className="h-[52px] w-auto" />
            <p><b>Department of CSE, KUET</b><span>{fest.edition}</span></p>
          </div>
          <ul className="bf-foot-reach" aria-label="Contact">
            <li><a href={`mailto:${fest.email}`}><Icon name="mail" size={18} />{fest.email}</a></li>
            <li><a href={fest.facebook} target="_blank" rel="noreferrer"><Icon name="out" size={18} />Facebook<span className="sr-only"> (opens in a new tab)</span></a></li>
          </ul>
        </div>
        <div className="bf-foot-base">
          <nav aria-label="Footer">
            <ul>
              <li><a href="/announcements">Announcements</a></li>
              <li><a href="/faq">Questions</a></li>
              <li><a href="/about#reach">How to reach KUET</a></li>
              <li><a href="/#gallery">BitFest 2025 photos</a></li>
            </ul>
          </nav>
          <p>© 2027 CSE Association, KUET</p>
        </div>
      </div>
    </footer>
  );
}
