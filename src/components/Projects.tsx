"use client";

import React from "react";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

const projectsData = [
  {
    title: "Horizon AI",
    status: "Production-Grade",
    description: "Built a production-grade autonomous AI workflow orchestration engine capable of task routing, schema validation, and self-correcting run states.",
    tags: ["Python", "Multi-Agent Systems", "Gemini API", "FastAPI", "Docker"],
    github: "https://github.com/Sanidhyadatt",
    demo: "https://horizonai-h6pe.onrender.com"
  },
  {
    title: "IPL Predictor",
    status: "Completed",
    description: "Developed a robust machine learning pipeline using LightGBM models, hyperparameter tuning, and historical sports datasets to forecast match victories.",
    tags: ["Python", "LightGBM", "Scikit-Learn", "Flask", "Pandas"],
    github: "https://github.com/Sanidhyadatt",
    demo: "https://github.com/Sanidhyadatt"
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-28 border-t border-border/40 relative">
      <div className="mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-left"
        >
          <span className="font-mono text-xs tracking-widest uppercase text-primary font-bold block mb-3">
             SHIPPINGS
          </span>
          <h2 className="font-sans text-4xl md:text-5xl font-extrabold tracking-tight text-fg">
            Things I&apos;ve <span className="text-primary">Built</span>
          </h2>
         
        </motion.div>
      </div>

      {/* Grid of cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
        {projectsData.map((project, idx) => (
          <ProjectCard key={idx} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
