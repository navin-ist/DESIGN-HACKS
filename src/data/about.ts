export interface AboutBlock {
  id: string;
  title: string;
  eyebrow: string;
  body: string;
  points?: readonly string[];
  ctaLabel?: string;
  ctaUrl?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export const ABOUT_SNIPPET = {
  heading: "About Design Hacks 2027",
  body: "Design Hacks 2027, organised by CEG Tech Forum (CTF), College of Engineering, Guindy, Anna University, is an engineering design hackathon across four independent tracks: Mechanical, Civil, EEE, and ECE. Progress through Round 1 (Open Challenge), Round 2 (Concept Arena), and Round 3 (24-Hour Offline Hackathon at CEG with 32 shortlisted teams).",
  callout:
    "Transform ideas into feasible solutions through research, design, and adaptability.",
} as const;

export const ABOUT_PAGE_BLOCKS: readonly AboutBlock[] = [
  {
    id: "about-design-hacks",
    eyebrow: "ENGINEERING DESIGN HACKATHON • 2027",
    title: "About Design Hacks 2027",
    body: "Design Hacks 2027, organised by CEG Tech Forum (CTF), College of Engineering, Guindy, Anna University, is an engineering design hackathon that brings together innovative minds across four distinct engineering tracks: Mechanical, Civil, Electrical and Electronics Engineering (EEE), and Electronics and Communication Engineering (ECE). Each track operates independently, with its own problem statements, participants, and evaluation process.",
    imageSrc: "/design-hacks-logo.png",
    imageAlt: "Design Hacks 2027 Logo",
  },
  {
    id: "ceg-tech-forum",
    eyebrow: "EST. 2006 • ISO 9001:2015",
    title: "CEG Tech Forum",
    body: "The CEG Tech Forum (CTF) is a student-run technical organization dedicated to nurturing ideas to fruition. CTF was established as the student wing of CEG in 2006 and follows an ISO 9001:2015-certified process, fostering a balanced perspective of academic theoretical knowledge and its practical implementation through projects, workshops, and technical activities. CTF is the brain behind Kurukshetra and flagship engineering challenges on the CEG campus.",
    ctaLabel: "Know more",
    ctaUrl: "https://cegtechforum.in",
    imageSrc: "/about-ctf-logo.png",
    imageAlt: "CEG Tech Forum Logo",
  },
  {
    id: "kurukshetra",
    eyebrow: "THE BATTLE OF BRAINS",
    title: "Kurukshetra",
    body: "Kurukshetra is the flagship international techno-management fest of CEG Tech Forum, attracting around 20,000 participants from across the country. It was the first technical festival to receive UNESCO patronage and the first student-run festival to maintain such standards, uniting the brightest engineering minds through technical events, workshops, and lectures.",
    ctaLabel: "Know more",
    ctaUrl: "https://kurukshetraceg.org.in",
    imageSrc: "/about-kurukshetra-logo.png",
    imageAlt: "Kurukshetra — The Battle of Brains Logo",
  },
] as const;
