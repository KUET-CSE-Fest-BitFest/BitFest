import type { Metadata } from "next";
import ClubMark from "@/components/site/ClubMark";
import Icon from "@/components/site/Icons";
import { MapFrame } from "@/components/site/MapCard";
import SiteShell from "@/components/site/SiteShell";
import { coordinators } from "@/lib/contact";
import { generalFaqs } from "@/lib/faqs";
import { events, fest, ogImage } from "@/lib/fest";

// The event a coordinator card is for (the olympiads share one card: both are run by IEEE CS KUET).
const eventOf = (href: string) => events.find((e) => href.endsWith(`/${e.slug}`)) ?? events.find((e) => e.slug === "inter-college-ai-ict-olympiad")!;
import { campus } from "@/lib/khulna";

/* The Contact page follows csefest.ruet.ac.bd/contact section by section (title, reach the organisers and
   where to find us, event coordinators, follow us), with BitFest's content and theme. */

const title = `Contact · ${fest.name} ${fest.year}`;
const description = `Write to the organisers of the ${fest.edition}, find the campus, and see who coordinates each event.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { type: "website", siteName: `${fest.name} ${fest.year}`, title, description, url: "/contact", images: [{ url: ogImage("home"), width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage("home")] },
};

// The two student organisers, for urgent questions (from the proposal's student contacts; published at their
// request). Teachers' numbers are not published.
const organisers = [
  { name: "Khadimul Islam Mahi", phone: "+880 1768-519245" },
  { name: "Md. Shakhoyat Rahman Shujon", phone: "+880 1858-366163" },
];

const mail = (subject?: string) => `mailto:${fest.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

export default function Contact() {
  return (
    <SiteShell>
      <header className="bf-band bf-band-title bf-band-left">
        <div className="bf-wrap">
          <h1 className="bf-h1">Contact</h1>
          <span aria-hidden className="bf-rule" />
          <p className="bf-lead">Department of Computer Science and Engineering, Khulna University of Engineering & Technology, Khulna, Bangladesh.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={mail()} className="bf-btn">Write to the organisers<Icon name="directions" size={18} /></a>
            <a href="#faq" className="bf-btn bf-btn-line">Read the FAQ first</a>
          </div>
        </div>
      </header>

      <div className="bf-contact">
        <div className="bf-wrap">
          <div className="grid gap-12 lg:grid-cols-12">
            <section aria-labelledby="reach-h" className="lg:col-span-5">
              <h2 id="reach-h" className="bf-h3x">Reach the organisers</h2>
              <ul className="mt-5 grid gap-3">
                <li>
                  <a href={mail()} className="bf-card bf-row">
                    <span aria-hidden className="bf-badge"><Icon name="mail" /></span>
                    <span className="min-w-0"><span className="bf-row-k">Email</span><span className="bf-row-v">{fest.email}</span></span>
                  </a>
                </li>
                <li className="bf-card bf-row !items-start">
                  <span aria-hidden className="bf-badge"><Icon name="pin" /></span>
                  <div className="min-w-0">
                    <span className="bf-row-k">Address</span>
                    <address className="bf-row-v not-italic">Department of CSE, KUET, Fulbarigate, Khulna 9203, Bangladesh</address>
                    <a className="bf-link -mb-2 text-[15px]" href={`https://www.google.com/maps/dir/?api=1&destination=${campus.lat},${campus.lon}`} target="_blank" rel="noreferrer">Get directions<span className="sr-only"> (opens in a new tab)</span></a>
                  </div>
                </li>
              </ul>
              <h3 className="mt-8 text-[17px] font-semibold">Student organisers</h3>
              <p className="mt-1 text-[15px] text-muted">For urgent questions about registration or on the festival days.</p>
              <ul className="mt-3 grid gap-3">
                {organisers.map((o) => (
                  <li key={o.phone}>
                    <a href={`tel:${o.phone.replace(/[^+\d]/g, "")}`} className="bf-card bf-row">
                      <span aria-hidden className="bf-badge"><Icon name="phone" /></span>
                      <span className="min-w-0"><span className="bf-row-k">{o.name}</span><span className="bf-row-v">{o.phone}</span></span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="where-h" className="lg:col-span-7">
              <h2 id="where-h" className="bf-h3x">Where to find us</h2>
              <p className="mt-5 max-w-[64ch] text-soft">Khulna University of Engineering & Technology (KUET), Khulna, Bangladesh. The campus is 11 to 14 km north of the city centre, just off the Khulna–Jashore highway; ask for “KUET, Fulbarigate”. <a className="bf-inline" href="/about#reach">How to get here</a></p>
              <div className="bf-card mt-5"><MapFrame wide /></div>
            </section>
          </div>

          <section aria-labelledby="coordinators-h" className="mt-16">
            <h2 id="coordinators-h" className="bf-h3x">Event coordinators</h2>
            <p className="mt-3 max-w-[64ch] text-soft">For a question about one event, write with its name in the subject and the coordinator will get back to you.</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {coordinators.map((c) => (
                <li key={c.event} className="bf-card bf-coord">
                  <a href={c.href} className="bf-coord-ev"><span aria-hidden className="bf-badge"><Icon name={c.icon} /></span>{c.event}</a>
                  <div className="bf-coord-club"><ClubMark e={eventOf(c.href)} /></div>
                  <p className="mt-3 font-medium">{c.name ?? "CSEFest team"}</p>
                  {c.role && <p className="text-[15px] text-muted">{c.role}</p>}
                  <a className="bf-link mt-auto w-fit text-[15px]" href={mail(`${c.event}, ${fest.name} ${fest.year}`)}>Ask about this event<span className="sr-only">: {c.event}</span></a>
                </li>
              ))}
            </ul>
          </section>

          <section id="faq" aria-labelledby="faq-h" className="mt-16 scroll-mt-[96px]">
            <h2 id="faq-h" className="bf-h3x">Questions</h2>
            <div className="bf-more !mx-0 !mt-6 !max-w-none">
              {generalFaqs.map((f) => (
                <details key={f.q}><summary>{f.q}</summary><p className="max-w-[72ch] text-soft">{f.a}</p></details>
              ))}
            </div>
          </section>

          <section aria-labelledby="follow-h" className="bf-card bf-follow mt-16">
            <h2 id="follow-h" className="bf-h2">Follow us</h2>
            <p className="mt-3 text-soft">Deadlines and results are posted here.</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:max-w-[780px]">
              <li>
                <a href={fest.facebook} target="_blank" rel="noreferrer" className="bf-card bf-row">
                  <span aria-hidden className="bf-badge"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M14 21v-7.500h2.600l.4-3.200H14V8.200c0-.9.3-1.600 1.600-1.600h1.600V3.800C16.800 3.700 16 3.600 15 3.600c-2.400 0-4 1.500-4 4.100v2.600H8.300v3.200H11V21h3Z" /></svg></span>
                  <span className="min-w-0"><span className="bf-row-k">Facebook</span><span className="bf-row-v">BitFest, KUET CSE</span></span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            </ul>
            <p className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-1 border-t border-line pt-5 text-[16px]">
              <span className="max-w-[62ch] text-soft"><strong className="text-ink">Sponsorship:</strong> organisations interested in sponsoring the festival can contact the organisers.</span>
              <a className="bf-link" href={mail(`Sponsorship, ${fest.name} ${fest.year}`)}>Get in touch</a>
            </p>
          </section>
        </div>
      </div>
    </SiteShell>
  );
}
