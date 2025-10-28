import React from 'react';

/**
 * Skip navigation link for keyboard users
 */
export const SkipLink = ({ targetId = 'main-content', children = 'Skip to main content' }) => {
  const handleClick = (e) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus();
      target.removeAttribute('tabindex');
      // Scroll to target
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <a
      href={`#${targetId}`}
      onClick={handleClick}
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-6 focus:py-3 focus:bg-primary-600 focus:text-white focus:font-semibold focus:rounded-xl focus:shadow-lg focus:outline focus:outline-3 focus:outline-offset-2 focus:outline-primary-600"
    >
      {children}
    </a>
  );
};

export default SkipLink;
