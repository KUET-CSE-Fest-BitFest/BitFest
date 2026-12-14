import type { IconName } from "@/components/site/Icons";

// The student organizer committee's coordinator for each event, from the proposal's committee page
// (the two online AI events' coordinators were named by the organisers later). Personal
// phone numbers and emails are left out until each coordinator agrees to publish theirs; questions go to the
// festival address with the event in the subject.
export type Coordinator = { event: string; href: string; icon: IconName; name?: string; role?: string };
export const coordinators: Coordinator[] = [
  { event: "AI-Driven Solutions for Bangladesh’s Needs", href: "/events/ai-solutions", icon: "spark", name: "Al-Mubtasim Preom" },
  { event: "AI Hackathon", href: "/events/ai-hackathon", icon: "spark", name: "Md. Nayeem", role: "President, Bit2Byte" },
  { event: "Imagine the Future with AI", href: "/events/imagine-ai", icon: "spark", name: "Rezuan Mustafa Hasan" },
  { event: "Project Showcase", href: "/events/project-showcase", icon: "bulb", name: "Shoaib Hasan Niloy", role: "Vice President, Bit2Byte" },
  { event: "Inter-University Programming Contest (IUPC)", href: "/events/iupc", icon: "code", name: "Mohammad Abu Daud Sharif", role: "President, SGIPC" },
  { event: "Three-Minute Thesis (3MT)", href: "/events/3mt", icon: "talk", name: "Abdullah Al Saif", role: "Public Relations Officer, KMiNDS · Chair, IEEE CS KUET SBC" },
  { event: "Datathon", href: "/events/datathon", icon: "chart", name: "Md. Jahid Hasan Jim", role: "Domain Lead (Computer Vision), KMiNDS" },
  { event: "Capture the Flag (CTF)", href: "/events/ctf", icon: "flag", name: "Md. Masum Molla", role: "President, KCSC" },
  { event: "Tech Business Case Competition", href: "/events/it-case", icon: "case", name: "Md. Ariyan Aftab Spandan", role: "Public Relations Officer, KMiNDS" },
  { event: "Line-Following Robot Competition (LFR)", href: "/events/lfr", icon: "robot", name: "Md. Abdullah Al Noman", role: "President, HACK" },
  { event: "Soccer Bot", href: "/events/soccer-bot", icon: "robot", name: "Sheikh Md. Galib Mahim", role: "General Secretary, HACK" },
  { event: "AI & ICT Olympiads", href: "/events#ai-ict-olympiad", icon: "medal", name: "Abdullah Md. Shah Poran", role: "Media Secretary, IEEE CS KUET SBC" },
  { event: "Gaming Tournament", href: "/events/gaming", icon: "game", name: "Tawhidul Hasan", role: "General Secretary, IEEE CS KUET SBC" },
];
