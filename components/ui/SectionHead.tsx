/* Section heading for the contest pages: number, rule and label, then a sentence-case headline kept
   smaller than the page's title and the contest's name. Centred by default. */
export default function SectionHead({
  eyebrow,
  title,
  sub,
  n,
  align = "center",
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub?: string;
  n?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`flex flex-col gap-3 ${align === "center" ? "items-center text-center" : ""}`}>
      <p data-reveal className="flex items-center gap-3 text-[15px] font-medium text-muted">
        {n && <span className="tabular-nums text-orange">{n}</span>}
        <span aria-hidden className="h-px w-8 bg-line-2" />
        {eyebrow}
      </p>
      <h2 data-reveal className="max-w-[820px] text-balance text-[clamp(26px,2.5vw,38px)] font-semibold leading-[1.1] tracking-[-0.03em]">
        {title}
      </h2>
      {sub && (
        <p data-reveal className="max-w-[640px] text-balance text-[16px] leading-relaxed text-soft md:text-[17px]">
          {sub}
        </p>
      )}
    </div>
  );
}
