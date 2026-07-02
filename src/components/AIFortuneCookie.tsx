"use client";

import React, { useState } from "react";
import { motion as m, AnimatePresence as Ap } from "framer-motion";
import { DogSticker } from "./AboutStickers";

const fortunes = [
  "Your next commit will surprise you.",
  "Small steps build remarkable products.",
  "Curiosity is your greatest superpower.",
  "Every expert started with one project.",
  "Bugs are just puzzles waiting to be solved.",
  "Your next side project might become your biggest opportunity.",
  "Keep shipping. Momentum beats perfection.",
  "Today is a great day to build something new.",
  "Learning compounds faster than you think.",
  "The best ideas often begin as tiny experiments.",
  "Future you will thank you for today's effort.",
  "Great builders stay curious.",
  "A debugger is just an investigator in code clothes.",
  "A blank editor is a canvas for your logic.",
  "Your code represents your thought process; make it elegant.",
  "Optimize for readability; code is read more than written.",
  "Simplify before you build. Less code is better code.",
  "Great architectural frameworks are built on clean abstractions.",
  "Do not fear refactoring; fear stagnant code.",
  "Your capacity to learn is infinite. Keep exploring.",
  "One pixel can change the entire user perspective.",
  "Design is not just what it looks like, but how it works.",
  "A system is only as strong as its boundary edge cases.",
  "Break down the problem. The solution is in the blocks.",
  "Great software engineering is an art of managing complexity.",
  "Learn the fundamentals; the frameworks will follow.",
  "Collaboration is the ultimate multiplier of intelligence.",
  "The best debugger is a good night's sleep.",
  "Trust the process. Your skill is expanding.",
  "Every line of code you delete is a victory.",
  "Solve the problem first, then write the optimization code.",
  "An elegant UI is a love letter to your users.",
  "Read other people's code; it is a library of wisdom.",
  "An agent is only as smart as its context routing prompt.",
  "Token budgets are small, but developer creativity is infinite.",
  "Great products solve real human problems.",
  "The most complex systems arise from simple initial parameters.",
  "Automate the routine. Save your cognitive load for the creative.",
  "A prototype is worth a thousand meetings.",
  "Build with empathy. The user is at the other end.",
  "Master your tools; they are extensions of your hands.",
  "Stay humble, stay curious, and keep shipping.",
  "A clean workspace leads to a clean compile.",
  "Your next breakthrough is hiding in your backlog.",
  "The best documentation is self-documenting code.",
];

const AIFortuneCookie: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [fortune, setFortune] = useState(fortunes[0]);
  const [puppyState, setPuppyState] = useState<"idle" | "happy">("idle");

  const crackCookie = () => {
    if (isOpen) {
      // Already open — generate a new fortune
      let next: string;
      do {
        next = fortunes[Math.floor(Math.random() * fortunes.length)];
      } while (next === fortune);
      setFortune(next);
      setPuppyState("happy");
      setTimeout(() => setPuppyState("idle"), 800);
    } else {
      // First click — open the popup
      setIsOpen(true);
      setFortune(fortunes[Math.floor(Math.random() * fortunes.length)]);
      setPuppyState("happy");
      setTimeout(() => setPuppyState("idle"), 800);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2">
      {/* Fortune popup — compact, right above the cookie */}
      <Ap>
        {isOpen && (
          <m.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            whileHover="hover"
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
            className="w-76 rounded-2xl border border-border bg-card shadow-xl p-5 relative"
          >
            {/* Close X */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 text-muted hover:text-fg text-xs transition-colors"
            >
              ✕
            </button>

            {/* Puppy + Fortune row */}
            <div className="flex items-start gap-4">
              {/* Tiny puppy */}
              <m.div
                animate={
                  puppyState === "happy"
                    ? { y: [0, -5, 0], rotate: [0, 4, -4, 0] }
                    : { y: [0, -1, 0] }
                }
                transition={
                  puppyState === "idle"
                    ? { repeat: Infinity, duration: 3, ease: "easeInOut" }
                    : { duration: 0.4 }
                }
                className="w-12 h-12 shrink-0 overflow-visible"
              >
                <DogSticker />
              </m.div>

              {/* Fortune text */}
              <div className="flex-1 min-w-0">
                <Ap mode="wait">
                  <m.p
                    key={fortune}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="text-[13px] text-fg leading-relaxed font-sans italic"
                  >
                    &ldquo;{fortune}&rdquo;
                  </m.p>
                </Ap>
                <p className="text-[10px] text-muted mt-2 font-sans">Click the cookie for another 🍪</p>
              </div>
            </div>
          </m.div>
        )}
      </Ap>

      {/* Cookie circle button */}
      <m.button
        onClick={crackCookie}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="w-12 h-12 rounded-full bg-card border border-border hover:border-primary/60 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
        title="🍪 Fortune Cookie"
      >
        <svg className="w-7 h-7 text-primary" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="32" className="fill-card stroke-primary" strokeWidth="3" />
          <circle cx="36" cy="40" r="4" className="fill-primary/60" />
          <circle cx="52" cy="35" r="4" className="fill-primary/60" />
          <circle cx="62" cy="50" r="3.5" className="fill-primary/60" />
          <circle cx="40" cy="60" r="4.5" className="fill-primary/60" />
          <circle cx="58" cy="62" r="3.5" className="fill-primary/60" />
          <circle cx="78" cy="40" r="12" className="fill-bg stroke-bg" />
        </svg>
      </m.button>
    </div>
  );
};

export default AIFortuneCookie;
