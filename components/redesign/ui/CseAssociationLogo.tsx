import Image from "next/image";
import light from "./cse-association-logo-light.svg";
import ink from "./cse-association-logo-ink.svg";

/* The CSE Association's logo, redrawn as a vector from the association's logo image: the emblem over its
   lettering, on a clear ground. White lettering ("light") is for emerald and other dark grounds, dark
   lettering ("ink") for the ivory pages. */
export default function CseAssociationLogo({ className = "h-[40px] w-auto", tone = "light", alt = "CSE Association, KUET" }: { className?: string; tone?: "light" | "ink"; alt?: string }) {
  return <Image src={tone === "ink" ? ink : light} alt={alt} className={className} />;
}
