"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import {
  DashboardHeader,
  DashboardFilters,
  DashboardStats,
  DashboardProgramList,
  DashboardPagination,
} from "@/src/components/dashboard";
import {
  FilterState,
  Program,
  ProgramStats,
  RiskLevel,
  Priority,
} from "@/src/types";
import { useDebounce } from "@/src/hooks/useDebounce";
import { useLocalStorage } from "@/src/hooks/useLocalStorage";
import { getFilteredPrograms } from "@/src/api/programService";

export default function HomePage() {
  // Persist filters in localStorage
  const [filters, setFilters] = useLocalStorage<FilterState>("programFilters", {
    phase: "All",
    therapeuticArea: "All",
    searchTerm: "",
    riskLevel: "All",
    priority: "All",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [filteredPrograms, setFilteredPrograms] = useState<Program[]>([]);
  const [announceMessage, setAnnounceMessage] = useState("");
  const itemsPerPage = 12;
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);

  // Debounce search term to avoid excessive filtering
  const debouncedSearchTerm = useDebounce(filters.searchTerm, 200);

  // Memoized filter handlers to prevent unnecessary re-renders
  const handleSearchChange = useCallback(
    (value: string) => {
      setFilters((prev) => ({ ...prev, searchTerm: value }));
    },
    [setFilters],
  );

  const handlePhaseChange = useCallback(
    (value: string) => {
      setFilters((prev) => ({ ...prev, phase: value as any }));
    },
    [setFilters],
  );

  const handleTherapeuticAreaChange = useCallback(
    (value: string) => {
      setFilters((prev) => ({ ...prev, therapeuticArea: value as any }));
    },
    [setFilters],
  );

  const handleRiskLevelChange = useCallback(
    (value: string) => {
      setFilters((prev) => ({ ...prev, riskLevel: value as any }));
    },
    [setFilters],
  );

  const handlePriorityChange = useCallback(
    (value: string) => {
      setFilters((prev) => ({ ...prev, priority: value as any }));
    },
    [setFilters],
  );

  const handleClearFilters = useCallback(() => {
    setFilters({
      phase: "All",
      therapeuticArea: "All",
      searchTerm: "",
      riskLevel: "All",
      priority: "All",
    });
  }, [setFilters]);

  // Fetch filtered programs with debounced search
  useEffect(() => {
    const fetchPrograms = async () => {
      setIsLoading(true);
      const programs = await getFilteredPrograms({
        phase: filters.phase,
        therapeuticArea: filters.therapeuticArea,
        riskLevel: filters.riskLevel,
        priority: filters.priority,
        searchTerm: debouncedSearchTerm,
      });
      setFilteredPrograms(programs);
      setIsLoading(false);

      // Announce results to screen readers
      setAnnounceMessage(
        `Found ${programs.length} program${programs.length === 1 ? "" : "s"}`,
      );
    };

    fetchPrograms();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    filters.phase,
    filters.therapeuticArea,
    filters.riskLevel,
    filters.priority,
    debouncedSearchTerm,
  ]);

  // Calculate statistics - optimized to single-pass for better performance
  const stats = useMemo((): ProgramStats => {
    // Single-pass calculation - iterate through programs only once
    const initial = {
      totalPrograms: 0,
      totalStudies: 0,
      totalEnrollment: 0,
      riskCounts: { Low: 0, Medium: 0, High: 0 } as Record<RiskLevel, number>,
      phaseCounts: {} as Record<string, number>,
      areaCounts: {} as Record<string, number>,
      priorityCounts: { Low: 0, Medium: 0, High: 0, Critical: 0 } as Record<
        Priority,
        number
      >,
    };

    return filteredPrograms.reduce((acc, p) => {
      // Count programs
      acc.totalPrograms++;

      // Sum studies and enrollment
      acc.totalStudies += p.studies.length;
      acc.totalEnrollment += p.totalEnrollment;

      // Count risk levels
      acc.riskCounts[p.riskLevel] = (acc.riskCounts[p.riskLevel] || 0) + 1;

      // Count phases
      acc.phaseCounts[p.phase] = (acc.phaseCounts[p.phase] || 0) + 1;

      // Count therapeutic areas
      acc.areaCounts[p.therapeuticArea] =
        (acc.areaCounts[p.therapeuticArea] || 0) + 1;

      // Count priorities
      acc.priorityCounts[p.priority] =
        (acc.priorityCounts[p.priority] || 0) + 1;

      return acc;
    }, initial);
  }, [filteredPrograms]);

  // Pagination
  const totalPages = Math.ceil(filteredPrograms.length / itemsPerPage);
  const paginatedPrograms = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredPrograms.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredPrograms, currentPage]);

  // Reset to page 1 when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [
    filters.phase,
    filters.therapeuticArea,
    filters.riskLevel,
    filters.priority,
    debouncedSearchTerm,
  ]);

  // Scroll to top when page changes
  React.useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [currentPage]);

  return (
    <>
      {/* Live region for screen reader announcements */}
      <div
        role='status'
        aria-live='polite'
        aria-atomic='true'
        className='sr-only'
      >
        {announceMessage}
      </div>

      <div className='h-full flex flex-col'>
        <div className='flex-shrink-0'>
          <DashboardHeader />

          <DashboardFilters
            filters={filters}
            onSearchChange={handleSearchChange}
            onPhaseChange={handlePhaseChange}
            onTherapeuticAreaChange={handleTherapeuticAreaChange}
            onRiskLevelChange={handleRiskLevelChange}
            onPriorityChange={handlePriorityChange}
            onClearFilters={handleClearFilters}
          />

          <DashboardStats
            stats={stats}
            isLoading={isLoading}
            programCount={filteredPrograms.length}
          />
        </div>

        <DashboardProgramList
          programs={paginatedPrograms}
          isLoading={isLoading}
          scrollContainerRef={scrollContainerRef}
        />

        <DashboardPagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          isVisible={!isLoading && paginatedPrograms.length > 0}
        />
      </div>
    </>
  );
}
