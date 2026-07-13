import type { Metadata } from "next";
import { MapPin, Mail, FileText, Clock } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";
import PageHero from "../components/PageHero";

export const metadata: Metadata = {
  title: "تواصل معنا",
  description:
    "تواصل مع مكتب برزان للمحاماة — للاستفسارات القانونية وطلبات الاستشارة.",
};

const SOCIAL = [
  { label: "Facebook", letter: "F", href: "#" },
  { label: "X (Twitter)", letter: "X", href: "#" },
  { label: "LinkedIn", letter: "in", href: "#" },
  { label: "Instagram", letter: "I", href: "#" },
];

export default function ContactPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />

      <main>
        <PageHero
          eyebrow="للاستفسار والتواصل"
          title={
            <>
              تواصل{" "}
              <span className="font-display-light text-gold block">معنا</span>
            </>
          }
          description="فريقنا جاهز للإجابة على استفساراتكم. تواصلوا معنا عبر النموذج أو من خلال معلومات الاتصال أدناه."
          backdrop="تواصل"
        />

        {/* CONTACT CONTENT */}
        <section className="py-16 bg-background">
          <div className="container-luxe grid gap-16 lg:grid-cols-[1fr_1.5fr] lg:gap-24 items-start">
            {/* Contact Info */}
            <div>
              <div className="flex flex-col">
                <span className="eyebrow">معلومات التواصل</span>
                <span className="gold-rule mt-3 mb-8" />
              </div>

              <ul className="space-y-6 text-sm text-ivory-muted">
                <li className="flex gap-4">
                  <MapPin size={18} className="mt-0.5 text-gold shrink-0" />
                  <div>
                    <p className="font-bold text-ivory mb-1">العنوان</p>
                    <p>
                      مبنى لي بوليفار، الطابق الرابع، مكتب 11
                      <br />
                      السدّ، الدوحة، قطر
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Mail size={18} className="mt-0.5 text-gold shrink-0" />
                  <div>
                    <p className="font-bold text-ivory mb-1">
                      البريد الإلكتروني
                    </p>
                    <a
                      href="mailto:info@barzanlawfirm.com"
                      className="hover:text-gold transition-colors"
                      dir="ltr"
                    >
                      info@barzanlawfirm.com
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <FileText size={18} className="mt-0.5 text-gold shrink-0" />
                  <div>
                    <p className="font-bold text-ivory mb-1">صندوق البريد</p>
                    <p>ص.ب. 10923</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Clock size={18} className="mt-0.5 text-gold shrink-0" />
                  <div>
                    <p className="font-bold text-ivory mb-1">ساعات العمل</p>
                    <p>الأحد – الخميس</p>
                    <p>8:00 صباحاً – 5:00 مساءً</p>
                  </div>
                </li>
              </ul>

              {/* <div className="mt-12">
                <div className="flex flex-col">
                  <span className="eyebrow">تابعنا</span>
                  <span className="gold-rule mt-3 mb-6" />
                </div>
                <div className="flex gap-3">
                  {SOCIAL.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      className="grid h-10 w-10 place-items-center border border-border text-ivory-muted transition-colors hover:border-gold hover:text-gold text-[0.65rem] uppercase tracking-widest"
                    >
                      {s.letter}
                    </a>
                  ))}
                </div>
              </div> */}
            </div>

            {/* Contact Form */}
            <ContactForm />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
