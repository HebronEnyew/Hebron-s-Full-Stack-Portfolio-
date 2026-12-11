"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface ServiceItem {
  id: string;
  code: string;
  title: string;
  shortTag: string;
  description: string;
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: "full-stack-solutions",
    code: "01",
    title: "Scalable Full-Stack Systems",
    shortTag: "END-TO-END · ARCHITECTURE · PERFORMANCE",
    description:
      "Engineering robust, end-to-end applications with modern frontend experiences, reliable backend infrastructure, and structured data systems built for growth.",
    deliverables: [
      "End-to-End Applications",
      "Backend Architecture",
      "Scalable Infrastructure",
    ],
  },
  {
    id: "ai-powered-solutions",
    code: "02",
    title: "AI-Powered Applications",
    shortTag: "AI INTEGRATION · INTELLIGENT WORKFLOWS",
    description:
      "Integrating artificial intelligence into practical software products to create smarter workflows, automate complex tasks, and deliver more adaptive user experiences.",
    deliverables: [
      "AI-Integrated Applications",
      "Intelligent Automation",
      "AI-Powered Features",
    ],
  },
  {
    id: "modern-web-experiences",
    code: "03",
    title: "Modern Web Experiences",
    shortTag: "CREATIVE UI · INTERACTION · RESPONSIVE DESIGN",
    description:
      "Designing and developing sleek, responsive websites that combine distinctive visual identities, fluid interactions, and thoughtful user experiences.",
    deliverables: [
      "Modern Website Development",
      "Interactive User Interfaces",
      "Responsive Digital Experiences",
    ],
  },
  {
    id: "digital-automation",
    code: "04",
    title: "Intelligent Systems & Automation",
    shortTag: "SYSTEM INTEGRATION · AUTOMATION · WORKFLOWS",
    description:
      "Building connected software solutions that streamline operations, automate repetitive processes, and bring multiple services together into cohesive digital systems.",
    deliverables: [
      "Automated Workflows",
      "System Integrations",
      "Custom Software Solutions",
    ],
  },
];

interface AnimatedServiceCardProps {
  service: ServiceItem;
  index: number;
  total: number;
  smoothProgress: ReturnType<typeof useSpring>;
  isHovered: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onToggleTap: () => void;
}

function AnimatedServiceCard({
  service,
  index,
  total,
  smoothProgress,
  isHovered,
  onHoverStart,
  onHoverEnd,
  onToggleTap,
}: AnimatedServiceCardProps) {
  const stagger = (index / Math.max(total - 1, 1)) * 0.14;
  const enterStart = 0.04 + stagger * 0.5;
  const enterEnd = Math.min(0.42, 0.26 + stagger);
  const exitStart = Math.max(0.64, 0.78 - stagger * 0.4);
  const exitEnd = Math.min(0.98, 0.92 + stagger * 0.4);

  const scrollX = useTransform(
    smoothProgress,
    [enterStart, enterEnd, exitStart, exitEnd],
    [-32, 0, 0, -32]
  );

  const scrollOpacity = useTransform(
    smoothProgress,
    [enterStart, enterEnd, exitStart, exitEnd],
    [0, 1, 1, 0]
  );

  const scrollBlur = useTransform(
    smoothProgress,
    [enterStart, enterEnd, exitStart, exitEnd],
    [4, 0, 0, 4]
  );

  const filter = useTransform(scrollBlur, (val) => `blur(${val.toFixed(1)}px)`);

  return (
    <motion.article
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onFocus={onHoverStart}
      onBlur={onHoverEnd}
      onClick={onToggleTap}
      tabIndex={0}
      style={{
        x: scrollX,
        opacity: scrollOpacity,
        filter,
      }}
      animate={{
        y: isHovered ? -6 : 0,
      }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative h-95 sm:h-105 lg:h-110 w-full border transition-colors duration-300 overflow-hidden flex flex-col justify-between p-6 cursor-pointer focus:outline-none will-change-[transform,opacity,filter] ${
        isHovered
          ? "bg-neutral-950 border-[#EF4444]/80"
          : "bg-neutral-950/75 border-neutral-800/90"
      }`}
    >
      {/* Dark Editorial Overlay & Vignette */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: isHovered ? 0.92 : 0.65,
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/55 via-black/45 to-black/90 z-0"
      />

      {/* Top Index Code */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#EF4444]">
          [{service.code}]
        </span>
        <motion.span
          animate={{
            scaleX: isHovered ? 1 : 0.35,
            opacity: isHovered ? 1 : 0.45,
          }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="h-0.5 w-8 bg-[#EF4444] origin-right block"
        />
      </div>

      {/* Center-to-Bottom Hover-Animated Typography & Floating Description */}
      <div className="relative z-10 my-auto text-center px-1">
        <motion.h3
          animate={{
            y: isHovered ? -10 : 0,
          }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
          }}
          className={`text-2xl sm:text-[26px] font-bold font-mono tracking-wide leading-tight transition-colors duration-300 ${
            isHovered ? "text-white" : "text-neutral-100"
          }`}
        >
          {service.title}
        </motion.h3>

        <motion.p
          animate={{
            y: isHovered ? -6 : 0,
            color: isHovered ? "#EF4444" : "#a3a3a3",
          }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="font-mono text-[10px] uppercase tracking-[0.2em] mt-2"
        >
          {service.shortTag}
        </motion.p>

        {/* Floating Description & Deliverables  */}
        <motion.div
          initial={false}
          animate={{
            opacity: isHovered ? 1 : 0,
            y: isHovered ? 4 : 18,
          }}
          transition={{
            duration: isHovered ? 0.36 : 0.2,
            ease: isHovered ? [0.22, 1, 0.36, 1] : [0.4, 0, 1, 1],
          }}
          className="mt-4 pointer-events-none"
        >
          <p className="font-mono text-[11px] text-neutral-200 leading-relaxed line-clamp-4">
            {service.description}
          </p>
          <div className="mt-3 flex flex-col items-center gap-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white">
              {service.deliverables[0]}
            </span>
            <span className="h-0.5 w-16 bg-[#EF4444] block" />
          </div>
        </motion.div>
      </div>

      {/* Bottom Subtle Stack/Capability Line */}
      <div className="relative z-10 text-center">
        <motion.span
          animate={{
            opacity: isHovered ? 0.95 : 0.55,
          }}
          transition={{ duration: 0.25 }}
          className="font-mono text-[9px] uppercase tracking-[0.16em] text-neutral-400 block truncate"
        >
          {service.deliverables.join(" · ")}
        </motion.span>
      </div>
    </motion.article>
  );
}

export function ServicesSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.45,
  });

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative min-h-screen w-full bg-[#0a0a0a] text-white border-t border-neutral-900 py-16 sm:py-20 px-6 sm:px-12 lg:px-20 flex flex-col justify-center overflow-hidden"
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
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#EF4444]/8 blur-[130px] z-0"
      />

      <div className="relative z-10 max-w-7xl w-full mx-auto">
        {/* Section Header */}
        <div className="flex items-center gap-2.5 border-b border-neutral-800 pb-3 mb-8 sm:mb-10">
          <span className="w-2 h-2 bg-[#EF4444] inline-block" />
          <h2 className="text-sm sm:text-base font-mono font-bold uppercase tracking-wider text-white">
            Services
          </h2>
        </div>

        {/* 4-Column Vertical Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {SERVICES.map((service, index) => (
            <AnimatedServiceCard
              key={service.id}
              service={service}
              index={index}
              total={SERVICES.length}
              smoothProgress={smoothProgress}
              isHovered={hoveredId === service.id || activeId === service.id}
              onHoverStart={() => setHoveredId(service.id)}
              onHoverEnd={() => setHoveredId(null)}
              onToggleTap={() =>
                setActiveId((prev) => (prev === service.id ? null : service.id))
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;