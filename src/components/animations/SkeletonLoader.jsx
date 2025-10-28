import { motion } from 'framer-motion';

/**
 * Skeleton loader with shimmer effect
 */
export const SkeletonLoader = ({ 
  className = '', 
  width = '100%', 
  height = '20px',
  rounded = 'rounded-lg',
  ...props 
}) => {
  return (
    <motion.div
      className={`${rounded} bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 ${className}`}
      style={{ width, height }}
      animate={{
        backgroundPosition: ['200% 0', '-200% 0']
      }}
      transition={{
        duration: 2,
        ease: 'linear',
        repeat: Infinity
      }}
      {...props}
    />
  );
};

/**
 * Skeleton card for loading states
 */
export const SkeletonCard = ({ className = '' }) => {
  return (
    <div className={`p-6 bg-white dark:bg-gray-800 rounded-2xl ${className}`}>
      <SkeletonLoader height="24px" width="60%" className="mb-4" />
      <SkeletonLoader height="16px" width="100%" className="mb-2" />
      <SkeletonLoader height="16px" width="80%" className="mb-4" />
      <SkeletonLoader height="40px" width="100%" rounded="rounded-xl" />
    </div>
  );
};

/**
 * Skeleton list for loading multiple items
 */
export const SkeletonList = ({ count = 3, className = '' }) => {
  return (
    <div className={`space-y-4 ${className}`}>
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
};

export default SkeletonLoader;
