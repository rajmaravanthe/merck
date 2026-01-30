import { Study } from "@/src/types";

export const calculateEnrollmentPercentage = (
  current: number,
  target: number,
): number => {
  if (target === 0) return 0;
  return Math.round((current / target) * 100);
};

export const calculateTotalSites = (studies: Study[]): number => {
  return studies.reduce((sum, study) => sum + study.sites, 0);
};
