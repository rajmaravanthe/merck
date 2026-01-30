import React from "react";
import ProgramCard from "@/src/components/ProgramCard";
import { ProgramCardSkeleton } from "@/src/components/Skeleton";
import { Program } from "@/src/types";

interface DashboardProgramListProps {
  programs: Program[];
  isLoading: boolean;
  scrollContainerRef: React.RefObject<HTMLDivElement>;
}

const DashboardProgramList = React.memo(({
  programs,
  isLoading,
  scrollContainerRef,
}: DashboardProgramListProps) => {
  return (
    <section
      ref={scrollContainerRef}
      className='flex-1 overflow-y-auto mt-3 pr-2'
      aria-label='Program list'
    >
      {isLoading || programs.length === 0 ? (
        <div
          className='grid grid-cols-1 md:grid-cols-3 gap-4'
          aria-busy={isLoading}
          aria-label={isLoading ? "Loading programs" : "No programs found"}
        >
          {[...Array(12)].map((_, i) => (
            <ProgramCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4' role='list'>
          {programs.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      )}
    </section>
  );
});

DashboardProgramList.displayName = "DashboardProgramList";

export default DashboardProgramList;

