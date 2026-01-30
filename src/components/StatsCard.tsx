import React from "react";

interface StatsCardProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

const StatsCard = React.memo(function StatsCard({
  title,
  icon,
  children,
}: StatsCardProps) {
  return (
    <div className='bg-white rounded-md p-2 shadow-sm border border-gray-100 hover:shadow-md transition-shadow'>
      <div className='flex items-center justify-between mb-1'>
        <div className='text-[10px] font-semibold text-gray-500 uppercase tracking-wide'>
          {title}
        </div>
        <div className='w-5 h-5 bg-primary-100 rounded flex items-center justify-center'>
          {icon}
        </div>
      </div>
      <div className='space-y-1'>{children}</div>
    </div>
  );
});

export default StatsCard;

interface StatItemProps {
  label: string;
  value: string | number;
  variant?: "primary" | "secondary";
}

export const StatItem = React.memo(function StatItem({
  label,
  value,
  variant = "secondary",
}: StatItemProps) {
  return (
    <div className='flex items-center justify-between'>
      <span className='text-[10px] text-gray-600'>{label}</span>
      <span
        className={
          variant === "primary"
            ? "text-sm font-bold text-primary-600"
            : "text-xs font-semibold text-gray-900"
        }
      >
        {value}
      </span>
    </div>
  );
});
