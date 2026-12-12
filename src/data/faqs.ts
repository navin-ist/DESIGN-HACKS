export type FaqCategory =
  | "ALL"
  | "GENERAL"
  | "REGISTRATION"
  | "ROUND 1"
  | "ROUND 2"
  | "ROUND 3"
  | "ACCOMMODATION"
  | "IMPORTANT INFO";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: Exclude<FaqCategory, "ALL">;
}

export const FAQ_CATEGORIES: readonly FaqCategory[] = [
  "ALL",
  "GENERAL",
  "REGISTRATION",
  "ROUND 1",
  "ROUND 2",
  "ROUND 3",
  "ACCOMMODATION",
  "IMPORTANT INFO",
] as const;

export const FAQS: readonly FaqItem[] = [
  {
    id: "faq-1",
    category: "GENERAL",
    question: "1. What is Design Hacks 2027?",
    answer:
      "Design Hacks 2027 is an engineering design hackathon organised by CEG Tech Forum (CTF), College of Engineering, Guindy, Anna University. It challenges students to identify real-world problems, develop innovative ideas and propose technically feasible engineering solutions through three progressive rounds.",
  },
  {
    id: "faq-2",
    category: "GENERAL",
    question: "2. Who can participate in Design Hacks 2027?",
    answer:
      "All currently enrolled engineering students are eligible to participate. Students from different engineering colleges can also form a team.",
  },
  {
    id: "faq-3",
    category: "GENERAL",
    question: "3. What are the different tracks in Design Hacks?",
    answer:
      "Design Hacks consists of four independent engineering tracks: Mechanical Engineering, Civil Engineering, Electrical and Electronics Engineering (EEE), and Electronics and Communication Engineering (ECE). Each track has its own problem statements, participating teams and evaluation process.",
  },
  {
    id: "faq-4",
    category: "GENERAL",
    question: "4. Can students from different colleges form a team?",
    answer:
      "Yes. Students from different engineering colleges can form a team, provided all members meet the eligibility criteria.",
  },
  {
    id: "faq-5",
    category: "GENERAL",
    question: "5. What is the team size?",
    answer:
      "Each team must consist of a minimum of 3 and a maximum of 4 members.",
  },
  {
    id: "faq-6",
    category: "GENERAL",
    question: "6. Can we participate in multiple tracks?",
    answer:
      "No. Each team must select only one track and continue in the same track throughout all three rounds.",
  },
  {
    id: "faq-7",
    category: "REGISTRATION",
    question: "7. Is there any registration fee?",
    answer:
      "No. Participation is free for all three rounds of Design Hacks 2027.",
  },
  {
    id: "faq-8",
    category: "REGISTRATION",
    question: "8. Can we change our team members after registration?",
    answer:
      "Team changes or reshuffling are not encouraged. Participants are expected to maintain their team composition throughout the competition.",
  },
  {
    id: "faq-9",
    category: "REGISTRATION",
    question: "9. Can we participate individually?",
    answer:
      "No. Teams must consist of 3 to 4 members to participate.",
  },
  {
    id: "faq-10",
    category: "ROUND 1",
    question: "10. What are the participation categories in Round 1?",
    answer:
      "Participants can submit their solutions under either of the following categories: Problem Statement Category (select and solve any one of the problem statements provided by the organisers) or Open Innovation Category (identify a real-world problem independently and propose an innovative solution).",
  },
  {
    id: "faq-11",
    category: "ROUND 1",
    question: "11. Can we choose our own problem statement?",
    answer:
      "Yes. Teams opting for the Open Innovation Category can identify a real-world problem of their choice. However, the problem and proposed solution must strictly align with their selected engineering track.",
  },
  {
    id: "faq-12",
    category: "ROUND 1",
    question: "12. Is Round 1 conducted online or offline?",
    answer: "Round 1 is conducted completely online.",
  },
  {
    id: "faq-13",
    category: "ROUND 1",
    question: "13. How will Round 1 submissions be evaluated?",
    answer:
      "Submissions will primarily be evaluated based on problem understanding, technical approach, feasibility, practicality, innovation and technical soundness.",
  },
  {
    id: "faq-14",
    category: "ROUND 1",
    question: "14. Is there a prescribed submission format?",
    answer:
      "Yes. All teams must strictly follow the official submission template provided by the organisers. Submissions that do not adhere to the prescribed format may not be considered for evaluation.",
  },
  {
    id: "faq-15",
    category: "ROUND 1",
    question: "15. How many teams will be shortlisted for Round 2?",
    answer:
      "The number of teams shortlisted will depend on the total number of registered participating teams and their performance in Round 1.",
  },
  {
    id: "faq-16",
    category: "ROUND 2",
    question: "16. What is Concept Arena?",
    answer:
      "Concept Arena is the second round of Design Hacks, where shortlisted teams work on industry-provided problem statements relevant to their respective engineering tracks.",
  },
  {
    id: "faq-17",
    category: "ROUND 2",
    question: "17. Can we continue with our Round 1 problem statement in Round 2?",
    answer:
      "No. Round 2 introduces industry-provided problem statements, from which teams must select a problem relevant to their chosen track.",
  },
  {
    id: "faq-18",
    category: "ROUND 2",
    question: "18. What is expected from participants in Round 2?",
    answer:
      "Teams are expected to conduct in-depth research, understand the problem requirements and develop a technically sound conceptual solution. Participants may also prepare a basic schematic of their proposed design or solution.",
  },
  {
    id: "faq-19",
    category: "ROUND 2",
    question: "19. How many teams will qualify for the final round?",
    answer:
      "A total of 32 teams will be shortlisted, with 8 teams selected independently from each of the four engineering tracks.",
  },
  {
    id: "faq-20",
    category: "ROUND 2",
    question: "20. Is Round 2 conducted online?",
    answer: "Yes. Round 2 is conducted completely online.",
  },
  {
    id: "faq-21",
    category: "ROUND 3",
    question: "21. Where and when will the final round be conducted?",
    answer:
      "The final round will be held offline at the College of Engineering, Guindy, Anna University, on 29–30 January 2027.",
  },
  {
    id: "faq-22",
    category: "ROUND 3",
    question: "22. Can teams change their problem statement during the final round?",
    answer:
      "No. Teams must continue working on the same problem statement selected during Round 2. Switching problem statements is not permitted.",
  },
  {
    id: "faq-23",
    category: "ROUND 3",
    question: "23. What is the Mid-Hackathon Challenge?",
    answer:
      "An unexpected twist or additional challenge will be introduced during the hackathon. Teams must adapt their existing designs and strategies to accommodate the revised requirements. The details will be revealed during the event.",
  },
  {
    id: "faq-24",
    category: "ROUND 3",
    question: "24. Can we bring pre-developed designs or simulation results?",
    answer:
      "No. Bringing pre-developed designs, models or simulation results is strictly prohibited unless explicitly permitted by the organising team. Violation of this rule will result in disqualification.",
  },
  {
    id: "faq-25",
    category: "ROUND 3",
    question: "25. What should participants bring to the final round?",
    answer:
      "Participants must bring their own laptops and all required accessories. Power supply and internet access will be provided at the venue.",
  },
  {
    id: "faq-26",
    category: "ROUND 3",
    question: "26. What are the evaluation criteria for the final round?",
    answer:
      "Projects will be evaluated based on: Design Strength and Adaptability, Simulation and Validation Quality, Model Integrity, and Technical Feasibility.",
  },
  {
    id: "faq-27",
    category: "ACCOMMODATION",
    question: "27. Will accommodation be provided for participants?",
    answer:
      "Yes. Accommodation is provided for the night of January 28th, 2027 at a minimal fee so outstation teams can settle in before the 24-hour hackathon begins. Contact: Sam Jayaraj S - +91 89397 62653.",
  },
  {
    id: "faq-28",
    category: "ACCOMMODATION",
    question: "28. Will food and refreshments be provided?",
    answer: "Yes. Food and refreshments will be provided throughout the event.",
  },
  {
    id: "faq-29",
    category: "ACCOMMODATION",
    question: "29. Will the organisers cover travel expenses?",
    answer:
      "No. Participants are responsible for arranging and bearing their own travel expenses.",
  },
  {
    id: "faq-30",
    category: "IMPORTANT INFO",
    question: "30. How will participants receive updates and announcements?",
    answer:
      "Official updates, problem statements, submission instructions and further details will be communicated through the official communication channels and email.",
  },
  {
    id: "faq-31",
    category: "IMPORTANT INFO",
    question: "31. What happens if a team violates the competition rules?",
    answer:
      "Teams must strictly adhere to all competition rules and guidelines. Violations of specific rules, including the prohibition on unauthorised pre-developed designs, may result in disqualification.",
  },
  {
    id: "faq-32",
    category: "IMPORTANT INFO",
    question: "32. Whose decision will be final in case of disputes?",
    answer:
      "All decisions made by the organisers regarding team selection and problem statements are final. The jury's decision during the final round will also be final and binding.",
  },
] as const;
