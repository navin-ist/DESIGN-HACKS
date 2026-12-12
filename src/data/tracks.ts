export interface HackathonTrack {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export const HACKATHON_TRACKS: readonly HackathonTrack[] = [
  {
    id: "mechanical",
    number: "01",
    title: "Mechanical Engineering",
    subtitle: "Mechanisms, Manufacturing & Robotics",
    description:
      "Focuses on the design, analysis and development of mechanical systems, machines and innovative products. Participants explore engineering challenges involving mechanisms, manufacturing, materials, thermal systems, automation and robotics.",
  },
  {
    id: "civil",
    number: "02",
    title: "Civil Engineering",
    subtitle: "Structures, Transport & Sustainability",
    description:
      "Focuses on developing innovative and sustainable solutions for infrastructure and the built environment. Participants tackle challenges related to structural design, construction, transportation, geotechnical engineering, water resources and sustainable infrastructure.",
  },
  {
    id: "eee",
    number: "03",
    title: "Electrical & Electronics (EEE)",
    subtitle: "Power Systems, Machines & Renewables",
    description:
      "Focuses on the design and development of electrical systems, power technologies and energy solutions. Participants explore challenges involving power generation, distribution, electric machines, renewable energy, power electronics and energy management.",
  },
  {
    id: "ece",
    number: "04",
    title: "Electronics & Communication (ECE)",
    subtitle: "Embedded, IoT & Signal Processing",
    description:
      "Focuses on developing intelligent electronic systems and advanced communication technologies. Participants explore challenges involving embedded systems, communication networks, signal processing, IoT, semiconductor technologies and intelligent electronic devices.",
  },
] as const;
