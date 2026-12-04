import React from 'react';

interface BrandEmblemProps {
  className?: string;
}

export function BrandEmblem({ className = 'h-9 w-9' }: BrandEmblemProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`${className} shrink-0 drop-shadow-[0_0_10px_rgba(6,182,212,0.45)]`}
    >
      <circle
        cx="32"
        cy="32"
        r="26"
        stroke="#8B5CF6"
        strokeOpacity="0.48"
        strokeWidth="1.75"
        strokeDasharray="6 4"
      />
      <circle cx="32" cy="32" r="19" stroke="#06B6D4" strokeOpacity="0.8" strokeWidth="2" />
      <circle cx="32" cy="32" r="12" stroke="#8B5CF6" strokeOpacity="0.95" strokeWidth="1.75" />
      <polygon
        points="32,19 43,32 32,45 21,32"
        fill="rgba(6, 182, 212, 0.14)"
        stroke="#06B6D4"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="32" r="3.5" fill="#06B6D4" />
    </svg>
  );
}
