import React from "react";
import Pagination from "@/src/components/Pagination";

interface DashboardPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  isVisible: boolean;
}

const DashboardPagination = React.memo(({
  currentPage,
  totalPages,
  onPageChange,
  isVisible,
}: DashboardPaginationProps) => {
  if (!isVisible) {
    return null;
  }

  return (
    <div className='flex-shrink-0 pr-2'>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </div>
  );
});

DashboardPagination.displayName = "DashboardPagination";

export default DashboardPagination;

