"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, FileText, ArrowUpRight } from "lucide-react";

interface ContactButton {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const contactButtons: ContactButton[] = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/sanidhyadatt",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    )
  },
  {
    label: "GitHub",
    href: "https://github.com/Sanidhyadatt",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    )
  },
  {
    label: "Email Me",
    href: "mailto:sanidhyadatt26@gmail.com",
    icon: <Mail className="w-5 h-5" />
  },

];

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 border-t border-border/40 relative text-center bg-card/30 -mx-6 md:-mx-12 px-6 md:px-12">
      <div className="max-w-2xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <span className="font-mono text-xs tracking-widest uppercase text-primary font-bold block">
           CONNECTION
          </span>
          <h2 className="font-sans text-4xl md:text-5xl font-extrabold tracking-tight text-fg">
            Let&apos;s work <span className="text-primary">Together</span>
          </h2>
          <p className="text-muted/60 text-base font-light leading-relaxed">
           I'm always open to internships, collaborations, exciting projects, and conversations about AI, machine learning, full-stack development, and building products that make an impact. Drop a connection ping!
          </p>
        </motion.div>

        {/* Buttons Grid */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-wrap justify-center gap-4 pt-4"
        >
          {contactButtons.map((btn, idx) => (
            <motion.a
              key={idx}
              href={btn.href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.03, y: -1 }}
              className="px-6 py-3 border border-border hover:border-primary bg-card text-fg font-sans text-sm font-semibold rounded-full hover:bg-card transition-all duration-300 flex items-center gap-2 group shadow-sm"
            >
              {btn.icon}
              <span>{btn.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-muted group-hover:text-primary transition-colors" />
            </motion.a>
          ))}
        </motion.div>

        {/* Large email link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="pt-8"
        >
          <span className="font-sans text-[9px] tracking-wider uppercase text-muted block mb-2">
            DIRECT EMAIL CONNECTION CHANNEL
          </span>
          <a
            href="mailto:sanidhyadatt26@gmail.com"
            className="font-sans font-normal text-base text-fg hover:text-primary transition-colors duration-200 block max-w-max mx-auto border-b border-border/80 hover:border-primary/50 pb-0.5"
          >
            sanidhyadatt26@gmail.com
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
