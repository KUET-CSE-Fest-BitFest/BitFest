import { fest } from "@/lib/fest";

/** The fest's name over two lines, with the motto under it in italic on one line (sized from the
    title so it is never wider than "Innovation Festival"), lit by a soft pool of green behind it.
    The landing hero uses the large size; the contest pages use "sm" above the contest's name. */
export default function FestTitle({ size = "lg", className = "" }: { size?: "lg" | "sm"; className?: string }) {
  const big = size === "lg";
  return (
    <div className={`hero-head relative z-[5] flex flex-col items-center gap-2 text-center lg:gap-2.5 ${className}`}>
      <h1 className={`text-balance font-semibold leading-[1.03] tracking-[-0.035em] text-ink ${big ? "text-[clamp(32px,9.8vw,46px)] lg:text-[clamp(40px,3.8vw,64px)]" : "text-[clamp(28px,8.6vw,38px)] lg:text-[clamp(32px,2.9vw,48px)]"}`}>
        4th KUET CSE<br />Innovation Festival
      </h1>
      <p
        className={`hero-in rd-motto motto-glow whitespace-nowrap px-[0.2em] font-medium italic leading-[1.3] tracking-[-0.01em] ${big ? "text-[clamp(10px,3.1vw,14.5px)] lg:text-[clamp(12.6px,1.19vw,20px)]" : "text-[clamp(9px,2.7vw,12px)] lg:text-[clamp(10px,0.91vw,15px)]"}`}
        style={{ animationDelay: "0.1s" }}
      >
        {fest.motto}
      </p>
    </div>
  );
}
