"use client";

import { motion } from "framer-motion";
import { Check, ShieldCheck, Zap, Users, Award } from "lucide-react";
import { Container } from "./Container";

const REASONS = [
  {
    icon: ShieldCheck,
    title: "Reliable & professional service",
    text: "Predictable delivery, clear communication, and zero surprises.",
  },
  {
    icon: Zap,
    title: "Innovative & scalable solutions",
    text: "Modern architectures that grow with you — never against you.",
  },
  {
    icon: Users,
    title: "Experienced & dedicated team",
    text: "Senior engineers who care about your outcomes, not just deliverables.",
  },
  {
    icon: Award,
    title: "Customer satisfaction guaranteed",
    text: "We measure success by your team using what we build, every day.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="relative scroll-mt-24 py-24 md:py-32">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-ink-700 bg-ink-800/40 p-8 sm:p-12 lg:p-16">
          {/* Decorative grid + glow */}
          <div className="pointer-events-none absolute inset-0 bg-grid-dark bg-[size:48px_48px] opacity-60" />
          <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-brand-500/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-brand-500/15 blur-3xl" />

          <div className="relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="inline-block font-mono text-xs uppercase tracking-[0.25em] text-brand-300"
              >
                — Why choose us
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.05 }}
                className="mt-4 text-balance font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl"
              >
                Reliable solutions.{" "}
                <span className="italic text-brand-300">
                  Innovative technology.
                </span>{" "}
                Lasting partnership.
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-6 max-w-md text-pretty text-ink-200"
              >
                We don&apos;t just ship code — we become an extension of your
                team. Every project is built for the long run.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="mt-10 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
              >
                <div className="flex -space-x-2">
                  {[
                    "from-brand-400 to-brand-600",
                    "from-amber-400 to-orange-500",
                    "from-emerald-400 to-teal-500",
                  ].map((g, i) => (
                    <div
                      key={i}
                      className={`h-9 w-9 rounded-full border-2 border-ink-900 bg-gradient-to-br ${g}`}
                    />
                  ))}
                </div>
                <div className="text-sm">
                  <div className="font-medium text-white">
                    120+ businesses trust us
                  </div>
                  <div className="text-ink-300">across the Philippines</div>
                </div>
              </motion.div>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {REASONS.map((r, i) => (
                <motion.li
                  key={r.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.5,
                    delay: 0.1 + i * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur transition-colors hover:border-brand-400/40 hover:bg-white/[0.07]"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-brand-500/20 text-brand-300">
                      <r.icon size={18} />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {r.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-300">
                        {r.text}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-1.5 pl-12 text-[11px] font-medium uppercase tracking-wider text-brand-300">
                    <Check size={12} strokeWidth={3} />
                    Included by default
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
