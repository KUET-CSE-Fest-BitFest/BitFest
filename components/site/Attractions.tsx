import { Head } from "./SiteShell";

/* Special attractions, each as a few short points. The facts are the proposal's (Who Can
   Participate; Attractions for Foreign Students; the event descriptions for the olympiads, 3MT and Datathon). */
const groups = [
  {
    who: "School and college students",
    points: ["Compete individually", "AI, ICT, computing and logic", "Onsite on Friday, 5 February"],
    links: [{ href: "/events/inter-school-ai-ict-olympiad", label: "Inter-School Olympiad" }, { href: "/events/inter-college-ai-ict-olympiad", label: "Inter-College Olympiad" }],
  },
  {
    who: "Researchers",
    points: ["Your research in three minutes", "For a non-specialist audience", "Data-driven solutions in the Datathon"],
    links: [{ href: "/events/3mt", label: "Three-Minute Thesis" }, { href: "/events/datathon", label: "Datathon" }],
  },
  {
    who: "Foreign students",
    points: ["Online rounds open from any country", "Rules, briefings and judging in English", "Finalists: visa letter, stay, meals, transport"],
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
              <ul className="bf-list">{g.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <ul className="bf-attr-links" aria-label={`Events for ${g.who.toLowerCase()}`}>
                {g.links.map((l) => <li key={l.href}><a className="bf-link" href={l.href}>{l.label}</a></li>)}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
