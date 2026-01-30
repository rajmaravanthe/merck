import { Program, FilterState } from "@/src/types";
import { mockPrograms } from "@/src/lib/mockData";

/**
 * Simulated API delay for realistic behavior
 * Reduced to 20ms for better performance
 */
const simulateDelay = (ms: number = 20): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * Helper function to get programs with localStorage merges
 */
const getProgramsWithLocalStorage = (): Program[] => {
  return mockPrograms.map((program) => {
    const savedChanges = localStorage.getItem(`program_${program.id}`);
    if (savedChanges) {
      try {
        return JSON.parse(savedChanges);
      } catch (error) {
        console.error(
          `Error parsing saved data for program ${program.id}:`,
          error,
        );
      }
    }
    return program;
  });
};

/**
 * Get all programs
 * Merges any persisted changes from localStorage
 */
export const getAllPrograms = async (): Promise<Program[]> => {
  await simulateDelay();
  return getProgramsWithLocalStorage();
};

/**
 * Get program by ID
 * Checks localStorage for persisted changes first
 * No delay for instant loading
 */
export const getProgramById = async (id: string): Promise<Program | null> => {
  // No delay for instant detail page loading

  // Check for persisted changes in localStorage
  const savedChanges = localStorage.getItem(`program_${id}`);
  if (savedChanges) {
    try {
      return JSON.parse(savedChanges);
    } catch (error) {
      console.error("Error parsing saved program data:", error);
    }
  }

  // Fall back to mock data
  const program = mockPrograms.find((p) => p.id === id);
  return program || null;
};

/**
 * Get programs by therapeutic area
 */
export const getProgramsByTherapeuticArea = async (
  therapeuticArea: string,
): Promise<Program[]> => {
  await simulateDelay();
  const programs = getProgramsWithLocalStorage();
  if (therapeuticArea === "All") return programs;
  return programs.filter((p) => p.therapeuticArea === therapeuticArea);
};

/**
 * Get programs by phase
 */
export const getProgramsByPhase = async (phase: string): Promise<Program[]> => {
  await simulateDelay();
  const programs = getProgramsWithLocalStorage();
  if (phase === "All") return programs;
  return programs.filter((p) => p.phase === phase);
};

/**
 * Search programs by term
 */
export const searchPrograms = async (
  searchTerm: string,
): Promise<Program[]> => {
  await simulateDelay(10);
  const programs = getProgramsWithLocalStorage();
  if (!searchTerm) return programs;

  const term = searchTerm.toLowerCase();
  return programs.filter(
    (p) =>
      p.code.toLowerCase().includes(term) ||
      p.name.toLowerCase().includes(term) ||
      p.therapeuticArea.toLowerCase().includes(term) ||
      p.indication.toLowerCase().includes(term) ||
      p.mechanism.toLowerCase().includes(term),
  );
};

/**
 * Get programs with filters
 * Optimized to apply all filters in a single pass
 */
export const getFilteredPrograms = async (
  filters: Partial<FilterState>,
): Promise<Program[]> => {
  await simulateDelay();

  const programs = getProgramsWithLocalStorage();

  // Prepare search term once
  const searchTerm = filters.searchTerm?.toLowerCase();

  // Apply all filters in a single pass for better performance
  return programs.filter((p) => {
    // Phase filter
    if (filters.phase && filters.phase !== "All" && p.phase !== filters.phase) {
      return false;
    }

    // Therapeutic area filter
    if (
      filters.therapeuticArea &&
      filters.therapeuticArea !== "All" &&
      p.therapeuticArea !== filters.therapeuticArea
    ) {
      return false;
    }

    // Risk level filter
    if (
      filters.riskLevel &&
      filters.riskLevel !== "All" &&
      p.riskLevel !== filters.riskLevel
    ) {
      return false;
    }

    // Priority filter
    if (
      filters.priority &&
      filters.priority !== "All" &&
      p.priority !== filters.priority
    ) {
      return false;
    }

    // Search term filter
    if (searchTerm) {
      const matchesSearch =
        p.code.toLowerCase().includes(searchTerm) ||
        p.name.toLowerCase().includes(searchTerm) ||
        p.therapeuticArea.toLowerCase().includes(searchTerm) ||
        p.indication.toLowerCase().includes(searchTerm) ||
        p.mechanism.toLowerCase().includes(searchTerm);

      if (!matchesSearch) {
        return false;
      }
    }

    return true;
  });
};

/**
 * Get program statistics
 */
export interface ProgramStats {
  total: number;
  byPhase: Record<string, number>;
  byTherapeuticArea: Record<string, number>;
  byRiskLevel: Record<string, number>;
  byPriority: Record<string, number>;
  totalEnrollment: number;
  totalTargetEnrollment: number;
}

export const getProgramStats = async (): Promise<ProgramStats> => {
  await simulateDelay();

  const programs = getProgramsWithLocalStorage();

  const stats: ProgramStats = {
    total: programs.length,
    byPhase: {},
    byTherapeuticArea: {},
    byRiskLevel: {},
    byPriority: {},
    totalEnrollment: 0,
    totalTargetEnrollment: 0,
  };

  programs.forEach((program) => {
    // Count by phase
    stats.byPhase[program.phase] = (stats.byPhase[program.phase] || 0) + 1;

    // Count by therapeutic area
    stats.byTherapeuticArea[program.therapeuticArea] =
      (stats.byTherapeuticArea[program.therapeuticArea] || 0) + 1;

    // Count by risk level
    stats.byRiskLevel[program.riskLevel] =
      (stats.byRiskLevel[program.riskLevel] || 0) + 1;

    // Count by priority
    stats.byPriority[program.priority] =
      (stats.byPriority[program.priority] || 0) + 1;

    // Sum enrollments
    stats.totalEnrollment += program.totalEnrollment;
    stats.totalTargetEnrollment += program.targetEnrollment;
  });

  return stats;
};
