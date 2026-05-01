"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Smartphone,
  Network,
  ShoppingCart,
  Headphones,
  Lock,
} from "lucide-react";
import { Container } from "./Container";
import { ServiceCard } from "./ServiceCard";

const SERVICES = [
  {
    icon: Code2,
    title: "System Development",
    description:
      "Custom software solutions tailored to your business processes and growth goals.",
  },
  {
    icon: Smartphone,
    title: "Web & Mobile Solutions",
    description:
      "Modern, responsive web and mobile applications built with the latest technologies.",
    featured: true,
  },
  {
    icon: Network,
    title: "Network & IT Infrastructure",
    description:
      "Reliable, secure network setup and ongoing infrastructure management.",
  },
  {
    icon: ShoppingCart,
    title: "Computer Sales & Services",
    description:
      "Quality computer products with professional sales and after-sales support.",
  },
  {
    icon: Headphones,
    title: "IT Consultation",
    description:
      "Expert advice and strategy to optimize your IT systems and business processes.",
  },
  {
    icon: Lock,
    title: "Cybersecurity",
    description:
      "Proactive monitoring and hardening to keep your data, devices, and people safe.",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="relative scroll-mt-24 py-24 md:py-32">
      <Container>
        <div className="grid items-end gap-8 md:grid-cols-[1.2fr_1fr]">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-block font-mono text-xs uppercase tracking-[0.25em] text-brand-300"
            >
              — What we do
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-4 max-w-2xl text-balance text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl"
            >
              A complete suite of{" "}
              <span className="italic text-brand-300">IT services</span> under
              one roof.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-pretty text-base leading-relaxed text-ink-200"
          >
            From custom software to managed infrastructure, we cover every
            layer of your stack — so your team can focus on what matters most.
          </motion.p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.title} index={i} {...s} />
          ))}
        </div>
      </Container>
    </section>
  );
}
