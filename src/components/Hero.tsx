"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, FileText } from "lucide-react";

const Hero: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" as const } },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.7 },
    visible: { opacity: 1, scale: 1, transition: { duration: 1.2, ease: "easeOut" as const } },
  };


  return (
    <section className="min-h-screen flex flex-col justify-center pt-28 pb-16 relative">
      {/* Background Soft Glows */}
      <div className="absolute top-1/4 left-1/4 w-[450px] h-[450px] bg-primary/5 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-secondary/5 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
      >
        {/* Left Side: Typography */}
        <div className="lg:col-span-7 text-left space-y-6">
          <motion.span
            variants={textVariants}
            className="font-mono text-xs md:text-sm tracking-[0.2em] text-primary font-bold uppercase block"
          >
            Hello There,
          </motion.span>
          
          <motion.h1
            variants={textVariants}
            className="font-sans italic text-5xl md:text-7xl font-bold tracking-tight text-fg leading-[1.05]"
          >
            Sanidhya Datt
          </motion.h1>

          <motion.p
            variants={textVariants}
            className="text-lg md:text-xl text-muted font-light leading-relaxed max-w-xl"
          >
           Full Stack Developer & Machine Learning builder crafting intelligent, scalable, and user-focused digital experiences.
          </motion.p>

          <motion.div variants={buttonVariants} className="flex flex-wrap items-center gap-5 pt-4">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-4 bg-primary text-black rounded-full font-bold hover:bg-fg hover:text-bg transition-all duration-[350ms] shadow-lg shadow-primary/10 flex items-center gap-2 group font-sans text-sm"
            >
              Let&apos;s Talk
              <ArrowRight className="w-4 h-4 transition-transform duration-[350ms] ease-out group-hover:translate-x-2" />
            </a>
            
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-4 border border-border hover:border-primary bg-card/30 text-fg rounded-full font-semibold hover:bg-card transition-all duration-[350ms] flex items-center gap-2 font-sans text-sm"
            >
              About me
              
            </a>
          </motion.div>
        </div>

        {/* Right Side: Profile Image Container (Amoeba shape) */}
        <div className="lg:col-span-5 flex items-center justify-center relative w-full h-[400px]">
          {/* Main Visual node frame (amoeba transition) */}
          <motion.div
            variants={imageVariants}
            animate={{
              borderRadius: [
                "60% 40% 30% 70% / 60% 30% 70% 40%",
                "45% 55% 70% 30% / 50% 60% 30% 70%",
                "60% 40% 30% 70% / 60% 30% 70% 40%"
              ]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-72 h-72 md:w-80 md:h-80 border-2 border-border bg-card relative flex items-center justify-center shadow-2xl group overflow-hidden"
          >
            {!imgError && (
              <Image
                src="/profile.jpg"
                alt="Sanidhya Datt"
                width={320}
                height={320}
                className="w-full h-full object-cover absolute inset-0 transition-transform duration-[350ms] ease-out group-hover:scale-[1.04] z-10"
                onError={() => setImgError(true)}
                unoptimized
              />
            )}

            {/* Premium Placeholder State */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-card select-none">
              <svg className="w-12 h-12 text-primary opacity-60 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              </svg>
              <span className="font-mono text-[9px] uppercase tracking-widest text-muted block mb-1">
                profile.jpg
              </span>
              <span className="text-[10px] text-muted max-w-[150px] font-sans font-light leading-snug">
                Place your photo in the public folder as profile.jpg
              </span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
