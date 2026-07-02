"use client";

import React from "react";
import { motion as m } from "framer-motion";
import { Calendar, MapPin, Award, Briefcase, Sparkles } from "lucide-react";

interface TimelineItem {
  role: string;
  company: string;
  duration: string;
  location: string;
  description: string;
  achievements: string[];
  tags: string[];
  icon: React.ReactNode;
}

const experienceData: TimelineItem[] = [
  {
    role: "Google Gemini Student Ambassador",
    company: "Google",
    duration: "2026 - Current",
    location: "Remote / On-Campus",
    description: "Selected to represent the Google Gemini developer ecosystem. Championing advanced LLM engineering and leading technical training bootcamps.",
    achievements: [
      "Mentored student and Conducted workshops on AI Gemini Tools ",

    ],
    tags: ["AI Strategy"],
    icon: <Sparkles className="w-5 h-5" />
  },
  {
    role: "National Hackathon Competitor",
    company: "HackCrypt (Mumbai) & Hack-Nocturne 2.0 (Bengaluru)",
    duration: "2026",
    location: "Mumbai / Bengaluru",
    description: "Rapidly prototyped high-fidelity software products under high-pressure constraints and pitched solutions to panels of venture architects.",
    achievements: [
      "Built the 'EduQuest' platform, integrating adaptive multi-agent study pathways.",
      "Developed ML forecasting pipelines in real-time under a 30-hour development limit."
    ],
    tags: ["Next.js"],
    icon: <Award className="w-5 h-5" />
  },
  {
    role: "Graphics Co-Head & Club Contributor",
    company: "TASC AIML Association & Finite Loop Technical Club",
    duration: "Ongoing",
    location: "On-Campus",
    description: "",
    achievements: [
      " graphic design workflows for major AI workshops.",
      "Contributed code to open source student portals and project repositories."
    ],
    tags: [ "Open Source Contribution", "Event Strategy"],
    icon: <Briefcase className="w-5 h-5" />
  },
      
];

const Experience: React.FC = () => {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--x", `${x}px`);
    e.currentTarget.style.setProperty("--y", `${y}px`);
  };

  return (
    <section id="experience" className="py-28 border-t border-border/40 relative">
      {/* Decorative vertical timeline line */}
      <div className="absolute left-6 md:left-[30px] top-64 bottom-20 w-[2px] bg-[#d97706]"></div>

      <div className="mb-20">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-left"
        >
          <span className="font-mono text-xs tracking-widest uppercase text-primary font-bold block mb-3">
            A HOP
          </span>
          <h2 className="font-sans text-4xl md:text-5xl font-extrabold tracking-tight text-fg">
            Where I&apos;ve made an <span className="text-primary">impact</span>
          </h2>
          <p className="text-muted mt-4 text-lg font-light max-w-xl">
            A linear progression of autonomous AI ambassadorships, competitive hackathons, design leadership, and communications.
          </p>
        </m.div>
      </div>

      <div className="space-y-12">
        {experienceData.map((item, idx) => (
          <m.div
            key={idx}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: idx * 0.1, ease: "easeOut" }}
            className="relative pl-14 md:pl-20 group"
          >
            {/* Animated Timeline Node */}
            <div className="absolute left-3 md:left-[17px] top-4 w-7 h-7 rounded-full bg-card border border-border flex items-center justify-center text-primary group-hover:border-primary group-hover:bg-primary/5 transition-all duration-300 shadow-md shadow-primary/5 z-10">
              {item.icon}
            </div>

            {/* Content card */}
            <div
              onMouseMove={handleMouseMove}
              className="bg-card border border-border rounded-xl p-5 md:p-6 hover:border-primary hover:-translate-y-1 hover:rotate-[0.5deg] hover:shadow-lg hover:shadow-primary/5 transition-all duration-[300ms] relative overflow-hidden"
            >
              {/* Spotlight overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0"
                style={{
                  background: "radial-gradient(150px circle at var(--x, 0px) var(--y, 0px), rgba(184, 115, 51, 0.12), transparent 80%)",
                }}
              />
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-3">
                  <div>
                    <h3 className="font-sans font-extrabold text-lg md:text-xl text-fg group-hover:text-primary transition-colors">
                      {item.role}
                    </h3>
                    <p className="text-primary font-medium text-xs mt-0.5">{item.company}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 text-[10px] font-mono text-muted">
                    <span className="flex items-center gap-1 bg-bg px-2 py-0.5 rounded-full border border-border/60">
                      <Calendar className="w-3 h-3 text-primary" />
                      {item.duration}
                    </span>
                    <span className="flex items-center gap-1 bg-bg px-2 py-0.5 rounded-full border border-border/60">
                      <MapPin className="w-3 h-3 text-primary" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <p className="text-muted text-xs md:text-sm leading-relaxed mb-4 font-light">
                  {item.description}
                </p>

                {/* Achievements bullet list */}
                <div className="space-y-1 mb-4">
                  {item.achievements.map((bullet, bulletIdx) => (
                    <div key={bulletIdx} className="flex items-start gap-2 text-xs text-fg/80 font-light">
                      <span className="text-primary select-none font-bold">•</span>
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>

                {/* Tags block */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border/30">
                  {item.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-bg border border-border text-muted transition-colors group-hover:border-primary/20 group-hover:text-fg"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </m.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
