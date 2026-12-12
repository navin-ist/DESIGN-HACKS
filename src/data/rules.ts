export interface RuleSection {
  id: string;
  title: string;
  items: readonly string[];
  hasTemplateDownload?: boolean;
  hasRegisterCta?: boolean;
}

export const RULES_SECTIONS: readonly RuleSection[] = [
  {
    id: "round-1",
    title: "Round 1 – Open Challenge (Online • Free)",
    items: [
      "Mode: Completely Online | Participation Fee: Free.",
      "Participation Categories: Problem Statement Category (choose any given problem statement) or Open Innovation Category (identify a real-world problem strictly aligned with one of the 4 designated tracks: Mechanical, Civil, EEE, or ECE).",
      "Problem Statements: Open-ended challenges designed to assess problem-solving capabilities rather than arrival at a predefined solution.",
      "Evaluation Criteria: Understanding & defining the problem, technical approach & methodology, feasibility & practicality, innovation & alternative approaches, and technical soundness & adherence to the selected track.",
      "Submission Guidelines: All submissions must strictly follow the official template provided; non-adherent submissions may not be considered.",
      "Important Dates: Submission Deadline — 2 January 2027 | Evaluation Results — On or before 4 January 2027.",
      "Shortlisting: Only shortlisted teams (notified via official email) are eligible to proceed to Round 2.",
    ],
    hasTemplateDownload: true,
    hasRegisterCta: true,
  },
  {
    id: "round-2",
    title: "Round 2 – Concept Arena (4–18 Jan 2027 • Online • Free)",
    items: [
      "Mode: Completely Online | Participation Fee: Free | Dates: 4–18 January 2027.",
      "Problem Statements: Industry-provided problem statements mailed to shortlisted Round 1 participants; choose one problem statement within your track.",
      "Expected Outcome: Conduct in-depth research, ideate a technically sound conceptual solution, and build a basic schematic of your design.",
      "Evaluation Criteria: Technical soundness, adherence to requirements, design feasibility, and overall engineering approach.",
      "Important Dates: Submission Deadline — 18 January 2027 | Round 2 Results — On or before 23 January 2027 (announced 21 Jan 2027).",
      "Shortlisting for Round 3: 8 teams per track (32 teams total) will be shortlisted and must confirm participation within 2 days of result announcement.",
    ],
  },
  {
    id: "round-3",
    title: "Round 3 – The Final Blueprint: 24-Hour Offline Hackathon",
    items: [
      "Dates: 29–30 January 2027 | Mode: Offline (24 Hours) | Fee: Free | Venue: College of Engineering, Guindy, Anna University.",
      "Hackathon Requirements: Teams must continue working on the same problem statement selected during Round 2; switching problem statements is not permitted.",
      "Mid-Hackathon Challenge: An unexpected twist will be introduced during the hackathon; teams must adapt their designs and strategies to the revised requirements.",
      "Rules & Restrictions: Bringing pre-developed designs, models, or simulation results is strictly prohibited unless explicitly permitted (violation leads to disqualification). Teams must bring their own laptops and accessories; power supply and internet access will be provided.",
      "Evaluation Criteria: Design Strength & Adaptability, Simulation and Validation Quality, Model Integrity, and Technical Feasibility. The jury's decision is final and binding.",
    ],
  },
  {
    id: "team-rules",
    title: "Team Rules",
    items: [
      "Teams must consist of 3 to 4 members.",
      "All members must be current engineering students.",
      "Students from different engineering colleges may form a team.",
      "Team changing or shuffling will not be encouraged.",
      "Each team must participate in any one of the four designated tracks (Mechanical, Civil, EEE, or ECE) and continue in the same track throughout all three rounds.",
    ],
  },
  {
    id: "travel-accommodation",
    title: "Travel & Accommodation",
    items: [
      "Accommodation will be provided for the night of January 29, 2027, with a minimal fee.",
      "Food and refreshments will be provided throughout the event.",
      "Participants are expected to take care of their own travel costs.",
    ],
  },
  {
    id: "organisers-decisions",
    title: "Organisers' Decisions",
    items: [
      "All decisions made by the organisers regarding team selection and problem statements are final.",
      "Participants may reach the organisers through the contact details provided by the organising team.",
    ],
  },
] as const;
