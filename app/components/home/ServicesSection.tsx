import Link from "next/link";
import {
  Gavel,
  Scale,
  Building2,
  FileText,
  BookOpen,
  Home as HomeIcon,
  ArrowUpLeft,
} from "lucide-react";
import RippleButton from "../RippleButton";
import FadeUp from "../FadeUp";

const SERVICES = [
  {
    icon: Gavel,
    title: "التقاضي والترافع",
    body: "تمثيل شامل أمام مختلف المحاكم والجهات القضائية — قضايا مدنية وتجارية وجنائية وإدارية — باستراتيجيات دقيقة ومدروسة.",
  },
  {
    icon: Scale,
    title: "التحكيم وتسوية النزاعات",
    body: "حلول بديلة فعّالة للنزاعات التجارية والمدنية، بخبرة في التحكيم التجاري والوساطة والتسويات القانونية.",
  },
  {
    icon: Building2,
    title: "الشركات والأعمال",
    body: "تأسيس الشركات وإعادة الهيكلة والحوكمة — دعم مؤسسي متكامل للامتثال التنظيمي وبيئة الأعمال.",
  },
  {
    icon: FileText,
    title: "العقود والاتفاقيات",
    body: "صياغة ومراجعة العقود التجارية وإدارة المخاطر التعاقدية — شروط دقيقة تحفظ التوازن وتحدّ من المخاطر.",
  },
  {
    icon: BookOpen,
    title: "الاستشارات القانونية",
    body: "استشارات مؤسسية وتجارية وآراء قانونية متخصصة تُمكّن المؤسسات من اتخاذ قرارات واعية وآمنة.",
  },
  {
    icon: HomeIcon,
    title: "العقارات والإنشاءات",
    body: "آراء قانونية، نزاعات عقارية، عقود مقاولات، وتطوير عقاري — حماية الحقوق في كل مرحلة.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-28 md:py-40 bg-background">
      <div className="container-luxe">
        <FadeUp>
          <div className="max-w-2xl">
            <div className="flex items-center gap-4">
              <span className="gold-rule" />
              <span className="eyebrow">خدماتنا القانونية</span>
            </div>
            <h2 className="mt-6 font-display font-extrabold text-5xl leading-tight text-ivory md:text-6xl">
              ستّة محاور
              <span className="font-display-light text-gold"> للممارسة.</span>
            </h2>
            <p className="mt-6 text-ivory-muted leading-loose md:text-lg">
              استشارات شاملة في المجالات الأكثر أهمية للمؤسسات الحديثة العاملة
              في قطر والمنطقة.
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={150}>
          <div className="mt-20 border border-border overflow-hidden grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {SERVICES.map(({ icon: Icon, title, body }) => (
              <article
                key={title}
                className="group bg-background p-8 md:p-10 transition-colors duration-300 hover:bg-card flex flex-col"
              >
                <Icon strokeWidth={1} className="h-10 w-10 text-gold" />
                <h3 className="mt-7 font-display font-bold text-2xl text-ivory">
                  {title}
                </h3>
                <div className="mt-4 w-12 h-px bg-linear-to-r from-transparent via-gold to-transparent" />
                <p className="mt-5 text-sm leading-loose text-muted-foreground flex-1">
                  {body}
                </p>
                <Link
                  href="/services"
                  className="mt-6 inline-flex items-center gap-2 text-xs tracking-[0.15em] text-gold
                    lg:opacity-0 lg:translate-x-2 lg:transition-all lg:duration-500
                    lg:group-hover:opacity-100 lg:group-hover:translate-x-0"
                >
                  اعرف المزيد <ArrowUpLeft size={14} />
                </Link>
              </article>
            ))}
          </div>
        </FadeUp>

        <FadeUp delay={250}>
          <div className="mt-12 text-center">
            <RippleButton href="/services">
              عرض جميع الخدمات (8 مجالات)
            </RippleButton>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
