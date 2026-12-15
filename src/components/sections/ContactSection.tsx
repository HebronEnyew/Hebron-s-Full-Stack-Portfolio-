"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data?.error || "Could not send message. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("sent");
    } catch {
      setErrorMessage("Network error while sending. Please try again.");
      setStatus("error");
    }
  };

  const handleReset = () => {
    setFormData({ fullName: "", email: "", phone: "", message: "" });
    setErrorMessage("");
    setStatus("idle");
  };

  const accent = "#6B3028";

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full overflow-hidden bg-[#F5F2EC] text-black border-t border-[#211A17]/10 px-6 py-20 sm:px-10 sm:py-24 lg:px-16 xl:px-20 flex items-center"
    >
      {/* Subtle Background Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #211A17 1px, transparent 1px), linear-gradient(to bottom, #211A17 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Ambient Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[20%] top-1/2 h-80 w-80 -translate-y-1/2 rounded-full blur-[150px] opacity-[0.07]"
        style={{ backgroundColor: accent }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-12 xl:gap-20">
        {/* Left: Editorial Headline */}
        <motion.div
          initial={{ opacity: 0, x: -34, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="select-none lg:col-span-6"
        >
          <div className="relative inline-block">
            <h2
              style={{
                fontFamily: "var(--font-playfair), Georgia, serif",
              }}
              className="text-[clamp(4.2rem,9.5vw,9.5rem)] font-normal uppercase leading-[0.82] tracking-[-0.065em] text-[#211A17]"
            >
              <span className="inline-flex items-center gap-3 sm:gap-5">
                <span>LET&apos;S</span>

                {/* Geometric Accent */}
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0.85, opacity: 0.5 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.9,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative inline-flex h-12 w-12 flex-col items-center justify-center align-middle sm:h-16 sm:w-16 lg:h-20 lg:w-20"
                >
                  <span
                    className="mb-1 block h-3.5 w-3.5 rounded-full sm:h-5 sm:w-5"
                    style={{ backgroundColor: accent }}
                  />
                  <span
                    className="block h-6 w-10 rounded-b-full border-b border-l border-r border-[#211A17]/40 sm:h-8 sm:w-14"
                  />
                </motion.span>
              </span>

              <span className="mt-3 block">
                GET <span style={{ color: accent }}>IN</span>
              </span>

              <span className="mt-3 block">TOUCH</span>
            </h2>

            <p className="mt-8 max-w-sm font-mono text-[12px] uppercase tracking-[0.2em] text-black sm:text-xs">
              Have an idea, a project, or just want to connect? Let&apos;s make
              something meaningful.
            </p>
          </div>
        </motion.div>

        {/* Right: Contact Form & Details */}
        <motion.div
          initial={{ opacity: 0, x: 34, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: "some" }}
          transition={{
            duration: 0.85,
            delay: 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex w-full flex-col justify-between lg:col-span-6"
        >
          <AnimatePresence mode="wait">
            {status === "sent" ? (
              <motion.div
                key="sent-state"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35 }}
                className="border-b border-[#211A17]/20 py-10"
              >
                <p
                  className="mb-2 font-mono text-[12px] uppercase tracking-[0.22em]"
                  style={{ color: accent }}
                >
                  MESSAGE SENT
                </p>

                <h3
                  style={{
                    fontFamily: "var(--font-playfair), Georgia, serif",
                  }}
                  className="mb-3 text-3xl font-normal sm:text-4xl"
                >
                  Thank you, {formData.fullName}.
                </h3>

                <p className="mb-6 max-w-lg font-mono text-xs leading-relaxed text-black/60">
                  Your inquiry has been sent to{" "}
                  <span className="text-black">
                    hebronenyeww@gmail.com
                  </span>
                  . I&apos;ll get back to you as soon as possible.
                </p>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex cursor-pointer items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-black transition-colors hover:opacity-60"
                >
                  <span>SEND ANOTHER</span>
                  <span className="text-base">→</span>
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="underline-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-9"
              >
                {/* Full Name */}
                <div className="group">
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="full-name"
                      className="font-mono text-[12px] uppercase tracking-[0.2em] text-black transition-colors group-focus-within:text-black"
                    >
                      FULL NAME
                    </label>
                    <span
                      className="font-mono text-xs"
                      style={{ color: accent }}
                    >
                      *
                    </span>
                  </div>

                  <input
                    id="full-name"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        fullName: e.target.value,
                      }))
                    }
                    className="w-full border-b border-[#211A17]/25 bg-transparent pb-2.5 font-mono text-sm text-black outline-none transition-colors duration-300 placeholder:text-[#211A17]/30 focus:border-[#6B3028]"
                  />
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 sm:gap-10">
                  <div className="group">
                    <div className="mb-2 flex items-center justify-between">
                      <label
                        htmlFor="email"
                        className="font-mono text-[12px] uppercase tracking-[0.2em] text-black transition-colors group-focus-within:text-[#6B3028]"
                      >
                        EMAIL
                      </label>
                      <span
                        className="font-mono text-xs"
                        style={{ color: accent }}
                      >
                        *
                      </span>
                    </div>

                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      className="w-full border-b border-[#211A17]/25 bg-transparent pb-2.5 font-mono text-sm text-black outline-none transition-colors duration-300 focus:border-[#6B3028]"
                    />
                  </div>

                  <div className="group">
                    <div className="mb-2 flex items-center justify-between">
                      <label
                        htmlFor="phone"
                        className="font-mono text-[12px] uppercase tracking-[0.2em] text-black transition-colors group-focus-within:text-[#6B3028]"
                      >
                        PHONE
                      </label>
                      <span className="font-mono text-xs text-black/75">
                        OPTIONAL
                      </span>
                    </div>

                    <input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }))
                      }
                      className="w-full border-b border-[#211A17]/25 bg-transparent pb-2.5 font-mono text-sm text-black outline-none transition-colors duration-300 focus:border-[#6B3028]"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="group">
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="message"
                      className="font-mono text-[12px] uppercase tracking-[0.2em] text-black transition-colors group-focus-within:text-[#6B3028]"
                    >
                      MESSAGE
                    </label>
                    <span
                      className="font-mono text-xs"
                      style={{ color: accent }}
                    >
                      *
                    </span>
                  </div>

                  <input
                    id="message"
                    type="text"
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }))
                    }
                    className="w-full border-b border-[#211A17]/25 bg-transparent pb-2.5 font-mono text-sm text-black outline-none transition-colors duration-300 focus:border-[#6B3028]"
                  />
                </div>

                {status === "error" && errorMessage && (
                  <p className="font-mono text-xs" style={{ color: accent }}>
                    {errorMessage}
                  </p>
                )}

                {/* Submit Arrow */}
                <div className="flex items-center justify-end pt-2">
                  <motion.button
                    type="submit"
                    disabled={status === "sending"}
                    aria-label="Send Message"
                    whileHover={{ x: 6 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{
                      duration: 0.22,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-flex cursor-pointer items-center gap-3 text-[#211A17] transition-colors duration-200 hover:text-[#6B3028] disabled:opacity-50"
                  >
                    <span className="font-mono text-[12px] uppercase tracking-[0.2em]">
                      {status === "sending" ? "SENDING" : "SEND MESSAGE"}
                    </span>
                    <span className="text-3xl leading-none">→</span>
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Bottom Contact Information */}
          <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#211A17]/15 pt-7 font-mono text-[12px] uppercase tracking-[0.15em] text-[#211A17]/55 sm:grid-cols-2">
            <div>
              <p className="mb-3 font-semibold text-black">
                GET IN TOUCH
              </p>

              <a
                href="mailto:hebronenyeww@gmail.com"
                className="mb-1 block normal-case tracking-normal text-black transition-colors hover:text-[#6B3028] sm:text-xs"
              >
                hebronenyeww@gmail.com
              </a>

              <p className="mb-1 text-black/85">BAHIR DAR, ETHIOPIA</p>

              <a
                href="tel:+251929271909"
                className="transition-colors text-black/85 hover:text-[#6B3028]"
              >
                +251 929 271 909
              </a>
            </div>

            <div className="sm:text-right">
              <p className="mb-3 font-semibold text-black">
                AVAILABILITY
              </p>

              <p className="mb-1 text-black/85">FULL-STACK · AI · WEB EXPERIENCES</p>
              <p className="mb-1 text-black/85">REMOTE & ON-SITE</p>

              <p style={{ color: accent }}>EAT (UTC+3)</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ContactSection;