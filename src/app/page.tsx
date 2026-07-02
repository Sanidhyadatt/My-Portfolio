"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import AIFortuneCookie from "@/components/AIFortuneCookie";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    // Simulated load count
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15 + 5);
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 z-50 bg-[#0B0B0B] flex flex-col items-center justify-center font-mono text-xs md:text-sm text-fg p-6"
          >
            <div className="space-y-4 max-w-sm w-full text-center">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="font-sans font-extrabold text-3xl tracking-tight text-fg"
              >
                S<span className="text-primary">D</span>
                <span className="inline-block w-1.5 h-1.5 bg-primary rounded-full ml-0.5 animate-pulse"></span>
              </motion.div>
              
              <div className="w-full bg-border h-1 rounded-full overflow-hidden relative">
                <motion.div
                  className="absolute top-0 bottom-0 left-0 bg-primary rounded-full"
                  style={{ width: `${Math.min(loadingProgress, 100)}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-muted text-[10px]">
                <span>INITIALIZING_CORE_AGENTS</span>
                <span>{Math.min(loadingProgress, 100)}%</span>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative min-h-screen flex flex-col"
        >
          {/* Scroll depth slider */}
          <ScrollProgress />
          
          {/* Header navigation */}
          <Navbar />

          {/* Content sections */}
          <main className="flex-grow w-full">
            <div className="w-full">
              <div className="max-w-6xl mx-auto px-6 md:px-12">
                <Hero />
              </div>
            </div>
            
            <div className="w-full">
              <div className="max-w-6xl mx-auto px-6 md:px-12">
                <Marquee />
              </div>
            </div>
            
            <div className="w-full bg-[#000000]">
              <div className="max-w-6xl mx-auto px-6 md:px-12">
                <Projects />
              </div>
            </div>
            
            <div className="w-full">
              <div className="max-w-6xl mx-auto px-6 md:px-12">
                <Experience />
              </div>
            </div>
            
            <div className="w-full bg-[#000000]">
              <div className="max-w-6xl mx-auto px-6 md:px-12">
                <Skills />
              </div>
            </div>
            
            <div className="w-full">
              <div className="max-w-6xl mx-auto px-6 md:px-12">
                <About />
              </div>
            </div>
            
            <div className="w-full bg-[#000000]">
              <div className="max-w-6xl mx-auto px-6 md:px-12">
                <Contact />
                <Footer />
              </div>
            </div>
          </main>
          <AIFortuneCookie />
        </motion.div>
      )}
    </>
  );
}
