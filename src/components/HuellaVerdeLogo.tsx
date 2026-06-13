import React from "react";

interface LogoProps {
  className?: string;
  showWreath?: boolean;
  showHangingGlobes?: boolean;
}

export default function HuellaVerdeLogo({ 
  className = "w-16 h-16", 
  showWreath = true, 
  showHangingGlobes = true 
}: LogoProps) {
  return (
    <svg 
      viewBox="20 15 160 185" 
      className={`select-none ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Wood textures and gradients mimicking the wooden plaque */}
        <radialGradient id="woodGradient" cx="50%" cy="50%" r="50%" fx="30%" fy="30%">
          <stop offset="0%" stopColor="#eed0a7" />
          <stop offset="60%" stopColor="#dbb07c" />
          <stop offset="90%" stopColor="#be8543" />
          <stop offset="100%" stopColor="#965d1d" />
        </radialGradient>

        {/* Outer wood rings depth */}
        <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#915b22" />
          <stop offset="50%" stopColor="#673c10" />
          <stop offset="100%" stopColor="#432403" />
        </linearGradient>

        {/* Green plant gradient for footprint/tree */}
        <linearGradient id="leafGradient" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#1e5c33" />
          <stop offset="50%" stopColor="#2d854a" />
          <stop offset="100%" stopColor="#41b369" />
        </linearGradient>

        <linearGradient id="globeBlue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4ba3e3" />
          <stop offset="100%" stopColor="#1d61b3" />
        </linearGradient>

        <linearGradient id="orangeLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f39c12" />
          <stop offset="100%" stopColor="#d35400" />
        </linearGradient>

        <clipPath id="globeClip">
          <circle cx="0" cy="0" r="11" />
        </clipPath>
      </defs>

      {/* Ropes hanging the globes at the bottom */}
      {showHangingGlobes && (
        <g id="hanging-ropes">
          {/* Left Rope */}
          <path d="M 88,145 Q 89,165 89,173" stroke="#875628" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M 87,155 H 91" stroke="#5c3814" strokeWidth="1.5" />
          <path d="M 87,162 H 91" stroke="#5c3814" strokeWidth="1.5" />
          {/* Left Small Connection Bead */}
          <circle cx="89" cy="173" r="2.5" fill="#be8543" stroke="#5a3813" strokeWidth="1" />

          {/* Right Rope */}
          <path d="M 112,145 Q 111,165 111,173" stroke="#875628" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M 110,155 H 114" stroke="#5c3814" strokeWidth="1.5" />
          <path d="M 110,162 H 114" stroke="#5c3814" strokeWidth="1.5" />
          {/* Right Small Connection Bead */}
          <circle cx="111" cy="173" r="2.5" fill="#be8543" stroke="#5a3813" strokeWidth="1" />
        </g>
      )}

      {/* Hanging Planet Earth Globes */}
      {showHangingGlobes && (
        <g id="hanging-globes">
          {/* Left Globe */}
          <g transform="translate(89, 185)">
            <circle cx="0" cy="0" r="11" fill="url(#globeBlue)" stroke="#3e6f98" strokeWidth="1" />
            {/* Continental Lands inside left globe clip */}
            <g clipPath="url(#globeClip)">
              <path d="M -8,-6 Q -4,-8 0,-5 T 5,-8 T 10,-3 Q 6,5 1,3 T -5,6 Z" fill="#4fa153" opacity="0.9" />
              <path d="M -9,3 Q -3,0 -2,7 T 8,5 Q 5,-1 1,1 Z" fill="#4fa153" opacity="0.9" />
            </g>
            <circle cx="0" cy="0" r="11" fill="none" stroke="#255577" strokeWidth="1.2" />
          </g>

          {/* Right Globe */}
          <g transform="translate(111, 185)">
            <circle cx="0" cy="0" r="11" fill="url(#globeBlue)" stroke="#3e6f98" strokeWidth="1" />
            {/* Continental Lands inside right globe clip */}
            <g clipPath="url(#globeClip)">
              <path d="M -10,-4 Q -7,0 -3,-5 T 5,-2 T 8,-7 Q 9,4 3,2 T -2,5 Z" fill="#52a756" opacity="0.9" />
              <path d="M -5,4 Q -1,2 2,8 T 7,1 Q 2,-2 -2,-1 Z" fill="#52a756" opacity="0.9" />
            </g>
            <circle cx="0" cy="0" r="11" fill="none" stroke="#255577" strokeWidth="1.2" />
          </g>
        </g>
      )}

      {/* Main Wood Board background */}
      <g id="wood-badge">
        {/* Outer dark wood frame rim */}
        <circle cx="100" cy="98" r="49" fill="url(#ringGradient)" stroke="#3a1e05" strokeWidth="1.5" />
        
        {/* Inner wood plaque */}
        <circle cx="100" cy="98" r="45.5" fill="url(#woodGradient)" />
        
        {/* Rustic wood score/grain ring */}
        <circle cx="100" cy="98" r="42" fill="none" stroke="#8d561d" strokeWidth="1" opacity="0.4" />
        <circle cx="100" cy="98" r="43.5" fill="none" stroke="#71410f" strokeWidth="0.8" strokeDasharray="3 4" opacity="0.7" />

        {/* Artistic wood lines (horizontal wood slab detail) */}
        <path d="M 58,88 Q 100,90 142,88" stroke="#aa7434" strokeWidth="0.8" fill="none" opacity="0.5" />
        <path d="M 56,104 Q 100,105 144,104" stroke="#a36e2f" strokeWidth="0.8" fill="none" opacity="0.5" />
        <path d="M 64,115 Q 100,116 136,115" stroke="#9a6225" strokeWidth="0.6" fill="none" opacity="0.4" />
        <path d="M 68,80 Q 100,81 132,80" stroke="#b47d3d" strokeWidth="0.6" fill="none" opacity="0.3" />
      </g>

      {/* Footprint-Tree Icon centered inside wood badge */}
      <g id="footprint-tree" transform="translate(100, 83) scale(0.68)">
        {/* Roots at the heel */}
        <path d="M -2,12 Q -12,24 -15,33" stroke="#1d552c" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M 1,13 Q 12,25 15,31" stroke="#1d552c" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M -1,22 Q -5,35 -4,42" stroke="#103c1b" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M 1,22 Q 4,35 2,42" stroke="#103c1b" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M 0,25 Q 0,40 -1,45" stroke="#1b4f26" strokeWidth="2" strokeLinecap="round" fill="none" />
        
        {/* Footprint silhouette, custom styled as a lush green tree canopy and bark */}
        <path 
          d="M -3,15 C -3,20 -15,19 -14,11 C -13.5,6 -17,-4 -19,-15 C -20.5,-23 -23,-28 -23,-37 C -23,-49 -10,-55 0,-55 C 10,-55 19,-47 21,-35 C 22.5,-26 21.5,-16 16,-8 C 14,-5 12,3 12,10 C 12,19 3,20 3,15 C 3,10 0,6 0,6 C 0,6 -3,10 -3,15 Z" 
          fill="url(#leafGradient)" 
          stroke="#103c1b" 
          strokeWidth="1.5"
        />

        {/* Tree Trunk overlay detailing */}
        <path d="M 0,15 L 0,-25" stroke="#143e1c" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M 0,-5 L -9,-14" stroke="#143e1c" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M 0,-12 L 8,-21" stroke="#143e1c" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M 0,-20 L -6,-28" stroke="#143e1c" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <path d="M 0,-24 L 5,-32" stroke="#143e1c" strokeWidth="1.5" strokeLinecap="round" fill="none" />

        {/* Leaves inside foot details */}
        <path d="M -10,-8 Q -16,-12 -12,-16 T -8,-10" fill="#49c175" opacity="0.6" />
        <path d="M 8,-14 Q 13,-18 11,-22 T 6,-16" fill="#49c175" opacity="0.6" />
        <path d="M -6,-30 Q -11,-34 -7,-38 T -3,-32" fill="#7be19f" opacity="0.5" />
        <path d="M 6,-33 Q 11,-37 9,-41 T 4,-35" fill="#7be19f" opacity="0.5" />

        {/* Toes (Sized and aligned left-to-right as a Left Foot) */}
        {/* Toe 1 (Big Toe) */}
        <ellipse cx="-23" cy="-50" rx="6.5" ry="8.5" fill="url(#leafGradient)" stroke="#103c1b" strokeWidth="1.2" transform="rotate(-15, -23, -50)" />
        {/* Toe 2 */}
        <ellipse cx="-9" cy="-57" rx="4.8" ry="6.2" fill="url(#leafGradient)" stroke="#103c1b" strokeWidth="1.2" transform="rotate(-5, -9, -57)" />
        {/* Toe 3 */}
        <ellipse cx="4" cy="-58" rx="4.3" ry="5.8" fill="url(#leafGradient)" stroke="#103c1b" strokeWidth="1.2" />
        {/* Toe 4 */}
        <ellipse cx="16" cy="-54" rx="3.8" ry="5.1" fill="url(#leafGradient)" stroke="#103c1b" strokeWidth="1.2" transform="rotate(7, 16, -54)" />
        {/* Toe 5 (Small Toe) */}
        <ellipse cx="26" cy="-45" rx="3" ry="4" fill="url(#leafGradient)" stroke="#103c1b" strokeWidth="1.2" transform="rotate(15, 26, -45)" />
      </g>

      {/* Floating Orange Leaves next to the foot representing autumn leaves */}
      <g id="floating-autumn-leaves">
        {/* Left Floating Leaf */}
        <g transform="translate(68, 76) rotate(-25) scale(0.6)">
          <path d="M 0,0 C -5,5 -8,2 -8,-4 C -8,-10 0,-14 0,-14 C 0,-14 8,-10 8,-4 C 8,2 5,5 0,0 Z" fill="url(#orangeLeaf)" stroke="#a04000" strokeWidth="0.8" />
          <path d="M 0,-14 L 0,0" stroke="#7e2e00" strokeWidth="0.5" />
        </g>
        {/* Right Floating Leaf */}
        <g transform="translate(132, 90) rotate(35) scale(0.55)">
          <path d="M 0,0 C -5,5 -8,2 -8,-4 C -8,-10 0,-14 0,-14 C 0,-14 8,-10 8,-4 C 8,2 5,5 0,0 Z" fill="url(#orangeLeaf)" stroke="#a04000" strokeWidth="0.8" />
          <path d="M 0,-14 L 0,0" stroke="#7e2e00" strokeWidth="0.5" />
        </g>
      </g>

      {/* Custom Arched Ribbon Text Area for "HUELLA VERDE" and "Río Cuarto" */}
      <g id="brand-texts">
        {/* We can use standard SVG <textPath> or curved text positioned cleanly inside the badge */}
        {/* Path for text arc: Smiley curved anchor */}
        <path id="huellaTextPath" d="M 64,121 Q 100,137 136,121" fill="none" stroke="none" />
        
        <text fontStyle="normal" fontWeight="bold">
          <textPath 
            href="#huellaTextPath" 
            startOffset="50%" 
            textAnchor="middle" 
            fill="#104e22" 
            fontSize="8.5" 
            fontFamily="system-ui, -apple-system, sans-serif"
            letterSpacing="0.4"
          >
            HUELLA VERDE
          </textPath>
        </text>

        <path id="rioCuartoTextPath" d="M 72,133 Q 100,145 128,133" fill="none" stroke="none" />
        
        <text fontStyle="normal" fontWeight="500">
          <textPath 
            href="#rioCuartoTextPath" 
            startOffset="50%" 
            textAnchor="middle" 
            fill="#3e2712" 
            fontSize="5.2" 
            fontFamily="system-ui, -apple-system, sans-serif"
            letterSpacing="0.2"
          >
            Río Cuarto
          </textPath>
        </text>
      </g>

      {/* Foliage Green Wreath wrapping around the outer wood circle */}
      {showWreath && (
        <g id="wreath-vines">
          {/* Left Wreath Vine */}
          <path d="M 52,143 Q 32,95 56,48 Q 63,38 78,32" stroke="#4a893c" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          
          {/* Left Wreath Leaves */}
          <path d="M 50,135 Q 42,135 45,127 Z" fill="#60ad4f" stroke="#37682d" strokeWidth="0.5" />
          <path d="M 43,120 Q 34,123 37,114 Z" fill="#6abf58" stroke="#37682d" strokeWidth="0.5" />
          <path d="M 39,103 Q 30,105 34,96 Z" fill="#60ad4f" stroke="#37682d" strokeWidth="0.5" />
          <path d="M 39,87 Q 31,86 36,78 Z" fill="#6abf58" stroke="#37682d" strokeWidth="0.5" />
          <path d="M 43,72 Q 36,68 42,61 Z" fill="#60ad4f" stroke="#37682d" strokeWidth="0.5" />
          <path d="M 50,58 Q 45,51 51,45 Z" fill="#6abf58" stroke="#37682d" strokeWidth="0.5" />
          <path d="M 60,47 Q 56,39 63,34 Z" fill="#60ad4f" stroke="#37682d" strokeWidth="0.5" />
          <path d="M 72,39 Q 70,29 78,27 Z" fill="#6abf58" stroke="#37682d" strokeWidth="0.5" />

          {/* Right Wreath Vine */}
          <path d="M 148,143 Q 168,95 144,48 Q 137,38 122,32" stroke="#4a893c" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          
          {/* Right Wreath Leaves */}
          <path d="M 150,135 Q 158,135 155,127 Z" fill="#60ad4f" stroke="#37682d" strokeWidth="0.5" />
          <path d="M 157,120 Q 166,123 163,114 Z" fill="#6abf58" stroke="#37682d" strokeWidth="0.5" />
          <path d="M 161,103 Q 170,105 166,96 Z" fill="#60ad4f" stroke="#37682d" strokeWidth="0.5" />
          <path d="M 161,87 Q 169,86 164,78 Z" fill="#6abf58" stroke="#37682d" strokeWidth="0.5" />
          <path d="M 157,72 Q 164,68 158,61 Z" fill="#60ad4f" stroke="#37682d" strokeWidth="0.5" />
          <path d="M 150,58 Q 155,51 149,45 Z" fill="#6abf58" stroke="#37682d" strokeWidth="0.5" />
          <path d="M 140,47 Q 144,39 137,34 Z" fill="#60ad4f" stroke="#37682d" strokeWidth="0.5" />
          <path d="M 128,39 Q 130,29 122,27 Z" fill="#6abf58" stroke="#37682d" strokeWidth="0.5" />

          {/* Pretty little white flowers integrated into the wreath */}
          {/* Left Flower */}
          <g transform="translate(68, 38)">
            <circle cx="-5" cy="0" r="2.2" fill="#ffffff" />
            <circle cx="5" cy="0" r="2.2" fill="#ffffff" />
            <circle cx="0" cy="-5" r="2.2" fill="#ffffff" />
            <circle cx="0" cy="5" r="2.2" fill="#ffffff" />
            <circle cx="0" cy="0" r="2" fill="#f1c40f" />
          </g>
          {/* Right Flower */}
          <g transform="translate(132, 38)">
            <circle cx="-5" cy="0" r="2.2" fill="#ffffff" />
            <circle cx="5" cy="0" r="2.2" fill="#ffffff" />
            <circle cx="0" cy="-5" r="2.2" fill="#ffffff" />
            <circle cx="0" cy="5" r="2.2" fill="#ffffff" />
            <circle cx="0" cy="0" r="2" fill="#f1c40f" />
          </g>
        </g>
      )}
    </svg>
  );
}
