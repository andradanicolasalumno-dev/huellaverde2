import React from "react";
import HuellaVerdeLogo from "./HuellaVerdeLogo";

interface AvatarProps {
  className?: string;
  speechBubbleText?: string;
  bubblePosition?: "top" | "right" | "left";
  animateWaving?: boolean;
}

export default function HuellaVerdeAvatar({
  className = "w-48 h-48",
  speechBubbleText,
  bubblePosition = "right",
  animateWaving = true
}: AvatarProps) {
  return (
    <div className="flex flex-col md:flex-row items-center gap-4 relative">
      {/* Speech Bubble */}
      {speechBubbleText && bubblePosition === "left" && (
        <div className="relative bg-white text-slate-800 p-4 rounded-2xl border border-emerald-100 shadow-md max-w-xs text-xs md:text-sm font-medium leading-relaxed mb-4 md:mb-0 transform md:-translate-y-2">
          {speechBubbleText}
          <div className="absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 rotate-45 w-3 h-3 bg-white border-r border-t border-emerald-100 hidden md:block" />
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 rotate-45 w-3 h-3 bg-white border-b border-r border-emerald-100 md:hidden" />
        </div>
      )}

      {/* SVG Container */}
      <div className={`relative ${className}`}>
        <svg
          viewBox="0 0 240 260"
          className="w-full h-full drop-shadow-[0_8px_20px_rgba(16,185,129,0.15)]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Body Green Shading Gradient */}
            <radialGradient id="bodyGrad" cx="45%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#8ce26b" />
              <stop offset="45%" stopColor="#4cb231" />
              <stop offset="85%" stopColor="#2e8519" />
              <stop offset="100%" stopColor="#1e5e0f" />
            </radialGradient>

            {/* Hair/Toes Leaf Gradients */}
            <linearGradient id="hairLeafGrad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#2c7c1b" />
              <stop offset="100%" stopColor="#67d13b" />
            </linearGradient>

            <linearGradient id="leafSkirtGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#5cc632" />
              <stop offset="100%" stopColor="#1e5c10" />
            </linearGradient>

            <linearGradient id="sneakerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#309115" />
              <stop offset="100%" stopColor="#175008" />
            </linearGradient>

            {/* Soft Warm Facial Shadow/Blush */}
            <radialGradient id="blushGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f36c53" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#f36c53" stopOpacity="0" />
            </radialGradient>

            {/* Eye Gradient */}
            <linearGradient id="eyeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3d220f" />
              <stop offset="50%" stopColor="#663e1e" />
              <stop offset="100%" stopColor="#9a6231" />
            </linearGradient>

            <style>
              {`
                @keyframes handWave {
                  0%, 100% { transform: rotate(0deg); }
                  50% { transform: rotate(-22deg); }
                }
                .waving-arm {
                  transform-origin: 55px 125px;
                  ${animateWaving ? "animation: handWave 1.8s ease-in-out infinite;" : ""}
                }
                @keyframes plantBreathe {
                  0%, 100% { transform: scale(1) rotate(0deg); }
                  50% { transform: scale(1.05) rotate(3deg); }
                }
                .sprout-hand {
                  transform-origin: 185px 145px;
                  animation: plantBreathe 3s ease-in-out infinite;
                }
                @keyframes mascotFloat {
                  0%, 100% { transform: translateY(0px); }
                  50% { transform: translateY(-4px); }
                }
                .mascot-head-body {
                  animation: mascotFloat 5s ease-in-out infinite;
                }
              `}
            </style>
          </defs>

          {/* BACKGROUND FLOATING LEAVES */}
          <g id="floating-bkg-leaflets">
            <g transform="translate(25, 215) rotate(-30) scale(0.6)">
              <path d="M0,0 C-10,10 -15,5 -15,-5 C-15,-15 0,-25 0,-25 C0,-25 15,-15 15,-5 C15,5 10,10 0,0 Z" fill="#60cb3c" stroke="#1d5510" strokeWidth="1" />
              <path d="M0,-25 L0,0" stroke="#1b4d0e" strokeWidth="0.5" />
            </g>
            <g transform="translate(210, 220) rotate(20) scale(0.55)">
              <path d="M0,0 C-10,10 -15,5 -15,-5 C-15,-15 0,-25 0,-25 C0,-25 15,-15 15,-5 C15,5 10,10 0,0 Z" fill="#60cb3c" stroke="#1d5510" strokeWidth="1" />
              <path d="M0,-25 L0,0" stroke="#1b4d0e" strokeWidth="0.5" />
            </g>
            <g transform="translate(35, 80) rotate(-15) scale(0.4)">
              <path d="M0,0 C-10,10 -15,5 -15,-5 C-15,-15 0,-25 0,-25 C0,-25 15,-15 15,-5 C15,5 10,10 0,0 Z" fill="#7edc57" stroke="#1d5510" strokeWidth="1" />
              <path d="M0,-25 L0,0" stroke="#1b4d0e" strokeWidth="0.5" />
            </g>
          </g>

          {/* SNEAKERS & LEGS */}
          <g id="mascot-sneakers-legs">
            {/* Left Leg stalk (Viewer Left) */}
            <rect x="100" y="195" width="12" height="25" rx="3" fill="#309419" stroke="#114e05" strokeWidth="1.2" />
            {/* Right Leg stalk (Viewer Right) */}
            <rect x="128" y="195" width="12" height="25" rx="3" fill="#309419" stroke="#114e05" strokeWidth="1.2" />

            {/* Left Sneaker (Left Left Left footprint style!) */}
            <g transform="translate(106, 218)">
              {/* White outer sole */}
              <path d="M -16,10 L 8,10 Q 12,10 14,7 C 16,3 8,-4 -2,-6 C -10,-7 -20,-3 -22,1 C -24,4 -22,10 -16,10 Z" fill="#f8fafc" stroke="#64748b" strokeWidth="1.2" />
              {/* Sneaker main green fabric */}
              <path d="M -14,7 L 6,7 C 8,5 9,1 7,-3 C 5,-7 -3,-8 -8,-7 C -13,-6 -17,-2 -17,2 C -17,4 -16,6 -14,7 Z" fill="url(#sneakerGrad)" />
              {/* Toe cap white */}
              <path d="M 1,7 C 3,4 4,1 2,-2 L 7,2 Q 8,5 1,7 Z" fill="#f1f5f9" opacity="0.9" />
              {/* Laces */}
              <line x1="-8" y1="-5" x2="-2" y2="-5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="-12" y1="-2" x2="-4" y2="-2" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
            </g>

            {/* Right Sneaker */}
            <g transform="translate(134, 218) scale(-1, 1)">
              <path d="M -16,10 L 8,10 Q 12,10 14,7 C 16,3 8,-4 -2,-6 C -10,-7 -20,-3 -22,1 C -24,4 -22,10 -16,10 Z" fill="#f8fafc" stroke="#64748b" strokeWidth="1.2" />
              <path d="M -14,7 L 6,7 C 8,5 9,1 7,-3 C 5,-7 -3,-8 -8,-7 C -13,-6 -17,-2 -17,2 C -17,4 -16,6 -14,7 Z" fill="url(#sneakerGrad)" />
              <path d="M 1,7 C 3,4 4,1 2,-2 L 7,2 Q 8,5 1,7 Z" fill="#f1f5f9" opacity="0.9" />
              <line x1="-8" y1="-5" x2="-2" y2="-5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="-12" y1="-2" x2="-4" y2="-2" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
            </g>
          </g>

          {/* HEAD AND BODY WRAP */}
          <g id="mascot-body-core" className="mascot-head-body">
            
            {/* Leaf Crown / Footprint Toe Hair (5 key leaves facing upwards at the head) */}
            <g id="head-toes-foliage">
              {/* Toe Hair 1 (Viewer Left - Big Toe) */}
              <g transform="translate(93, 40) rotate(-22) scale(0.95)">
                <ellipse cx="0" cy="0" rx="14" ry="22" fill="url(#hairLeafGrad)" stroke="#1a4d0e" strokeWidth="1.5" />
                <path d="M0,22 L0,-20" stroke="#163f0c" strokeWidth="1" opacity="0.5" />
              </g>
              {/* Toe Hair 2 */}
              <g transform="translate(114, 30) rotate(-8) scale(0.9)">
                <ellipse cx="0" cy="0" rx="12" ry="20" fill="url(#hairLeafGrad)" stroke="#1a4d0e" strokeWidth="1.5" />
                <path d="M0,20 L0,-18" stroke="#163f0c" strokeWidth="1" opacity="0.5" />
              </g>
              {/* Toe Hair 3 (Center) */}
              <g transform="translate(136, 28) scale(0.85)">
                <ellipse cx="0" cy="0" rx="11" ry="19" fill="url(#hairLeafGrad)" stroke="#1a4d0e" strokeWidth="1.5" />
                <path d="M0,19 L0,-17" stroke="#163f0c" strokeWidth="1" opacity="0.5" />
              </g>
              {/* Toe Hair 4 */}
              <g transform="translate(156, 34) rotate(12) scale(0.77)">
                <ellipse cx="0" cy="0" rx="10" ry="17" fill="url(#hairLeafGrad)" stroke="#1a4d0e" strokeWidth="1.5" />
                <path d="M0,17 L0,-15" stroke="#163f0c" strokeWidth="1" opacity="0.5" />
              </g>
              {/* Toe Hair 5 (Smallest Toe Hair) */}
              <g transform="translate(172, 45) rotate(26) scale(0.7)">
                <ellipse cx="0" cy="0" rx="9" ry="15" fill="url(#hairLeafGrad)" stroke="#1a4d0e" strokeWidth="1.5" />
                <path d="M0,15 L0,-13" stroke="#163f0c" strokeWidth="1" opacity="0.5" />
              </g>

              {/* Smaller leafy spurs on sides */}
              <g transform="translate(77, 65) rotate(-55) scale(0.55)">
                <path d="M0,0 C-10,10 -15,5 -15,-5 T 15,-5 Z" fill="#49ae20" stroke="#103c03" strokeWidth="1.5" />
              </g>
              <g transform="translate(196, 68) rotate(55) scale(0.55)">
                <path d="M0,0 C10,10 15,5 15,-5 T -15,-5 Z" fill="#49ae20" stroke="#103c03" strokeWidth="1.5" />
              </g>

              {/* Pretty Flowers in Hair (just like in the wreath!) */}
              <g transform="translate(182, 80) scale(0.6)">
                <circle cx="-5" cy="0" r="2.2" fill="#ffffff" />
                <circle cx="5" cy="0" r="2.2" fill="#ffffff" />
                <circle cx="0" cy="-5" r="2.2" fill="#ffffff" />
                <circle cx="0" cy="5" r="2.2" fill="#ffffff" />
                <circle cx="0" cy="0" r="2" fill="#f1c40f" />
              </g>
              <g transform="translate(86, 92) scale(0.5)">
                <circle cx="-5" cy="0" r="2.2" fill="#ffffff" />
                <circle cx="5" cy="0" r="2.2" fill="#ffffff" />
                <circle cx="0" cy="-5" r="2.2" fill="#ffffff" />
                <circle cx="0" cy="5" r="2.2" fill="#ffffff" />
                <circle cx="0" cy="0" r="2" fill="#f1c40f" />
              </g>
            </g>

            {/* MAIN POD BODY (Elongated green bean/pod silhouette representing a sturdy green tree stem) */}
            <path
              d="M 90,80 C 72,110 74,175 92,192 C 104,204 136,204 148,192 C 166,175 168,110 150,80 C 135,60 105,60 90,80 Z"
              fill="url(#bodyGrad)"
              stroke="#0f3c05"
              strokeWidth="2"
            />

            {/* Head Leaf Brow (acts as a stylish leaf fringe above the eyes) */}
            <path
              d="M 85,73 Q 120,53 155,73 Q 148,64 120,60 Q 92,64 85,73 Z"
              fill="#2c7a18"
              stroke="#0e2f06"
              strokeWidth="1"
            />
            <path
              d="M 89,71 C 108,55 132,55 151,71 C 137,65 103,65 89,71 Z"
              fill="#74da38"
              opacity="0.8"
            />

            {/* EYEBROWS */}
            <path d="M 103,103 Q 112,98 118,104" stroke="#0e2f06" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.8" />
            <path d="M 137,104 Q 143,98 152,103" stroke="#0e2f06" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.8" />

            {/* ADORABLE SHINY EYES */}
            {/* Left Eye */}
            <g transform="translate(112, 115)">
              <ellipse cx="0" cy="0" rx="9" ry="11" fill="#18110b" />
              <ellipse cx="0" cy="0" rx="7.2" ry="9" fill="url(#eyeGrad)" />
              {/* Pupil highlights reflection */}
              <circle cx="-3" cy="-3.5" r="3.2" fill="#ffffff" />
              <circle cx="2.5" cy="2.5" r="1.5" fill="#ffffff" />
              <circle cx="-3.5" cy="2" r="0.8" fill="#ffffff" />
            </g>

            {/* Right Eye */}
            <g transform="translate(142, 115)">
              <ellipse cx="0" cy="0" rx="9" ry="11" fill="#18110b" />
              <ellipse cx="0" cy="0" rx="7.2" ry="9" fill="url(#eyeGrad)" />
              {/* Pupil highlights reflection */}
              <circle cx="-3" cy="-3.5" r="3.2" fill="#ffffff" />
              <circle cx="2.5" cy="2.5" r="1.5" fill="#ffffff" />
              <circle cx="-3.5" cy="2" r="0.8" fill="#ffffff" />
            </g>

            {/* PINK BLUSH CHEEKS */}
            <ellipse cx="98" cy="126" rx="6.5" ry="4.5" fill="url(#blushGrad)" />
            <ellipse cx="156" cy="126" rx="6.5" ry="4.5" fill="url(#blushGrad)" />

            {/* SMILE MOUTH */}
            <path
              d="M 115,131 Q 127,146 139,131 Q 127,150 115,131 Z"
              fill="#ffffff"
              stroke="#590e0b"
              strokeWidth="1"
            />
            <path
              d="M 115,131 Q 127,144 139,131 C 133,142 121,142 115,131 Z"
              fill="#e74c3c"
            />

            {/* LEAF SKIRT (Around the bottom of the pod body) */}
            <g id="leaf-skirt">
              {/* Central leaves overlapping */}
              <path d="M 88,180 Q 120,198 152,180 Q 120,185 88,180" fill="#205a11" />
              
              {/* Hanging leaf blades */}
              <path d="M 90,172 Q 82,195 91,202 Q 100,195 98,172 Z" fill="url(#leafSkirtGrad)" stroke="#133d0a" strokeWidth="0.8" />
              <path d="M 103,174 Q 106,204 115,206 Q 124,204 118,174 Z" fill="url(#leafSkirtGrad)" stroke="#133d0a" strokeWidth="0.8" />
              <path d="M 122,174 Q 130,204 137,203 Q 141,195 137,174 Z" fill="url(#leafSkirtGrad)" stroke="#133d0a" strokeWidth="0.8" />
              <path d="M 139,172 Q 152,192 148,202 Q 139,195 141,172 Z" fill="url(#leafSkirtGrad)" stroke="#133d0a" strokeWidth="0.8" />

              {/* Twig/rope waistband wrapping the skirt */}
              <path d="M 86,174 Q 120,185 154,174" stroke="#8d561d" strokeWidth="2" fill="none" strokeLinecap="round" />
            </g>

            {/* BRAND Wooden Medallion hanging around his neck (The centerpiece logo!) */}
            {/* Extremely smart: rendering our SVG logo perfectly on his chest */}
            <g id="chest-medallion-logo" transform="translate(100, 126) scale(0.27)">
              <HuellaVerdeLogo showWreath={false} showHangingGlobes={true} className="w-[148px] h-[170px]" />
            </g>
          </g>

          {/* WAVING ARM (Viewer Left - Waving, with animated rotating group) */}
          <g id="mascot-left-arm-waving" className="waving-arm">
            {/* Vine arm */}
            <path
              d="M 84,142 C 60,132 45,115 28,95"
              fill="none"
              stroke="#3fa81f"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Tiny leaves sprouting on arm */}
            <g transform="translate(68, 134) rotate(-30) scale(0.35)">
              <path d="M0,0 C-10,10 -15,5 -15,-5 T 15,-5 Z" fill="#67c737" />
            </g>
            <g transform="translate(48, 114) rotate(-45) scale(0.35)">
              <path d="M0,0 C-10,10 -15,5 -15,-5 T 15,-5 Z" fill="#67c737" />
            </g>

            {/* Leaf Hand (Waving) */}
            <g transform="translate(26, 92) rotate(-15) scale(0.85)">
              {/* Palm */}
              <path d="M -8,5 C -12,-2 -5,-15 2,-10 C 8,-5 12,5 4,12 C -1,15 -6,10 -8,5 Z" fill="#46b726" stroke="#134208" strokeWidth="1" />
              {/* Fingers (Three cute leaf fingers) */}
              {/* Finger 1 */}
              <ellipse cx="-11" cy="-2" rx="3" ry="7.5" fill="#52cb30" stroke="#134208" strokeWidth="0.8" transform="rotate(-30, -11, -2)" />
              {/* Finger 2 */}
              <ellipse cx="-4" cy="-10" rx="2.8" ry="8.2" fill="#52cb30" stroke="#134208" strokeWidth="0.8" transform="rotate(-10, -4, -10)" />
              {/* Finger 3 */}
              <ellipse cx="5" cy="-11" rx="2.8" ry="7.5" fill="#52cb30" stroke="#134208" strokeWidth="0.8" transform="rotate(15, 5, -11)" />
              {/* Thumb */}
              <ellipse cx="11" cy="-1" rx="2.4" ry="5.5" fill="#52cb30" stroke="#134208" strokeWidth="0.8" transform="rotate(45, 11, -1)" />
            </g>
          </g>

          {/* SPROUT ARM (Viewer Right - Holding the soil clump + seedling) */}
          <g id="mascot-right-arm-seedling" className="sprout-hand">
            {/* Vine arm */}
            <path
              d="M 152,143 C 180,147 195,148 212,136"
              fill="none"
              stroke="#3fa81f"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Tiny sprout leaf */}
            <g transform="translate(178, 142) rotate(45) scale(0.35)">
              <path d="M0,0 C10,10 15,5 15,-5 T -15,-5 Z" fill="#67c737" />
            </g>
            <g transform="translate(198, 146) rotate(35) scale(0.35)">
              <path d="M0,0 C10,10 15,5 15,-5 T -15,-5 Z" fill="#67c737" />
            </g>

            {/* Hand holding pot/soil */}
            <g transform="translate(216, 133)">
              {/* Fingers wrapping */}
              <ellipse cx="-4" cy="5" rx="3.5" ry="6" fill="#42af22" stroke="#134308" strokeWidth="1" />
              <ellipse cx="3" cy="7" rx="3" ry="5.5" fill="#42af22" stroke="#134308" strokeWidth="1" />
              <ellipse cx="9" cy="4" rx="2.5" ry="5" fill="#42af22" stroke="#134308" strokeWidth="1" />

              {/* Seedling clump (soil ball) */}
              <path d="M -9,-1 C -10,-8 10,-8 9,-1 C 8,4 -8,4 -9,-1 Z" fill="#78411b" stroke="#3e1a05" strokeWidth="1" />
              
              {/* Sprouting Seedling leaves */}
              <g transform="translate(0, -6) scale(0.7)">
                {/* Stem */}
                <path d="M 0,0 Q 2,-10 -5,-18" stroke="#5cd62d" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                {/* Leaf 1 left */}
                <g transform="translate(-4, -14) rotate(-35)">
                  <path d="M0,0 C-5,5 -8,2 -8,-4 C-8,-10 0,-14 0,-14 C0,-14 8,-10 8,-4 C8,2 5,5 0,0 Z" fill="#67e034" stroke="#134308" strokeWidth="0.8" />
                  <path d="M0,-14 L0,0" stroke="#145204" strokeWidth="0.4" />
                </g>
                {/* Leaf 2 right */}
                <g transform="translate(1, -9) rotate(45)">
                  <path d="M0,0 C-5,5 -8,2 -8,-4 C-8,-10 0,-14 0,-14 C0,-14 8,-10 8,-4 C8,2 5,5 0,0 Z" fill="#8bf25c" stroke="#134308" strokeWidth="0.7" />
                  <path d="M0,-14 L0,0" stroke="#145204" strokeWidth="0.4" />
                </g>
              </g>
            </g>
          </g>

        </svg>
      </div>

      {/* Speech Bubble Right */}
      {speechBubbleText && (bubblePosition === "right" || bubblePosition === "top") && (
        <div className="relative bg-white text-slate-800 p-4 rounded-3xl border-2 border-emerald-100 shadow-xl max-w-sm text-xs md:text-sm font-semibold leading-relaxed">
          <div className="flex items-center gap-1.5 text-brand-700 font-bold mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-ping" />
            <span>Huellita Dice:</span>
          </div>
          <p className="text-slate-650 font-normal leading-relaxed">
            {speechBubbleText}
          </p>
          {/* Bubble tail decoration */}
          {bubblePosition === "right" && (
            <div className="absolute top-1/2 left-0 transform -translate-x-1/2 -translate-y-1/2 rotate-45 w-3.5 h-3.5 bg-white border-l-2 border-b-2 border-emerald-100 hidden md:block" />
          )}
          {bubblePosition === "top" && (
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 rotate-45 w-3.5 h-3.5 bg-white border-r-2 border-b-2 border-emerald-100" />
          )}
        </div>
      )}
    </div>
  );
}
