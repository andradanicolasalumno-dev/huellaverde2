import React from "react";

interface AgecLogoProps {
  className?: string;
}

export default function AgecLogo({ className = "w-16 h-16" }: AgecLogoProps) {
  return (
    <svg 
      viewBox="0 0 200 200" 
      className={`select-none ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Soft shadow for modern float */}
        <filter id="agecShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#0f172a" floodOpacity="0.1" />
        </filter>
      </defs>

      {/* Main Blue Diamond (Rotated Square) */}
      <polygon 
        points="100,10 190,100 100,190 10,100" 
        fill="#024193" 
        filter="url(#agecShadow)"
      />

      {/* Modern abstract geometric white cuts/polygons on the right side of the diamond */}
      <polygon 
        points="100,34 190,100 128,110" 
        fill="#ffffff" 
      />
      <polygon 
        points="100,45 100,90 148,82" 
        fill="#024193" 
      />

      {/* White Cross on the Left side */}
      <g stroke="#ffffff" strokeWidth="6" strokeLinecap="square">
        {/* Vertical beam of cross */}
        <line x1="60" y1="35" x2="60" y2="90" />
        {/* Horizontal beam of cross */}
        <line x1="40" y1="52" x2="80" y2="52" strokeWidth="5.5" />
      </g>

      {/* Letters A G E C aligned vertically down the center */}
      <g 
        fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" 
        fontWeight="800" 
        fontSize="22" 
        textAnchor="middle"
      >
        {/* A (overlapping blue area) */}
        <text x="98" y="44" fill="#ffffff">A</text>
        {/* G (overlapping diagonal white area, so printed in blue or white depending on contrast. In the original, AGC is white/blue) */}
        <text x="98" y="68" fill="#ffffff">G</text>
        <text x="98" y="92" fill="#ffffff">E</text>
        <text x="98" y="116" fill="#ffffff">C</text>
      </g>

      {/* White Balance Scale representing Justice at the bottom */}
      <g stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(0, 5)">
        {/* Horizontal main beam */}
        <line x1="70" y1="140" x2="130" y2="140" strokeWidth="3.5" />
        
        {/* Support central hook & column */}
        <line x1="100" y1="140" x2="100" y2="162" />
        
        {/* Scale Base/Leg */}
        <path d="M 86,168 L 114,168" strokeWidth="3.5" />
        <path d="M 100,162 L 92,168 M 100,162 L 108,168" />

        {/* Left balance plate */}
        <path d="M 70,140 Q 70,154 78,154 Q 70,154 70,140" fill="none" />
        <line x1="64" y1="154" x2="76" y2="154" strokeWidth="2.5" />

        {/* Right balance plate */}
        <path d="M 130,140 Q 130,154 122,154 Q 130,154 130,140" fill="none" />
        <line x1="124" y1="154" x2="136" y2="154" strokeWidth="2.5" />
      </g>
    </svg>
  );
}
