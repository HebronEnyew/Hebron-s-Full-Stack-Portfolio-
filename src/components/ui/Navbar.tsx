
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {  Menu, X } from "lucide-react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { name: "HOME", index: "01", href: "#home" },
    { name: "PROJECTS", index: "02", href: "#projects" },
    { name: "ABOUT", index: "03", href: "#about" },
    { name: "EXPERIENCE", index: "04", href: "#experience" },
    { name: "CONTACT", index: "05", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map((link) => link.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Automatically adapt navbar appearance to the active section
  const isLightSection = activeSection === "projects";

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 backdrop-blur-md px-6 py-4 transition-all duration-300 ${
        isLightSection
          ? "bg-[#F4F2ED]/85 border-b border-neutral-300/80"
          : "bg-neutral-950/30 border-b border-neutral-900"
      }`}
    >
      <div
        className={`max-w-8xl mx-auto flex items-center justify-between text-xs tracking-wider font-mono transition-colors duration-300 ${
          isLightSection ? "text-neutral-900" : "text-white"
        }`}
      >

        {/* Left: Branding / Logo */}
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className={`font-mono text-sm tracking-wider px-3 py-1.5 border hover:border-[#EF4444] transition-all flex items-center gap-1.5 ${
              isLightSection
                ? "border-neutral-300 bg-white/60"
                : "border-neutral-800 bg-neutral-900/50"
            }`}
          >
            <span className="text-[#EF4444] font-bold">[</span>
            <span
              className={`font-semibold ${
                isLightSection ? "text-neutral-950" : "text-white"
              }`}
            >
              HEBRON
            </span>
            <span className="text-neutral-500">/</span>
            <span
              className={
                isLightSection ? "text-neutral-600" : "text-neutral-300"
              }
            >
              ENYEW
            </span>
            <span className="text-[#EF4444] font-bold">]</span>
          </Link>
        </div>

        {/* Center: Live Status info */}
        {/* <div className="hidden xl:flex items-center gap-2 text-neutral-400 font-mono bg-neutral-900/40 border border-neutral-800/80 px-4 py-1.5 rounded text-[11px]">
          <span className="text-[#EF4444]">|</span>
          <span className="text-neutral-300">ADDIS ABABA, ET</span>
          <span className="text-neutral-600">|</span>
          <span className="text-emerald-400 font-semibold">SYSTEM SECURE</span>
        </div> */}

        {/* Right: Indexed Nav Links */}
        <div className="flex items-center gap-6">
          <nav
            className={`hidden lg:flex items-center gap-6 transition-colors duration-300 ${
              isLightSection ? "text-neutral-600" : "text-neutral-300"
            }`}
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);

              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`flex items-center gap-1.5 px-2.5 py-1 transition-all ${
                    isActive
                      ? isLightSection
                        ? "bg-neutral-200/80 text-neutral-950 border border-neutral-300 shadow-sm"
                        : "bg-neutral-900 text-white border border-neutral-700 shadow-sm"
                      : "hover:text-[#EF4444]"
                  }`}
                >
                  <span className="text-[#EF4444] text-[10px]">
                    [{link.index}]
                  </span>
                  <span className="tracking-widest text-[11px] font-medium">
                    {link.name}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Theme Switcher */}
          {/* <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            aria-label="Toggle theme"
            className={`w-8 h-8 rounded-full border flex items-center justify-center hover:border-[#EF4444] hover:text-[#EF4444] transition-all ${
              isLightSection
                ? "border-neutral-300 text-neutral-700"
                : "border-neutral-700 text-neutral-300"
            }`}
          >
            {isDarkMode ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button> */}

          {/* Resume CTA Box */}
          <a
            href="https://drive.google.com/file/d/1uiKjvMVLVaBS79s-L8YDrvoZifrAxBW3/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:flex border px-4 py-2 font-mono text-[11px] uppercase tracking-widest hover:border-[#EF4444] hover:bg-[#EF4444]/10 transition-all items-center gap-1.5 ${
              isLightSection
                ? "border-neutral-300 text-neutral-900"
                : "border-neutral-700 text-white"
            }`}
          >
            <span>RESUME</span>
            <span>↓</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-1 hover:text-[#EF4444] transition-colors ${
              isLightSection ? "text-neutral-900" : "text-white"
            }`}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden absolute top-full items-center w-full border-b px-6 py-6 flex flex-col gap-4 font-mono shadow-xl transition-colors duration-300 ${
            isLightSection
              ? "bg-[#F4F2ED]/95 border-neutral-300"
              : "bg-[#0a0a0a]/95 border-neutral-800"
          }`}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-2 text-sm hover:text-[#EF4444] py-1 border-b w-full transition-colors ${
                isLightSection
                  ? "text-neutral-700 border-neutral-300"
                  : "text-neutral-300 border-neutral-900"
              }`}
            >
              <span className="text-[#EF4444]">[{link.index}]</span>
              <span className="tracking-widest">{link.name}</span>
            </a>
          ))}

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-2 border py-2.5 text-center text-xs uppercase tracking-widest hover:bg-[#EF4444]/10 hover:border-[#EF4444] w-full transition-colors ${
              isLightSection
                ? "border-neutral-300 text-neutral-900"
                : "border-neutral-700 text-white"
            }`}
          >
            RESUME ↓
          </a>
        </div>
      )}
    </header>
  );
}
