import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '../../utils/animations';

/**
 * Animated container for staggered children
 */
export const AnimatedContainer = ({ 
  children, 
  className = '', 
  staggerDelay = 0.1,
  delayChildren = 0.1,
  ...props 
}) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: delayChildren
      }
    }
  };

  return (
    <motion.div
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      {...props}
    >
      {children}
    </motion.div>
  );
};

/**
 * Animated item for use within AnimatedContainer
 */
export const AnimatedItem = ({ children, className = '', ...props }) => {
  return (
    <motion.div
      className={className}
      variants={staggerItem}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedContainer;
