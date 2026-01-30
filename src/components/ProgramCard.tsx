import React from "react";
import Link from "next/link";
import { Program } from "@/src/types";
import { getRiskBadgeVariant } from "@/src/utils/styles";
import Badge from "@/src/components/Badge";

interface ProgramCardProps {
  program: Program;
}

const ProgramCard: React.FC<ProgramCardProps> = React.memo(({ program }) => {
  return (
    <Link
      href={`/programs/${program.id}`}
      className='block'
      prefetch={true}
      aria-label={`View details for ${program.code} - ${program.name}`}
    >
      <article className='bg-white rounded-lg shadow hover:shadow-xl transition-all duration-200 p-4 cursor-pointer border border-gray-200 hover:border-primary-300 h-[195px] flex flex-col'>
        <div className='flex justify-between items-start mb-2'>
          <div className='flex-1'>
            <h3 className='text-base font-bold text-gray-900 truncate mb-1'>
              {program.code}
            </h3>
            <p className='text-sm text-gray-600 truncate'>{program.name}</p>
          </div>
        </div>

        <p
          className='text-xs text-gray-600 mb-2.5 truncate'
          title={program.description}
        >
          {program.description}
        </p>

        <div className='mb-2.5'>
          <div className='flex gap-2.5'>
            <div className='flex-1 min-w-0'>
              <p className='text-[10px] text-gray-500 uppercase tracking-wider mb-0.5 font-semibold'>
                Phase
              </p>
              <p
                className='text-sm font-semibold text-gray-900 truncate'
                title={program.phase}
              >
                {program.phase}
              </p>
            </div>
            <div className='flex-1 min-w-0'>
              <p className='text-[10px] text-gray-500 uppercase tracking-wider mb-0.5 font-semibold'>
                Indication
              </p>
              <p
                className='text-sm font-semibold text-gray-900 truncate'
                title={program.indication}
              >
                {program.indication}
              </p>
            </div>
            <div className='flex-1 min-w-0'>
              <p className='text-[10px] text-gray-500 uppercase tracking-wider mb-0.5 font-semibold'>
                Lead
              </p>
              <p
                className='text-sm font-semibold text-gray-900 truncate'
                title={program.programLead}
              >
                {program.programLead}
              </p>
            </div>
          </div>
        </div>

        <div className='flex gap-1.5 pt-2.5 border-t border-gray-200 overflow-hidden'>
          <Badge
            variant='purple'
            size='sm'
            className='flex-shrink-0'
            title={program.phase}
          >
            {program.phase}
          </Badge>
          <Badge
            variant='blue'
            size='sm'
            className='truncate flex-shrink min-w-0'
            title={program.therapeuticArea}
          >
            {program.therapeuticArea}
          </Badge>
          <Badge
            variant={getRiskBadgeVariant(program.riskLevel)}
            size='sm'
            className='flex-shrink-0'
            title={`${program.riskLevel} Risk`}
          >
            {program.riskLevel} Risk
          </Badge>
          <Badge
            variant='gray'
            size='sm'
            className='flex-shrink-0'
            title={`${program.studies.length} ${program.studies.length === 1 ? "Study" : "Studies"}`}
          >
            {program.studies.length}{" "}
            {program.studies.length === 1 ? "Study" : "Studies"}
          </Badge>
        </div>
      </article>
    </Link>
  );
});

ProgramCard.displayName = "ProgramCard";

export default ProgramCard;
