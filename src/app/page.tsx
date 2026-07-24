"use client";

import React from "react";
import { motion } from "framer-motion";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import About from "@/components/About";
import GuinnessWorldRecordSection from "@/components/GuinnessWorldRecordSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import AIFortuneCookie from "@/components/AIFortuneCookie";

export default function Home() {
  return (
    <>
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
          
          <div className="w-full">
            <div className="max-w-6xl mx-auto px-6 md:px-12">
              <GuinnessWorldRecordSection />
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
    </>
  );
}
