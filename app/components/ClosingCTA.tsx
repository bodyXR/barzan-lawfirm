"use client";
import Link from "next/link";
import { ArrowUpLeft, Phone } from "lucide-react";
import { useRef, type MouseEvent } from "react";

function PhoneRipple() {
  const spanRef = useRef<HTMLSpanElement>(null);

  function update(e: MouseEvent<HTMLAnchorElement>) {
    if (!spanRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    spanRef.current.style.left = `${e.clientX - rect.left}px`;
    spanRef.current.style.top = `${e.clientY - rect.top}px`;
  }

  return (
    <a
      href="tel:+97400000000"
      onMouseEnter={update}
      onMouseLeave={update}
      className="btn-outline-gold-ripple"
    >
      <span ref={spanRef} aria-hidden="true" className="ripple-circle" />
      <Phone size={14} /> اتصل بنا
    </a>
  );
}

export default function ClosingCTA() {
  return (
    <section className="relative overflow-hidden py-32 md:py-48">
      <img
        src="/cta-tower.jpg"
        alt="برج مؤسسي مضاء في الدوحة ليلاً"
        loading="lazy"
        width={1920}
        height={1088}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-l from-ink via-ink/90 to-ink/60" />
      <div className="container-luxe relative">
        <div className="max-w-2xl">
          <span className="eyebrow">تواصل معنا على مدار 24/7</span>
          <h2 className="mt-6 font-display font-extrabold text-5xl leading-tight text-ivory md:text-6xl lg:text-7xl">
            هل تحتاج إلى استشارة
            <span className="block font-display-light text-gold">
              من محامين خبراء؟
            </span>
          </h2>
          <p className="mt-8 text-lg leading-loose text-ivory-muted">
            احجز موعدك اليوم وتحدّث مباشرة مع فريقنا القانوني المتخصص.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/book-consultation" className="btn-gold btn-gold-hover">
              احجز استشارة <ArrowUpLeft size={16} />
            </Link>
            <PhoneRipple />
          </div>
        </div>
      </div>
    </section>
  );
}
