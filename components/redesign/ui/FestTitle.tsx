import { fest } from "@/lib/fest";

/** The fest's full name, always on one line (sized from its container, so it fits a 320px phone and a
    wide screen alike), with the motto under it. Used by the backup landing pages; the live pages draw
    theirs in components/site. */
export default function FestTitle({ className = "" }: { size?: "lg" | "sm"; className?: string }) {
  return (
    <div className={`hero-head relative z-[5] flex w-full flex-col items-center gap-2 text-center [container-type:inline-size] lg:gap-2.5 ${className}`}>
      <h1 className="whitespace-nowrap text-[min(5.1cqw,60px)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">{fest.edition}</h1>
      <p className="hero-in rd-motto motto-glow whitespace-nowrap px-[0.2em] text-[min(3.1cqw,19px)] font-medium italic leading-[1.3]" style={{ animationDelay: "0.1s" }}>{fest.motto}</p>
    </div>
  );
}
