"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone, Mail } from "lucide-react";
import { Container } from "./Container";

export function CTASection() {
  return (
    <section className="relative py-24 md:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-600 via-brand-500 to-brand-700 p-10 sm:p-14 lg:p-20"
        >
          {/* Decorative layers */}
          <div className="pointer-events-none absolute inset-0 bg-grid-dark bg-[size:64px_64px] opacity-30" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/20" />
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -left-16 -bottom-16 h-64 w-64 rounded-full bg-white/5 blur-2xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <span className="inline-block font-mono text-xs uppercase tracking-[0.25em] text-white/70">
                — Ready when you are
              </span>
              <h2 className="mt-4 text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Let&apos;s build your{" "}
                <span className="italic">digital future</span>.
              </h2>
              <p className="mt-5 max-w-lg text-pretty text-base leading-relaxed text-white/80">
                Partner with SoftMatic — your trusted IT solution partner.
                Schedule a free consultation and let&apos;s map out what&apos;s
                next.
              </p>
            </div>

            <div className="flex flex-col gap-4 lg:items-end">
              {/* Primary CTA */}
              <a
                href="#contact"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-medium text-ink-900 shadow-lift transition-all hover:bg-ink-900 hover:text-white sm:w-auto"
              >
                Start a project
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </a>

              {/* Compact contact card */}
              <div className="w-full rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur sm:max-w-sm">
                <div className="mb-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-white/70">
                  <Phone size={12} />
                  Call us directly
                </div>
                <ul className="space-y-1.5">
                  <li>
                    <a
                      href="tel:+63858151448"
                      className="block rounded-lg px-2 py-1.5 font-mono text-sm text-white transition-colors hover:bg-white/10"
                    >
                      (085) 815-1448
                    </a>
                  </li>
                  <li>
                    <a
                      href="tel:+639562567915"
                      className="block rounded-lg px-2 py-1.5 font-mono text-sm text-white transition-colors hover:bg-white/10"
                    >
                      +63 956 256 7915
                    </a>
                  </li>
                  <li>
                    <a
                      href="tel:+639302443763"
                      className="block rounded-lg px-2 py-1.5 font-mono text-sm text-white transition-colors hover:bg-white/10"
                    >
                      +63 930 244 3763
                    </a>
                  </li>
                </ul>

                <div className="mt-3 border-t border-white/15 pt-3">
                  <a
                    href="mailto:softmatic.itsolution@gmail.com"
                    className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-white transition-colors hover:bg-white/10"
                  >
                    <Mail size={14} className="text-white/80" />
                    softmatic.itsolution@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
