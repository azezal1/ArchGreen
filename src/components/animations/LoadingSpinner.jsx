import { motion } from 'framer-motion';

/**
 * Animated loading spinner
 */
export const LoadingSpinner = ({ 
  size = 40, 
  color = 'primary',
  className = '' 
}) => {
  const colors = {
    primary: 'border-primary-500',
    white: 'border-white',
    gray: 'border-gray-500'
  };

  return (
    <motion.div
      className={`rounded-full border-4 border-t-transparent ${colors[color]} ${className}`}
      style={{ width: size, height: size }}
      animate={{ rotate: 360 }}
      transition={{
        duration: 1,
        ease: 'linear',
        repeat: Infinity
      }}
    />
  );
};

/**
 * Pulsing dots loader
 */
export const DotsLoader = ({ className = '' }) => {
  const dotVariants = {
    animate: (i) => ({
      scale: [1, 1.5, 1],
      opacity: [1, 0.5, 1],
      transition: {
        duration: 1,
        repeat: Infinity,
        delay: i * 0.2
      }
    })
  };

  return (
    <div className={`flex gap-2 ${className}`}>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-3 h-3 bg-primary-500 rounded-full"
          variants={dotVariants}
          animate="animate"
          custom={i}
        />
      ))}
    </div>
  );
};

/**
 * Progress bar loader
 */
export const ProgressBar = ({ 
  progress = 0, 
  className = '',
  showPercentage = false 
}) => {
  return (
    <div className={`w-full ${className}`}>
      {showPercentage && (
        <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
          <span>Loading...</span>
          <span>{Math.round(progress)}%</span>
        </div>
      )}
      <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-primary-500 to-blue-500"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};

export default LoadingSpinner;
