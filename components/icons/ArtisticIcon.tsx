
import React from 'react';

export const ArtisticIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12.5 2.5a1 1 0 0 0-1 0L3 8l9 6 9-6-8.5-5.5z" />
    <path d="m21 8-9 6-9-6" />
    <path d="m3 16 9 6 9-6" />
  </svg>
);
