import React from "react";

interface CenmaLogoProps {
  className?: string;
}

export default function CenmaLogo({ className = "w-16 h-16" }: CenmaLogoProps) {
  return (
    <svg 
      viewBox="0 0 200 200" 
      className={`select-none ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Shadow for modern depth look */}
        <filter id="logoShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#0f172a" floodOpacity="0.1" />
        </filter>

        {/* Text Paths for arched typography */}
        {/* Top Arc for "C.E.N.M.A N° 73" */}
        <path 
          id="topArc" 
          d="M 32,100 A 68,68 0 0,1 168,100" 
          fill="none" 
        />
        {/* Bottom Arc for '"DR. ARTURO JAURETCHE"' */}
        <path 
          id="bottomArc" 
          d="M 28,100 A 72,72 0 0,0 172,100" 
          fill="none" 
        />
      </defs>

      {/* Outer Circle (White back with Dark Blue outer ring) */}
      <circle 
        cx="100" 
        cy="100" 
        r="95" 
        fill="#ffffff" 
        stroke="#1d4d8c" 
        strokeWidth="4" 
        filter="url(#logoShadow)"
      />

      {/* Inner Yellow Ring */}
      <circle 
        cx="100" 
        cy="100" 
        r="75" 
        fill="none" 
        stroke="#f6b426" 
        strokeWidth="3.5" 
      />

      {/* Arched text: C.E.N.M.A. N° 73 */}
      <text 
        fontFamily="system-ui, -apple-system, BlinkMacSystemFont, Arial, sans-serif" 
        fontWeight="800" 
        fontSize="16.5" 
        letterSpacing="1"
        fill="#1d4d8c"
      >
        <textPath href="#topArc" startOffset="50%" textAnchor="middle">
          C.E.N.M.A N° 73
        </textPath>
      </text>

      {/* Arched text: "DR. ARTURO JAURETCHE" */}
      <text 
        fontFamily="system-ui, -apple-system, BlinkMacSystemFont, Arial, sans-serif" 
        fontWeight="850" 
        fontSize="12.5" 
        letterSpacing="0.6"
        fill="#1d4d8c"
      >
        <textPath href="#bottomArc" startOffset="50%" textAnchor="middle">
          "DR. ARTURO JAURETCHE"
        </textPath>
      </text>

      {/* Argentine Flag in the upper center */}
      <g transform="translate(76, 52)">
        {/* Background flag container */}
        <rect x="0" y="0" width="48" height="26" rx="2" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.5" />
        
        {/* Light Blue stripes */}
        <rect x="0" y="0" width="48" height="8.6" fill="#74acdf" rx="1" />
        <rect x="0" y="17.4" width="48" height="8.6" fill="#74acdf" rx="1" />
        
        {/* Sol de Mayo (Argentine Yellow Sun) */}
        <circle cx="24" cy="13" r="3.2" fill="#f1b82d" />
        {/* Tiny spikes for rays */}
        <path d="M 24,8 L 24,18 M 19,13 L 29,13 M 20.5,9.5 L 27.5,16.5 M 20.5,16.5 L 27.5,9.5" stroke="#f1b82d" strokeWidth="0.8" />
      </g>

      {/* Open Book of Knowledge in Center-Bottom */}
      <g transform="translate(100, 116) scale(1.15)">
        {/* Spine line */}
        <path 
          d="M 0,-15 L 0,16" 
          stroke="#1d4d8c" 
          strokeWidth="3.5" 
          strokeLinecap="round" 
        />
        
        {/* Left page sheets */}
        <path 
          d="M -30,-2 C -18,-14 -6,-2 0,-8 L 0,18 C -6,24 -18,12 -30,24 Z" 
          fill="#ffffff" 
          stroke="#1d4d8c" 
          strokeWidth="3.2" 
          strokeLinejoin="round" 
        />
        
        {/* Right page sheets */}
        <path 
          d="M 30,-2 C 18,-14 6,-2 0,-8 L 0,18 C 6,24 18,12 30,24 Z" 
          fill="#ffffff" 
          stroke="#1d4d8c" 
          strokeWidth="3.2" 
          strokeLinejoin="round" 
        />

        {/* Dynamic inner sheets lines to resemble depth */}
        <path 
          d="M -26,3 C -16,-7 -6,3 -2,-2" 
          fill="none" 
          stroke="#1d4d8c" 
          strokeWidth="1.2" 
          strokeLinecap="round" 
        />
        <path 
          d="M 26,3 C 16,-7 6,3 2,-2" 
          fill="none" 
          stroke="#1d4d8c" 
          strokeWidth="1.2" 
          strokeLinecap="round" 
        />
      </g>
    </svg>
  );
}
