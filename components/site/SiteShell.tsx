import type { ReactNode } from "react";
import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";

/** Every live page: skip link, nav, the page, footer. `.bf` switches on the theme in app/site.css. */
export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="bf">
      <a href="#main" className="bf-skip">Skip to content</a>
      <SiteNav />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
}

/** A section's heading with the proposal's gold double rule, and a lead under it. */
export function Head({ title, sub, id }: { title: string; sub?: string; id?: string }) {
  return (
    <div>
      <h2 id={id} className="bf-h2">{title}</h2>
      <span aria-hidden className="bf-rule" />
      {sub && <p className="bf-lead mt-6">{sub}</p>}
    </div>
  );
}
