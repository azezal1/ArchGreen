import { motion } from 'framer-motion';
import { useGestureAnimation } from '../../hooks/useAnimations';

/**
 * Animated button with hover and tap effects
 */
export const AnimatedButton = ({ 
  children, 
  className = '', 
  onClick,
  disabled = false,
  variant = 'primary',
  ...props 
}) => {
  const { whileHover, whileTap } = useGestureAnimation();

  const variants = {
    primary: 'px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold rounded-xl shadow-lg',
    secondary: 'px-6 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-semibold rounded-xl border-2 border-gray-300 dark:border-gray-600',
    ghost: 'px-6 py-3 text-gray-700 dark:text-gray-200 font-semibold rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800'
  };

  return (
    <motion.button
      className={`${variants[variant]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      whileHover={disabled ? {} : whileHover}
      whileTap={disabled ? {} : whileTap}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default AnimatedButton;
