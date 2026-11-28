import React from 'react';

interface TechLogoProps {
  className?: string;
  size?: number;
}

// Official React Logo
export const ReactLogo: React.FC<TechLogoProps> = ({ className = "w-6 h-6", size = 24 }) => (
  <svg width={size} height={size} viewBox="-11.5 -10.23174 23 20.46348" className={className}>
    <circle cx="0" cy="0" r="2.05" fill="#61DAFB"/>
    <g stroke="#61DAFB" strokeWidth="1" fill="none">
      <ellipse rx="11" ry="4.2"/>
      <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
      <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
    </g>
  </svg>
);

// Official TypeScript Logo
export const TypeScriptLogo: React.FC<TechLogoProps> = ({ className = "w-6 h-6", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
    <rect width="128" height="128" rx="16" fill="#3178C6"/>
    <path fill="#FFFFFF" d="M68.3 80.6c1.6 4.3 4.3 7.8 8.1 10.4 3.8 2.6 8.5 3.9 14 3.9 4.6 0 8.6-.9 12-2.7 3.4-1.8 6-4.3 7.9-7.5s2.8-6.9 2.8-11c0-4-.8-7.3-2.5-9.8s-4-4.6-7-6.2c-3-1.6-6.9-3-11.7-4.2l-5.6-1.4c-3.6-.9-6.3-1.8-8.2-2.8-1.9-1-3.3-2.2-4.3-3.6-1-1.4-1.4-3.1-1.4-5.2 0-2.4.7-4.5 2.1-6.4 1.4-1.9 3.4-3.3 5.9-4.3 2.5-1 5.4-1.5 8.7-1.5 3.6 0 6.9.7 9.8 2.1s5.2 3.4 6.9 6.1c1.7 2.7 2.7 5.9 2.8 9.6h15.2c-.2-5.9-1.9-11-5.1-15.4s-7.6-7.8-13.1-10.2c-5.5-2.4-11.7-3.6-18.7-3.6-6.4 0-12.2 1.2-17.3 3.5s-9.1 5.6-12.1 9.8c-3 4.2-4.5 9.1-4.5 14.6 0 4.4.9 8.1 2.8 11.2s4.5 5.6 7.9 7.4c3.4 1.8 7.6 3.3 12.7 4.6l5.4 1.3c4.1 1 7.2 2.1 9.3 3.3 2.1 1.2 3.6 2.6 4.6 4.2 1 1.6 1.5 3.5 1.5 5.8 0 2.5-.7 4.7-2.2 6.5s-3.6 3.2-6.3 4.1c-2.7.9-5.8 1.4-9.3 1.4-4.5 0-8.5-.9-12-2.6-3.5-1.7-6.2-4.2-8.2-7.5-2-3.3-3.1-7.2-3.3-11.7H68.3zM4.5 40.5h49.6V54H36.9v64.4H17.2V54H4.5V40.5z"/>
  </svg>
);

// Official Laravel Logo
export const LaravelLogo: React.FC<TechLogoProps> = ({ className = "w-6 h-6", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 102 105" className={className}>
    <path fill="#FF2D20" d="M100.8 28.5L75.1 14.2c-1.3-.7-2.9-.7-4.2 0L46.8 27.6l26.2 14.5c1.4.8 2.3 2.2 2.3 3.8v22.8l25.5-14.7c1.3-.7 2.1-2.1 2.1-3.6V32.1c0-1.5-.8-2.9-2.1-3.6z"/>
    <path fill="#FF2D20" d="M43.7 33.2L18.1 18.9c-1.3-.7-2.9-.7-4.2 0L2.1 25.5c-1.3.7-2.1 2.1-2.1 3.6v40.3c0 1.5.8 2.9 2.1 3.6l37.8 21c1.3.7 2.9.7 4.2 0l35.6-20.5c1.3-.7 2.1-2.1 2.1-3.6V52.8l-12.7 7.3v13.6L41.6 89.2 14.6 74.2V37.7l29.1 16.2V33.2z"/>
    <path fill="#E01C10" d="M41.6 32.1v23.1l26.2-15.1V17L41.6 32.1z"/>
  </svg>
);

// Official Node.js Logo
export const NodejsLogo: React.FC<TechLogoProps> = ({ className = "w-6 h-6", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 256 289" className={className}>
    <path fill="#539E43" d="M128 0L0 74v148l128 74 128-74V74L128 0zm0 25.5l105.8 61.1v122.2L128 269.9 22.2 208.8V86.6L128 25.5z"/>
    <path fill="#333333" d="M78 85c-12.2 0-22 9.8-22 22v76c0 12.2 9.8 22 22 22h4c12.2 0 22-9.8 22-22v-8h-18v8c0 2.2-1.8 4-4 4s-4-1.8-4-4v-76c0-2.2 1.8-4 4-4s4 1.8 4 4v8h18v-8c0-12.2-9.8-22-22-22H78zm100 0c-12.2 0-22 9.8-22 22v76c0 12.2 9.8 22 22 22s22-9.8 22-22v-76c0-12.2-9.8-22-22-22zm4 98c0 2.2-1.8 4-4 4s-4-1.8-4-4v-76c0-2.2 1.8-4 4-4s4 1.8 4 4v76z"/>
  </svg>
);

// Official Python Logo
export const PythonLogo: React.FC<TechLogoProps> = ({ className = "w-6 h-6", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 110 110" className={className}>
    <path fill="url(#python-blue)" d="M54.5 0C24.8 0 26.6 12.9 26.6 12.9l.03 13.3h28.5v4H15.9S0 28.4 0 58.2c0 29.7 13.9 28.7 13.9 28.7h8.3V74.8s-.4-14.3 14.1-14.3h28.3s13.7.2 13.7-13.7V13.7S79.6 0 54.5 0zm-15.6 9c2.8 0 5.1 2.3 5.1 5.1s-2.3 5.1-5.1 5.1-5.1-2.3-5.1-5.1 2.3-5.1 5.1-5.1z"/>
    <path fill="url(#python-yellow)" d="M55.5 110c29.7 0 27.9-12.9 27.9-12.9l-.03-13.3H54.87v-4h39.23s15.9 1.8 15.9-28c0-29.7-13.9-28.7-13.9-28.7h-8.3v12.1s.4 14.3-14.1 14.3H45.4s-13.7-.2-13.7 13.7v33.1s-.6 13.7 23.8 13.7zm15.6-9c-2.8 0-5.1-2.3-5.1-5.1s2.3-5.1 5.1-5.1 5.1 2.3 5.1 5.1-2.3 5.1-5.1 5.1z"/>
    <defs>
      <linearGradient id="python-blue" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stopColor="#387EB8"/>
        <stop offset="100%" stopColor="#366994"/>
      </linearGradient>
      <linearGradient id="python-yellow" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stopColor="#FFE873"/>
        <stop offset="100%" stopColor="#FFD43B"/>
      </linearGradient>
    </defs>
  </svg>
);

// Official Java Logo
export const JavaLogo: React.FC<TechLogoProps> = ({ className = "w-6 h-6", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 96 96" className={className}>
    <path fill="#5382A1" d="M36 78c-9-3-6-7 0-9 10-3 20-3 30 0 6 2 9 6 0 9-10 3-20 3-30 0z"/>
    <path fill="#5382A1" d="M40 86c-7-2-5-6 0-7 8-2 16-2 24 0 5 1 7 5 0 7-8 2-16 2-24 0z"/>
    <path fill="#E76F00" d="M50 8c4 7 1 12-2 17-4 6-5 11 0 16-6-4-8-10-5-15 4-6 5-11 7-18z"/>
    <path fill="#E76F00" d="M38 18c3 5 1 9-2 13-3 5-4 9 0 13-5-3-6-8-4-12 3-5 4-9 6-14z"/>
    <path fill="#E76F00" d="M57 28c-3 7-10 11-17 14 7-2 12-5 14-10 2-4 3-8 3-4z"/>
    <path fill="#5382A1" d="M26 65c-6 8 3 13 14 16 16 3 34 2 46-4 4-2 7-6 4-8-2-2-7-1-11 0-14 3-30 3-43-1-3-1-7-2-10-3z"/>
    <path fill="#5382A1" d="M72 52c6 0 12 4 10 9-3 7-14 11-23 11 7-3 12-6 13-9 1-3-2-6-6-6-10 0-21 4-32 7-5 1-10 3-15 3 0-2 2-3 4-4 13-4 28-8 43-10 2 0 4-1 6-1z"/>
    <path fill="#5382A1" d="M80 61c4 4-1 9-8 11 9-3 12-7 8-11z"/>
  </svg>
);

// Official Solidity Logo
export const SolidityLogo: React.FC<TechLogoProps> = ({ className = "w-6 h-6", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" className={className}>
    <path fill="#656565" d="M12.7 6.4L6.3 17.5l6.4 11.1h6.4L12.7 17.5 19.1 6.4h-6.4z"/>
    <path fill="#464646" d="M19.1 6.4l-6.4 11.1 6.4 11.1h6.4L19.1 17.5 25.5 6.4h-6.4z"/>
    <path fill="#363636" d="M12.7 17.5L6.3 6.4h6.4l6.4 11.1-6.4 11.1h-6.4l6.4-11.1z"/>
  </svg>
);

