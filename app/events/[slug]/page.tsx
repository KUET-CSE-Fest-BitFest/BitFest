import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EventPageLayout from "@/components/event/EventPageLayout";
import { events, fest, CONTEST_PAGES_LIVE, ogImage } from "@/lib/fest";
import { eventPages } from "@/lib/eventPages";
import EventHero from "@/components/event/EventHero";

// The contest heroes with live scenes (components/contests, soccer, datathon) are off for now: every
// contest page opens with the same plain title block.

/** Contests with their own social card in public/og; the rest use the festival's. */
const OG = new Set(events.map((e) => e.slug));

export const dynamicParams = false;

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const e = events.find((x) => x.slug === slug);
  const page = eventPages[slug];
  if (!e || !page) return {};
  const title = `${e.name} · ${fest.name} ${fest.year}`;
  // Each contest has its own 1200x630 card in public/og (name, final date, prize money, team size).
  const image = { url: ogImage(OG.has(slug) ? slug : "home"), width: 1200, height: 630, alt: `${e.name} at ${fest.name} ${fest.year}, ${fest.dates} at ${fest.venue}.` };
  return {
    title,
    description: page.description,
    alternates: { canonical: `/events/${slug}` },
    // Kept out of search results until the contest pages are public.
    ...(CONTEST_PAGES_LIVE ? {} : { robots: { index: false, follow: false } }),
    openGraph: { type: "website", siteName: `${fest.name} ${fest.year}`, title, description: page.description, url: `/events/${slug}`, images: [image] },
    twitter: { card: "summary_large_image", title, description: page.description, images: [image.url] },
  };
}

export default async function ContestPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = events.find((x) => x.slug === slug);
  const page = eventPages[slug];
  if (!e || !page) notFound();
  return <EventPageLayout page={page} name={e.name} hero={<EventHero slug={slug} lead={page.about.split(/(?<=\.)\s/)[0]} registerHref={page.registerHref} rulebookHref={page.rulebookHref} scene={null} />} />;
}
