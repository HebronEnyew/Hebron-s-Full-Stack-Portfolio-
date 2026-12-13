"use client";

import React from "react";
import { motion } from "framer-motion";
import { useSyncExternalStore } from "react";

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

const FOOTER_COLUMNS: FooterLink[][] = [
  [
    { label: "Home", href: "#hero" },
    { label: "About Me", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Tech Stacks", href: "#tech-stack" },
    { label: "Experience", href: "#experience" },
  ],
  [
    { label: "Full-Stack Systems", href: "#services" },
    { label: "AI Applications", href: "#services" },
    { label: "Web Experiences", href: "#services" },
    { label: "Automation", href: "#services" },
    { label: "Contact", href: "#contact" },
  ],
  [
    { label: "GitHub", href: "https://github.com/HebronEnyew", external: true },
    { label: "Telegram", href: "https://t.me/Valerie7o7", external: true },
    { label: "Email", href: "mailto:hebronenyeww@gmail.com", external: true },
    { label: "Bahir Dar, ET", href: "#contact", external: false },
    { label: "Top ↑", href: "#hero", external: false },
  ],
];

function FooterSocialIcon({ kind }: { kind: "github" | "telegram" | "email" | "up" }) {
  switch (kind) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      );
    case "telegram":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
          <path d="M21.944 4.667a1.5 1.5 0 0 0-1.61-.242L3.168 11.045a1.5 1.5 0 0 0 .088 2.84l4.12 1.338 1.56 4.992a1.5 1.5 0 0 0 2.556.583l2.248-2.31 4.19 3.09a1.5 1.5 0 0 0 2.368-.904l2.63-14.375a1.5 1.5 0 0 0-.984-1.632ZM9.47 14.482l8.53-6.647-6.47 7.82-.28 2.977-1.78-4.15Z" />
        </svg>
      );
    case "email":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
    case "up":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="2.2" aria-hidden="true">
          <path d="m18 15-6-6-6 6" />
        </svg>
      );
  }
}

export function FooterSection() {
    const getYear = () => new Date().getFullYear();

    const getServerYear = () => 2026;

    function useCurrentYear() {
    return useSyncExternalStore(
        () => () => {},
        getYear,
        getServerYear
    );
    }

  const CURRENT_YEAR = useCurrentYear();
  return (
    <footer
      id="footer"
      className="relative w-full bg-[#0a0a0a] text-white border-t border-neutral-900 pt-14 sm:pt-16 pb-8 px-6 sm:px-12 lg:px-20 overflow-hidden"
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

      <div className="relative z-10 max-w-7xl w-full mx-auto">
        {/* Top Row: Tagline + Socials on Left, Link Columns on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 sm:pb-16">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <p className="font-mono text-xs sm:text-sm text-neutral-300 max-w-sm leading-relaxed">
              Creative software developer building scalable web systems, AI-powered workflows, and clean digital experiences from end to end.
            </p>

            <div className="flex items-center gap-3">
              {[
                { kind: "github" as const, href: "https://github.com/HebronEnyew", title: "GitHub" },
                { kind: "telegram" as const, href: "https://t.me/Valerie7o7", title: "Telegram" },
                { kind: "email" as const, href: "mailto:hebronenyeww@gmail.com", title: "Email" },
                { kind: "up" as const, href: "#hero", title: "Back to Top" },
              ].map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  title={item.title}
                  aria-label={item.title}
                  className="w-8 h-8 rounded-full bg-neutral-900 border border-neutral-800 hover:border-[#EF4444] hover:text-[#EF4444] flex items-center justify-center text-neutral-200 transition-colors duration-200"
                >
                  <FooterSocialIcon kind={item.kind} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {FOOTER_COLUMNS.map((col, colIdx) => (
              <ul key={colIdx} className="space-y-3">
                {col.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external && link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.external && link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="font-mono text-xs text-neutral-400 hover:text-[#EF4444] transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* Giant Full-Width Name Display */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="w-full py-2 sm:py-4 select-none overflow-hidden"
        >
          <div
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            className="text-[18vw] sm:text-[16.5vw] lg:text-[15.5vw] font-bold tracking-tight leading-[0.88] text-white"
          >
            Hebron<span className="text-[#EF4444]">.</span>
          </div>
        </motion.div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-8 pt-6 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-neutral-500">
          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-neutral-300 transition-colors">
              About
            </a>
            <a href="#contact" className="hover:text-neutral-300 transition-colors">
              Contact
            </a>
          </div>

          <p className="text-neutral-400">
            © {CURRENT_YEAR} Hebron Enyew. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default FooterSection;