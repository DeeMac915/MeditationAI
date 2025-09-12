import React from 'react';

interface SkeletonLoaderProps {
  className?: string;
  count?: number;
  height?: string;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ 
  className = "", 
  count = 1, 
  height = "h-24" 
}) => {
  return (
    <>
      {[...Array(count)].map((_, i) => (
        <div 
          key={i} 
          className={`animate-pulse ${height} rounded-lg bg-stone-100 border border-stone-200 ${className}`} 
        />
      ))}
    </>
  );
};

export default SkeletonLoader;