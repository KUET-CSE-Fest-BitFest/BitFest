import SiteShell from "@/components/site/SiteShell";

export default function NotFound() {
  return (
    <SiteShell>
      <section className="bf-sec">
        <div className="bf-wrap">
          <h1 className="bf-h1">This page does not exist</h1>
          <span aria-hidden className="bf-rule" />
          <p className="bf-lead mt-6">The address may have changed. Every event is listed on the events page.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/events" className="bf-btn">See all events</a>
            <a href="/" className="bf-btn bf-btn-line">Go to the home page</a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
