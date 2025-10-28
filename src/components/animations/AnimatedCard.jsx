import { motion } from 'framer-motion';
import { useCardAnimation } from '../../hooks/useAnimations';

/**
 * Animated card with hover and tap effects
 */
export const AnimatedCard = ({ 
  children, 
  className = '', 
  onClick,
  ...props 
}) => {
  const { whileHover, whileTap } = useCardAnimation();

  return (
    <motion.div
      className={className}
      whileHover={whileHover}
      whileTap={whileTap}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedCard;
