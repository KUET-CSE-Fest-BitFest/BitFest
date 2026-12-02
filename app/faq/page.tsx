import type { Metadata } from "next";
import { FaqList } from "@/components/site/HomeFaq";
import SiteShell from "@/components/site/SiteShell";
import { eventPages } from "@/lib/eventPages";
import { generalFaqs } from "@/lib/faqs";
import { events, fest, ogImage } from "@/lib/fest";

const title = `Questions · ${fest.name} ${fest.year}`;
const description = `Who can take part, fees, dates, online rounds and judging at the ${fest.edition}, in general and for each event.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/faq" },
  openGraph: { type: "website", siteName: `${fest.name} ${fest.year}`, title, description, url: "/faq", images: [{ url: ogImage("home"), width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage("home")] },
};

// Questions still waiting for an answer are left out.
const groups = events
  .map((e) => ({ e, items: (eventPages[e.slug]?.faqs ?? []).filter((f) => !/^coming soon\.?$/i.test(f.a.trim())) }))
  .filter((g) => g.items.length > 0);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: generalFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Faq() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="bf-band bf-band-title bf-band-left">
        <div className="bf-wrap">
          <h1 className="bf-h1">Questions</h1>
          <span aria-hidden className="bf-rule" />
          <p className="bf-lead">Not here? Write to <a className="bf-inline" href={`mailto:${fest.email}`}>{fest.email}</a>.</p>
        </div>
      </header>
      <div className="bf-contact">
        <div className="bf-wrap bf-faqpage">
          <nav aria-label="Questions by topic" className="bf-faqnav">
            <ul>
              <li><a href="#general">General</a></li>
              {groups.map(({ e }) => <li key={e.slug}><a href={`#${e.slug}`}>{e.label}</a></li>)}
            </ul>
          </nav>
          <div className="grid gap-14">
            <section id="general" aria-labelledby="general-h" className="bf-faqsec"><h2 id="general-h" className="bf-h3x">General</h2><FaqList items={generalFaqs} /></section>
            {groups.map(({ e, items }) => (
              <section key={e.slug} id={e.slug} aria-labelledby={`${e.slug}-h`} className="bf-faqsec">
                <h2 id={`${e.slug}-h`} className="bf-h3x">{e.name}</h2>
                <FaqList items={items} />
                <a href={e.href} className="bf-link mt-2">Event page<span className="sr-only">: {e.name}</span></a>
              </section>
            ))}
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
