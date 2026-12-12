export interface TimelineMilestone {
  id: string;
  date: string;
  targetIso: string;
  title: string;
  phase: string;
}

export const TIMELINE_MILESTONES: readonly TimelineMilestone[] = [
  {
    id: "round-1-reg-starts",
    date: "02 DEC 2026",
    targetIso: "2026-12-02T23:59:59+05:30",
    title: "ROUND 1 REGISTRATION STARTS",
    phase: "Phase 01",
  },
  {
    id: "round-1-reg-ends",
    date: "02 JAN 2027",
    targetIso: "2027-01-02T23:59:59+05:30",
    title: "ROUND 1 REGISTRATION ENDS",
    phase: "Phase 02",
  },
  {
    id: "round-1-result",
    date: "ON / BEFORE 04 JAN 2027",
    targetIso: "2027-01-04T09:00:00+05:30",
    title: "ROUND 1 RESULT ANNOUNCEMENT",
    phase: "Phase 03",
  },
  {
    id: "round-2-starts",
    date: "04 JAN 2027",
    targetIso: "2027-01-04T12:00:00+05:30",
    title: "ROUND 2 PROBLEM STATEMENT RELEASE & STARTS",
    phase: "Phase 04",
  },
  {
    id: "round-2-ends",
    date: "18 JAN 2027",
    targetIso: "2027-01-18T23:59:59+05:30",
    title: "ROUND 2 SUBMISSION ENDS",
    phase: "Phase 05",
  },
  {
    id: "round-2-result",
    date: "21 JAN 2027",
    targetIso: "2027-01-21T18:00:00+05:30",
    title: "ROUND 2 RESULT ANNOUNCEMENT",
    phase: "Phase 06",
  },
  {
    id: "design-hacks-finals",
    date: "29 & 30 JAN 2027",
    targetIso: "2027-01-29T09:00:00+05:30",
    title: "DESIGN HACKS FINALS",
    phase: "Final Round",
  },
] as const;
