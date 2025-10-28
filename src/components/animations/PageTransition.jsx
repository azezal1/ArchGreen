import { motion, AnimatePresence } from 'framer-motion';
import { usePageTransition } from '../../hooks/useAnimations';

/**
 * Page transition wrapper
 * Wrap your route components with this for smooth transitions
 */
export const PageTransition = ({ 
  children, 
  type = 'slide',
  className = '' 
}) => {
  const transition = usePageTransition(type);

  return (
    <motion.div
      className={className}
      initial={transition.initial}
      animate={transition.animate}
      exit={transition.exit}
    >
      {children}
    </motion.div>
  );
};

/**
 * Animated page wrapper with AnimatePresence
 * Use this in your App.js or routing component
 */
export const AnimatedRoutes = ({ children, location }) => {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={location?.pathname || 'route'}>
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

export default PageTransition;
