import { Head } from "./SiteShell";

/* Special attractions, in the proposal's own words (Who Can Participate; Attractions for Foreign Students; the
   event descriptions for the olympiads, 3MT and Datathon). */
const groups = [
  {
    who: "School and college students",
    what: "The Inter-School and Inter-College AI & ICT Olympiads: students compete individually on artificial intelligence, information and communication technology, computing fundamentals and logical problem-solving, onsite on Friday, 5 February.",
    links: [{ href: "/events/inter-school-ai-ict-olympiad", label: "Inter-School Olympiad" }, { href: "/events/inter-college-ai-ict-olympiad", label: "Inter-College Olympiad" }],
  },
  {
    who: "Researchers",
    what: "Present your research in just three minutes to a non-specialist audience at the Three-Minute Thesis, or analyse datasets and develop data-driven solutions in the Datathon.",
    links: [{ href: "/events/3mt", label: "Three-Minute Thesis" }, { href: "/events/datathon", label: "Datathon" }],
  },
  {
    who: "Foreign students",
    what: "Online rounds open from any country, with English rulebooks, briefings and judging. Finalists receive an official invitation letter from the Department of CSE, KUET, to support visa applications, plus accommodation, meals and local transport.",
    links: [{ href: "/events/ai-solutions", label: "AI-Driven Solutions" }, { href: "/events/imagine-ai", label: "Imagine the Future with AI" }],
  },
];

export default function Attractions() {
  return (
    <section id="attractions" aria-labelledby="attractions-h" className="bf-sec bf-sec-news">
      <div className="bf-wrap">
        <Head id="attractions-h" title="Special attractions" sub="Open to everyone, in every event: school, college and university students, researchers, young professionals and participants from outside Bangladesh." />
        <ul className="bf-attr">
          {groups.map((g) => (
            <li key={g.who}>
              <h3>{g.who}</h3>
              <p>{g.what}</p>
              <ul aria-label={`Events for ${g.who.toLowerCase()}`}>
                {g.links.map((l) => <li key={l.href}><a className="bf-link" href={l.href}>{l.label}</a></li>)}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
