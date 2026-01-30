// Development Phases
export type DevelopmentPhase =
  | "Discovery"
  | "Preclinical"
  | "Phase I"
  | "Phase II"
  | "Phase III"
  | "NDA/BLA"
  | "Approved"
  | "Post-Market";

// Therapeutic Areas
export type TherapeuticArea =
  | "Oncology"
  | "Immunology"
  | "Cardiovascular"
  | "Neuroscience"
  | "Infectious Disease"
  | "Metabolic Disorders"
  | "Rare Diseases"
  | "Respiratory";

// Study Status
export type StudyStatus =
  | "Planning"
  | "Recruiting"
  | "Active"
  | "Completed"
  | "On Hold"
  | "Terminated";

// Milestone Status
export type MilestoneStatus =
  | "Not Started"
  | "In Progress"
  | "Completed"
  | "Delayed"
  | "At Risk";

// User Roles
export type UserRole = "Viewer" | "Editor" | "Portfolio Manager" | "Admin";

// Milestone Interface
export interface Milestone {
  id: string;
  name: string;
  description: string;
  targetDate: string;
  actualDate?: string;
  status: MilestoneStatus;
  owner: string;
}

// Study Interface
export interface Study {
  id: string;
  studyId: string; // e.g., "NCT12345678"
  title: string;
  phase: DevelopmentPhase;
  status: StudyStatus;
  indication: string;
  startDate: string;
  estimatedCompletionDate: string;
  actualCompletionDate?: string;
  enrollmentTarget: number;
  enrollmentCurrent: number;
  sites: number;
  principalInvestigator: string;
  milestones: Milestone[];
}

// Program (Asset) Interface
export interface Program {
  id: string;
  code: string; // e.g., "MRK-001"
  name: string;
  description: string;
  therapeuticArea: TherapeuticArea;
  phase: DevelopmentPhase;
  indication: string;
  mechanism: string;
  programLead: string;
  startDate: string;
  lastUpdated: string;
  studies: Study[];
  totalEnrollment: number;
  targetEnrollment: number;
  keyMilestones: Milestone[];
  riskLevel: RiskLevel;
  priority: Priority;
}

// User Interface
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
}

// Filter State
export interface FilterState {
  phase: DevelopmentPhase | "All";
  therapeuticArea: TherapeuticArea | "All";
  searchTerm: string;
  riskLevel: "All" | RiskLevel;
  priority: "All" | Priority;
}

// Enrollment Data Point (for charts)
export interface EnrollmentDataPoint {
  date: string;
  enrolled: number;
  target: number;
}

// Risk Level Type
export type RiskLevel = "Low" | "Medium" | "High";

// Priority Type
export type Priority = "Low" | "Medium" | "High" | "Critical";

// Statistics Interface
export interface ProgramStats {
  totalPrograms: number;
  totalStudies: number;
  totalEnrollment: number;
  riskCounts: Record<RiskLevel, number>;
  phaseCounts: Record<string, number>;
  areaCounts: Record<string, number>;
  priorityCounts: Record<Priority, number>;
}

// Helper Arrays for Dropdowns/Filters
export const DEVELOPMENT_PHASES: readonly DevelopmentPhase[] = [
  "Discovery",
  "Preclinical",
  "Phase I",
  "Phase II",
  "Phase III",
  "NDA/BLA",
  "Approved",
  "Post-Market",
] as const;

export const THERAPEUTIC_AREAS: readonly TherapeuticArea[] = [
  "Oncology",
  "Immunology",
  "Cardiovascular",
  "Neuroscience",
  "Infectious Disease",
  "Metabolic Disorders",
  "Rare Diseases",
  "Respiratory",
] as const;

export const RISK_LEVELS: readonly RiskLevel[] = [
  "Low",
  "Medium",
  "High",
] as const;

export const PRIORITIES: readonly Priority[] = [
  "Low",
  "Medium",
  "High",
  "Critical",
] as const;

export const STUDY_STATUSES: readonly StudyStatus[] = [
  "Planning",
  "Recruiting",
  "Active",
  "Completed",
  "On Hold",
  "Terminated",
] as const;

export const MILESTONE_STATUSES: readonly MilestoneStatus[] = [
  "Not Started",
  "In Progress",
  "Completed",
  "Delayed",
  "At Risk",
] as const;
