import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Icon mark */}
      <div className="relative w-10 h-10 flex-shrink-0">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
          <defs>
            <linearGradient id="logoGradient" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2092e9" />
              <stop offset="100%" stopColor="#0a2a4a" />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            <clipPath id="m-shape">
               <path d="M15 85 V20 A5 5 0 0 1 20 15 H30 L50 45 L70 15 H80 A5 5 0 0 1 85 20 V85 A2 2 0 0 1 83 87 H68 A2 2 0 0 1 66 85 V45 L52 70 A2 2 0 0 1 48 70 L34 45 V85 A2 2 0 0 1 32 87 H17 A2 2 0 0 1 15 85 Z" />
            </clipPath>
          </defs>
          
          {/* Main M Body */}
          <path d="M15 85 V20 A5 5 0 0 1 20 15 H30 L50 45 L70 15 H80 A5 5 0 0 1 85 20 V85 A2 2 0 0 1 83 87 H68 A2 2 0 0 1 66 85 V45 L52 70 A2 2 0 0 1 48 70 L34 45 V85 A2 2 0 0 1 32 87 H17 A2 2 0 0 1 15 85 Z" 
                fill="url(#logoGradient)" />
                
          {/* Circuit details masked inside M */}
          <g clipPath="url(#m-shape)">
            <circle cx="25" cy="25" r="4" fill="white" fillOpacity="0.3" />
            <path d="M25 25 L40 40" stroke="white" strokeWidth="3" strokeOpacity="0.15" strokeLinecap="round" />
            
            <circle cx="75" cy="60" r="3" fill="white" fillOpacity="0.3" />
            <path d="M75 60 L60 40" stroke="white" strokeWidth="3" strokeOpacity="0.15" strokeLinecap="round" />
            
            <circle cx="50" cy="55" r="2" fill="white" fillOpacity="0.4" />
            
            <circle cx="25" cy="75" r="3" fill="white" fillOpacity="0.2" />
            <path d="M25 75 L25 50" stroke="white" strokeWidth="2" strokeOpacity="0.1" strokeLinecap="round" />
            
            <circle cx="75" cy="25" r="3" fill="white" fillOpacity="0.2" />
            <path d="M75 25 L75 40" stroke="white" strokeWidth="2" strokeOpacity="0.1" strokeLinecap="round" />
          </g>
          
          {/* Overlay glow dots for tech feel */}
          <circle cx="15" cy="15" r="2" fill="#2092e9" filter="url(#glow)" opacity="0.8" />
          <circle cx="85" cy="85" r="2" fill="#2092e9" filter="url(#glow)" opacity="0.8" />
        </svg>
      </div>

      {/* Text Brand */}
      <div className="flex flex-col justify-center">
        <span className="text-[22px] font-extrabold text-[#071426] dark:text-white tracking-tight font-sans leading-none">
          minextech
        </span>
        <span className="text-[9px] font-bold text-slate-500 dark:text-slate-400 tracking-[0.1em] mt-[3px] uppercase leading-none">
          INNOVATION • DATA • AI
        </span>
      </div>
    </div>
  );
};