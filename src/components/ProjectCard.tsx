"use client";

import React from "react";

type Project = {
  title: string;
  status: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
};

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <div className="p-6 rounded-[18px] border border-border bg-card transition-shadow hover:shadow-lg">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-bold text-lg text-fg">{project.title}</h3>
          <span className="text-sm text-primary/80">{project.status}</span>
        </div>
      </div>

      <p className="text-muted text-sm mb-4">{project.description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags.map((t, i) => (
          <span key={i} className="text-xs bg-primary/5 text-primary px-2 py-1 rounded">{t}</span>
        ))}
      </div>

      <div className="flex gap-3">
        {project.github && (
          <a href={project.github} target="_blank" rel="noreferrer" className="text-primary underline text-sm">
            Github
          </a>
        )}
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer" className="text-primary underline text-sm">
            Live
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
