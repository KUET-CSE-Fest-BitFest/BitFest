import { generalFaqs } from "@/lib/faqs";
import { Head } from "./SiteShell";

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="bf-more !mx-0 !mt-0 !max-w-none">
      {items.map((f) => (
        <details key={f.q}><summary>{f.q}</summary><p className="text-soft">{f.a}</p></details>
      ))}
    </div>
  );
}

/** The general questions on the home page. */
export default function HomeFaq() {
  return (
    <section id="faq" aria-labelledby="faq-h" className="bf-sec">
      <div className="bf-wrap bf-faq">
        <div>
          <Head id="faq-h" title="Questions" />
          <a href="/faq" className="bf-link mt-4">All questions, by event</a>
        </div>
        <FaqList items={generalFaqs} />
      </div>
    </section>
  );
}
