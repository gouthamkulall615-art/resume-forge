import React from 'react';

export const Logo = ({ className = '' }: { className?: string }) => {
  return (
    <svg 
      className={className} 
      viewBox="0 0 32 32" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Document Base */}
      <rect x="6" y="4" width="20" height="24" rx="3" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      
      {/* Top Line */}
      <path d="M12 10H20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      
      {/* Middle Line */}
      <path d="M12 15H17" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      
      {/* AI / Forge Sparkle - Using Accent Color */}
      <path d="M21 21C21 19.3431 22.3431 18 24 18C22.3431 18 21 16.6569 21 15C21 16.6569 19.6569 18 18 18C19.6569 18 21 19.3431 21 21Z" fill="var(--color-primary-500)" stroke="var(--color-primary-500)" strokeWidth="1.5" strokeLinejoin="round"/>
      
      {/* Small subtle dot to anchor the design */}
      <circle cx="12" cy="20" r="1.5" fill="currentColor" />
    </svg>
  );
};
