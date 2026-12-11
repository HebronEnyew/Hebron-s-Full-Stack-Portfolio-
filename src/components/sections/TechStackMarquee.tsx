"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

interface TechItem {
  name: string;
  category: string;
}

export const TECH_STACK: TechItem[] = [
  { name: "Next.js", category: "FULL-STACK" },
  { name: "React", category: "FRONTEND" },
  { name: "TypeScript", category: "LANGUAGE" },
  { name: "Tailwind CSS", category: "STYLING" },
  { name: "Framer Motion", category: "MOTION" },
  { name: "Node.js", category: "BACKEND" },
  { name: "Express", category: "API" },
  { name: "Prisma", category: "ORM" },
  { name: "PostgreSQL", category: "DATABASE" },
  { name: "Flutter", category: "MOBILE" },
  { name: "Dart", category: "MOBILE" },
  { name: "Git", category: "WORKFLOW" },
];

function MarqueeTrack({ prefix }: { prefix: string }) {
  return (
    <div className="flex items-center shrink-0">
      {TECH_STACK.map((item, idx) => (
        <div
          key={`${prefix}-${item.name}-${idx}`}
          className="group flex items-center px-6 sm:px-8 select-none cursor-default"
        >
          <span className="w-1.5 h-1.5 bg-[#EF4444] mr-3.5 shrink-0 transition-transform duration-300 group-hover:scale-125" />
          <span
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-neutral-100 group-hover:text-[#EF4444] transition-colors duration-300 whitespace-nowrap"
          >
            {item.name}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 ml-2.5 whitespace-nowrap">
            || {item.category}
          </span>
          <span
            aria-hidden="true"
            className="font-mono text-xs text-neutral-800 ml-6 sm:ml-8"
          >
            /
          </span>
        </div>
      ))}
    </div>
  );
}

export function TechStackMarquee() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      id="tech-stack"
      aria-label="Tech Stacks"
      className="relative w-full p-0 bg-[#0a0a0a] text-white border-y border-neutral-900 overflow-hidden flex flex-col"
    >
      {/* Subtle Dark Grid Accent */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* Section Header Matching Services */}
      <div className="relative z-20 max-w-8xl w-full mx-auto px-6 sm:px-12 lg:px-29 pt-6">
        <div className="flex items-center gap-2.5 border-b border-neutral-800 pb-3">
          <span className="w-2 h-2 bg-[#EF4444] inline-block" />
          <h2 className="text-sm sm:text-base font-mono font-bold uppercase tracking-wider text-white">
            Tech Stacks
          </h2>
        </div>
      </div>

      {/* Endless Right-to-Left Marquee Strip */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onClick={() => setIsPaused((prev) => !prev)}
        className="relative w-full h-20 sm:h-24 overflow-hidden flex items-center"
      >
        {/* Left & Right Soft Edge Feathers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-linear-to-r from-[#0a0a0a] to-transparent z-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-linear-to-l from-[#0a0a0a] to-transparent z-20"
        />

        {/* Endless Right-to-Left Track */}
        <motion.div
          className="relative z-10 flex w-max will-change-transform"
          animate={{
            x: isPaused ? undefined : ["0%", "-50%"],
          }}
          transition={
            isPaused
              ? undefined
              : {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 28,
                  ease: "linear",
                }
          }
        >
          <MarqueeTrack prefix="track-a" />
          <MarqueeTrack prefix="track-b" />
        </motion.div>
      </div>
    </section>
  );
}

export default TechStackMarquee;