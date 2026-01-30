import React from "react";
import SearchBar from "@/src/components/SearchBar";
import FilterChips from "@/src/components/FilterChips";
import { FilterState } from "@/src/types";

interface DashboardFiltersProps {
  filters: FilterState;
  onSearchChange: (value: string) => void;
  onPhaseChange: (phase: string) => void;
  onTherapeuticAreaChange: (area: string) => void;
  onRiskLevelChange: (level: string) => void;
  onPriorityChange: (priority: string) => void;
  onClearFilters: () => void;
}

const DashboardFilters = React.memo(({
  filters,
  onSearchChange,
  onPhaseChange,
  onTherapeuticAreaChange,
  onRiskLevelChange,
  onPriorityChange,
  onClearFilters,
}: DashboardFiltersProps) => {
  return (
    <div className='flex flex-row gap-2 items-center pb-3 mr-2'>
      <SearchBar
        value={filters.searchTerm}
        onChange={onSearchChange}
      />
      <FilterChips
        phase={filters.phase}
        therapeuticArea={filters.therapeuticArea}
        riskLevel={filters.riskLevel}
        priority={filters.priority}
        onPhaseChange={onPhaseChange}
        onTherapeuticAreaChange={onTherapeuticAreaChange}
        onRiskLevelChange={onRiskLevelChange}
        onPriorityChange={onPriorityChange}
        onClearFilters={onClearFilters}
      />
    </div>
  );
});

DashboardFilters.displayName = "DashboardFilters";

export default DashboardFilters;

