import React from "react";
import {
  ProgramStats,
  DEVELOPMENT_PHASES,
  THERAPEUTIC_AREAS,
} from "@/src/types";
import { formatNumber } from "@/src/utils/formatters";

interface DashboardStatsProps {
  stats: ProgramStats;
  isLoading: boolean;
  programCount: number;
}

const DashboardStats = React.memo(
  ({ stats, isLoading, programCount }: DashboardStatsProps) => {
    return (
      <section
        className='bg-gradient-to-r from-gray-50 to-blue-50 rounded-md p-1.5 border border-gray-200 flex-shrink-0 mt-3 mr-2 mb-2'
        aria-label='Portfolio statistics'
      >
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-1.5'>
          {/* Overview Card */}
          <div className='bg-white rounded-md p-2 shadow-sm border border-gray-100 hover:shadow-md transition-shadow'>
            <div className='flex items-center justify-between mb-1'>
              <h2 className='text-[10px] font-semibold text-gray-500 uppercase tracking-wide'>
                Overview
              </h2>
              <div className='w-5 h-5 bg-primary-100 rounded flex items-center justify-center'>
                <svg
                  className='w-3 h-3 text-primary-600'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
                  />
                </svg>
              </div>
            </div>
            <div className='space-y-1'>
              <div className='flex items-center justify-between'>
                <span className='text-[10px] text-gray-600'>Programs</span>
                <span className='text-sm font-bold text-primary-600'>
                  {isLoading ? "..." : programCount}
                </span>
              </div>
              <div className='flex items-center justify-between'>
                <span className='text-[10px] text-gray-600'>Studies</span>
                <span className='text-xs font-semibold text-gray-900'>
                  {isLoading ? "..." : stats.totalStudies}
                </span>
              </div>
              <div className='flex items-center justify-between'>
                <span className='text-[10px] text-gray-600'>Enrolled</span>
                <span className='text-xs font-semibold text-gray-900'>
                  {isLoading ? "..." : formatNumber(stats.totalEnrollment)}
                </span>
              </div>
            </div>
          </div>

          {/* Risk Levels Card */}
          <div className='bg-white rounded-md p-2 shadow-sm border border-gray-100 hover:shadow-md transition-shadow'>
            <div className='flex items-center justify-between mb-1'>
              <div className='text-[10px] font-semibold text-gray-500 uppercase tracking-wide'>
                Risk Levels
              </div>
              <div className='w-5 h-5 bg-yellow-100 rounded flex items-center justify-center'>
                <svg
                  className='w-3 h-3 text-yellow-600'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z'
                  />
                </svg>
              </div>
            </div>
            <div className='space-y-1'>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-1'>
                  <div className='w-2 h-2 rounded-full bg-green-500'></div>
                  <span className='text-[10px] text-gray-600'>Low</span>
                </div>
                <span className='text-xs font-semibold text-gray-900'>
                  {isLoading ? "-" : stats.riskCounts["Low"] || 0}
                </span>
              </div>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-1'>
                  <div className='w-2 h-2 rounded-full bg-yellow-500'></div>
                  <span className='text-[10px] text-gray-600'>Medium</span>
                </div>
                <span className='text-xs font-semibold text-gray-900'>
                  {isLoading ? "-" : stats.riskCounts["Medium"] || 0}
                </span>
              </div>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-1'>
                  <div className='w-2 h-2 rounded-full bg-red-500'></div>
                  <span className='text-[10px] text-gray-600'>High</span>
                </div>
                <span className='text-xs font-semibold text-gray-900'>
                  {isLoading ? "-" : stats.riskCounts["High"] || 0}
                </span>
              </div>
            </div>
          </div>

          {/* Priority Card */}
          <div className='bg-white rounded-md p-2 shadow-sm border border-gray-100 hover:shadow-md transition-shadow'>
            <div className='flex items-center justify-between mb-1'>
              <div className='text-[10px] font-semibold text-gray-500 uppercase tracking-wide'>
                Priority
              </div>
              <div className='w-5 h-5 bg-red-100 rounded flex items-center justify-center'>
                <svg
                  className='w-3 h-3 text-red-600'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z'
                  />
                </svg>
              </div>
            </div>
            <div className='space-y-1'>
              <div className='flex items-center justify-between'>
                <span className='text-[10px] text-gray-600'>Critical</span>
                <span className='text-xs font-semibold text-red-600'>
                  {isLoading ? "-" : stats.priorityCounts["Critical"] || 0}
                </span>
              </div>
              <div className='flex items-center justify-between'>
                <span className='text-[10px] text-gray-600'>High</span>
                <span className='text-xs font-semibold text-orange-600'>
                  {isLoading ? "-" : stats.priorityCounts["High"] || 0}
                </span>
              </div>
              <div className='flex items-center justify-between'>
                <span className='text-[10px] text-gray-600'>Med/Low</span>
                <span className='text-xs font-semibold text-gray-900'>
                  {isLoading
                    ? "-"
                    : (stats.priorityCounts["Medium"] || 0) +
                      (stats.priorityCounts["Low"] || 0)}
                </span>
              </div>
            </div>
          </div>

          {/* Top Phases Card */}
          <div className='bg-white rounded-md p-2 shadow-sm border border-gray-100 hover:shadow-md transition-shadow'>
            <div className='flex items-center justify-between mb-1'>
              <div className='text-[10px] font-semibold text-gray-500 uppercase tracking-wide'>
                Top Phases
              </div>
              <div className='w-5 h-5 bg-purple-100 rounded flex items-center justify-center'>
                <svg
                  className='w-3 h-3 text-purple-600'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2'
                  />
                </svg>
              </div>
            </div>
            <div className='space-y-1'>
              {DEVELOPMENT_PHASES.filter((p) => p !== "Post-Market")
                .map((phase) => ({
                  phase,
                  count: stats.phaseCounts[phase] || 0,
                }))
                .sort((a, b) => b.count - a.count)
                .slice(0, 3)
                .map(({ phase, count }) => (
                  <div
                    key={phase}
                    className='flex items-center justify-between'
                  >
                    <span className='text-[10px] text-gray-600 truncate'>
                      {phase}
                    </span>
                    <span className='text-xs font-semibold text-gray-900'>
                      {isLoading ? "-" : count}
                    </span>
                  </div>
                ))}
            </div>
          </div>

          {/* Top Areas Card */}
          <div className='bg-white rounded-md p-2 shadow-sm border border-gray-100 hover:shadow-md transition-shadow'>
            <div className='flex items-center justify-between mb-1'>
              <div className='text-[10px] font-semibold text-gray-500 uppercase tracking-wide'>
                Top Areas
              </div>
              <div className='w-5 h-5 bg-blue-100 rounded flex items-center justify-center'>
                <svg
                  className='w-3 h-3 text-blue-600'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z'
                  />
                </svg>
              </div>
            </div>
            <div className='space-y-1'>
              {THERAPEUTIC_AREAS.map((area) => ({
                area,
                count: stats.areaCounts[area] || 0,
              }))
                .sort((a, b) => b.count - a.count)
                .slice(0, 3)
                .map(({ area, count }) => (
                  <div key={area} className='flex items-center justify-between'>
                    <span className='text-[10px] text-gray-600 truncate max-w-[100px]'>
                      {area}
                    </span>
                    <span className='text-xs font-semibold text-gray-900'>
                      {isLoading ? "-" : count}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>
    );
  },
);

DashboardStats.displayName = "DashboardStats";

export default DashboardStats;
