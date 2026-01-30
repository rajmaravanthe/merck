import React from "react";
import { Study } from "@/src/types";
import Badge from "@/src/components/Badge";
import { formatNumber, formatDate } from "@/src/utils/formatters";
import { calculateEnrollmentPercentage } from "@/src/utils/calculations";

interface StudyCardProps {
  study: Study;
}

const getStatusVariant = (
  status: string,
): "success" | "warning" | "info" | "gray" => {
  switch (status) {
    case "Active":
      return "success";
    case "Recruiting":
      return "info";
    case "Completed":
      return "gray";
    default:
      return "warning";
  }
};

const StudyCard = React.memo(function StudyCard({ study }: StudyCardProps) {
  const enrollmentPercentage = calculateEnrollmentPercentage(
    study.enrollmentCurrent,
    study.enrollmentTarget,
  );

  return (
    <div className='bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow'>
      {/* Header */}
      <div className='flex justify-between items-start mb-3'>
        <div className='flex-1'>
          <div className='flex items-center gap-2 mb-1'>
            <h3 className='text-lg font-semibold text-gray-900'>
              {study.studyId}
            </h3>
            <Badge variant={getStatusVariant(study.status)} size='sm'>
              {study.status}
            </Badge>
          </div>
          <p className='text-sm text-gray-700 mb-2'>{study.title}</p>
          <p className='text-xs text-gray-500'>{study.indication}</p>
        </div>
      </div>

      {/* Study Details Grid */}
      <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mb-3'>
        <div>
          <p className='text-xs text-gray-500 mb-0.5'>Phase</p>
          <p className='text-sm font-medium text-gray-900'>{study.phase}</p>
        </div>
        <div>
          <p className='text-xs text-gray-500 mb-0.5'>Sites</p>
          <p className='text-sm font-medium text-gray-900'>{study.sites}</p>
        </div>
        <div>
          <p className='text-xs text-gray-500 mb-0.5'>Start Date</p>
          <p className='text-sm font-medium text-gray-900'>
            {formatDate(study.startDate)}
          </p>
        </div>
        <div>
          <p className='text-xs text-gray-500 mb-0.5'>Est. Completion</p>
          <p className='text-sm font-medium text-gray-900'>
            {formatDate(study.estimatedCompletionDate)}
          </p>
        </div>
      </div>

      {/* Enrollment Progress */}
      <div className='mb-3'>
        <div className='flex justify-between items-center mb-1'>
          <p className='text-xs text-gray-500'>Enrollment Progress</p>
          <p className='text-xs font-medium text-gray-700'>
            {formatNumber(study.enrollmentCurrent)} /{" "}
            {formatNumber(study.enrollmentTarget)} ({enrollmentPercentage}%)
          </p>
        </div>
        <div className='w-full bg-gray-200 rounded-full h-2'>
          <div
            className='bg-primary-600 h-2 rounded-full transition-all'
            style={{ width: `${enrollmentPercentage}%` }}
            role='progressbar'
            aria-valuenow={enrollmentPercentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Enrollment progress: ${enrollmentPercentage}%`}
          />
        </div>
      </div>

      {/* Principal Investigator */}
      <div>
        <p className='text-xs text-gray-500 mb-0.5'>Principal Investigator</p>
        <p className='text-sm font-medium text-gray-900'>
          {study.principalInvestigator}
        </p>
      </div>

      {/* Milestones */}
      {study.milestones && study.milestones.length > 0 && (
        <div className='mt-3 pt-3 border-t border-gray-100'>
          <p className='text-xs text-gray-500 mb-2'>
            Key Milestones ({study.milestones.length})
          </p>
          <div className='flex flex-wrap gap-2'>
            {study.milestones.slice(0, 3).map((milestone) => (
              <div
                key={milestone.id}
                className='text-xs bg-gray-100 px-2 py-1 rounded'
              >
                {milestone.name}
              </div>
            ))}
            {study.milestones.length > 3 && (
              <div className='text-xs text-gray-500 px-2 py-1'>
                +{study.milestones.length - 3} more
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
});

export default StudyCard;
