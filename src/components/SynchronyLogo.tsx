/**
 * @file SynchronyLogo.tsx
 * @description SVG logomark component rendering the official Synchrony Financial 3-bar brand symbol.
 */

import React from 'react';

/**
 * Props for SynchronyLogo component
 */
interface SynchronyLogoProps {
  /** Optional Tailwind CSS classes for sizing and layout */
  className?: string;
  /** Fill color hex value (defaults to Synchrony Gold #FFC72C) */
  fill?: string;
}

/**
 * Synchrony Financial Official Logomark (3 vertical staggered bars)
 * - Left bar: lower half (aligned at bottom)
 * - Center bar: full height
 * - Right bar: upper half (aligned at top)
 */
export const SynchronyLogo: React.FC<SynchronyLogoProps> = ({
  className = "h-6 w-auto",
  fill = "#FFC72C",
}) => {
  return (
    <svg
      viewBox="0 0 22 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Synchrony Logo Mark"
    >
      {/* Left bar - lower half */}
      <rect x="0" y="12" width="5" height="14" rx="0.5" fill={fill} />
      {/* Center bar - full height */}
      <rect x="8.5" y="0" width="5" height="26" rx="0.5" fill={fill} />
      {/* Right bar - upper half */}
      <rect x="17" y="0" width="5" height="14" rx="0.5" fill={fill} />
    </svg>
  );
};

export default SynchronyLogo;

