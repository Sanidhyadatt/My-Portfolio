"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

interface SkillCategory {
  title: string;
  items: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "AI & Machine Learning",
    items: ["Multi-Agent Orchestration", "Prompt Engineering", "TensorFlow", "PyTorch", "OpenCV", "Semantic Search"]
  },
  {
    title: "Languages & Core",
    items: ["Python", "C++", "Java", "HTML/CSS", "TypeScript", "JavaScript"]
  },
  {
    title: "Frameworks & Backend",
    items: ["React", "Next.js", "FastAPI", "Flask", "Node.js", "Tailwind CSS"]
  },
  {
    title: "Cloud & Devops",
    items: ["Google Cloud (GCP)", "Microsoft Azure", "Docker", "Git", "Firebase", "MongoDB"]
  }
  
];


interface Certification {
  title: string;
  issuer: string;
  badge: string;
}

const certificationsData: Certification[] = [
  {
    title: "Building LLM Applications with Prompt Engineering",
    issuer: "NVIDIA Deep Learning Institute",
    badge: "LLM Apps"
  },
  {
    title: "Engineer AI Agents with Agent Development Kit (ADK)",
    issuer: "Google Cloud",
    badge: "Cloud Agent-Intermediate"
  },
  {
    title: "Azure AI Fundamentals",
    issuer: "Microsoft Azure",
    badge: "Azure AI"
  },
  {
    title: "Machine Learning Operations (MLOps) with Vertex AI: Model Evaluation",
    issuer: "Google Cloud",
    badge: "Cloud Agent-Intermediate"
  }
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-28 border-t border-border/40 relative bg-card/30 -mx-6 md:-mx-12 px-6 md:px-12">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none -z-10"></div>

      {/* Skills Top Header */}
      <div className="mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-left"
        >
          <span className="font-mono text-xs tracking-widest uppercase text-primary font-bold block mb-3">
            TECHNICAL 
          </span>
          <h2 className="font-sans text-4xl md:text-5xl font-extrabold tracking-tight text-fg">
            What I Work <span className="text-primary">With</span>
          </h2>
          <p className="text-muted mt-4 text-lg font-light max-w-xl">
            A breakdown of my software toolkit, artificial intelligence architectures, libraries, and cloud endpoints.
          </p>
        </motion.div>
      </div>

      {/* Grid of categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24 max-w-5xl">
        {skillCategories.map((category, catIdx) => (
          <motion.div
            key={catIdx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: catIdx * 0.1, ease: "easeOut" }}
            className="p-6 md:p-8 rounded-[22px] border border-border bg-card hover:border-primary/20 transition-all duration-300 flex flex-col"
          >
            <h3 className="font-sans font-bold text-lg text-fg mb-6 flex items-center gap-2 border-b border-border/50 pb-3">
              <span className="w-1.5 h-4 bg-primary rounded-full inline-block"></span>
              {category.title}
            </h3>
            
            <div className="flex flex-wrap gap-2.5">
              {category.items.map((skill, skillIdx) => (
                <motion.span
                  key={skillIdx}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="font-mono text-xs px-3.5 py-2 rounded-full bg-bg text-fg border border-border hover:border-primary/50 hover:bg-primary/5 hover:text-primary transition-all duration-200 cursor-default select-none shadow-sm"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Certifications Sub-Section */}
      <div className="pt-10 max-w-5xl">
        <div className="mb-12">
          <span className="font-mono text-xs tracking-widest uppercase text-primary font-bold block mb-3">
            VERIFIED 
          </span>
          <h3 className="font-sans text-3xl font-extrabold text-fg tracking-tight">
            Certifications & Training
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certificationsData.map((cert, certIdx) => (
            <motion.div
              key={certIdx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: certIdx * 0.05 }}
              className="p-4 semirounded-xl border border-border bg-card hover:border-primary/30 transition-all duration-300 flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/5 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-fg group-hover:text-primary transition-colors leading-snug">
                    {cert.title}
                  </h4>
                  <p className="text-[10px] text-muted font-sans mt-0.5">{cert.issuer}</p>
                </div>
              </div>
              <span className="font-mono text-[9px] font-bold tracking-widest uppercase bg-bg px-2 py-1 rounded border border-border text-primary shrink-0">
                {cert.badge}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
