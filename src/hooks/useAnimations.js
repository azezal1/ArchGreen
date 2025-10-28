import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Hook to check if user prefers reduced motion
 * Returns simplified animations if true
 */
export const useReducedMotionCheck = () => {
  const prefersReducedMotion = useReducedMotion();
  return prefersReducedMotion;
};

/**
 * Hook for staggered list animations
 * Returns container and item variants
 */
export const useStaggerAnimation = (staggerDelay = 0.1, delayChildren = 0.1) => {
  const prefersReducedMotion = useReducedMotion();

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : staggerDelay,
        delayChildren: prefersReducedMotion ? 0 : delayChildren
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: prefersReducedMotion ? 0.01 : 0.5, 
        ease: 'easeOut' 
      }
    }
  };

  return { container, item };
};

/**
 * Hook for scroll-triggered animations
 * Returns viewport configuration
 */
export const useScrollAnimation = (once = true, amount = 0.3) => {
  return {
    once,
    amount,
    margin: '0px 0px -100px 0px'
  };
};

/**
 * Hook to detect if element is in viewport
 */
export const useInView = (ref, options = {}) => {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      {
        threshold: options.threshold || 0.3,
        rootMargin: options.rootMargin || '0px'
      }
    );

    observer.observe(ref.current);

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [ref, options.threshold, options.rootMargin]);

  return isInView;
};

/**
 * Hook for page transition animations
 */
export const usePageTransition = (type = 'slide') => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: 0.01 } },
      exit: { opacity: 0, transition: { duration: 0.01 } }
    };
  }

  const transitions = {
    slide: {
      initial: { opacity: 0, x: -20 },
      animate: { 
        opacity: 1, 
        x: 0,
        transition: { duration: 0.4, ease: 'easeOut' }
      },
      exit: { 
        opacity: 0, 
        x: 20,
        transition: { duration: 0.3, ease: 'easeIn' }
      }
    },
    fade: {
      initial: { opacity: 0 },
      animate: { 
        opacity: 1,
        transition: { duration: 0.3 }
      },
      exit: { 
        opacity: 0,
        transition: { duration: 0.2 }
      }
    },
    scale: {
      initial: { opacity: 0, scale: 0.95 },
      animate: { 
        opacity: 1, 
        scale: 1,
        transition: { duration: 0.3, ease: 'easeOut' }
      },
      exit: { 
        opacity: 0, 
        scale: 0.95,
        transition: { duration: 0.2, ease: 'easeIn' }
      }
    }
  };

  return transitions[type] || transitions.slide;
};

/**
 * Hook for gesture animations (hover, tap)
 */
export const useGestureAnimation = () => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return {
      whileHover: {},
      whileTap: {}
    };
  }

  return {
    whileHover: { scale: 1.05, transition: { duration: 0.2 } },
    whileTap: { scale: 0.95, transition: { duration: 0.1 } }
  };
};

/**
 * Hook for card hover animations
 */
export const useCardAnimation = () => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return {
      whileHover: {},
      whileTap: {}
    };
  }

  return {
    whileHover: { 
      y: -8, 
      boxShadow: '0 20px 60px -15px rgba(0, 0, 0, 0.3)',
      transition: { duration: 0.2, ease: 'easeOut' }
    },
    whileTap: { scale: 0.98 }
  };
};

/**
 * Hook for loading animations
 */
export const useLoadingAnimation = (type = 'pulse') => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return {};
  }

  const animations = {
    pulse: {
      animate: {
        scale: [1, 1.05, 1],
        opacity: [1, 0.8, 1],
        transition: {
          duration: 2,
          ease: 'easeInOut',
          repeat: Infinity
        }
      }
    },
    spin: {
      animate: {
        rotate: 360,
        transition: {
          duration: 1,
          ease: 'linear',
          repeat: Infinity
        }
      }
    },
    bounce: {
      animate: {
        y: [0, -10, 0],
        transition: {
          duration: 0.6,
          ease: 'easeInOut',
          repeat: Infinity
        }
      }
    }
  };

  return animations[type] || animations.pulse;
};

/**
 * Hook for modal animations
 */
export const useModalAnimation = () => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return {
      backdrop: {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.01 } },
        exit: { opacity: 0, transition: { duration: 0.01 } }
      },
      content: {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.01 } },
        exit: { opacity: 0, transition: { duration: 0.01 } }
      }
    };
  }

  return {
    backdrop: {
      hidden: { opacity: 0 },
      visible: { 
        opacity: 1,
        transition: { duration: 0.2 }
      },
      exit: { 
        opacity: 0,
        transition: { duration: 0.2 }
      }
    },
    content: {
      hidden: { opacity: 0, scale: 0.9, y: 20 },
      visible: { 
        opacity: 1, 
        scale: 1, 
        y: 0,
        transition: { 
          type: 'spring',
          stiffness: 300,
          damping: 25
        }
      },
      exit: { 
        opacity: 0, 
        scale: 0.9, 
        y: 20,
        transition: { duration: 0.2 }
      }
    }
  };
};
