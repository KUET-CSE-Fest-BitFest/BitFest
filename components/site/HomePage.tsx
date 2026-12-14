import { currentSponsors, fest } from "@/lib/fest";
import Announcements from "./Announcements";
import Attractions from "./Attractions";
import HomeFaq from "./HomeFaq";
import HomeHero from "./HomeHero";
import HomeGallery from "./HomeGallery";
import SiteShell, { Head } from "./SiteShell";

/** The landing page: each section answers one question and leads to one place. */
export default function HomePage() {
  return (
    <SiteShell>
      <HomeHero />
      <Attractions />
      <Announcements />
      <HomeGallery />

      <section aria-labelledby="about-h" className="bf-sec">
        <div className="bf-wrap bf-split">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <span className="bf-mat"><img className="bf-photo" src="/khulna/durbar-bangla-md.webp" srcSet="/khulna/durbar-bangla-sm.webp 640w, /khulna/durbar-bangla-md.webp 1080w, /khulna/durbar-bangla-lg.webp 1920w" sizes="(min-width: 1024px) 660px, 100vw" width={1080} height={806} loading="lazy" alt="Durbar Bangla, the Liberation War sculpture at the centre of the KUET campus" /></span>
            <figcaption className="bf-credit">Durbar Bangla, KUET. Photo: BunofulRain, <a className="bf-inline" href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a></figcaption>
          </figure>
          <div>
            <Head id="about-h" title="Two days at KUET, in Khulna" sub="BitFest is the innovation festival of the Department of CSE, KUET. The last edition, in January 2025, brought over 2,000 participants from 100 universities." />
            <a href="/about" className="bf-btn mt-8">About the festival</a>
          </div>
        </div>
      </section>

      <section id="sponsors" aria-labelledby="sponsors-h" className="bf-sec bf-mint">
        <div className="bf-wrap">
          <div className="bf-headrow">
            <Head id="sponsors-h" title="Sponsors" />
            <a className="bf-link" href={`mailto:${fest.email}?subject=Sponsoring%20BitFest%204.0`}>Become a sponsor</a>
          </div>
          <ul className="bf-logos mt-10">
            {currentSponsors.map((s) => {
              // Equal visual weight: width grows with the square root of the logo's proportions.
              // eslint-disable-next-line @next/next/no-img-element
              const img = !s.logo || !s.w || !s.h ? <span className="bf-logo-name" translate="no">{s.name}</span> : <img src={s.logo} width={s.w} height={s.h} alt={s.name} loading="lazy" decoding="async" style={{ ["--lw" as string]: Math.sqrt(s.w / s.h).toFixed(3) }} />;
              return (
                <li key={s.name}>
                  {s.href ? <a href={s.href} target="_blank" rel="noreferrer">{img}<span className="sr-only"> (opens in a new tab)</span></a> : <span>{img}</span>}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <HomeFaq />

      <section id="register" aria-labelledby="register-h" className="bf-sec !pt-0">
        <div className="bf-wrap">
          <div className="bf-cert">
            <span aria-hidden className="bf-cert-seal" />
            <h2 id="register-h" className="bf-h2">Registration opens soon</h2>
            <p className="bf-lead">It closes on 19 January 2027. Fees are per team or per person, and the AI Hackathon and Capture the Flag preliminaries are free to enter.</p>
            <div className="bf-cert-act">
              <a href="/events" className="bf-btn">Choose your event</a>
              <a href={fest.facebook} target="_blank" rel="noreferrer" className="bf-link">Follow on Facebook</a>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
