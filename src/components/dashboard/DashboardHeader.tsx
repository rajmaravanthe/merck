import React from "react";

interface DashboardHeaderProps {
  title?: string;
}

const DashboardHeader = React.memo(({ title = "Portfolio Overview" }: DashboardHeaderProps) => {
  return (
    <h1 className='text-lg font-bold text-gray-900 mb-1.5 mr-2'>
      {title}
    </h1>
  );
});

DashboardHeader.displayName = "DashboardHeader";

export default DashboardHeader;

