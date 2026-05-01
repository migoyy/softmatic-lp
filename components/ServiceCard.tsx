"use client";

import { motion } from "framer-motion";
import { LucideIcon, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

export interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index?: number;
  featured?: boolean;
}

export function ServiceCard({
  icon: Icon,
  title,
  description,
  index = 0,
  featured = false,
}: ServiceCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        "group relative flex flex-col rounded-3xl border border-ink-700 bg-ink-800/60 p-7 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/50 hover:bg-ink-800 hover:shadow-lift",
        featured && "border-gradient"
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-900/50 text-brand-300 transition-colors group-hover:bg-brand-500 group-hover:text-white">
        <Icon size={22} strokeWidth={1.75} />
      </div>

      <h3 className="mt-6 font-display text-xl font-semibold text-white">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-200">{description}</p>

      <div className="mt-6 flex items-center gap-1.5 text-xs font-medium text-ink-300 transition-colors group-hover:text-brand-300">
        Learn more
        <ArrowUpRight
          size={12}
          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </div>
    </motion.article>
  );
}
