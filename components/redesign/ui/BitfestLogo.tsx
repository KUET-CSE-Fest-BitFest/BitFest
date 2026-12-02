import Image from "next/image";
import light from "./bitfest-logo-light.svg";
import ink from "./bitfest-logo-ink.svg";

/* The BitFest 4.0 logo as supplied: gold badge with white lettering ("light", for emerald and other dark
   grounds) or black lettering ("ink", for the ivory pages). Used as an image file: the SVG's gradient ids
   would clash if it were inlined twice. */
export default function BitfestLogo({ className = "h-[40px] w-auto sm:h-[48px]", tone = "light", priority = true, alt = "BitFest 4.0" }: { className?: string; tone?: "light" | "ink"; priority?: boolean; alt?: string }) {
  return <Image src={tone === "ink" ? ink : light} alt={alt} priority={priority} className={className} />;
}
