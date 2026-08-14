export const Logo = ({ className = '' }: { className?: string }) => {
  return (
    <svg 
      className={className} 
      viewBox="0 0 32 32" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Document body */}
      <rect x="5" y="3" width="18" height="24" rx="2.5" stroke="currentColor" strokeWidth="2" />
      {/* Folded corner */}
      <path d="M17 3V8H23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 3L23 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      {/* Content lines */}
      <line x1="10" y1="13" x2="18" y2="13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="10" y1="17" x2="16" y2="17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="10" y1="21" x2="14" y2="21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      {/* AI sparkle accent */}
      <circle cx="25" cy="24" r="5" fill="var(--primary-500)" opacity="0.15" />
      <path 
        d="M25 21C25 22.66 23.66 24 22 24C23.66 24 25 25.34 25 27C25 25.34 26.34 24 28 24C26.34 24 25 22.66 25 21Z" 
        fill="var(--primary-500)" 
        stroke="var(--primary-500)" 
        strokeWidth="1" 
        strokeLinejoin="round"
      />
    </svg>
  );
};
