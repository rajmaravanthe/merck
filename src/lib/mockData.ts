import {
  Program,
  Study,
  Milestone,
  DevelopmentPhase,
  DEVELOPMENT_PHASES,
  THERAPEUTIC_AREAS,
  STUDY_STATUSES,
  MILESTONE_STATUSES,
  RISK_LEVELS,
  PRIORITIES,
} from "@/src/types";

// Seeded random number generator for consistent data generation
class SeededRandom {
  private seed: number;
  private initialSeed: number;

  constructor(seed: number) {
    this.seed = seed;
    this.initialSeed = seed;
  }

  next(): number {
    this.seed = (this.seed * 9301 + 49297) % 233280;
    return this.seed / 233280;
  }

  reset(): void {
    this.seed = this.initialSeed;
  }
}

const rng = new SeededRandom(12345); // Fixed seed for consistent data

// Helper function to generate random date
const randomDate = (start: Date, end: Date): string => {
  const date = new Date(
    start.getTime() + rng.next() * (end.getTime() - start.getTime()),
  );
  return date.toISOString().split("T")[0];
};

// Helper function to generate random integer
const randomInt = (min: number, max: number): number => {
  return Math.floor(rng.next() * (max - min + 1)) + min;
};

// Use centralized arrays from types
const therapeuticAreas = [...THERAPEUTIC_AREAS];
const phases = [...DEVELOPMENT_PHASES].filter((p) => p !== "Post-Market"); // Exclude Post-Market for mock data
const studyStatuses = [...STUDY_STATUSES].filter(
  (s) => s !== "On Hold" && s !== "Terminated",
); // Only active statuses for mock data
const milestoneStatuses = [...MILESTONE_STATUSES];
const riskLevels = [...RISK_LEVELS];
const priorities = [...PRIORITIES];

const indications = [
  "Non-Small Cell Lung Cancer",
  "Rheumatoid Arthritis",
  "Type 2 Diabetes",
  "Alzheimer's Disease",
  "COVID-19",
  "Heart Failure",
  "Multiple Sclerosis",
  "Chronic Obstructive Pulmonary Disease",
  "Melanoma",
  "Crohn's Disease",
  "Parkinson's Disease",
  "Hepatitis C",
  "Atrial Fibrillation",
  "Psoriasis",
  "Asthma",
];

const mechanisms = [
  "PD-1 Inhibitor",
  "JAK Inhibitor",
  "GLP-1 Receptor Agonist",
  "Beta-Amyloid Antibody",
  "mRNA Vaccine",
  "SGLT2 Inhibitor",
  "Anti-CD20 Monoclonal Antibody",
  "CFTR Modulator",
  "BRAF Inhibitor",
  "TNF-alpha Inhibitor",
];

const programLeads = [
  "Dr. Sarah Chen",
  "Dr. Michael Rodriguez",
  "Dr. Emily Watson",
  "Dr. James Park",
  "Dr. Lisa Anderson",
  "Dr. Robert Kim",
  "Dr. Maria Garcia",
  "Dr. David Thompson",
];

const principalInvestigators = [
  "Dr. Jennifer Martinez",
  "Dr. William Brown",
  "Dr. Amanda Lee",
  "Dr. Christopher Davis",
  "Dr. Michelle Taylor",
  "Dr. Daniel Wilson",
  "Dr. Jessica Moore",
  "Dr. Kevin White",
];

// Generate milestones
const generateMilestones = (count: number, startDate: Date): Milestone[] => {
  const milestoneNames = [
    "First Patient In",
    "Interim Analysis",
    "Data Lock",
    "Primary Endpoint Analysis",
    "Safety Review",
    "Regulatory Submission",
    "FDA Meeting",
    "Final Study Report",
  ];

  return Array.from({ length: count }, (_, i) => {
    const targetDate = new Date(startDate);
    targetDate.setMonth(targetDate.getMonth() + (i + 1) * 3);
    const randomId = Math.floor(rng.next() * 1000000000).toString(36);

    return {
      id: `milestone-${randomId}`,
      name: milestoneNames[i % milestoneNames.length],
      description: `Key milestone for study progress tracking`,
      targetDate: targetDate.toISOString().split("T")[0],
      actualDate:
        rng.next() > 0.5 ? randomDate(startDate, targetDate) : undefined,
      status: milestoneStatuses[randomInt(0, milestoneStatuses.length - 1)],
      owner: programLeads[randomInt(0, programLeads.length - 1)],
    };
  });
};

// Generate studies
const generateStudies = (count: number, phase: DevelopmentPhase): Study[] => {
  return Array.from({ length: count }, (_, i) => {
    const startDate = new Date(
      2020 + randomInt(0, 4),
      randomInt(0, 11),
      randomInt(1, 28),
    );
    const enrollmentTarget = randomInt(50, 500);
    const enrollmentCurrent = randomInt(10, enrollmentTarget);
    const randomId = Math.floor(rng.next() * 1000000000).toString(36);

    return {
      id: `study-${randomId}`,
      studyId: `NCT${randomInt(10000000, 99999999)}`,
      title: `${phase} Study ${i + 1}`,
      phase,
      status: studyStatuses[randomInt(0, studyStatuses.length - 1)],
      indication: indications[randomInt(0, indications.length - 1)],
      startDate: startDate.toISOString().split("T")[0],
      estimatedCompletionDate: randomDate(
        new Date(startDate.getTime() + 365 * 24 * 60 * 60 * 1000),
        new Date(startDate.getTime() + 730 * 24 * 60 * 60 * 1000),
      ),
      enrollmentTarget,
      enrollmentCurrent,
      sites: randomInt(5, 50),
      principalInvestigator:
        principalInvestigators[randomInt(0, principalInvestigators.length - 1)],
      milestones: generateMilestones(randomInt(3, 6), startDate),
    };
  });
};

// Generate programs
export const generatePrograms = (count: number): Program[] => {
  return Array.from({ length: count }, (_, i) => {
    const therapeuticArea =
      therapeuticAreas[randomInt(0, therapeuticAreas.length - 1)];
    const phase = phases[randomInt(0, phases.length - 1)];
    const startDate = new Date(
      2018 + randomInt(0, 5),
      randomInt(0, 11),
      randomInt(1, 28),
    );
    const studies = generateStudies(randomInt(1, 4), phase);
    const randomId = Math.floor(rng.next() * 1000000000).toString(36);

    const totalEnrollment = studies.reduce(
      (sum, study) => sum + study.enrollmentCurrent,
      0,
    );
    const targetEnrollment = studies.reduce(
      (sum, study) => sum + study.enrollmentTarget,
      0,
    );

    return {
      id: `program-${randomId}`,
      code: `MRK-${String(i + 1).padStart(3, "0")}`,
      name: `${therapeuticArea} Program ${i + 1}`,
      description: `Novel ${mechanisms[randomInt(0, mechanisms.length - 1)]} for treatment of ${indications[randomInt(0, indications.length - 1)]}`,
      therapeuticArea,
      phase,
      indication: indications[randomInt(0, indications.length - 1)],
      mechanism: mechanisms[randomInt(0, mechanisms.length - 1)],
      programLead: programLeads[randomInt(0, programLeads.length - 1)],
      startDate: startDate.toISOString().split("T")[0],
      lastUpdated: "2026-01-27", // Fixed date to avoid hydration mismatch
      studies,
      totalEnrollment,
      targetEnrollment,
      keyMilestones: generateMilestones(randomInt(4, 8), startDate),
      riskLevel: riskLevels[randomInt(0, riskLevels.length - 1)],
      priority: priorities[randomInt(0, priorities.length - 1)],
    };
  });
};

// Generate mock programs (50 programs for testing large datasets)
// Reset RNG to ensure consistent generation
rng.reset();
export const mockPrograms: Program[] = generatePrograms(50);
