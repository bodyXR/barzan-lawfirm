import Link from "next/link";
import { MapPin, Mail, FileText, Clock } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "من نحن" },
  { href: "/services", label: "خدماتنا" },
  { href: "/blog", label: "المدونة" },
  { href: "/chairmans-message", label: "كلمة رئيس المكتب" },
  { href: "/contact", label: "تواصل معنا" },
];

const SOCIAL = [
  { label: "Facebook", letter: "F", href: "#" },
  { label: "X", letter: "X", href: "#" },
  { label: "Instagram", letter: "I", href: "#" },
  { label: "TikTok", letter: "T", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-ink pt-24 pb-10 border-t border-gold/20">
      <div className="container-luxe">
        <div className="grid gap-14 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center">
              <img
                src="/logo.jpg"
                alt="برزان للمحاماة"
                width={120}
                height={48}
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="mt-6 max-w-md text-sm leading-loose text-muted-foreground">
              مكتب برزان للمحاماة والاستشارات القانونية والتحكيم — خدمات قانونية
              متخصصة للبنوك والمؤسسات المالية والشركات الكبرى في قطر.
            </p>
            {/* <div className="mt-8 flex gap-3">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center border border-border text-ivory-muted transition-colors hover:border-gold hover:text-gold"
                >
                  <span className="text-[0.65rem] uppercase tracking-widest">
                    {s.letter}
                  </span>
                </a>
              ))}
            </div> */}
          </div>

          {/* Navigation */}
          <div>
            <div className="flex flex-col">
              <span className="eyebrow">روابط سريعة</span>
              <span className="gold-rule mt-3 mb-5" />
            </div>
            <ul className="space-y-3 text-sm text-ivory-muted">
              {NAV_LINKS.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="hover:text-gold transition-colors"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="flex flex-col">
              <span className="eyebrow">تواصل معنا</span>
              <span className="gold-rule mt-3 mb-5" />
            </div>
            <ul className="space-y-4 text-sm text-ivory-muted">
              <li className="flex gap-3">
                <MapPin size={16} className="mt-0.5 text-gold shrink-0" />
                <span>
                  مبنى لي بوليفار، الطابق الرابع، مكتب 11، السدّ، الدوحة، قطر
                </span>
              </li>
              <li className="flex gap-3">
                <Mail size={16} className="mt-0.5 text-gold shrink-0" />
                <a
                  href="mailto:info@barzanlawfirm.com"
                  className="hover:text-gold"
                  dir="ltr"
                >
                  info@barzanlawfirm.com
                </a>
              </li>
              <li className="flex gap-3">
                <FileText size={16} className="mt-0.5 text-gold shrink-0" />
                <span>ص.ب. 10923</span>
              </li>
              <li className="flex gap-3">
                <Clock size={16} className="mt-0.5 text-gold shrink-0" />
                <span>الأحد – الخميس · 8:00 صباحاً – 5:00 مساءً</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between gap-4 text-xs text-muted-foreground">
          <p>© 2026 مكتب برزان للمحاماة. جميع الحقوق محفوظة.</p>
          <p className="tracking-[0.2em]">الدوحة · قطر</p>
        </div>
      </div>
    </footer>
  );
}
