import React from "react";
import {
  DEVELOPMENT_PHASES,
  THERAPEUTIC_AREAS,
  RISK_LEVELS,
  PRIORITIES,
} from "@/src/types";

interface FilterChipsProps {
  phase: string;
  therapeuticArea: string;
  riskLevel: string;
  priority: string;
  onPhaseChange: (value: string) => void;
  onTherapeuticAreaChange: (value: string) => void;
  onRiskLevelChange: (value: string) => void;
  onPriorityChange: (value: string) => void;
  onClearFilters: () => void;
}

export default function FilterChips({
  phase,
  therapeuticArea,
  riskLevel,
  priority,
  onPhaseChange,
  onTherapeuticAreaChange,
  onRiskLevelChange,
  onPriorityChange,
  onClearFilters,
}: FilterChipsProps) {
  const hasActiveFilters =
    phase !== "All" ||
    therapeuticArea !== "All" ||
    riskLevel !== "All" ||
    priority !== "All";

  return (
    <div
      className='flex flex-wrap items-center gap-2'
      role='group'
      aria-label='Filter programs'
    >
      <label htmlFor='filter-phase' className='sr-only'>
        Filter by development phase
      </label>
      <select
        id='filter-phase'
        value={phase}
        onChange={(e) => onPhaseChange(e.target.value)}
        className='px-2 py-1 text-xs border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white h-[30px]'
        aria-label='Filter by development phase'
      >
        <option value='All'>All Phases</option>
        {DEVELOPMENT_PHASES.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>

      <label htmlFor='filter-therapeutic-area' className='sr-only'>
        Filter by therapeutic area
      </label>
      <select
        id='filter-therapeutic-area'
        value={therapeuticArea}
        onChange={(e) => onTherapeuticAreaChange(e.target.value)}
        className='px-2 py-1 text-xs border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white h-[30px]'
        aria-label='Filter by therapeutic area'
      >
        <option value='All'>All Areas</option>
        {THERAPEUTIC_AREAS.map((area) => (
          <option key={area} value={area}>
            {area}
          </option>
        ))}
      </select>

      <label htmlFor='filter-risk-level' className='sr-only'>
        Filter by risk level
      </label>
      <select
        id='filter-risk-level'
        value={riskLevel}
        onChange={(e) => onRiskLevelChange(e.target.value)}
        className='px-2 py-1 text-xs border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white h-[30px]'
        aria-label='Filter by risk level'
      >
        <option value='All'>All Risk Levels</option>
        {RISK_LEVELS.map((level) => (
          <option key={level} value={level}>
            {level}
          </option>
        ))}
      </select>

      <label htmlFor='filter-priority' className='sr-only'>
        Filter by priority
      </label>
      <select
        id='filter-priority'
        value={priority}
        onChange={(e) => onPriorityChange(e.target.value)}
        className='px-2 py-1 text-xs border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white h-[30px]'
        aria-label='Filter by priority'
      >
        <option value='All'>All Priorities</option>
        {PRIORITIES.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>

      {hasActiveFilters && (
        <button
          onClick={onClearFilters}
          className='px-2 py-1 text-xs bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors h-[30px]'
          aria-label='Clear all filters'
        >
          Clear Filters
        </button>
      )}
    </div>
  );
}
