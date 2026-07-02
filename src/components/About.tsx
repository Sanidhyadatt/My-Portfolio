"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  DeveloperSticker,
  LearningSticker,
  MindSticker,
  ScreenSticker,
  RocketSticker,
  DogSticker
} from "./AboutStickers";

interface AboutCard {
  title: string;
  icon: React.ReactNode;
  content: string;
  gridSpan: string;
}

const aboutCards: AboutCard[] = [
  {
    title: "Who Am I?",
    icon: <DeveloperSticker />,
    content:
      "Always curious, usually building, and almost always wondering, 'What if I tried this?' Most of my best ideas start as tiny experiments..",
    gridSpan: "md:col-span-2"
  },
  {
    title: "Always Learning",
    icon: <LearningSticker />,
    content:
      "From hosting workshops to creating content, I enjoy making technology easier to understand and helping others discover what they're capable of.",
    gridSpan: "md:col-span-1"
  },
  {
    title: "My Mind Works Like...",
    icon: <MindSticker />,
    content:
      "I rarely run out of ideas. My Notes app is full of project concepts, half-written thoughts, and things that randomly made me say, 'I should build this.' ",
    gridSpan: "md:col-span-1"
  },
  {
    title: "Beyond the Screen",
    icon: <ScreenSticker />,
    content:
      "I enjoy speaking, creating content, and sharing what I learn. I believe the best ideas are the ones everyone can understand ; not just the people who build them.",
    gridSpan: "md:col-span-1"
  },
  {
    title: "Life Update",
    icon: <RocketSticker />,
    content:
      "Collecting side projects, learning faster than my browser can handle tabs, and enjoying every bit of the chaos.",
    gridSpan: "md:col-span-1"
  },
  {
    title: "A Tiny Fun Fact",
    icon: <DogSticker />,
    content:
      "if there's a dog nearby, you've probably lost my attention. I'll be back after saying hello.",
    gridSpan: "md:col-span-1"
  }
];

const About: React.FC = () => {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--x", `${x}px`);
    e.currentTarget.style.setProperty("--y", `${y}px`);
  };

  return (
    <section id="about" className="py-28 border-t border-border/40 relative">
      <div className="mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-left"
        >
          <span className="font-mono text-xs tracking-widest uppercase text-primary font-bold block mb-3">
            BASICALLY ME,
          </span>
          <h2 className="font-sans text-4xl md:text-5xl font-extrabold tracking-tight text-fg">
            The Human Behind the <span className="text-primary">Code</span>
          </h2>
          <p className="text-muted mt-4 text-lg font-light max-w-xl">
            A look into my hobbies, interests, learning curves, and background details.
          </p>
        </motion.div>
      </div>

      {/* Grid of About cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl">
        {aboutCards.map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            onMouseMove={handleMouseMove}
            whileHover="hover"
            variants={{
              hover: {
                y: -6,
                rotate: 1.5,
                transition: { type: "spring", stiffness: 300, damping: 25 }
              }
            }}
            className={`p-6 md:p-8 rounded-[22px] border border-border bg-card hover:border-primary hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col relative overflow-hidden ${card.gridSpan} group`}
          >
            {/* Spotlight overlay */}
            <div
              className="absolute inset-0 opacity-0 transition-opacity duration-300 pointer-events-none z-0"
              style={{
                background: "radial-gradient(150px circle at var(--x, 0px) var(--y, 0px), rgba(184, 115, 51, 0.12), transparent 80%)",
              }}
            />

            <div className="flex items-center gap-3 mb-4 z-10">
              <div className="w-12 h-12 flex items-center justify-center overflow-visible">
                {card.icon}
              </div>
              <h3 className="font-sans font-bold text-lg text-fg group-hover:text-primary transition-colors">
                {card.title}
              </h3>
            </div>
            
            <p className="text-muted text-sm md:text-base leading-relaxed font-light flex-grow z-10">
              {card.content}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default About;
