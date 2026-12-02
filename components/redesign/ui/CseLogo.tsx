import Image from "next/image";
import logo from "./cse-logo.webp";

/* The Department of CSE's logo, from the original artwork in the BitFest 2025 banner file. */
export default function CseLogo({ className = "h-[40px] w-auto", alt = "Department of Computer Science and Engineering, KUET", priority = true }: { className?: string; alt?: string; priority?: boolean }) {
  return <Image src={logo} alt={alt} priority={priority} className={className} />;
}
