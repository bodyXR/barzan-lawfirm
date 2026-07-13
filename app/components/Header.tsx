"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import RippleButton from "./RippleButton";

const NAV = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "من نحن" },
  { href: "/services", label: "خدماتنا" },
  { href: "/blog", label: "المدونة" },
  { href: "/legal-leadership", label: "الريادة القانونية" },
  { href: "/chairmans-message", label: "كلمة رئيس المكتب" },
  { href: "/contact", label: "تواصل معنا" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ink/85 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container-luxe flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center">
          <img
            src="/logo.jpg"
            alt="برزان للمحاماة"
            width={120}
            height={48}
            className="h-16 w-auto object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-8 xl:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="group relative text-xs tracking-[0.1em] text-ivory-muted transition-colors hover:text-gold"
            >
              {n.label}
              <span className="absolute -bottom-1 left-1/2 h-px w-0 -translate-x-1/2 bg-linear-to-r from-transparent via-gold to-transparent transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="hidden xl:block">
          <RippleButton href="/book-consultation">
            احصل على استشارة
          </RippleButton>
        </div>

        <button
          className="xl:hidden text-ivory p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="القائمة"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="xl:hidden border-t border-border bg-ink/95 backdrop-blur">
          <div className="container-luxe flex flex-col gap-4 py-6">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="text-sm tracking-[0.1em] text-ivory-muted hover:text-gold"
              >
                {n.label}
              </Link>
            ))}
            <RippleButton
              href="/book-consultation"
              onClick={() => setOpen(false)}
            >
              احصل على استشارة
            </RippleButton>
          </div>
        </div>
      )}
    </header>
  );
}
