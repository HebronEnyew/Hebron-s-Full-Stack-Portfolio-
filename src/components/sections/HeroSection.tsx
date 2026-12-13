"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MovingCellsCanvas } from "@/components/canvas/MovingCellsCanvas";

const roles = [
  "Full-Stack Developer",
  "Software Engineer",
  "AI Systems Developer",
  "Creative Technologist",
];

export function HeroSection() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [timeStr, setTimeStr] = useState("");
  const [dateStr, setDateStr] = useState("");
  const [ethiopianDateStr, setEthiopianDateStr] = useState("");

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();

      // 24-hour time format
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const seconds = String(now.getSeconds()).padStart(2, "0");
      setTimeStr(`${hours}:${minutes}:${seconds}`);

      // Gregorian Date
      const dayName = now.toLocaleString("en-US", { weekday: "short" }).toUpperCase();
      const day = String(now.getDate()).padStart(2, "0");
      const month = now.toLocaleString("en-US", { month: "short" }).toUpperCase();
      const year = now.getFullYear();
      setDateStr(`${dayName}, ${day} ${month} ${year}`);

      // Ethiopian Calendar mapping for Oct 29, 2026
      const ethiopianYear = year - 7;
      setEthiopianDateStr(` ${ethiopianYear}`);
    };

    updateDateTime();
    const timer = setInterval(updateDateTime, 1000);

    const roleInterval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3500);

    return () => {
      clearInterval(timer);
      clearInterval(roleInterval);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-dvh w-full flex flex-col items-center justify-between overflow-x-hidden px-4 pt-20 sm:pt-24 pb-6 sm:pb-10"
    >
      <MovingCellsCanvas />

      <div className="relative z-20 max-w-8xl w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 px-2 sm:px-6 font-mono text-[11px] sm:text-xs text-neutral-300 text-center sm:text-left">
        {/* Left Side: Availability Status */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 120 }}
          className="flex items-center justify-center gap-2"
        >
          <span className="w-2 h-2 shrink-0 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="font-semibold text-neutral-500 tracking-wider">
            AVAILABLE FOR ANY FULL-STACK DEVELOPMENT
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 120 }}
          className="flex items-center justify-center gap-2"
        >
          <span className="w-2 h-2 shrink-0 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="font-semibold text-neutral-500 tracking-wider">
            Addis Ababa Based
          </span>
        </motion.div>

        {/* Right Side: Date, Ethiopian Date, & Time */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 120 }}
          className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
        >
          <span className="font-semibold text-neutral-500">{dateStr}</span>
          <span className="text-neutral-500">/</span>
          <span className="text-[#EF4444]">ETHIOPIAN: {ethiopianDateStr}</span>
          <span className="text-neutral-500">/</span>
          <span className="text-neutral-500 font-mono">{timeStr}</span>
        </motion.div>
      </div>

      {/* Main Grid Container */}
      <div className="relative z-10 max-w-8xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 items-center justify-between gap-6 lg:gap-8 my-auto pt-4 sm:pt-6">
        {/* Left Side Metric Box */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 90 }}
          className="hidden lg:flex lg:col-span-3 flex-col gap-4 font-mono text-xs"
        >
          <div className="w-fit border border-neutral-800 bg-neutral-900/50 backdrop-blur-sm p-5 rounded shadow-md">
            <span className="text-[#EF4444] font-bold text-4xl block">8+</span>
            <span className="text-neutral-400 uppercase tracking-widest text-[10px]">Projects Built</span>
          </div>
          <div className="w-fit border border-neutral-800 bg-neutral-900/50 backdrop-blur-sm p-4 rounded text-left shadow-md">
            <span className="text-[#EF4444] font-bold text-4xl block">98.9%</span>
            <span className="text-neutral-400 uppercase tracking-widest text-[10px]">Client Satisfaction</span>
          </div>
        </motion.div>

        {/* Center Content Section */}
        <div className="col-span-1 lg:col-span-6 flex flex-col items-center text-center">
          <div className="min-h-20 sm:min-h-32 md:min-h-36 flex items-center justify-center overflow-hidden w-full px-2 lg:mt-10 lg:mb-26 mb-4 sm:mb-6">
            <AnimatePresence mode="wait">
              <motion.h1
                key={roles[currentRoleIndex]}
                initial={{ opacity: 0, scale: 0.95, letterSpacing: "0.08em" }}
                animate={{ opacity: 1, scale: 1, letterSpacing: "-0.02em" }}
                exit={{ opacity: 0, scale: 1.03, letterSpacing: "0.05em" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ fontFamily: "var(--font-space-grotesk), serif" }}
                className="text-3xl sm:text-5xl md:text-6xl lg:text-[120px] font-semibold 

                 text-white drop-shadow-[0_0_35px_rgba(255,255,255,0.15)] text-center leading-tight max-w-9xl "
              >
                {(roles[currentRoleIndex] ?? "").split("&").map((part, index, parts) => (
                  <React.Fragment key={index}>
                    {part}
                    {index < parts.length - 1 && (
                      <span className="italic font-normal">&</span>
                    )}
                  </React.Fragment>
                ))}
              </motion.h1>
            </AnimatePresence>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, type: "spring", stiffness: 110 }}
            className="flex flex-wrap items-center justify-center gap-3 w-full font-mono text-xs mb-6 sm:mb-10"
          >
            {/* GitHub Box */}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#EF4444] bg-neutral-900/80 backdrop-blur-sm px-4 py-2.5 flex items-center gap-2 text-white hover:bg-[#EF4444]/10 transition-all shadow-[0_0_15px_rgba(239,68,68,0.15)] group"
            >
              <svg className="w-4 h-4 fill-current text-[#EF4444] group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              <span className="tracking-widest font-semibold">GITHUB</span>
            </a>

            <div className="border border-[#EF4444] bg-neutral-900/80 backdrop-blur-sm px-5 py-2.5 flex items-center gap-2 text-white shadow-[0_0_15px_rgba(239,68,68,0.15)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444] animate-pulse"></span>
              <span className="tracking-wider uppercase font-bold text-neutral-200">
                HEBRON ENYEW&apos;S PORTFOLIO
              </span>
            </div>

            {/* LinkedIn Box */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#EF4444] bg-neutral-900/80 backdrop-blur-sm px-4 py-2.5 flex items-center gap-2 text-white hover:bg-[#EF4444]/10 transition-all shadow-[0_0_15px_rgba(239,68,68,0.15)] group"
            >
              <svg className="w-4 h-4 fill-current text-[#EF4444] group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
              <span className="tracking-widest font-semibold">LINKEDIN</span>
            </a>
          </motion.div>

          {/* Tech Stack Strip */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] text-neutral-400 mb-6 sm:mb-10"
          >
            {["JavaScript","React.js","Next.js", "Node.js", "Express.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "Three.js"].map(
              (tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 border border-neutral-800 bg-neutral-900/50 text-neutral-300"
                >
                  {tech}
                </span>
              )
            )}
          </motion.div>

          {/* Scroll-Down Mouse Cue */}
          <a
            href="#projects"
            aria-label="Scroll to Projects"
            className="flex flex-col items-center gap-2 font-mono text-[10px] tracking-widest uppercase text-neutral-500 hover:text-white transition-colors group"
          >
            <span className="w-7 h-12 rounded-full border border-neutral-700 group-hover:border-[#EF4444] flex justify-center pt-1.5 transition-colors">
              <motion.span
                animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-1 h-4.5 rounded-full bg-[#EF4444]"
              />
            </span>
            <span>SCROLL</span>
          </a>
        </div>

        {/* Right Side Metric Box */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 90 }}
          className="hidden lg:flex lg:col-span-3 flex-col gap-4 font-mono text-xs items-end"
        >
          <div className="w-fit border border-neutral-800 bg-neutral-900/50 backdrop-blur-sm p-4 text-right rounded shadow-md">
            <span className="text-white font-bold text-4xl block">2+ YEARS</span>
            <span className="text-neutral-400 uppercase tracking-widest text-[10px]">Engineering Exp</span>
          </div>
        </motion.div>

        {/* Mobile View Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex lg:hidden col-span-1 justify-around w-full border-t border-neutral-900 pt-4 pb-2 font-mono text-xs text-center"
        >
          <div>
            <span className="text-[#EF4444] font-bold block text-sm">10+</span>
            <span className="text-neutral-500 text-[10px]">PROJECTS</span>
          </div>
          <div className="border-r border-neutral-800"></div>
          <div>
            <span className="text-white font-bold block text-sm">2+ YEARS</span>
            <span className="text-neutral-500 text-[10px]">EXPERIENCE</span>
          </div>
          <div className="border-r border-neutral-800"></div>
          <div>
            <span className="text-[#EF4444] font-bold block text-sm">GLOBAL</span>
            <span className="text-neutral-500 text-[10px]">REMOTE</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}