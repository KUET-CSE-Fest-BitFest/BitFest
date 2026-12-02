// Who can enter and how each contest is evaluated, for the contest pages' "Who can take part" and
// "Evaluation" sections. The criteria are the same judging notes the prize section and FAQs carry
// (lib/eventPages, from the BitFest 4.0 proposal), split into a list.
import type { FestEvent } from "./fest";

export const evaluation: Record<string, { method: string; criteria: string[] }> = {
  "ai-solutions": { method: "Posters are scored by the judges on:", criteria: ["Relevance to Bangladesh", "Feasibility of the AI approach", "Expected impact", "Poster clarity"] },
  "ai-hackathon": { method: "Finalists are judged on:", criteria: ["Problem fit", "Technical depth", "A working demo", "The pitch"] },
  "imagine-ai": { method: "Entries are scored by the judges on:", criteria: ["Originality", "Depth of insight", "Plausibility", "Quality of writing"] },
  "project-showcase": { method: "Judges visit every stall and score:", criteria: ["Innovation", "Technical complexity", "Practicality", "Presentation"] },
  iupc: { method: "Teams are ranked under ICPC rules:", criteria: ["Problems solved", "Total penalty time, to break ties"] },
  "inter-college-ai-ict-olympiad": { method: "Students are ranked on:", criteria: ["Score on the olympiad paper", "Completion time, to break ties"] },
  "inter-school-ai-ict-olympiad": { method: "Students are ranked on:", criteria: ["Score on the olympiad paper", "Completion time, to break ties"] },
  "3mt": { method: "Each three-minute talk is judged on:", criteria: ["Clarity", "Engagement", "Impact"] },
  datathon: { method: "The final is judged first on the score, then on the work:", criteria: ["Score on a hidden test set", "Approach", "Presentation"] },
  ctf: { method: "Teams are ranked on the live scoreboard:", criteria: ["Points from captured flags", "Time, to break ties"] },
  "it-case": { method: "Teams are judged on:", criteria: ["Analysis", "Feasibility", "Financial reasoning", "The final defence"] },
  lfr: { method: "Robots are ranked on:", criteria: ["The fastest valid run", "Track completion"] },
  "soccer-bot": { method: "Teams are ranked on:", criteria: ["Match results in the group stage", "Match results in the knockout"] },
  gaming: { method: "Winners are decided by:", criteria: ["Match results under each title's tournament rules"] },
};

/** "Individual" or the team's limit, from the contest's team size. */
export function participation(e: FestEvent): { kind: "Individual" | "Team"; detail: string } {
  if (e.slug === "gaming") return { kind: "Team", detail: "1 to 5 players, depending on the game: Valorant teams of up to 5; FIFA and NFS are played solo." };
  if (e.team === "1") return { kind: "Individual", detail: "Enter on your own: one participant per entry." };
  if (e.team === "3 + coach") return { kind: "Team", detail: "Teams of up to 3 members, plus a coach." };
  const n = e.team.replace(/^Up to /i, "");
  return { kind: "Team", detail: `Teams of up to ${n} members.` };
}

/** The fee in plain words, one line per part: what is free, what is paid, and by whom. */
export function feeLines(e: FestEvent): string[] {
  if (e.slug === "gaming") return ["Valorant: BDT 1,500 per team", "FIFA: BDT 400 per person", "NFS: BDT 300 per person"];
  const bdt = e.fee.match(/BDT [\d,]*\d/)?.[0] ?? e.fee;
  if (e.fee.includes("Free prelim")) return ["Preliminary: free", `Final: ${bdt} per team`];
  if (e.fee.includes("paid at")) return [`${bdt} per team`, "Paid at the preliminary"];
  return [e.fee.includes("per person") ? e.fee : `${bdt} per team`];
}

/** A short plain-English paragraph on who takes part and how, from the contest's own facts. */
export function whoText(e: FestEvent): string {
  const who = e.slug === "inter-school-ai-ict-olympiad" ? "school student" : e.slug === "inter-college-ai-ict-olympiad" ? "college student" : e.slug === "iupc" ? "university student" : "participant";
  const fee = e.fee.includes("Free prelim") ? `The online first round is free; teams that reach the final pay ${e.fee.split("·")[1]?.trim().replace(" onsite", "")}.` : `The fee is ${e.fee}.`;
  const where = e.day === "Online" ? "Everything happens online, so you do not need to travel to KUET." : `The final is held on the KUET campus in Khulna on ${e.day} 2027.`;
  const seats = e.onsite === "Open" ? "" : ` There are places for ${e.onsite} in the final.`;
  if (e.slug === "gaming") return `Each game has its own entry: Valorant is played by teams of up to 5, while FIFA and NFS are played alone. Any ${who} can join. Each game has its own fee (${e.fee}). ${where}${seats}`;
  if (e.team === "1") return `You take part on your own. Any ${who} can join. You register online yourself. ${fee} ${where}${seats}`;
  const n = e.team.replace(/^Up to /i, "").replace(" + coach", "");
  const coach = e.team.includes("coach") ? ", plus one coach" : "";
  return `You take part as a team of up to ${n} people${coach}. Every member must be a ${who}. The team registers online. ${fee} ${where}${seats}`;
}

/** Who may enter: everyone, except the Olympiads (their own level) and IUPC (university teams). */
export const eligible = (e: FestEvent) => whoCanEnter(e).short;

/** Who may enter each contest, from the final proposal's "Who Can Participate": open to everyone, in every
    event; the Inter-School and Inter-College Olympiads are, by format, for school and college students,
    and IUPC is for university teams (confirmed by the organizers, 2 December 2026). Full rules come with
    each rulebook. `short` is the headline, `note` the line under it. */
export function whoCanEnter(e: FestEvent): { short: string; note: string } {
  switch (e.slug) {
    case "inter-college-ai-ict-olympiad":
      return { short: "College students", note: "One student per entry." };
    case "inter-school-ai-ict-olympiad":
      return { short: "School students", note: "One student per entry." };
    case "iupc":
      return { short: "University teams", note: "Each team brings a coach." };
    default:
      return { short: "Open to everyone", note: "Students, researchers and young professionals, from Bangladesh or abroad." };
  }
}

/** Team size as a headline and a note. */
export function teamLine(e: FestEvent) {
  if (e.slug === "gaming") return { v: "1 to 5 players", d: "Valorant in teams of five; FIFA and NFS alone." };
  if (e.team === "1") return { v: "Individual", d: "One person per entry." };
  if (e.team === "3 + coach") return { v: "Up to 3 members", d: "Plus one coach." };
  return { v: `Up to ${e.team.replace(/^Up to /i, "")} members`, d: "" };
}
