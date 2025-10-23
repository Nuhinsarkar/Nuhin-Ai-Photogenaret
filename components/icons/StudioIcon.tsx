
import React from 'react';

export const StudioIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <path d="M12 12a5 5 0 1 1 0-10 5 5 0 0 1 0 10z" />
    <path d="M18.37 12.63L21 10" />
    <path d="M6.26 18.37L10 21" />
    <path d="m12.63 5.63-2.5 2.5" />
    <path d="m5.63 12.63 2.5 2.5" />
    <path d="M21 16.5V20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.5" />
  </svg>
);
