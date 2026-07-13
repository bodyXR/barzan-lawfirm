"use client";
import { useEffect, useRef, useState } from "react";

function useCountUp(target: number, start: boolean, duration = 1800) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start, duration]);
  return value;
}

type StatItem = { label: string; target: number; suffix: string };

interface StatsBandProps {
  items?: StatItem[];
}

const DEFAULT_ITEMS: StatItem[] = [
  { target: 210, suffix: "+", label: "عملاء سعداء" },
  { target: 190, suffix: "+", label: "قضايا متداولة" },
  { target: 15, suffix: "+", label: "سنة خبرة" },
  { target: 2026, suffix: "", label: "سنة التأسيس" },
];

export default function StatsBand({ items = DEFAULT_ITEMS }: StatsBandProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setInView(true),
      { threshold: 0.3 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const v0 = useCountUp(items[0]?.target ?? 0, inView);
  const v1 = useCountUp(items[1]?.target ?? 0, inView);
  const v2 = useCountUp(items[2]?.target ?? 0, inView);
  const v3 = useCountUp(items[3]?.target ?? 0, inView);

  const values = [v0, v1, v2, v3];

  return (
    <div
      ref={ref}
      className="grid grid-cols-2 gap-px md:grid-cols-4 border border-border bg-border"
    >
      {items.map((it, i) => (
        <div key={it.label} className="bg-background px-6 py-10 text-center">
          <div className="font-display text-5xl text-gold md:text-6xl">
            {values[i]}
            {it.suffix}
          </div>
          <div className="eyebrow mt-3">{it.label}</div>
        </div>
      ))}
    </div>
  );
}
