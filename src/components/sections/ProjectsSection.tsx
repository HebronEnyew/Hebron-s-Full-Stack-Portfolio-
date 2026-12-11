
"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  imageUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
  status: string;
}

const PROJECTS: Project[] = [
  {
    id: "yegnafix",
    index: "01",
    title: "የኛFix",
    subtitle: "URBAN CIVIC ISSUE TRACKING PLATFORM",
    description:
      "Citizen-to-municipality reporting platform built to streamline urban infrastructure tracking, issue routing, and resolution accountability.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    imageUrl: "/projects/yegnafixx.jpeg",
    liveUrl: "https://yegnafix.vercel.app/",
    status: "DEPLOYED",
  },
  {
    id: "faydapass",
    index: "03",
    title: "FaydaPass",
    subtitle: "UNIFIED DIGITAL IDENTITY VERIFICATION",
    description:
      "Identity verification gateway leveraging the Ethiopian National ID (FAYDA) for streamlined onboarding and institutional authentication.",
    stack: ["React", "TypeScript", "Node.js", "REST API"],
    imageUrl: "/projects/faydapasss.jpeg",
    liveUrl: "https://fayda-pass-project.vercel.app/",
    status: "DEPLOYED",
  },
  {
    id: "bidirlink",
    index: "02",
    title: "BidirLink",
    subtitle: "AUTOMATED SACCO CREDIT & MICRO-LOAN PIPELINE",
    description:
      "SACCO lending workflow featuring rule-based alternative credit scoring, automated eligibility checks, and structured loan stages.",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Prisma"],
    imageUrl: "/projects/bidirlinkk.jpeg",
    status: "IN ARCHITECTURE",
  },
  
  {
    id: "shein-order-bot",
    index: "04",
    title: "Shein Order Bot",
    subtitle: "AUTOMATED TELEGRAM ORDER & FORUM ROUTING",
    description:
      "Telegram bot that captures customer orders, stores relational order records, and routes fulfillment threads into dedicated admin forum topics.",
    stack: ["Node.js", "grammY", "PostgreSQL", "Prisma"],
    imageUrl: "/projects/sheinbott.jpeg",
    status: "PRODUCTION",
  },
];

export default function ProjectsSection() {
  const containerRef = useRef<HTMLElement>(null);

  // Smooth entry transition from Hero into Projects
  const { scrollYProgress: entryProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start start"],
  });

  const entryScale = useTransform(entryProgress, [0, 1], [0.96, 1]);
  const entryOpacity = useTransform(
    entryProgress,
    [0, 0.85, 1],
    [0.3, 0.96, 1]
  );

  // Vertical scroll -> Horizontal card translation while pinned
  const { scrollYProgress: horizontalProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(horizontalProgress, [0, 1], ["0%", "-70%"]);
  const progressScaleX = useTransform(horizontalProgress, [0, 1], [0, 1]);

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative h-[360vh] bg-[#F4F2ED] text-neutral-950 border-t border-neutral-300"
    >
      {/* Sticky Viewport Stage */}
      <motion.div
        style={{ scale: entryScale, opacity: entryOpacity }}
        className="sticky top-0 h-screen w-full overflow-hidden bg-[#F4F2ED] flex flex-col justify-between pt-20 sm:pt-24 pb-8 px-6 sm:px-12 lg:px-20"
      >
        {/* Original Grid Background */}
        <div
          aria-hidden="true"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(0, 0, 0, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 0, 0, 0.07) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
          className="pointer-events-none absolute inset-0 z-0"
        />

        {/* Section Header */}
        <div className="relative z-10 flex items-center justify-between gap-4 border-b border-neutral-300/80 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 bg-[#EF4444] inline-block" />

            <h2 className="text-[14px] sm:text-[16px] font-mono font-bold uppercase tracking-wider text-neutral-950">
              Selected Works
            </h2>

            <span className="font-mono text-[11px] text-[#EF4444] font-semibold">
              || 01—04
            </span>
          </div>

          <p className="font-mono text-[11px] text-neutral-600 hidden sm:block">
            SCROLL TO EXPLORE{" "}
            <span className="text-[#EF4444] font-semibold">→</span>
          </p>
        </div>

        {/* Horizontal Moving Track */}
        <div className="relative z-10 flex items-center my-auto">
          <motion.div
            style={{ x }}
            className="flex gap-6 sm:gap-10 will-change-transform"
          >
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="group w-[90vw] max-w-[1600px] h-[min(72vh,720px)] min-h-135 shrink-0 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center py-6 sm:py-8"
              >
                {/* Left Column: Project Details */}
                <div className="md:col-span-6 flex flex-col justify-center h-full max-w-162.5">

                  {/* Project Number & Status */}
                  <div className="flex items-center justify-between gap-4 mb-7 sm:mb-9 pb-3 border-b border-neutral-300">
                    <span className="font-mono text-xs font-bold tracking-widest text-[#EF4444]">
                      [{project.index}]
                    </span>

                    <span className="px-3 py-1.5 bg-[#EF4444]/10 border border-[#EF4444]/40 text-[#EF4444] font-mono font-semibold text-[10px] tracking-widest uppercase">
                      {project.status}
                    </span>
                  </div>

                  {/* Project Title */}
                  <h3
                    style={{
                      fontFamily: "var(--font-playfair), Georgia, serif",
                    }}
                    className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-neutral-950 tracking-tight leading-[1.05] mb-4 group-hover:text-[#EF4444] transition-colors duration-300"
                  >
                    {project.title}
                  </h3>

                  {/* Project Subtitle */}
                  <p className="font-mono text-[10px] sm:text-xs text-[#EF4444] font-semibold tracking-[0.16em] mb-5">
                    {project.subtitle}
                  </p>

                  {/* Project Description */}
                  <p className="font-mono text-xs sm:text-sm lg:text-[15px] text-neutral-700 leading-[1.9] mb-7 max-w-xl">
                    {project.description}
                  </p>

                  {/* Technology Stack */}
                  <div className="flex flex-wrap gap-2 mb-7">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] px-3 py-2 border border-neutral-300 bg-[#F1EFEA] text-neutral-800 tracking-wide hover:border-[#EF4444] hover:text-[#EF4444] transition-colors duration-200"
                      >
                        <span className="w-1 h-1 rounded-full bg-[#EF4444]" />
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Project Links */}
                  <div className="flex items-center gap-5 pt-4 border-t border-neutral-300 font-mono text-xs">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-neutral-950 hover:text-[#EF4444] transition-colors uppercase tracking-wider font-semibold"
                      >
                        <span>LIVE SYSTEM</span>
                        <span className="text-[#EF4444]">↗</span>
                      </a>
                    ) : (
                      <span className="text-[#EF4444] uppercase tracking-wider font-semibold text-[11px]">
                        IN PROGRESS
                      </span>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-neutral-800 hover:text-[#EF4444] transition-colors uppercase tracking-wider"
                      >
                        <span>SOURCE</span>
                        <span className="text-[#EF4444]">↗</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Right Column: Project Preview */}
                <div className="md:col-span-6 w-full">
                  <div className="border border-neutral-900 bg-[#ECE9E2] overflow-hidden shadow-[8px_8px_0px_rgba(23,23,23,0.12)]">

                    {/* Browser Window Header */}
                    <div className="flex items-center justify-between px-3 sm:px-4 py-3 border-b border-neutral-300 bg-[#E3DFD5] font-mono text-[10px] text-neutral-600">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-neutral-400" />
                        <span className="w-2.5 h-2.5 rounded-full bg-neutral-400" />
                      </div>

                      <span className="truncate max-w-45 sm:max-w-64">
                        {project.id}.preview
                      </span>
                    </div>

                    {/* Preview Image */}
                    <div className="relative aspect-4/3 w-full bg-[#F4F2ED] overflow-hidden">
                      {project.imageUrl ? (
                        <Image
                          src={project.imageUrl}
                          alt={`${project.title} preview`}
                          fill
                          sizes="(max-width: 768px) 90vw, 45vw"
                          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                        />
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </div>

        {/* Bottom Scroll Progress Track */}
        <div className="relative z-10 flex items-center gap-4 font-mono text-xs text-neutral-900 font-semibold">
          <span>01</span>

          <div className="flex-1 h-0.75 bg-neutral-300 overflow-hidden">
            <motion.div
              style={{ scaleX: progressScaleX }}
              className="h-full bg-[#EF4444] origin-left"
            />
          </div>

          <span className="text-[#EF4444]">04</span>
        </div>
      </motion.div>
    </section>
  );
}
