import type { Metadata } from "next";
import { AnnouncementList } from "@/components/site/Announcements";
import SiteShell from "@/components/site/SiteShell";
import { fest, ogImage } from "@/lib/fest";

const title = `Announcements · ${fest.name} ${fest.year}`;
const description = `Registration news, deadlines and results of the ${fest.edition}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/announcements" },
  openGraph: { type: "website", siteName: `${fest.name} ${fest.year}`, title, description, url: "/announcements", images: [{ url: ogImage("home"), width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage("home")] },
};

export default function AnnouncementsPage() {
  return (
    <SiteShell>
      <header className="bf-band bf-band-title bf-band-left">
        <div className="bf-wrap">
          <h1 className="bf-h1">Announcements</h1>
          <span aria-hidden className="bf-rule" />
          <p className="bf-lead">Registration news, deadlines and results.</p>
        </div>
      </header>
      <div className="bf-contact !pt-8"><div className="bf-wrap"><AnnouncementList as="h2" /></div></div>
    </SiteShell>
  );
}
