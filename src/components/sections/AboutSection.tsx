"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface AboutSectionProps {
  portraitUrl?: string;
}

interface FeatherRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}

function FeatherReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.85,
}: FeatherRevealProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: -36,
        filter: "blur(4px)",
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        filter: "blur(0px)",
      }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative will-change-[transform,opacity,filter] ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function AboutSection({
  portraitUrl = "/projects/hebron-portrait.jpg",
}: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full bg-[#0a0a0a] text-white border-t border-neutral-900 overflow-hidden flex flex-col justify-center py-18 sm:py-24 px-6 sm:px-12 lg:px-20"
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

      {/* Ambient Red Glow Behind Portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-90 sm:w-120 h-90 sm:h-120 rounded-full bg-[#EF4444]/10 blur-[120px] z-0"
      />

      {/* Centered Section Title */}
      <FeatherReveal
        duration={0.95}
        className="relative z-10 w-full text-center mb-14 sm:mb-20 select-none"
      >
        <h2
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-white uppercase leading-none"
        >
          About <span className="italic font-normal text-[#EF4444]">Me</span>
        </h2>
      </FeatherReveal>

      <div className="relative z-10 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
        {/* Left Column: Intro Headline & Short Summary */}
        <div className="lg:col-span-4 flex flex-col justify-between self-center lg:self-end lg:pb-10">
          <motion.div
            initial="rest"
            whileHover="hover"
            animate="rest"
            className="cursor-default group"
          >
            {/* Top accent line expands slightly on hover */}
            <motion.span
              variants={{
                rest: { width: 40 },
                hover: { width: 72 },
              }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="block h-0.5 bg-[#EF4444] mb-5"
            />

            <FeatherReveal delay={0.08} duration={0.85}>
              <h2
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                className="text-4xl sm:text-5xl font-bold text-white leading-[1.08] tracking-tight mb-4"
              >
                I&apos;m Hebron, a{" "}
                <span className="relative inline-block overflow-hidden align-bottom">
                  <motion.span
                    variants={{
                      rest: { y: "0%" },
                      hover: { y: "-105%" },
                    }}
                    transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                    className="block italic font-normal text-[#EF4444]"
                  >
                    Full-Stack
                  </motion.span>
                  <motion.span
                    aria-hidden="true"
                    variants={{
                      rest: { y: "105%" },
                      hover: { y: "0%" },
                    }}
                    transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                    className="block absolute inset-0 italic font-normal text-white"
                  >
                    Full-Stack
                  </motion.span>
                </span>{" "}
                Developer
              </h2>

              <p className="font-mono text-xs sm:text-sm text-neutral-400 group-hover:text-neutral-200 transition-colors duration-300 leading-relaxed max-w-sm">
                Creative Software Engineer turning ideas into functional, scalable,
                and meaningful digital products.
              </p>
            </FeatherReveal>
          </motion.div>
        </div>

        {/* Center Column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4 flex justify-center items-end"
        >
          <div className="relative w-64 sm:w-72 md:w-80 aspect-3/4 overflow-hidden border border-neutral-800 hover:border-[#EF4444]/60 transition-colors duration-500 bg-neutral-950/90 shadow-[0_24px_60px_rgba(0,0,0,0.75)] group">
            {portraitUrl ? (
              <Image
                src={portraitUrl}
                alt="Hebron Enyew portrait"
                fill
                sizes="(max-width: 768px) 288px, 320px"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center font-mono text-xs text-neutral-500">
                PORTRAIT SLOT
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent"
            />
          </div>
        </motion.div>

        {/* Right Column */}
        <div className="lg:col-span-4 flex flex-col gap-8 self-center lg:self-end lg:pb-10">
          <motion.div
            initial="rest"
            whileHover="hover"
            animate="rest"
            className="relative border-l border-neutral-800 pl-5 py-1 cursor-default group"
          >
            <motion.span
              variants={{
                rest: { scaleY: 0, originY: 0 },
                hover: { scaleY: 1, originY: 0 },
              }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -left-px top-0 bottom-0 w-0.5 bg-[#EF4444]"
            />
            <FeatherReveal delay={0.14} duration={0.85}>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#EF4444] font-semibold mb-2 flex items-center gap-2">
                <span>ABOUT ME</span>
                <motion.span
                  variants={{
                    rest: { opacity: 0, x: -4 },
                    hover: { opacity: 1, x: 0 },
                  }}
                  transition={{ duration: 0.25 }}
                  className="text-[10px]"
                >
                  ||
                </motion.span>
              </h3>
              <motion.p
                variants={{
                  rest: { x: 0 },
                  hover: { x: 4 },
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="font-mono text-xs sm:text-sm text-neutral-400 group-hover:text-neutral-100 transition-colors duration-300 leading-relaxed"
              >
                Full-stack developer combining thoughtful UI engineering with
                solid backend architecture to build responsive, scalable
                applications from end to end.
              </motion.p>
            </FeatherReveal>
          </motion.div>

          <motion.div
            initial="rest"
            whileHover="hover"
            animate="rest"
            className="relative border-l border-neutral-800 pl-5 py-1 cursor-default group"
          >
            <motion.span
              variants={{
                rest: { scaleY: 0, originY: 0 },
                hover: { scaleY: 1, originY: 0 },
              }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -left-px top-0 bottom-0 w-0.5 bg-[#EF4444]"
            />
            <FeatherReveal delay={0.22} duration={0.85}>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#EF4444] font-semibold mb-2 flex items-center gap-2">
                <span>HOW I BUILD</span>
                <motion.span
                  variants={{
                    rest: { opacity: 0, x: -4 },
                    hover: { opacity: 1, x: 0 },
                  }}
                  transition={{ duration: 0.25 }}
                  className="text-[10px]"
                >
                  ||
                </motion.span>
              </h3>
              <motion.p
                variants={{
                  rest: { x: 0 },
                  hover: { x: 4 },
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="font-mono text-xs sm:text-sm text-neutral-400 group-hover:text-neutral-100 transition-colors duration-300 leading-relaxed"
              >
                Focused on clean code, modular architecture, and end-to-end
                ownership—taking ideas from initial schema design to fast,
                production-ready interfaces.
              </motion.p>
            </FeatherReveal>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;