"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Cloud,
  Database,
  Shield,
  Smartphone,
  Mail,
  Globe,
} from "lucide-react";
import { Container } from "./Container";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-10 pb-24 md:pt-16 md:pb-32">
      {/* Ambient background */}
      <div className="absolute inset-0 -z-10 bg-radial-glow opacity-80" />
      <div className="absolute inset-0 -z-10 bg-dots opacity-50" />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          {/* ---------- Left: copy ---------- */}
          <div>
            <motion.div
              initial="hidden"
              animate="show"
              custom={0}
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-ink-700 bg-ink-800/60 px-3.5 py-1.5 text-xs font-medium text-ink-200 backdrop-blur"
            >
              <Sparkles size={12} className="text-brand-400" />
              <span>Trusted IT partner since 2018</span>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="show"
              custom={1}
              variants={fadeUp}
              className="mt-6 text-balance text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              Smart solutions.{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-brand-400 via-brand-300 to-brand-400 bg-clip-text italic text-transparent">
                  Stronger
                </span>
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  viewBox="0 0 200 8"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    d="M0 5 Q50 0 100 4 T200 3"
                    stroke="#4881FF"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    opacity="0.6"
                  />
                </svg>
              </span>{" "}
              business.
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="show"
              custom={2}
              variants={fadeUp}
              className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-ink-200"
            >
              We build reliable, custom IT systems that help your business grow,
              connect, and succeed in the digital world — from custom software
              to secure infrastructure.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="show"
              custom={3}
              variants={fadeUp}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-ink-900 shadow-soft transition-all hover:shadow-glow"
              >
                Let&apos;s build your digital future
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-700 bg-ink-800/50 px-6 py-3.5 text-sm font-medium text-ink-100 backdrop-blur transition-colors hover:bg-ink-700"
              >
                Explore services
              </a>
            </motion.div>

            <motion.dl
              initial="hidden"
              animate="show"
              custom={4}
              variants={fadeUp}
              className="mt-12 grid max-w-lg grid-cols-3 divide-x divide-ink-700 border-t border-ink-700 pt-6"
            >
              {[
                { v: "120+", l: "Projects delivered" },
                { v: "98%", l: "Client retention" },
                { v: "24/7", l: "Support coverage" },
              ].map((s) => (
                <div key={s.l} className="px-4 first:pl-0">
                  <dt className="font-display text-2xl font-semibold text-white">
                    {s.v}
                  </dt>
                  <dd className="mt-1 text-xs text-ink-300">{s.l}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* ---------- Right: orbit illustration ---------- */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="relative mx-auto aspect-square w-full max-w-[520px]"
          >
            <OrbitIllustration />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/* --------------------------------------------------------- */
/* Orbit illustration — concentric rings + floating nodes    */
/* --------------------------------------------------------- */
function OrbitIllustration() {
  const nodes = [
    { Icon: Cloud, angle: -90 },
    { Icon: Database, angle: -30 },
    { Icon: Smartphone, angle: 30 },
    { Icon: Mail, angle: 90 },
    { Icon: Shield, angle: 150 },
    { Icon: Globe, angle: 210 },
  ];

  return (
    <div className="relative h-full w-full">
      {/* Outer rotating ring */}
      <div className="absolute inset-0 animate-spin-slow">
        <div className="absolute inset-[6%] rounded-full border border-dashed border-brand-400/30" />
      </div>
      {/* Mid ring */}
      <div className="absolute inset-[18%] rounded-full border border-brand-400/20" />
      {/* Inner ring */}
      <div className="absolute inset-[30%] rounded-full border border-brand-400/15 bg-gradient-to-br from-brand-500/15 to-transparent" />

      {/* Pulsing glow behind core */}
      <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2">
        <div className="absolute inset-0 animate-pulse-ring rounded-full bg-brand-500/25" />
        <div className="absolute inset-2 animate-pulse-ring rounded-full bg-brand-500/20 [animation-delay:0.6s]" />
      </div>

      {/* Core mark — uses brand logo */}
      <div className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-ink-800 to-ink-900 shadow-glow ring-1 ring-ink-700">
        <Image
          src="/softmatic-logo.png"
          alt="SoftMatic"
          width={64}
          height={64}
          priority
          className="h-16 w-16 object-contain"
        />
      </div>

      {/* Orbiting nodes */}
      {nodes.map(({ Icon, angle }, i) => {
        const radius = 42;
        const rad = (angle * Math.PI) / 180;
        const x = 50 + radius * Math.cos(rad);
        const y = 50 + radius * Math.sin(rad);
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: 0.5 + i * 0.08,
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ left: `${x}%`, top: `${y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-ink-700 bg-ink-800 text-brand-300 shadow-lift transition-transform hover:scale-110">
              <Icon size={20} strokeWidth={2} />
            </div>
          </motion.div>
        );
      })}

      {/* Connecting lines */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden
      >
        {nodes.map((_, i) => {
          const angle = nodes[i].angle;
          const rad = (angle * Math.PI) / 180;
          const x = 50 + 42 * Math.cos(rad);
          const y = 50 + 42 * Math.sin(rad);
          return (
            <line
              key={i}
              x1="50"
              y1="50"
              x2={x}
              y2={y}
              stroke="#4881FF"
              strokeOpacity="0.25"
              strokeWidth="0.3"
              strokeDasharray="1 1"
            />
          );
        })}
      </svg>
    </div>
  );
}
