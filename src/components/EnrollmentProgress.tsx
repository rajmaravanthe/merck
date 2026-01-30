import React from "react";
import { Study } from "@/src/types";
import { formatNumber } from "@/src/utils/formatters";
import {
  calculateEnrollmentPercentage,
  calculateTotalSites,
} from "@/src/utils/calculations";

interface EnrollmentProgressProps {
  totalEnrollment: number;
  targetEnrollment: number;
  studies: Study[];
  className?: string;
}

const EnrollmentProgress = React.memo(function EnrollmentProgress({
  totalEnrollment,
  targetEnrollment,
  studies,
  className = "",
}: EnrollmentProgressProps) {
  const enrollmentPercentage = calculateEnrollmentPercentage(
    totalEnrollment,
    targetEnrollment,
  );
  const totalSites = calculateTotalSites(studies);

  return (
    <div className={className}>
      <h3 className='text-base font-semibold text-gray-900 mb-2'>
        Overall Enrollment Progress
      </h3>

      {/* Progress Bar Section */}
      <div className='mb-3'>
        <div className='flex justify-between text-sm mb-2'>
          <span className='text-gray-600'>Total Enrollment</span>
          <span className='font-medium text-gray-900'>
            {formatNumber(totalEnrollment)} / {formatNumber(targetEnrollment)} (
            {enrollmentPercentage}%)
          </span>
        </div>
        <div className='w-full bg-gray-200 rounded-full h-3'>
          <div
            className='bg-primary-600 h-3 rounded-full transition-all duration-300'
            style={{
              width: `${Math.min(enrollmentPercentage, 100)}%`,
            }}
            role='progressbar'
            aria-valuenow={enrollmentPercentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Enrollment progress: ${enrollmentPercentage}%`}
          />
        </div>
      </div>

      {/* Statistics Grid */}
      <div className='grid grid-cols-3 gap-3 text-center'>
        <div>
          <p className='text-xl font-bold text-gray-900'>{studies.length}</p>
          <p className='text-xs text-gray-500'>Active Studies</p>
        </div>
        <div>
          <p className='text-xl font-bold text-gray-900'>
            {formatNumber(totalEnrollment)}
          </p>
          <p className='text-xs text-gray-500'>Patients Enrolled</p>
        </div>
        <div>
          <p className='text-xl font-bold text-gray-900'>{totalSites}</p>
          <p className='text-xs text-gray-500'>Total Sites</p>
        </div>
      </div>
    </div>
  );
});

export default EnrollmentProgress;
