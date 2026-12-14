import type { Metadata } from "next";
import CseAssociationLogo from "@/components/redesign/ui/CseAssociationLogo";
import Icon, { type IconName } from "@/components/site/Icons";
import MapCard from "@/components/site/MapCard";
import SiteShell, { Head } from "@/components/site/SiteShell";
import { categories, clubLogos, events, fest, ogImage } from "@/lib/fest";
import { campusPhoto, coaches, khulnaPhotos, trains, wayPhotos, type Photo } from "@/lib/khulna";

/* The About page follows csefest.ruet.ac.bd/about section by section (title band, why come, how to get here, details),
   plus the organisers' logos, with BitFest's content and theme, left-aligned on the full width like every other page. */

const title = `About · ${fest.name} ${fest.year}`;
const description = `About the ${fest.edition}, why to come to Khulna, and how to reach KUET by air, train or road.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { type: "website", siteName: `${fest.name} ${fest.year}`, title, description, url: "/about", images: [{ url: ogImage("home"), width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage("home")] },
};

const LAST = [{ k: "Participants", v: "2,000+" }, { k: "Universities", v: "100" }, { k: "Visitors", v: "7,000" }];

/** The clubs that run the events, each with its full name ("Hardware Acceleration Club of KUET (HACK)" and
    "Bit2Byte (Software ... of KUET)" both give the long part). The CSEFest team is not a club. */
const CLUBS = Object.entries(clubLogos).filter(([, c]) => c.short !== "CSEFest team").map(([name, c]) => {
  const m = name.match(/^(.*) \((.*)\)$/);
  return { ...c, full: !m ? name : m[2] === c.short ? m[1] : m[2] };
});

const WAYS: { icon: IconName; photo: Photo; title: string; text: string }[] = [
  { icon: "plane", photo: wayPhotos.air, title: "By air", text: "Jashore Airport, about 57 km from campus. 45 minutes from Dhaka, then about 1.5 hours by road." },
  { icon: "train", photo: wayPhotos.train, title: "By train", text: "Khulna Railway Station, 11–14 km from campus. From Dhaka: about 3 h 45 min on the Jahanabad Express, 8⁠–⁠9 hours on the Sundarban or Chitra." },
  { icon: "bus", photo: wayPhotos.road, title: "By road", text: "4–5 hours from Dhaka over the Padma Bridge. Via Jashore, get off at Fulbarigate, 1.2 km from campus." },
  { icon: "local", photo: wayPhotos.city, title: "Around the city", text: "Take an auto-rickshaw or easy bike and say “KUET, Fulbarigate”." },
];

function Img({ p, sizes, className }: { p: Photo; sizes: string; className?: string }) {
  const s = (k: string) => `/khulna/${p.file}-${k}.webp`;
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={className} src={s("md")} srcSet={`${s("sm")} 640w, ${s("md")} 1080w, ${s("lg")} ${p.h === 810 ? 1440 : 1920}w`} sizes={sizes} width={p.w} height={p.h} loading="lazy" decoding="async" alt={p.alt} />;
}

export default function About() {
  const credits = [...khulnaPhotos, ...Object.values(wayPhotos)];
  return (
    <SiteShell>
      <header className="bf-band bf-band-title bf-band-left">
        <div className="bf-wrap">
          <h1 className="bf-h1">About {fest.name} {fest.year}</h1>
          <span aria-hidden className="bf-rule" />
          <p className="bf-lead">The {fest.edition}: {events.length} events in {categories.length} categories, with online rounds in January and finals at KUET on 5–6 February.</p>
          <div className="bf-past">
            <h2>Last edition, January 2025</h2>
            <dl className="bf-counts">{LAST.map((x) => <div key={x.k}><dt>{x.k}</dt><dd>{x.v}</dd></div>)}</dl>
          </div>
        </div>
      </header>

      <section id="family" aria-labelledby="family-h" className="bf-band bf-band-left bf-mint">
        <div className="bf-wrap">
          <h2 id="family-h" className="bf-h2">The BitFest family</h2>
          <span aria-hidden className="bf-rule" />
          <p className="bf-lead">Organised by the CSE Association with six student clubs of KUET.</p>
          <div className="bf-family">
            <div className="bf-family-lead">
              <CseAssociationLogo tone="ink" className="bf-family-mark" alt="" />
              <h3 className="sr-only">CSE Association</h3>
              <p>Department of Computer Science and Engineering, KUET</p>
            </div>
            <ul>
              {CLUBS.map((c) => (
                <li key={c.short}>
                  {/* Equal visual weight: width grows with the square root of the logo's proportions. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <span><img src={c.logo} width={c.w} height={c.h} alt="" loading="lazy" decoding="async" style={{ ["--lw" as string]: Math.sqrt(c.w / c.h).toFixed(3) }} /></span>
                  <h3>{c.short}</h3>
                  <p>{c.full}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="khulna" aria-labelledby="khulna-h" className="bf-band bf-band-left">
        <div className="bf-wrap">
          <h2 id="khulna-h" className="bf-h2">Why come to Khulna</h2>
          <span aria-hidden className="bf-rule" />
          <p className="bf-lead">Khulna is a city of rivers at the edge of the Sundarbans, with two UNESCO World Heritage Sites in reach.</p>
          <ul className="bf-cards">
            {khulnaPhotos.map((p) => (
              <li key={p.file} className="bf-card">
                <Img p={p} sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw" className="bf-card-img" />
                <div className="bf-card-body">
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="reach" aria-labelledby="reach-h" className="bf-band bf-band-left bf-mint">
        <div className="bf-wrap">
          <h2 id="reach-h" className="bf-h2">How to get here</h2>
          <span aria-hidden className="bf-rule" />
          <p className="bf-lead">The festival is held on the KUET campus at Fulbarigate, in the north of Khulna.</p>
          <div className="bf-place">
            <MapCard />
            <figure className="bf-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={campusPhoto.src} width={campusPhoto.w} height={campusPhoto.h} alt={campusPhoto.alt} loading="lazy" decoding="async" className="bf-place-img" />
              <figcaption>{campusPhoto.title}</figcaption>
            </figure>
          </div>
          <ul className="bf-ways">
            {WAYS.map((w) => (
              <li key={w.title} className="bf-card">
                <Img p={w.photo} sizes="(min-width: 1024px) 275px, (min-width: 640px) 50vw, 100vw" className="bf-card-img" />
                <span aria-hidden className="bf-way-icon"><Icon name={w.icon} size={22} /></span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Laid out as the home page's Questions: the heading on the left, the list beside it. */}
      <section id="details" aria-labelledby="details-h" className="bf-sec">
        <div className="bf-wrap bf-faq">
          <div>
            <Head id="details-h" title="Travel details" sub="Times are approximate, so check before you travel." />
            <a href="/contact" className="bf-link mt-4">Contact the organisers</a>
          </div>
          <div className="bf-more !mx-0 !mt-0 !max-w-none">
            <details>
              <summary>Train times from Dhaka</summary>
              <table className="bf-table">
                <caption className="sr-only">Trains from Dhaka to Khulna</caption>
                <thead><tr><th scope="col">Train</th><th scope="col">Leaves Dhaka</th><th scope="col">Reaches Khulna</th><th scope="col">No service</th></tr></thead>
                <tbody>
                  {trains.map((t) => (
                    <tr key={t.name}><th scope="row">{t.name}<small className="block text-[14px] font-normal text-muted">{t.via}</small></th><td data-k="Leaves">{t.leaves}</td><td data-k="Arrives">{t.arrives}</td><td data-k="No service">{t.off}</td></tr>
                  ))}
                </tbody>
              </table>
              <p className="bf-note mt-4">The Sundarban Express also stops at Daulatpur, about 5 km from campus. From the north-west, the Kapotaksha and Sagardari Express run from Rajshahi, and the Rupsha and Simanta Express from Chilahati. <a className="bf-inline" href="https://eticket.railway.gov.bd/" target="_blank" rel="noreferrer">Book on the Bangladesh Railway site</a>.</p>
            </details>
            <details>
              <summary>Coach routes from other cities</summary>
              <table className="bf-table">
                <caption className="sr-only">Usual coach routes to Khulna</caption>
                <thead><tr><th scope="col">From</th><th scope="col">Usual route</th><th scope="col">Time</th></tr></thead>
                <tbody>
                  {coaches.map((c) => (
                    <tr key={c.from}><th scope="row">{c.from}</th><td data-k="Route">{c.via}</td><td data-k="Time">{c.time}</td></tr>
                  ))}
                </tbody>
              </table>
              <p className="bf-note mt-4">Coaches into the city stop at the Sonadanga bus terminal, 11 to 12 km from campus. Some go on to Fulbarigate, so ask when you book.</p>
            </details>
            <details>
              <summary>Photo credits</summary>
              <p className="bf-note pt-2">
                From Wikimedia Commons, resized and cropped; the KUET bus photo is also brightened.{" "}
                {credits.map((p, i) => (
                  <span key={p.file}>
                    <a className="bf-inline" href={p.source} target="_blank" rel="noreferrer">{p.name ?? p.title}</a> by {p.by}, <a className="bf-inline" href={p.licenceUrl} target="_blank" rel="noreferrer">{p.licence}</a>{i < credits.length - 1 ? "; " : "."}
                  </span>
                ))}
              </p>
            </details>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
