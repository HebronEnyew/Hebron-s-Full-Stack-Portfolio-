"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface ExperienceItem {
  id: string;
  status: "ACTIVE" | "COMPLETED";
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "eaglelion-fullstack",
    status: "ACTIVE",
    period: "2026 - Present",
    role: "Full-Stack Developer",
    organization: "EagleLion System Technology",
    location: "Ethiopia",
    summary:
      "Architecting full-stack web solutions, designing relational data models, and delivering responsive interfaces integrated with backend APIs.",
    highlights: [
      "Designed full-stack architecture and structured database schemas for scalable workflows.",
      "Built visual prototypes and UI/UX flows focused on clarity and responsiveness.",
      "Executed frontend features and connected end-to-end system integrations.",
    ],
    stack: ["NEXT.JS", "REACT", "TYPESCRIPT", "POSTGRESQL", "REST API"],
  },
  
  {
    id: "insa-summer-camp",
    status: "COMPLETED",
    period: "2025",
    role: "Full-Stack Developer",
    organization: "INSA Cyber Talent Summer Camp",
    location: "Ethiopia",
    summary:
      "Built full-stack application interfaces and access-control workflows with multi-tenant structure, API integration, and authenticated state.",
    highlights: [
      "Implemented full-stack interfaces with role-based access control (RBAC).",
      "Supported multi-tenant architecture patterns and external/internal API integrations.",
      "Handled end-to-end authentication flows and client/server state management.",
    ],
    stack: ["FULL-STACK", "RBAC", "MULTI-TENANT", "AUTH", "APIS"],
  },
  {
    id: "kuraz-frontend",
    status: "COMPLETED",
    period: "2025 - 2026",
    role: "Frontend Developer",
    organization: "Kuraz Technology Solutions",
    location: "Ethiopia",
    summary:
      "Developed modular frontend interfaces and integrated AI-powered capabilities into accessible, cross-platform web experiences.",
    highlights: [
      "Integrated AI-driven features directly into interactive web application workflows.",
      "Structured predictable state management and reusable modular UI components.",
      "Maintained consistent design systems across desktop and mobile viewports.",
    ],
    stack: ["REACT", "TYPESCRIPT", "TAILWIND CSS", "AI UI", "STATE MGMT"],
  },
  {
    id: "alyah-marketing",
    status: "COMPLETED",
    period: "Bahir Dar",
    role: "Marketing Specialist",
    organization: "Alyah Technology",
    location: "Bahir Dar, Ethiopia",
    summary:
      "Drove digital outreach, brand visibility, and audience engagement for technology initiatives and community growth in Bahir Dar.",
    highlights: [
      "Planned and executed targeted digital campaigns tailored to local and online audiences.",
      "Crafted clear product messaging and visual promotions to boost awareness and traction.",
      "Collaborated across teams to align outreach efforts with product milestones.",
    ],
    stack: ["GROWTH", "CAMPAIGNS", "CONTENT", "STRATEGY", "OUTREACH"],
  },
  
];

interface ExperienceNodeProps {
  item: ExperienceItem;
  index: number;
}

function ExperienceNode({ item, index }: ExperienceNodeProps) {
  const isLeft = index % 2 === 0;

  return (
    <div className="relative grid grid-cols-1 md:grid-cols-[1fr_56px_1fr] items-start gap-4 md:gap-0">
      {/* Left Slot (Desktop: alternating card on even items) */}
      <div className={isLeft ? "md:pr-8" : "hidden md:block"} />

      {/* Center Spine Connector & Node Marker */}
      <div className="hidden md:flex flex-col items-center relative pt-6">
        <span
          aria-hidden="true"
          className={`w-6 h-6 border flex items-center justify-center bg-[#0a0a0a] z-10 transition-colors duration-300 ${
            item.status === "ACTIVE"
              ? "border-[#EF4444]"
              : "border-neutral-600"
          }`}
        >
          <span
            className={`w-2 h-2 block ${
              item.status === "ACTIVE" ? "bg-[#EF4444]" : "bg-neutral-400"
            }`}
          />
        </span>
        {/* Horizontal branch connecting spine to card */}
        <span
          aria-hidden="true"
          className={`h-px w-8 bg-neutral-700/90 absolute top-8.75 ${
            isLeft ? "left-1/2" : "right-1/2"
          }`}
        />
      </div>

      {/* Right / Alternating Card */}
      <div className={!isLeft ? "md:pl-8" : "md:col-start-1 md:row-start-1 md:pr-8"}>
        <motion.article
          initial={{ opacity: 0, x: isLeft ? -28 : 28, filter: "blur(3px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="group relative bg-neutral-950/90 border border-neutral-800/90 hover:border-[#EF4444]/75 transition-colors duration-300 p-5 sm:p-6"
        >
          {/* Top Row: Status Badge & Period */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span
              className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] px-2.5 py-1 ${
                item.status === "ACTIVE"
                  ? "bg-[#EF4444] text-white"
                  : "bg-neutral-900 text-neutral-300 border border-neutral-800"
              }`}
            >
              {item.status}
            </span>

            <span className="font-mono text-[11px] text-neutral-400 tracking-wider">
              {item.period}
            </span>
          </div>

          {/* Role, Organization & Location */}
          <h3
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            className="text-2xl sm:text-[26px] font-bold text-white leading-snug group-hover:text-[#EF4444] transition-colors duration-300"
          >
            {item.role}
          </h3>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-neutral-400 mt-1.5 mb-4">
            <span>{item.organization}</span>
            <span className="text-neutral-500">· {item.location}</span>
          </div>

          {/* Summary */}
          <p className="font-mono text-xs text-neutral-300 leading-relaxed mb-4">
            {item.summary}
          </p>

          {/* Key Highlights */}
          <ul className="space-y-2 border-t border-neutral-900 pt-4 mb-5">
            {item.highlights.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 font-mono text-[11px] text-neutral-400 leading-relaxed"
              >
                <span className="text-[#EF4444] font-bold mt-0.5 shrink-0">
                  ↗
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {/* Tech / Skill Tags */}
          <div className="flex flex-wrap gap-2">
            {item.stack.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-300 bg-neutral-900/90 border border-neutral-800 px-2.5 py-1"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.article>
      </div>
    </div>
  );
}

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.35,
  });

  const lineScaleY = useTransform(smoothProgress, [0, 1], [0, 1]);
  const tipTopPercent = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="experience"
      className="relative w-full bg-[#0a0a0a] text-white border-t border-neutral-900 py-20 sm:py-24 px-6 sm:px-12 lg:px-20 overflow-hidden"
    >
      {/* Subtle Dark Grid Background */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* Ambient Red Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#EF4444]/8 blur-[140px] z-0"
      />

      <div className="relative z-10 max-w-7xl w-full mx-auto">
        {/* Top Editorial Header */}
        <div className="flex items-end justify-between border-b border-neutral-800/90 pb-4 mb-12 sm:mb-16">
          <div>
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#EF4444] mb-1.5">
             <span className="w-2 h-2 bg-[#EF4444] inline-block" />
              <span>WORK EXPERIENCE TREE</span>
            </div>
            <h2
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-none"
            >
              Experience <span className="italic font-normal text-[#EF4444]">Tree</span>
            </h2>
          </div>

          <span
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            className="text-3xl sm:text-5xl font-bold text-neutral-800 select-none leading-none"
          >
            0{EXPERIENCES.length}
          </span>
        </div>

        {/* Scroll-Animated Central Tree Spine + Nodes */}
        <div ref={containerRef} className="relative">
          {/* Base Dim Spine (Desktop Center / Mobile Left) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-6 bottom-6 -translate-x-1/2 w-px bg-neutral-800/80 z-0"
          />
          <div
            aria-hidden="true"
            className="md:hidden absolute left-2.5 top-4 bottom-4 w-px bg-neutral-800/80 z-0"
          />

          {/* Animated Red Spine Fill Driven by Scroll */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, originY: 0 }}
            className="hidden md:block absolute left-1/2 top-6 bottom-6 -translate-x-1/2 w-0.5 bg-[#EF4444] shadow-[0_0_16px_rgba(239,68,68,0.65)] z-10 will-change-transform"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, originY: 0 }}
            className="md:hidden absolute left-[9.5px] top-4 bottom-4 w-0.5 bg-[#EF4444] shadow-[0_0_14px_rgba(239,68,68,0.65)] z-10 will-change-transform"
          />

          {/* Glowing Scroll Cursor Marker Along Spine */}
          <motion.div
            aria-hidden="true"
            style={{ top: tipTopPercent }}
            className="hidden md:flex items-center justify-center absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 border border-[#EF4444] bg-[#0a0a0a] shadow-[0_0_14px_rgba(239,68,68,0.8)] z-20 pointer-events-none"
          >
            <span className="w-1.5 h-1.5 bg-[#EF4444] block" />
          </motion.div>

          {/* Experience Entries */}
          <div className="relative z-10 flex flex-col gap-10 md:gap-14 pl-8 md:pl-0">
            {EXPERIENCES.map((item, index) => (
              <div key={item.id} className="relative">
                {/* Mobile Node Dot */}
                <span
                  aria-hidden="true"
                  className={`md:hidden absolute -left-6.75 top-6 w-3.5 h-3.5 border bg-[#0a0a0a] flex items-center justify-center ${
                    item.status === "ACTIVE"
                      ? "border-[#EF4444]"
                      : "border-neutral-600"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 block ${
                      item.status === "ACTIVE" ? "bg-[#EF4444]" : "bg-neutral-400"
                    }`}
                  />
                </span>

                <ExperienceNode item={item} index={index} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;