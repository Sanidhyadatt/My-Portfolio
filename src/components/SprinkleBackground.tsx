"use client";

import React, { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  ox: number; // original X
  oy: number; // original Y
  vx: number; // velocity X
  vy: number; // velocity Y
  size: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  isBronze: boolean;
}

export const SprinkleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Initialize starry sprinkles (~80 stars)
    const starCount = Math.min(80, Math.floor((width * height) / 20000));
    const stars: Star[] = Array.from({ length: starCount }, () => {
      const isBronze = Math.random() > 0.75;
      const x = Math.random() * width;
      const y = Math.random() * height;
      return {
        x,
        y,
        ox: x,
        oy: y,
        vx: 0,
        vy: 0,
        size: Math.random() * 0.9 + 0.4, // size range: 0.4px to 1.3px (subtle)
        baseAlpha: Math.random() * 0.45 + 0.15,
        phase: Math.random() * Math.PI * 2,
        speed: 0.006 + Math.random() * 0.01, // slow twinkle
        isBronze,
      };
    });

    // Resize handler: recalibrate home positions
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      
      stars.forEach((star) => {
        const nx = Math.random() * width;
        const ny = Math.random() * height;
        star.ox = nx;
        star.oy = ny;
        // Keep them from jumping instantly on window resize
        star.x = nx;
        star.y = ny;
        star.vx = 0;
        star.vy = 0;
      });
    };

    // Mouse event handlers
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    // Physics parameters
    const gravityRadius = 300;     // Field of gravity around cursor (pixels)
    const gravityStrength = 0.32;   // Force of gravity pull
    const returnStrength = 0.022;   // Spring return coefficient to home origin
    const drag = 0.91;              // Friction damping

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const mouse = mouseRef.current;

      stars.forEach((star) => {
        // 1. Gravity attraction calculation
        if (mouse.active) {
          const dx = mouse.x - star.x;
          const dy = mouse.y - star.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < gravityRadius && dist > 1) {
            // Stronger pull when closer, fading linearly to 0 at gravityRadius boundaries
            const force = (gravityRadius - dist) / gravityRadius;
            star.vx += (dx / dist) * force * gravityStrength;
            star.vy += (dy / dist) * force * gravityStrength;
          }
        }

        // 2. Spring pull back to home origin
        const homeDx = star.ox - star.x;
        const homeDy = star.oy - star.y;
        star.vx += homeDx * returnStrength;
        star.vy += homeDy * returnStrength;

        // 3. Apply drag & update coordinates
        star.vx *= drag;
        star.vy *= drag;
        star.x += star.vx;
        star.y += star.vy;

        // 4. Twinkle rendering
        star.phase += star.speed;
        const currentAlpha = star.baseAlpha + Math.sin(star.phase) * 0.12;
        const alpha = Math.max(0.05, Math.min(0.8, currentAlpha));

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        
        if (star.isBronze) {
          ctx.fillStyle = `rgba(184, 115, 51, ${alpha})`;
        } else {
          ctx.fillStyle = `rgba(250, 249, 246, ${alpha})`;
        }
        
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none -z-10 bg-transparent"
      style={{ mixBlendMode: "screen" }}
    />
  );
};

export default SprinkleBackground;
