/**
 * Central Event Configuration — K! Hacks 4.0: Jatayu Edition
 * Source of truth: K! Hacks 4.0 original website (https://k-hacks.kurukshetraceg.org.in/)
 */

export const UNSTOP_REGISTRATION_URL: string =
  "https://unstop.com/o/jtDaxhk?lb=ZcebI0GU&utm_medium=Share&utm_source=vhcnzgkj55361&utm_campaign=Competitions";

export const COUNTDOWN_TARGET = "2026-12-02T00:00:00+05:30";

export const MENTOR_FORM_URL_BANNER = "https://forms.gle/d85LSbL23V3Tz6o58";
export const MENTOR_FORM_URL_FOOTER = "https://forms.gle/d85LSbL23V3Tz6o58";

export const PPT_TEMPLATE_PATH = "/Design_Hacks_2027_Template.pptx";
export const PPT_TEMPLATE_FILENAME = "Design_Hacks_2027_Template.pptx";
export const ROUND1_PS_PDF_PATH = "/Round_1_Problem_Statements.pdf";
export const ROUND1_PS_PDF_FILENAME = "Design_Hacks_2027_Round_1_Problem_Statements.pdf";

export const FORMSUBMIT_ENDPOINT = "https://formsubmit.co/designhacks@cegtechforum.in";

export const EXTERNAL_LINKS = {
  ctfHome: "https://www.cegtechforum.in/",
  ctfPortal: "https://cegtechforum.in/",
  kurukshetra: "https://kurukshetraceg.org.in/",
  kurukshetraHttp: "http://kurukshetraceg.org.in/",
  annaUniversityMaps: "https://maps.app.goo.gl/pyycp5uSEGo6K7zk6",
  instagram: "https://www.instagram.com/ceg_tech_forum/",
  facebook: "https://www.facebook.com/techforum.ceg/",
  twitterX: "https://x.com/CEG_Tech_Forum",
  linkedin: "https://www.linkedin.com/in/cegtechforum/",
} as const;

export const EVENT_CONTACTS = {
  email: "designhacks@cegtechforum.in",
  accommodationPhone: "+91 89397 62653",
  coordinators: [
    { name: "Harini K", phone: "+91 6379085507" },
    { name: "Rama Chella Dharshini K", phone: "+91 9025687188" },
    { name: "Surya S", phone: "+91 7868011507" },
    { name: "Mohamed Abdul Hameed P", phone: "+91 6381359628" },
    { name: "Pavithra Devi B", phone: "+91 9489834466" },
    { name: "Abdullah S", phone: "+91 7397472274" },
  ],
} as const;

export const NAV_ITEMS = [
  { label: "About", targetId: "about", path: "/#about" },
  { label: "Tracks", targetId: "tracks", path: "/tracks" },
  { label: "Prizes", targetId: "prizes", path: "/prizes" },
  { label: "Timeline", targetId: "timeline", path: "/timeline" },
  { label: "Rules", isRulesModal: true, path: "/rules" },
  { label: "Mentorship", targetId: "sponsor-call", path: "/mentorship" },
  { label: "FAQs", targetId: "faqs", path: "/faqs" },
  { label: "Contact", targetId: "footer", path: "/contact" },
] as const;

export const ROUTE_SECTION_MAP: Record<
  string,
  { sectionId?: string; openRules?: boolean; title: string }
> = {
  "/": { title: "Design Hacks 2027 | CEG TECH FORUM" },
  "/about": { title: "About | Design Hacks 2027" },
  "/tracks": { sectionId: "tracks", title: "Tracks | Design Hacks 2027" },
  "/prizes": { sectionId: "prizes", title: "Prizes | Design Hacks 2027" },
  "/timeline": { sectionId: "timeline", title: "Timeline | Design Hacks 2027" },
  "/rules": { openRules: true, title: "Rules & Eligibility | Design Hacks 2027" },
  "/mentorship": { sectionId: "sponsor-call", title: "Mentorship | Design Hacks 2027" },
  "/faqs": { sectionId: "faqs", title: "FAQs | Design Hacks 2027" },
  "/contact": { sectionId: "footer", title: "Contact | Design Hacks 2027" },
};
