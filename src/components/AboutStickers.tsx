"use client";

import React from "react";
import { motion } from "framer-motion";

// Custom type for parent hover propagation
// We define variants that react to "hover" state of the parent card.

// 1. Who Am I Sticker (Developer Terminal / Avatar Shield) - Colorful Bento Version
export const DeveloperSticker: React.FC = () => {
  return (
    <div className="relative w-12 h-12 flex items-center justify-center">
      {/* Background Glow */}
      <motion.div
        variants={{
          initial: { scale: 0.8, opacity: 0.15 },
          hover: { scale: 1.25, opacity: 0.35 }
        }}
        className="absolute inset-0 bg-cyan-500/20 rounded-full blur-md"
      />

      <motion.svg
        width="44"
        height="44"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        variants={{
          initial: { rotate: 0, y: 0 },
          hover: { rotate: -4, y: -3, transition: { type: "spring", stiffness: 300, damping: 10 } }
        }}
        className="z-10"
      >
        {/* Terminal Window Frame - Cyan */}
        <rect
          x="2"
          y="4"
          width="20"
          height="16"
          rx="3"
          stroke="#22D3EE"
          strokeWidth="2.5"
          fill="#0B132B"
        />
        {/* Window Controls - Red, Yellow, Green */}
        <circle cx="5" cy="8" r="1.2" fill="#EF4444" />
        <circle cx="8.5" cy="8" r="1.2" fill="#F59E0B" />
        <circle cx="12" cy="8" r="1.2" fill="#10B981" />
        
        {/* Prompt - Neon Green */}
        <path
          d="M6 13L9 15.5L6 18"
          stroke="#4ADE80"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Flashing Line - White */}
        <motion.line
          x1="11"
          y1="18"
          x2="17"
          y2="18"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          variants={{
            initial: { scaleX: 0.6, originX: 0 },
            hover: { scaleX: [0.6, 1.1, 0.6], transition: { repeat: Infinity, duration: 1.2 } }
          }}
        />
      </motion.svg>

      {/* Floating Binary / Brackets Particles - Neon Cyan/Green */}
      <motion.span
        variants={{
          initial: { opacity: 0, y: 0, x: -12 },
          hover: { opacity: [0, 1, 0], y: -24, x: -18, transition: { duration: 1.5, repeat: Infinity, delay: 0.1 } }
        }}
        className="absolute text-[10px] font-bold font-mono text-cyan-400 select-none pointer-events-none"
      >
        &lt;/&gt;
      </motion.span>
      <motion.span
        variants={{
          initial: { opacity: 0, y: 0, x: 14 },
          hover: { opacity: [0, 1, 0], y: -26, x: 20, transition: { duration: 1.8, repeat: Infinity, delay: 0.4 } }
        }}
        className="absolute text-[9px] font-bold font-mono text-emerald-400 select-none pointer-events-none"
      >
        1
      </motion.span>
      <motion.span
        variants={{
          initial: { opacity: 0, y: 0, x: 4 },
          hover: { opacity: [0, 1, 0], y: -30, x: -6, transition: { duration: 1.6, repeat: Infinity, delay: 0.7 } }
        }}
        className="absolute text-[9px] font-bold font-mono text-cyan-300 select-none pointer-events-none"
      >
        0
      </motion.span>
    </div>
  );
};

// 2. Always Learning Sticker (Blooming Cherry Blossom) - Colorful Bento Version
export const LearningSticker: React.FC = () => {
  return (
    <div className="relative w-12 h-12 flex items-center justify-center">
      {/* Background Glow */}
      <motion.div
        variants={{
          initial: { scale: 0.8, opacity: 0.15 },
          hover: { scale: 1.25, opacity: 0.35 }
        }}
        className="absolute inset-0 bg-pink-500/20 rounded-full blur-md"
      />

      <motion.svg
        width="42"
        height="42"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        variants={{
          initial: { rotate: 0, scale: 1 },
          hover: { rotate: 45, scale: 1.15, transition: { duration: 0.6, type: "spring", stiffness: 200 } }
        }}
        className="z-10"
      >
        {/* Center pistil - Yellow */}
        <circle cx="12" cy="12" r="3" fill="#FBBF24" />
        
        {/* Petals - Soft Pink (#FDA4AF) with Dark Pink strokes (#F43F5E) */}
        {/* Top Petal */}
        <path
          d="M12 9.5C12.5 6.5 14.5 5 12 2C9.5 5 11.5 6.5 12 9.5Z"
          fill="#FDA4AF"
          stroke="#F43F5E"
          strokeWidth="1.5"
        />
        {/* Right Top Petal */}
        <path
          d="M14.5 11C17.5 10.5 19 12.5 22 10C19 7.5 17.5 9.5 14.5 11Z"
          fill="#FDA4AF"
          stroke="#F43F5E"
          strokeWidth="1.5"
        />
        {/* Right Bottom Petal */}
        <path
          d="M13.5 13.5C15.5 15.5 17.5 17.5 17 21C14.5 19 13.5 17 13.5 13.5Z"
          fill="#FDA4AF"
          stroke="#F43F5E"
          strokeWidth="1.5"
        />
        {/* Left Bottom Petal */}
        <path
          d="M10.5 13.5C8.5 15.5 6.5 17.5 7 21C9.5 19 10.5 17 10.5 13.5Z"
          fill="#FDA4AF"
          stroke="#F43F5E"
          strokeWidth="1.5"
        />
        {/* Left Top Petal */}
        <path
          d="M9.5 11C6.5 10.5 5 12.5 2 10C5 7.5 6.5 9.5 9.5 11Z"
          fill="#FDA4AF"
          stroke="#F43F5E"
          strokeWidth="1.5"
        />
      </motion.svg>

      {/* Floating Pink Petals falling down */}
      <motion.div
        variants={{
          initial: { opacity: 0, y: -10, x: 0, rotate: 0 },
          hover: {
            opacity: [0, 1, 0],
            y: [0, 22],
            x: [-6, -18],
            rotate: [0, 120],
            transition: { duration: 1.8, repeat: Infinity }
          }
        }}
        className="absolute w-2 h-2 rounded-tl-full rounded-br-full bg-rose-400 border border-rose-500/40 pointer-events-none"
      />
      <motion.div
        variants={{
          initial: { opacity: 0, y: -5, x: 5, rotate: 0 },
          hover: {
            opacity: [0, 1, 0],
            y: [5, 27],
            x: [6, 18],
            rotate: [0, -90],
            transition: { duration: 2.2, repeat: Infinity, delay: 0.5 }
          }
        }}
        className="absolute w-1.5 h-1.5 rounded-tl-full rounded-br-full bg-rose-300 border border-rose-500/30 pointer-events-none"
      />
    </div>
  );
};

// 3. My Mind Works Like... Sticker (Glowing Brain Lightbulb) - Colorful Bento Version
export const MindSticker: React.FC = () => {
  return (
    <div className="relative w-12 h-12 flex items-center justify-center">
      {/* Expanding Ripple Rings on Hover */}
      <motion.div
        variants={{
          initial: { scale: 0.6, opacity: 0 },
          hover: {
            scale: [0.8, 1.7],
            opacity: [0.35, 0],
            transition: { repeat: Infinity, duration: 1.5, ease: "easeOut" }
          }
        }}
        className="absolute w-12 h-12 border border-amber-400/45 rounded-full"
      />
      <motion.div
        variants={{
          initial: { scale: 0.6, opacity: 0 },
          hover: {
            scale: [0.8, 1.5],
            opacity: [0.25, 0],
            transition: { repeat: Infinity, duration: 1.5, ease: "easeOut", delay: 0.5 }
          }
        }}
        className="absolute w-12 h-12 border border-amber-300/30 rounded-full"
      />

      {/* Background Glow - Gold/Amber */}
      <motion.div
        variants={{
          initial: { scale: 0.9, opacity: 0.2 },
          hover: { scale: 1.3, opacity: 0.7, transition: { duration: 0.3 } }
        }}
        className="absolute w-8 h-8 bg-amber-400/25 rounded-full blur-md"
      />

      <motion.svg
        width="42"
        height="42"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        variants={{
          initial: { y: 0, scale: 1 },
          hover: { y: -4, scale: 1.1, transition: { type: "spring", stiffness: 300, damping: 10 } }
        }}
        className="z-10"
      >
        {/* Lightbulb glass outline - Gold */}
        <path
          d="M9 18h6M10 21h4"
          stroke="#F59E0B"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M15 15.5c1.5-1.5 2-3.5 2-5.5a5 5 0 1 0-10 0c0 2 .5 4 2 5.5v2.5h6v-2.5z"
          stroke="#F59E0B"
          strokeWidth="2.5"
          strokeLinejoin="round"
          fill="#1C150B"
        />
        {/* Brain-shaped filament inside - Pink/Magenta */}
        <motion.path
          d="M12 7.5c-.8 0-1.5.4-1.5 1s.5.8 1 .8.5.4.5.7c0 .5-.5 1-1.5 1M12 7.5c.8 0 1.5.4 1.5 1s-.5.8-1 .8-.5.4-.5.7c0 .5.5 1 1.5 1"
          stroke="#EC4899"
          strokeWidth="2"
          strokeLinecap="round"
          variants={{
            initial: { filter: "none" },
            hover: { stroke: "#F472B6", filter: "drop-shadow(0px 0px 4px rgba(244, 114, 182, 0.9))" }
          }}
        />
        {/* Ray Lines - Amber */}
        <motion.path
          d="M12 3V1.5M4.5 5.5l-1-1M19.5 5.5l1-1"
          stroke="#FBBF24"
          strokeWidth="2"
          strokeLinecap="round"
          variants={{
            initial: { opacity: 0.5 },
            hover: { opacity: [0.5, 1, 0.5], transition: { repeat: Infinity, duration: 1.2 } }
          }}
        />
      </motion.svg>
    </div>
  );
};

// 4. Beyond the Screen Sticker (Wobbling Mic & Audio Waves) - Colorful Bento Version
export const ScreenSticker: React.FC = () => {
  return (
    <div className="relative w-12 h-12 flex items-center justify-center">
      {/* Glow */}
      <motion.div
        variants={{
          initial: { scale: 0.8, opacity: 0.15 },
          hover: { scale: 1.25, opacity: 0.35 }
        }}
        className="absolute inset-0 bg-indigo-500/20 rounded-full blur-md"
      />

      <motion.svg
        width="42"
        height="42"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        variants={{
          initial: { rotate: 0 },
          hover: {
            rotate: [0, -6, 6, -6, 6, 0],
            transition: { duration: 0.6, ease: "easeInOut" }
          }
        }}
        className="z-10"
      >
        {/* Mic Stand - Silver/Gray */}
        <path
          d="M12 18v3M9 21h6"
          stroke="#94A3B8"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Mic Stand U-shape - Silver/Gray */}
        <path
          d="M19 10v2a7 7 0 0 1-14 0v-2"
          stroke="#94A3B8"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Microphone capsule body - Chrome Silver */}
        <rect
          x="9"
          y="3"
          width="6"
          height="11"
          rx="3"
          stroke="#CBD5E1"
          strokeWidth="2.5"
          fill="#475569"
        />
        {/* Horizontal grill lines - Dark Gray */}
        <line x1="9" y1="7" x2="15" y2="7" stroke="#1E293B" strokeWidth="1.5" />
        <line x1="9" y1="10" x2="15" y2="10" stroke="#1E293B" strokeWidth="1.5" />
      </motion.svg>

      {/* Dynamic Sound Waves - Cyan/Purple */}
      {/* Left wave */}
      <motion.svg
        width="12"
        height="24"
        viewBox="0 0 8 16"
        fill="none"
        className="absolute left-[-4px] text-cyan-400"
        variants={{
          initial: { opacity: 0.2, scale: 0.8 },
          hover: {
            opacity: [0.2, 1, 0.2],
            scale: [0.9, 1.25, 0.9],
            transition: { repeat: Infinity, duration: 0.8, ease: "easeInOut" }
          }
        }}
      >
        <path
          d="M6 2A6 6 0 0 0 6 14"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M3 5A3 3 0 0 0 3 11"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.7"
        />
      </motion.svg>

      {/* Right wave */}
      <motion.svg
        width="12"
        height="24"
        viewBox="0 0 8 16"
        fill="none"
        className="absolute right-[-4px] text-indigo-400"
        variants={{
          initial: { opacity: 0.2, scale: 0.8 },
          hover: {
            opacity: [0.2, 1, 0.2],
            scale: [0.9, 1.25, 0.9],
            transition: { repeat: Infinity, duration: 0.8, ease: "easeInOut", delay: 0.2 }
          }
        }}
      >
        <path
          d="M2 2A6 6 0 0 1 2 14"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M5 5A3 3 0 0 1 5 11"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.7"
        />
      </motion.svg>
    </div>
  );
};

// 5. Life Update Sticker (Rocket Lift-off) - Colorful Bento Version
export const RocketSticker: React.FC = () => {
  return (
    <div className="relative w-12 h-12 flex items-center justify-center">
      {/* Background glow */}
      <motion.div
        variants={{
          initial: { scale: 0.8, opacity: 0.15 },
          hover: { scale: 1.3, opacity: 0.4 }
        }}
        className="absolute inset-0 bg-red-500/20 rounded-full blur-md"
      />

      <motion.svg
        width="42"
        height="42"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        variants={{
          initial: { x: 0, y: 0, rotate: 0 },
          hover: {
            x: 3,
            y: -3,
            transition: { type: "spring", stiffness: 200, damping: 10 }
          }
        }}
        className="z-10"
      >
        {/* Fins - Steel Cyan (#06B6D4) */}
        <path
          d="M12 10c-2.5 1-5 4-6 6.5l3.5 1"
          stroke="#0891B2"
          strokeWidth="2"
          fill="#22D3EE"
        />
        <path
          d="M14 12c1-2.5 4-5 6.5-6l1 3.5"
          stroke="#0891B2"
          strokeWidth="2"
          fill="#22D3EE"
        />

        {/* Rocket ship body - White & Red */}
        <path
          d="M4.5 19.5L7.5 18M4.5 19.5L6 16.5M4.5 19.5C6 18 10 13 14 12C14.5 11 17 8 19 5C16 7 13 9.5 12 10C11 14 6 18 4.5 19.5Z"
          stroke="#0F172A"
          strokeWidth="2"
          strokeLinejoin="round"
          fill="#F8FAFC"
        />
        
        {/* Red Nose Cone */}
        <path
          d="M16 8C17 7 18 6 19 5C17.5 6.5 16.5 7.5 16 8Z"
          fill="#EF4444"
          stroke="#EF4444"
          strokeWidth="2.5"
        />
        
        {/* Circular window - Cyan/Blue */}
        <circle cx="12.5" cy="11.5" r="1.5" fill="#3B82F6" stroke="#0F172A" strokeWidth="1" />
        
        {/* Exhaust Flame (Visible on hover) - Intense Orange/Red */}
        <motion.path
          d="M4.5 19.5c-.8.8-1.5 2-1 2.5s1.7-.2 2.5-1l-1.5-1.5z"
          fill="#F97316"
          stroke="#EF4444"
          strokeWidth="1.2"
          variants={{
            initial: { scale: 0.6, opacity: 0 },
            hover: {
              scale: [0.8, 1.45, 0.9, 1.3, 0.8],
              opacity: 1,
              transition: { repeat: Infinity, duration: 0.6 }
            }
          }}
        />
      </motion.svg>
      
      {/* Particle clouds SVG overlay */}
      <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 24 24" fill="none">
        <motion.circle
          cx="6"
          cy="20"
          r="1.2"
          fill="#D1D5DB"
          variants={{
            initial: { opacity: 0, y: 0, x: 0 },
            hover: {
              opacity: [0, 0.8, 0],
              y: [2, 9],
              x: [-2, -7],
              transition: { repeat: Infinity, duration: 1 }
            }
          }}
        />
        <motion.circle
          cx="10"
          cy="18"
          r="0.8"
          fill="#9CA3AF"
          variants={{
            initial: { opacity: 0, y: 0, x: 0 },
            hover: {
              opacity: [0, 0.7, 0],
              y: [2, 7],
              x: [-1, -5],
              transition: { repeat: Infinity, duration: 0.8, delay: 0.3 }
            }
          }}
        />
      </svg>
    </div>
  );
};

// 6. A Tiny Fun Fact Sticker (Cute Head-Tilting Dog) - Colorful Bento Version
export const DogSticker: React.FC = () => {
  return (
    <div className="relative w-12 h-12 flex items-center justify-center">
      {/* Glow */}
      <motion.div
        variants={{
          initial: { scale: 0.8, opacity: 0.15 },
          hover: { scale: 1.25, opacity: 0.35 }
        }}
        className="absolute inset-0 bg-amber-500/20 rounded-full blur-md"
      />

      <motion.svg
        width="42"
        height="42"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        variants={{
          initial: { rotate: 0 },
          hover: {
            rotate: [0, -9, 9, -6, 0],
            transition: { duration: 0.8, ease: "easeInOut" }
          }
        }}
        className="z-10"
      >
        {/* Dog head contour - Golden/Brown */}
        <path
          d="M6 14c0 3.5 2.5 6 6 6s6-2.5 6-6V9c0-3-2.5-4-6-4S6 6 6 9v5z"
          stroke="#451A03"
          strokeWidth="2.5"
          fill="#D97706"
          strokeLinejoin="round"
        />
        
        {/* Left Ear - Dark Brown with Pink inner */}
        <motion.path
          d="M6 8C4.5 8 3 11 3 13s1.5 1.5 2 0l1-5z"
          stroke="#451A03"
          strokeWidth="2.5"
          fill="#92400E"
          strokeLinejoin="round"
          variants={{
            initial: { rotate: 0 },
            hover: { rotate: [-12, 12, -12, 0], transition: { duration: 0.8 } }
          }}
          style={{ originX: "6px", originY: "8px" }}
        />
        
        {/* Right Ear - Dark Brown with Pink inner */}
        <motion.path
          d="M18 8c1.5 0 3 3 3 5s-1.5 1.5-2 0l-1-5z"
          stroke="#451A03"
          strokeWidth="2.5"
          fill="#92400E"
          strokeLinejoin="round"
          variants={{
            initial: { rotate: 0 },
            hover: { rotate: [12, -12, 12, 0], transition: { duration: 0.8 } }
          }}
          style={{ originX: "18px", originY: "8px" }}
        />

        {/* Eyes - Black */}
        <circle cx="9.5" cy="11.5" r="1.5" fill="#1E293B" />
        <circle cx="14.5" cy="11.5" r="1.5" fill="#1E293B" />

        {/* Snout and Nose */}
        <path
          d="M12 13.5c-1.2 0-1.8.6-1.8 1.2s.6 1.8 1.8 1.8 1.8-1.2 1.8-1.8-.6-1.2-1.8-1.2z"
          fill="#FDE68A"
          stroke="#451A03"
          strokeWidth="1.2"
        />
        <circle cx="12" cy="14" r="1.2" fill="#000000" />
        <path d="M12 15.2v1.3" stroke="#451A03" strokeWidth="1.5" />

        {/* Tongue (Blinks out on hover!) - Cute Pink */}
        <motion.path
          d="M11 16.5c0 1.2.5 1.8 1 1.8s1-.6 1-1.8H11z"
          fill="#FB7185"
          variants={{
            initial: { scaleY: 0, opacity: 0, originY: "16.5px" },
            hover: { scaleY: 1, opacity: 1, transition: { delay: 0.2, type: "spring", stiffness: 300 } }
          }}
        />
      </motion.svg>

      {/* Tiny floating Red Heart popping up */}
      <motion.svg
        width="11"
        height="11"
        viewBox="0 0 24 24"
        fill="#EF4444"
        className="absolute"
        variants={{
          initial: { opacity: 0, scale: 0.2, y: 0, x: 12 },
          hover: {
            opacity: [0, 1, 0],
            scale: [0.5, 1.1, 0.5],
            y: [-6, -22],
            x: [12, 17],
            transition: { duration: 1.4, repeat: Infinity }
          }
        }}
      >
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </motion.svg>
    </div>
  );
};
