"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Award } from "lucide-react";

const guinnessPhotos = [
  "/images/img1.jpg",
  "/images/img2.jpeg",
];

interface CardProps {
  photoUrl: string;
  index: number;
  depth: number;
  isTop: boolean;
  isTurning: boolean;
  hasEntered: boolean;
  aspectRatioClass: string;
  maxWidthClass: string;
}

// Top-level Card component to optimize rendering and avoid JSX parse issues
const Card: React.FC<CardProps> = ({
  photoUrl,
  index,
  depth,
  isTop,
  isTurning,
  hasEntered,
  aspectRatioClass,
  maxWidthClass,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Dynamic rotation mapping on mouse move (Parallax tilt)
  // Limits rotation to subtle +/- 5 degrees
  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    damping: 25,
    stiffness: 200,
  });
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
    damping: 25,
    stiffness: 200,
  });

  // Spotlight glow position mapping
  const glowX = useSpring(useTransform(mouseX, [-0.5, 0.5], [0, 100]), {
    damping: 10,
    stiffness: 100,
  });
  const glowY = useSpring(useTransform(mouseY, [-0.5, 0.5], [0, 100]), {
    damping: 10,
    stiffness: 100,
  });

  const spotlightGlow = useMotionTemplate`radial-gradient(220px circle at ${glowX}% ${glowY}%, rgba(184, 115, 51, 0.25), transparent 80%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isTop || isTurning) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Calculate stack positioning parameters
  const baseZIndex = 30 - depth * 10;
  const baseScale = 1 - depth * 0.04;
  const baseY = depth * 10;
  const baseX = depth * 4;
  const baseRotate = depth * -1.5;
  const baseOpacity = depth === 0 ? 1 : 0;

  // Custom animation variant for the card turning over (anchored book-page turn with no hinge gaps)
  const animateState = isTurning
    ? {
      x: baseX,
      y: baseY,
      rotateZ: baseRotate,
      rotateY: [0, -100, -100],
      scale: baseScale,
      zIndex: [10, 10, 0],
      opacity: [0.1, 0.5, 0],
    }
    : {
      x: baseX,
      y: baseY,
      rotateZ: baseRotate,
      rotateY: 0,
      scale: baseScale,
      zIndex: baseZIndex,
      opacity: baseOpacity,
    };

  // Floating animation config
  const floatY =
    hasEntered && isTop && !isTurning
      ? [-1, 1, -1]
      : hasEntered && !isTurning
        ? [-2, 2, -2]
        : [0, 0, 0];

  const floatDuration = 6 + (index % 3) * 0.5;
  const floatDelay = index * 0.001;

  return (
    <motion.div
      ref={cardRef}
      className={`absolute select-none w-full ${maxWidthClass} ${aspectRatioClass}`}
      style={{
        transformStyle: "preserve-3d",
        willChange: "transform, opacity",
        transformOrigin: "left center",
      }}
      animate={animateState}
      transition={
        isTurning
          ? { duration: 1.0, ease: [0.2, 1, 0.3, 1] }
          : { type: "spring", stiffness: 500, damping: 20 }
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="w-full h-full"
        animate={{ y: floatY }}
        transition={{
          duration: floatDuration,
          delay: floatDelay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <motion.div
          className="w-full h-full rounded-[22px] border border-border bg-card p-2 shadow-[0_20px_40px_rgba(0,0,0,0.35)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.6)] relative overflow-hidden group hover:border-primary/40 hover:shadow-primary/5 transition-colors duration-300"
          style={{
            rotateX: isTop && !isTurning ? tiltX : 0,
            rotateY: isTop && !isTurning ? tiltY : 0,
            transformStyle: "preserve-3d",
          }}
        >
          {isTop && !isTurning && (
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20"
              style={{ background: spotlightGlow }}
            />
          )}

          {!isTurning && (
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 opacity-60 rounded-[20px] pointer-events-none z-10" />
          )}

          <div className="w-full h-full rounded-[14px] overflow-hidden relative bg-black/40">
            <Image
              src={photoUrl}
              alt={`Guinness World Record Milestone ${index + 1}`}
              fill
              sizes="(max-w-768px) 100vw, 500px"
              className="object-cover pointer-events-none select-none"
              priority={index === 0}
              loading={index === 0 ? "eager" : "lazy"}
            />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export const GuinnessWorldRecordSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [turningIndex, setTurningIndex] = useState<number | null>(null);
  const [hasEntered, setHasEntered] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lastTriggeredProgress = useRef(0);

  const triggerNext = () => {
    if (turningIndex !== null) return;

    setTurningIndex(activeIndex);

    setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % guinnessPhotos.length);
    }, 700);

    setTimeout(() => {
      setTurningIndex(null);
    }, 1650);
  };

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const thresholds = [0.35, 0.55, 0.75];
    for (const t of thresholds) {
      if (latest > t && lastTriggeredProgress.current < t) {
        triggerNext();
        lastTriggeredProgress.current = latest;
        break;
      } else if (latest < t && lastTriggeredProgress.current > t) {
        triggerNext();
        lastTriggeredProgress.current = latest;
        break;
      }
    }

    if (latest < 0.1) {
      lastTriggeredProgress.current = 0;
    }
  });

  return (
    <section
      id="guinness"
      ref={containerRef}
      className="py-28 border-t border-border/40 relative overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-6 xl:col-span-5 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <span className="font-mono text-xs tracking-widest uppercase text-primary font-bold block mb-1">
              GLOBAL ACHIEVEMENT
            </span>
            <h2 className="font-sans text-4xl md:text-5xl font-extrabold tracking-tight text-fg flex items-center gap-3">
              Guinness World Record
            </h2>
            <p className="text-primary font-sans font-medium text-lg tracking-wide">
              One Moment. A Lifetime of Pride.
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-muted text-base md:text-lg leading-relaxed font-light"
          >
            Guinness World Record for the Most People Chanting Online Simultaneously is one of the proudest milestones of my journey. Achieved alongside 1,857 participants through SiliconAndhra (USA) during the Sri Hanuman Chalisa Parayan on 15 November 2020, this accomplishment reflects the power of collective effort, dedication, and global participation.
          </motion.p>
        </div>

        <div className="lg:col-span-6 xl:col-span-7 flex justify-center items-center relative py-12 lg:py-0">
          <div className="absolute inset-0 pointer-events-none z-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,var(--primary)_0%,transparent_65%)] opacity-[0.07] dark:opacity-[0.09] blur-3xl rounded-full" />
            <div className="absolute inset-0 backdrop-blur-[1px] pointer-events-none" />
            <div className="absolute top-[20%] left-[15%] w-1.5 h-1.5 bg-primary/30 rounded-full animate-pulse-slow blur-[0.5px]" />
            <div className="absolute bottom-[30%] right-[10%] w-1 h-1 bg-primary/20 rounded-full animate-pulse-slow blur-[0.5px] delay-1000" />
            <div className="absolute top-[60%] right-[20%] w-2 h-2 bg-primary/10 rounded-full animate-pulse blur-[1px] delay-500" />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-40px" }}
            onAnimationComplete={() => setHasEntered(true)}
            transition={{ duration: 0.8, ease: "easeOut" }}
            onClick={triggerNext}
            className="relative w-full h-[360px] md:h-[420px] lg:h-[460px] max-w-[420px] flex items-center justify-center z-10 cursor-pointer"
            style={{ perspective: 1200 }}
          >
            {guinnessPhotos.map((photoUrl, idx) => {
              const depth = (idx - activeIndex + guinnessPhotos.length) % guinnessPhotos.length;
              const isTop = idx === activeIndex;
              const isTurning = idx === turningIndex;

              // Exact aspect ratios of the respective images:
              // img1 is 2142x1514 (~1.41)
              // img2 is 1010x1394 (~0.72)
              const aspectRatioClass = idx === 0 ? "aspect-[2142/1514]" : "aspect-[1010/1394]";
              const maxWidthClass = idx === 0 ? "max-w-[340px] md:max-w-[400px]" : "max-w-[250px] md:max-w-[290px]";

              return (
                <Card
                  key={photoUrl}
                  photoUrl={photoUrl}
                  index={idx}
                  depth={depth}
                  isTop={isTop}
                  isTurning={isTurning}
                  hasEntered={hasEntered}
                  aspectRatioClass={aspectRatioClass}
                  maxWidthClass={maxWidthClass}
                />
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default GuinnessWorldRecordSection;
