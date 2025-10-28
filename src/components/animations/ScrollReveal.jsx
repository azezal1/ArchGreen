import { motion } from 'framer-motion';
import { scrollReveal, viewportOptions } from '../../utils/animations';

/**
 * Scroll reveal animation
 * Elements animate in when they enter the viewport
 */
export const ScrollReveal = ({ 
  children, 
  className = '',
  delay = 0,
  once = true,
  amount = 0.3,
  ...props 
}) => {
  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6, 
        ease: 'easeOut',
        delay 
      }
    }
  };

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

/**
 * Scroll reveal with custom animation
 */
export const ScrollRevealCustom = ({ 
  children, 
  className = '',
  variants,
  ...props 
}) => {
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOptions}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
