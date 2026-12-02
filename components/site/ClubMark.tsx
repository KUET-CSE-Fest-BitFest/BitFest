import { clubOf, type FestEvent } from "@/lib/fest";

/* The club that runs an event, with its own logo.
   - default: "Organised by <club>" (lists, cards); `size="md"`: the pill under an event's title.
   - `full`: the club's full name (the event page's facts).
   - `plain`: the short name only, followed by `extra` (the events path, where every row has one). */
export default function ClubMark({ e, size = "sm", full = false, plain = false, extra }: { e: FestEvent; size?: "sm" | "md"; full?: boolean; plain?: boolean; extra?: string }) {
  const c = clubOf(e);
  if (!c) return null;
  return (
    <span className="bf-club" data-size={size}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={c.logo} width={c.w} height={c.h} alt="" loading="lazy" decoding="async" />
      <span>{full ? e.club : plain ? <><b>{c.short}</b>{extra && <> · {extra}</>}</> : <>Organised by <b>{c.short}</b></>}</span>
    </span>
  );
}
