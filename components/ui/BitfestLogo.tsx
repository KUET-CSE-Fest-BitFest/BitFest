import Image from "next/image";
import logo from "./bitfest-logo-light.svg";

/* The BitFest 4.0 logo as supplied (gold badge, white lettering for dark pages). Used as an image file:
   the SVG's gradient ids would clash if it were inlined twice. */
export default function BitfestLogo() {
  return <Image src={logo} alt="BitFest 4.0" priority className="h-[46px] w-auto sm:h-[58px]" />;
}
