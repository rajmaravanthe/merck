import React from "react";

interface SkeletonProps {
  className?: string;
  variant?: "text" | "circular" | "rectangular";
  width?: string | number;
  height?: string | number;
  animation?: "pulse" | "wave" | "none";
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className = "",
  variant = "rectangular",
  width,
  height,
  animation = "pulse",
}) => {
  const baseClasses = "bg-gray-200";
  const animationClasses = {
    pulse: "animate-pulse",
    wave: "animate-shimmer",
    none: "",
  };

  const variantClasses = {
    text: "rounded h-4",
    circular: "rounded-full",
    rectangular: "rounded",
  };

  const style: React.CSSProperties = {
    width: width || "100%",
    height: height || (variant === "text" ? "1rem" : "100%"),
  };

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${animationClasses[animation]} ${className}`}
      style={style}
    />
  );
};

export const ProgramCardSkeleton: React.FC = () => {
  return (
    <div className='bg-white rounded-lg shadow-md p-6 border border-gray-200'>
      <div className='flex justify-between items-start mb-4'>
        <div className='flex-1'>
          <div className='flex items-center gap-2 mb-2'>
            <Skeleton width={120} height={24} />
            <Skeleton width={60} height={24} className='rounded-full' />
          </div>
          <Skeleton width='80%' height={16} className='mb-2' />
          <Skeleton width='60%' height={16} />
        </div>
      </div>

      <div className='grid grid-cols-2 gap-4 mb-4'>
        <div>
          <Skeleton width={80} height={12} className='mb-1' />
          <Skeleton width={100} height={20} />
        </div>
        <div>
          <Skeleton width={80} height={12} className='mb-1' />
          <Skeleton width={100} height={20} />
        </div>
      </div>

      <div className='mb-4'>
        <Skeleton width='100%' height={8} className='rounded-full' />
      </div>

      <div className='flex justify-between items-center text-xs'>
        <Skeleton width={100} height={12} />
        <Skeleton width={80} height={12} />
      </div>
    </div>
  );
};

export const FilterPanelSkeleton: React.FC = () => {
  return (
    <div className='bg-white rounded-lg shadow-md p-6 mb-6'>
      <Skeleton width={100} height={24} className='mb-4' />
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4'>
        {[...Array(5)].map((_, i) => (
          <div key={i}>
            <Skeleton width={120} height={16} className='mb-2' />
            <Skeleton width='100%' height={40} />
          </div>
        ))}
      </div>
      <div className='mt-4'>
        <Skeleton width={140} height={36} />
      </div>
    </div>
  );
};

export const ProgramDetailSkeleton: React.FC = () => {
  return (
    <div className='animate-pulse'>
      <div className='mb-6'>
        <Skeleton width={200} height={32} className='mb-4' />
        <Skeleton width='100%' height={80} className='mb-4' />
        <div className='grid grid-cols-2 md:grid-cols-4 gap-6'>
          {[...Array(4)].map((_, i) => (
            <div key={i}>
              <Skeleton width={100} height={16} className='mb-1' />
              <Skeleton width={120} height={24} />
            </div>
          ))}
        </div>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-6'>
        {[...Array(3)].map((_, i) => (
          <div key={i} className='bg-white rounded-lg shadow-md p-6'>
            <Skeleton width={100} height={16} className='mb-2' />
            <Skeleton width={140} height={28} />
          </div>
        ))}
      </div>

      <div className='bg-white rounded-lg shadow-md p-6 mb-6'>
        <Skeleton width={200} height={24} className='mb-4' />
        <Skeleton width='100%' height={16} className='mb-4' />
        <div className='grid grid-cols-3 gap-4'>
          {[...Array(3)].map((_, i) => (
            <div key={i} className='text-center'>
              <Skeleton width={60} height={32} className='mx-auto mb-2' />
              <Skeleton width={100} height={16} className='mx-auto' />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
