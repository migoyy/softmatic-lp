import Image from "next/image";
import { cn } from "@/lib/cn";

interface LogoProps {
  className?: string;
  size?: number;
  /** Hide the wordmark (e.g., for tight spaces or favicons) */
  markOnly?: boolean;
}

/**
 * SoftMatic logo lockup.
 * Uses the brand PNG (transparent background) at /public/softmatic-logo.png.
 */
export function Logo({ className, size = 44, markOnly = false }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Image
        src="/softmatic-logo.png"
        alt="SoftMatic logo"
        width={size}
        height={size}
        priority
        style={{ width: size, height: size }}
        className="object-contain"
      />
      {!markOnly && (
        <div className="flex flex-col leading-[1.05]">
          <span className="font-display text-xl font-semibold tracking-tight text-white">
            SoftMatic
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-300">
            IT Solutions
          </span>
        </div>
      )}
    </div>
  );
}
