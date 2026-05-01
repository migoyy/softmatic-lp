"use client";

import { motion } from "framer-motion";
import { TrendingUp, Shield, Lightbulb, Target } from "lucide-react";
import { Container } from "./Container";

const FEATURES = [
  {
    icon: TrendingUp,
    title: "Boost efficiency",
    text: "Streamline operations and increase productivity across every department.",
  },
  {
    icon: Shield,
    title: "Enhance security",
    text: "Protect your data and infrastructure with proactive, layered defenses.",
  },
  {
    icon: Lightbulb,
    title: "Drive innovation",
    text: "Leverage modern technology to stay ahead of your competition.",
  },
  {
    icon: Target,
    title: "Focus on growth",
    text: "We handle your IT — so you can focus on growing your business.",
  },
];

export function FeatureHighlights() {
  return (
    <section
      id="features"
      className="relative scroll-mt-24 border-y border-ink-700 bg-ink-800/30 py-20 md:py-28"
    >
      <Container>
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-block font-mono text-xs uppercase tracking-[0.25em] text-brand-300">
            — Outcomes you can measure
          </span>
          <h2 className="mt-4 text-balance font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            Built around four pillars that move your business forward.
          </h2>
        </div>

        <div className="grid gap-px overflow-hidden rounded-3xl bg-ink-700 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative bg-ink-900 p-8 transition-colors hover:bg-ink-800"
            >
              <span className="font-mono text-xs text-ink-400">0{i + 1}</span>

              <div className="mt-6 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-ink-900 transition-all group-hover:bg-brand-500 group-hover:text-white group-hover:scale-105">
                <f.icon size={20} strokeWidth={1.75} />
              </div>

              <h3 className="mt-5 font-display text-lg font-semibold text-white">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-200">
                {f.text}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
