import TeamsSlider from "@/components/redesign/gallery/TeamsSlider";
import { Head } from "./SiteShell";

/** "From the last edition": the framed slider of BitFest 2025, full width so its neighbours fade at the edges. */
export default function HomeGallery() {
  return (
    <section id="gallery" aria-labelledby="gallery-h" className="bf-sec bf-hall bf-dark">
      <div className="bf-wrap"><Head id="gallery-h" title="From the last edition" /></div>
      <div className="bf-hall-show"><TeamsSlider sizes="(max-width: 767px) 92vw, min(76vw, 1240px)" /></div>
    </section>
  );
}
