"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { site } from "@/data/site";

const EASE = [0.22, 1, 0.36, 1] as const;

const stats = [
  {
    value: "3+",
    label: "Years of Experience",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M5 20a7 7 0 0 1 14 0" />
      </svg>
    ),
  },
  {
    value: "10+",
    label: "Projects Delivered",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
        <path d="m12 12 8-4.5M12 12v9M12 12 4 7.5" />
      </svg>
    ),
  },
  {
    value: "100%",
    label: "Focus on Quality",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2 4 14h7l-1 8 10-12h-7l0-8Z" />
      </svg>
    ),
  },
];

const techStack = [
  {
    name: "React",
    icon: (
      <svg width="28" height="28" viewBox="-11.5 -10.23174 23 20.46348" aria-hidden>
        <circle r="2.05" fill="#61DAFB" />
        <g stroke="#61DAFB" strokeWidth="1.1" fill="none">
          <ellipse rx="10" ry="3.8" />
          <ellipse rx="10" ry="3.8" transform="rotate(60)" />
          <ellipse rx="10" ry="3.8" transform="rotate(120)" />
        </g>
      </svg>
    ),
  },
  {
    name: "Next.js",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden>
        <circle cx="12" cy="12" r="11" fill="#111111" />
        <path d="M8.5 16.5V7.8l7.9 10.1" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M15.4 7.8v5.5" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Node.js",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden>
        <path d="M12 2 20.5 6.9v10.2L12 22l-8.5-4.9V6.9L12 2Z" fill="#68A063" />
        <text x="12" y="14.2" textAnchor="middle" fill="#fff" fontSize="6.4" fontWeight="700" fontFamily="system-ui, sans-serif">
          node
        </text>
      </svg>
    ),
  },
  {
    name: "TypeScript",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden>
        <rect x="1.5" y="1.5" width="21" height="21" rx="4" fill="#3178C6" />
        <text x="12.5" y="16.5" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="700" fontFamily="system-ui, sans-serif">
          TS
        </text>
      </svg>
    ),
  },
  {
    name: "GitHub",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="#181717" aria-hidden>
        <path d="M12 1.8a10.2 10.2 0 0 0-3.22 19.88c.51.1.7-.22.7-.49v-1.72c-2.84.62-3.44-1.37-3.44-1.37-.46-1.18-1.13-1.5-1.13-1.5-.93-.63.07-.62.07-.62 1.02.07 1.56 1.05 1.56 1.05.91 1.56 2.39 1.11 2.97.85.09-.66.36-1.11.65-1.37-2.27-.26-4.65-1.13-4.65-5.04 0-1.11.4-2.02 1.05-2.73-.1-.26-.46-1.3.1-2.7 0 0 .85-.27 2.8 1.04a9.6 9.6 0 0 1 5.1 0c1.95-1.31 2.8-1.04 2.8-1.04.56 1.4.2 2.44.1 2.7.65.71 1.05 1.62 1.05 2.73 0 3.92-2.39 4.78-4.66 5.03.37.32.7.94.7 1.9v2.81c0 .27.18.59.7.49A10.2 10.2 0 0 0 12 1.8Z" />
      </svg>
    ),
  },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const fade = useTransform(scrollYProgress, [0, 0.9], [1, 0]);

  return (
    <section
      ref={ref}
      id="home"
      aria-label="Introduction"
      className="relative flex items-center overflow-hidden pb-16 pt-28 md:min-h-svh md:pb-12 md:pt-24"
      style={{
        background:
          "radial-gradient(60% 70% at 90% 42%, rgba(255, 165, 108, 0.24) 0%, rgba(246, 240, 228, 0) 70%), radial-gradient(45% 55% at 8% 12%, rgba(255, 220, 190, 0.28) 0%, rgba(246, 240, 228, 0) 70%)",
      }}
    >
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.15fr_1fr] lg:gap-8">
        {/* Left Column */}
        <motion.div style={{ y: textY, opacity: fade }} className="relative z-10">
          {/* Role pill badge */}
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
            whileHover={reduceMotion ? undefined : { y: -2, scale: 1.03 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange/20 bg-orange/[0.08] px-4 py-1.5 text-sm font-semibold text-ink shadow-[0_2px_10px_-4px_rgba(232,89,12,0.2)]"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-orange"
              aria-hidden
            >
              <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />
            </svg>
            Software Engineer
          </motion.div>

          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: EASE }}
            className="mb-4 font-display text-xl font-medium text-ink sm:text-[1.5rem]"
          >
            Hi, I&apos;m <span className="font-semibold text-orange">{site.name}</span>
          </motion.p>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.35, ease: EASE }}
            className="font-display text-[2.2rem] font-bold leading-[1.16] tracking-[-0.01em] text-ink sm:text-[2.85rem] lg:text-[3.1rem]"
          >
            <span className="sr-only">{site.name}, {site.role}. </span>
            <span className="lg:whitespace-nowrap">Building web experiences</span>
            <br className="hidden sm:block" /> that feel{" "}
            <span className="relative inline-block font-bold italic text-orange">
              effortless.
              <svg
                viewBox="0 0 260 18"
                fill="none"
                aria-hidden
                className="pointer-events-none absolute -bottom-2 left-0 w-full"
              >
                <motion.path
                  d="M4 13C66 4 172 3 256 10"
                  stroke="#e8590c"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.85, delay: 0.85, ease: EASE }}
                />
              </svg>
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.5, ease: EASE }}
            className="mt-8 max-w-[30rem] text-[1rem] leading-[1.75] text-ink-2/90"
          >
            I design and build fast, responsive and reliable web apps with React, Next.js and Node.js — with a love
            for clean UI, performance and real-world impact.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.65, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-[0.95rem] font-semibold text-cream shadow-[0_10px_24px_-10px_rgba(42,40,38,0.5)] transition-colors hover:bg-orange"
            >
              View My Work
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-ink/80 bg-cream/60 px-7 py-3.5 text-[0.95rem] font-semibold text-ink backdrop-blur-sm transition-colors hover:border-orange hover:text-orange"
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              Contact Me
            </motion.a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.8, ease: EASE }}
            className="mt-10 flex flex-wrap items-center gap-y-5 sm:flex-nowrap"
          >
            {stats.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.82 + idx * 0.08, ease: EASE }}
                whileHover={reduceMotion ? undefined : { y: -2 }}
                className={`flex items-start gap-3 ${idx > 0 ? "sm:border-l sm:border-ink/15 sm:pl-6" : ""} ${
                  idx < stats.length - 1 ? "pr-6" : ""
                }`}
              >
                <span className="mt-0.5 text-orange" aria-hidden>
                  {item.icon}
                </span>
                <div>
                  <div className="font-sans text-[1.4rem] font-bold leading-none tracking-tight text-ink">
                    {item.value}
                  </div>
                  <div className="mt-1.5 text-[0.78rem] font-medium text-muted whitespace-nowrap">
                    {item.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Column: Transparent 3D developer desk illustration + floating tech-stack bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.25, ease: EASE }}
          style={{ y: imgY }}
          className="relative mx-auto w-full max-w-[38rem] pb-8 pt-2 lg:max-w-[40rem]"
        >
          {/* Soft ambient warm glow drifting gently behind the illustration */}
          {!reduceMotion && (
            <motion.div
              aria-hidden
              animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.7, 0.45] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-x-10 top-12 -z-10 aspect-square rounded-full bg-orange/15 blur-3xl"
            />
          )}

          {/* Gentle continuous floating motion on the desk illustration */}
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
            transition={
              reduceMotion
                ? undefined
                : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
            }
            className="relative w-full will-change-transform"
          >
            <Image
              src="/images/hero-avatar.png"
              alt={`3D illustration of ${site.name} working at his desk with a laptop`}
              width={1536}
              height={1024}
              priority
              unoptimized
              sizes="(max-width: 1024px) 100vw, 640px"
              className="block h-auto w-full select-none object-contain"
            />
          </motion.div>

          {/* Floating tech-stack pill bar overlapping the flat desk bottom */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.85, ease: EASE }}
            className="relative z-20 mx-auto -mt-8 flex w-fit max-w-full items-center gap-5 rounded-full border border-white/80 bg-cream/95 px-6 py-3 shadow-[0_16px_38px_-14px_rgba(42,40,38,0.2)] backdrop-blur-md sm:gap-7 sm:px-8"
          >
            {techStack.map((tech, idx) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 10, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 340,
                  damping: 22,
                  delay: 0.95 + idx * 0.06,
                }}
                whileHover={reduceMotion ? undefined : { y: -4, scale: 1.1 }}
                className="flex cursor-default flex-col items-center gap-1"
              >
                <span className="flex h-7 w-7 items-center justify-center">{tech.icon}</span>
                <span className="text-[0.68rem] font-semibold text-ink-2 whitespace-nowrap">{tech.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
