import React from "react";
import Panel from "@/src/components/Panel";
import {
  FilterState,
  DevelopmentPhase,
  TherapeuticArea,
  DEVELOPMENT_PHASES,
  THERAPEUTIC_AREAS,
  RISK_LEVELS,
  PRIORITIES,
} from "@/src/types";

interface FilterPanelProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  onFilterChange,
}) => {
  const phases: (DevelopmentPhase | "All")[] = ["All", ...DEVELOPMENT_PHASES];
  const therapeuticAreas: (TherapeuticArea | "All")[] = [
    "All",
    ...THERAPEUTIC_AREAS,
  ];
  const riskLevels = ["All", ...RISK_LEVELS] as const;
  const priorities = ["All", ...PRIORITIES] as const;

  return (
    <Panel padding='lg' margin='lg' title='Filters'>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4'>
        <div>
          <label
            htmlFor='search'
            className='block text-sm font-medium text-gray-700 mb-2'
          >
            Search
          </label>
          <input
            type='text'
            id='search'
            placeholder='Search programs...'
            value={filters.searchTerm}
            onChange={(e) =>
              onFilterChange({ ...filters, searchTerm: e.target.value })
            }
            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent'
          />
        </div>

        <div>
          <label
            htmlFor='phase'
            className='block text-sm font-medium text-gray-700 mb-2'
          >
            Development Phase
          </label>
          <select
            id='phase'
            value={filters.phase}
            onChange={(e) =>
              onFilterChange({
                ...filters,
                phase: e.target.value as DevelopmentPhase | "All",
              })
            }
            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent'
          >
            {phases.map((phase) => (
              <option key={phase} value={phase}>
                {phase}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor='therapeuticArea'
            className='block text-sm font-medium text-gray-700 mb-2'
          >
            Therapeutic Area
          </label>
          <select
            id='therapeuticArea'
            value={filters.therapeuticArea}
            onChange={(e) =>
              onFilterChange({
                ...filters,
                therapeuticArea: e.target.value as TherapeuticArea | "All",
              })
            }
            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent'
          >
            {therapeuticAreas.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor='riskLevel'
            className='block text-sm font-medium text-gray-700 mb-2'
          >
            Risk Level
          </label>
          <select
            id='riskLevel'
            value={filters.riskLevel}
            onChange={(e) =>
              onFilterChange({
                ...filters,
                riskLevel: e.target.value as FilterState["riskLevel"],
              })
            }
            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent'
          >
            {riskLevels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor='priority'
            className='block text-sm font-medium text-gray-700 mb-2'
          >
            Priority
          </label>
          <select
            id='priority'
            value={filters.priority}
            onChange={(e) =>
              onFilterChange({
                ...filters,
                priority: e.target.value as FilterState["priority"],
              })
            }
            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent'
          >
            {priorities.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className='mt-4'>
        <button
          onClick={() =>
            onFilterChange({
              phase: "All",
              therapeuticArea: "All",
              searchTerm: "",
              riskLevel: "All",
              priority: "All",
            })
          }
          className='px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors'
        >
          Clear All Filters
        </button>
      </div>
    </Panel>
  );
};

export default FilterPanel;
