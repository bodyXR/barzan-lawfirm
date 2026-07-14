import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";
import FadeUp from "./FadeUp";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  cta?: { label: string; href: string };
  /** Large decorative Arabic letter or number rendered as ghost backdrop */
  backdrop?: string;
}

export default function PageHero({
  eyebrow,
  title,
  description,
  cta,
  backdrop,
}: PageHeroProps) {
  return (
    <section
      className="relative pt-40 pb-28 overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(160deg, oklch(0.2 0.04 260) 0%, oklch(0.16 0.03 260) 50%, oklch(0.13 0.02 260) 100%)",
      }}
    >
      {/* ── Corner bracket top-right ── */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-6 md:right-12 w-16 h-16 opacity-20"
        viewBox="0 0 64 64"
        fill="none"
      >
        <path
          d="M64 0 H20 V0 M64 0 V44"
          stroke="oklch(0.78 0.13 82)"
          strokeWidth="1.5"
        />
      </svg>

      {/* ── Corner bracket bottom-left ── */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-6 md:left-12 w-16 h-16 opacity-20"
        viewBox="0 0 64 64"
        fill="none"
      >
        <path
          d="M0 64 H44 M0 64 V20"
          stroke="oklch(0.78 0.13 82)"
          strokeWidth="1.5"
        />
      </svg>

      {/* ── Ghost backdrop letter/number ── */}
      {backdrop && (
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute bottom-20 left-0 font-display font-extrabold leading-none text-[22vw] text-ivory/[0.07] tracking-tighter"
        >
          {backdrop}
        </span>
      )}

      {/* ── Gold dot grid (top-left quadrant) ── */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-28 left-0 w-48 h-48 opacity-[0.07]"
        viewBox="0 0 96 96"
      >
        {Array.from({ length: 6 }).map((_, row) =>
          Array.from({ length: 6 }).map((_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={col * 18 + 6}
              cy={row * 18 + 6}
              r="1.2"
              fill="oklch(0.78 0.13 82)"
            />
          )),
        )}
      </svg>

      {/* ── Content ── */}
      <div className="container-luxe relative pb-16">
        <FadeUp>
          <div className="flex items-center gap-4">
            <span className="gold-rule" />
            <span className="eyebrow">{eyebrow}</span>
          </div>

          <h1 className="mt-6 font-display font-extrabold text-5xl leading-tight text-ivory md:text-6xl lg:text-7xl max-w-3xl">
            {title}
          </h1>

          {description && (
            <p className="mt-8 max-w-2xl text-lg leading-loose text-ivory-muted">
              {description}
            </p>
          )}

          {cta && (
            <div className="mt-10">
              <Link href={cta.href} className="btn-gold">
                {cta.label} <ArrowUpLeft size={16} />
              </Link>
            </div>
          )}
        </FadeUp>
      </div>
    </section>
  );
}
