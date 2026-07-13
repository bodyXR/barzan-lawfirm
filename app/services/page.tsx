import type { Metadata } from "next";
import Link from "next/link";
import {
  Gavel,
  Scale,
  Building2,
  FileText,
  BookOpen,
  Home as HomeIcon,
  Shield,
  Lightbulb,
  ArrowUpLeft,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ClosingCTA from "../components/ClosingCTA";
import PageHero from "../components/PageHero";
import FadeUp from "../components/FadeUp";

export const metadata: Metadata = {
  title: "خدماتنا",
  description:
    "الخدمات القانونية المتخصصة لمكتب برزان — مجالات قانونية شاملة تغطي احتياجات المؤسسات والشركات في قطر.",
};

const SERVICE_CATEGORIES = [
  {
    icon: Gavel,
    title: "التقاضي والترافع",
    subtitle: "Litigation & Advocacy",
    services: [
      "القضايا المدنية",
      "القضايا التجارية",
      "القضايا الجنائية",
      "القضايا الإدارية",
    ],
  },
  {
    icon: Scale,
    title: "التحكيم وتسوية النزاعات",
    subtitle: "Arbitration & Dispute Resolution",
    services: ["التحكيم التجاري", "الوساطة", "التسويات القانونية"],
  },
  {
    icon: Building2,
    title: "الشركات والأعمال",
    subtitle: "Corporate & Business",
    services: ["تأسيس الشركات", "إعادة الهيكلة", "الحوكمة"],
  },
  {
    icon: FileText,
    title: "العقود والاتفاقيات",
    subtitle: "Contracts & Agreements",
    services: ["صياغة العقود", "مراجعة العقود", "إدارة المخاطر التعاقدية"],
  },
  {
    icon: BookOpen,
    title: "الاستشارات القانونية",
    subtitle: "Legal Consultancy",
    services: ["الاستشارات المؤسسية", "الاستشارات التجارية", "الرأي القانوني"],
  },
  {
    icon: HomeIcon,
    title: "العقارات والإنشاءات",
    subtitle: "Real Estate & Construction",
    services: [
      "الرأي القانوني",
      "النزاعات العقارية",
      "عقود المقاولات",
      "التطوير العقاري",
    ],
  },
  {
    icon: Shield,
    title: "الجرائم الإلكترونية والأمن السيبراني",
    subtitle: "Cybercrime & Cybersecurity",
    services: ["الجرائم الإلكترونية", "حماية البيانات", "الامتثال الرقمي"],
  },
  {
    icon: Lightbulb,
    title: "الملكية الفكرية والعلامات التجارية",
    subtitle: "Intellectual Property & Trademarks",
    services: [
      "تسجيل العلامات التجارية",
      "حقوق الملكية الفكرية",
      "حماية الحقوق التجارية",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />

      <main>
        <PageHero
          eyebrow="الخدمات"
          title={
            <>
              الخدمات{" "}
              <span className="font-display-light text-gold block">
                القانونية
              </span>
            </>
          }
          description="مجالات قانونية متخصصة تغطي احتياجات المؤسسات والشركات في قطر والمنطقة."
          backdrop="الخدمات"
        />

        {/* CATEGORIES */}
        <section className="py-16 bg-background">
          <div className="container-luxe space-y-16">
            {SERVICE_CATEGORIES.map(
              ({ icon: Icon, title, subtitle, services }) => (
                <div key={title}>
                  {/* Category header */}
                  <div className="flex items-center gap-5 mb-6 pb-5 border-b border-border">
                    <Icon
                      strokeWidth={1}
                      className="h-8 w-8 text-gold shrink-0"
                    />
                    <div className="flex flex-col gap-2 items-start">
                      <FadeUp>
                        <h2 className="font-display font-bold text-2xl text-ivory">
                          {title}
                        </h2>
                      </FadeUp>
                      <span className="gold-rule " />
                      <span className="text-[0.65rem] tracking-[0.15em] text-muted-foreground">
                        {subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Sub-service cards */}
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {services.map((service) => (
                      <Link
                        key={service}
                        href="/book-consultation"
                        className="group flex items-center justify-between bg-card border border-border px-5 py-4 transition-all duration-300 hover:border-gold/50 hover:bg-card/80"
                      >
                        <span className="text-sm text-ivory-muted group-hover:text-ivory transition-colors">
                          {service}
                        </span>
                        <span className="flex items-center gap-1.5 text-[0.65rem] tracking-[0.12em] text-gold opacity-0 translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 shrink-0 mr-3">
                          اطلب <ArrowUpLeft size={11} />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              ),
            )}
          </div>
        </section>

        <ClosingCTA />
      </main>

      <Footer />
    </div>
  );
}
