import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";
import RippleButton from "../RippleButton";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <img
        src="/hero-gavel.jpg"
        alt="مطرقة قاضٍ بلمسات ذهبية على رخام داكن"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover animate-hero-img"
      />
      <div className="absolute inset-0 bg-linear-to-l from-ink via-ink/55 to-ink/30" />
      {/* <div className="absolute inset-0 bg-linear-to-t from-ink via-transparent to-ink/40" /> */}

      <div className="container-luxe relative flex min-h-screen flex-col justify-center pt-28 pb-20">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div
            className="flex items-center gap-4 animate-fade-up"
            style={{ animationDelay: "100ms" }}
          >
            <span className="gold-rule" />
            <span className="eyebrow">تأسست في 2026 · الدوحة، قطر</span>
          </div>

          {/* Heading */}
          <h1
            className="mt-8 font-display font-extrabold text-6xl leading-[1.15] text-ivory md:text-7xl lg:text-[5.5rem] animate-fade-up"
            style={{ animationDelay: "250ms" }}
          >
            برزان
            <span className="block font-display-light text-gold">للمحاماة</span>
          </h1>

          {/* Body */}
          <p
            className="mt-8 max-w-xl text-lg leading-loose text-ivory-muted md:text-xl animate-fade-up"
            style={{ animationDelay: "400ms" }}
          >
            تميّز قانوني برؤية مؤسسية حديثة — استشارات للبنوك والمؤسسات المالية
            والشركات الكبرى في دولة قطر.
          </p>

          {/* CTAs */}
          <div
            className="mt-12 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 animate-fade-up"
            style={{ animationDelay: "550ms" }}
          >
            <Link href="/book-consultation" className="btn-gold justify-center">
              احجز استشارة
              <ArrowUpLeft size={16} />
            </Link>
            <RippleButton href="/services" className="justify-center">
              تعرّف على خدماتنا
            </RippleButton>
          </div>

          {/* Trust badge */}
          <div
            className="mt-14 flex items-center gap-4 animate-fade-up"
            style={{ animationDelay: "700ms" }}
          >
            <span className="gold-rule" />
            <span className="text-xs tracking-[0.12em] text-muted-foreground">
              +15 سنة خبرة · +190 قضية · +210 عميل
            </span>
          </div>
        </div>
      </div>

      {/* Scroll indicator — hidden on mobile */}
      <div
        className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 animate-fade-up"
        style={{ animationDelay: "900ms" }}
      >
        <span className="text-[0.65rem] tracking-[0.3em] text-ivory-muted">
          مرّر للأسفل
        </span>
        <span className="h-10 w-px bg-linear-to-b from-gold to-transparent" />
      </div>
    </section>
  );
}
