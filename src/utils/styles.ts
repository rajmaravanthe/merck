import { StudyStatus, MilestoneStatus, RiskLevel, Priority } from "@/src/types";

/**
 * Get status color classes for studies
 */
export const getStatusColor = (status: StudyStatus): string => {
  const statusColors: Record<StudyStatus, string> = {
    Planning: "bg-gray-100 text-gray-800",
    Recruiting: "bg-blue-100 text-blue-800",
    Active: "bg-green-100 text-green-800",
    Completed: "bg-purple-100 text-purple-800",
    "On Hold": "bg-yellow-100 text-yellow-800",
    Terminated: "bg-red-100 text-red-800",
  };
  return statusColors[status] || "bg-gray-100 text-gray-800";
};

/**
 * Get milestone status color classes
 */
export const getMilestoneStatusColor = (status: MilestoneStatus): string => {
  const statusColors: Record<MilestoneStatus, string> = {
    "Not Started": "bg-gray-100 text-gray-800",
    "In Progress": "bg-blue-100 text-blue-800",
    Completed: "bg-green-100 text-green-800",
    Delayed: "bg-red-100 text-red-800",
    "At Risk": "bg-yellow-100 text-yellow-800",
  };
  return statusColors[status] || "bg-gray-100 text-gray-800";
};

/**
 * Get risk level color classes
 */
export const getRiskLevelColor = (riskLevel: RiskLevel): string => {
  const riskColors: Record<RiskLevel, string> = {
    Low: "bg-green-100 text-green-800",
    Medium: "bg-yellow-100 text-yellow-800",
    High: "bg-red-100 text-red-800",
  };
  return riskColors[riskLevel] || "bg-gray-100 text-gray-800";
};

/**
 * Get priority color classes (dark variant with white text)
 */
export const getPriorityColor = (priority: Priority): string => {
  const priorityColors: Record<Priority, string> = {
    Low: "bg-gray-400 text-white",
    Medium: "bg-blue-500 text-white",
    High: "bg-orange-500 text-white",
    Critical: "bg-red-600 text-white",
  };
  return priorityColors[priority] || "bg-gray-400 text-white";
};

/**
 * Get priority badge color classes (light variant)
 */
export const getPriorityBadgeColor = (priority: Priority): string => {
  const priorityColors: Record<Priority, string> = {
    Critical: "bg-red-100 text-red-800",
    High: "bg-orange-100 text-orange-800",
    Medium: "bg-yellow-100 text-yellow-800",
    Low: "bg-green-100 text-green-800",
  };
  return priorityColors[priority] || "bg-gray-100 text-gray-800";
};

/**
 * Get progress bar color based on percentage
 */
export const getProgressBarColor = (percentage: number): string => {
  if (percentage >= 80) return "bg-green-600";
  if (percentage >= 50) return "bg-blue-600";
  if (percentage >= 25) return "bg-yellow-600";
  return "bg-red-600";
};

/**
 * Get priority badge variant for Badge component
 */
export const getPriorityBadgeVariant = (
  priority: Priority,
): "red" | "orange" | "yellow" | "green" => {
  const variantMap: Record<Priority, "red" | "orange" | "yellow" | "green"> = {
    Critical: "red",
    High: "orange",
    Medium: "yellow",
    Low: "green",
  };
  return variantMap[priority] || "gray";
};

/**
 * Get risk level badge variant for Badge component
 */
export const getRiskBadgeVariant = (
  riskLevel: RiskLevel,
): "red" | "yellow" | "green" => {
  const variantMap: Record<RiskLevel, "red" | "yellow" | "green"> = {
    High: "red",
    Medium: "yellow",
    Low: "green",
  };
  return variantMap[riskLevel] || "gray";
};

/**
 * Combine class names conditionally
 */
export const cn = (...classes: (string | boolean | undefined)[]): string => {
  return classes.filter(Boolean).join(" ");
};
