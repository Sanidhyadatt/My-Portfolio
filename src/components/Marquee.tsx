"use client";

import React from "react";

const marqueeItems = [
  "Developer",
  "Problem Solver",
  "Full-Stack Developer",
  "Open Source",
  "ML",
  "Data Science",
  "Competitive Programmer",
  "Student",
  "Builder",
];

const Marquee: React.FC = () => {
  // Duplicate list to ensure infinite wrapping
  const repeatedItems = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <section className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] py-8 bg-card/25 border-y border-border/20 overflow-hidden select-none">
      {/* Dynamic side masks to hide edges */}
      <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent z-10 pointer-events-none"></div>
      <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-bg to-transparent z-10 pointer-events-none"></div>

      <div className="flex w-max relative">
        <div className="flex animate-marquee gap-10 items-center whitespace-nowrap text-lg md:text-xl font-medium font-sans tracking-wide">
          {repeatedItems.map((item, idx) => (
            <React.Fragment key={idx}>
              <span className="text-muted/40 font-mono tracking-wider">{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary/35 inline-block"></span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Marquee;
