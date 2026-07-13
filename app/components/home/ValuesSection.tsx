import {
  BadgeCheck,
  Handshake,
  ShieldCheck,
  Lock,
  Sparkles,
} from "lucide-react";
import FadeUp from "../FadeUp";

const VALUES = [
  {
    icon: BadgeCheck,
    title: "المهنية",
    body: "خدمات قانونية عالية الجودة تتماشى مع أفضل المعايير المهنية والممارسات الحديثة.",
  },
  {
    icon: Handshake,
    title: "النزاهة والشفافية",
    body: "الوضوح والمصداقية في كل تعامل — أساس العلاقات المستدامة.",
  },
  {
    icon: ShieldCheck,
    title: "الالتزام",
    body: "مصلحة العميل أولاً. نسعى إلى نتائج دقيقة وفاعلة.",
  },
  {
    icon: Lock,
    title: "السرّية",
    body: "حماية معلومات العميل هي حجر الأساس للثقة والمسؤولية المهنية.",
  },
  {
    icon: Sparkles,
    title: "الابتكار",
    body: "تطوّر مستمر يواكب المستجدات القانونية والتقنية.",
  },
];

export default function ValuesSection() {
  return (
    <section id="values" className="py-28 md:py-40 bg-background">
      <div className="container-luxe">
        <FadeUp>
          <div className="max-w-2xl">
            <div className="flex items-center gap-4">
              <span className="gold-rule" />
              <span className="eyebrow">قيمنا</span>
            </div>
            <h2 className="mt-6 font-display font-extrabold text-5xl leading-tight text-ivory md:text-6xl">
              مبادئ
              <span className="font-display-light text-gold">
                {" "}
                توجّه عملنا.
              </span>
            </h2>
          </div>
        </FadeUp>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {VALUES.map(({ icon: Icon, title, body }, i) => (
            <FadeUp key={title} delay={i * 80}>
              <div className="group border-t border-gold/40 pt-8 transition-all duration-300 hover:border-gold cursor-default">
                <Icon
                  strokeWidth={1}
                  className="h-8 w-8 text-gold transition-transform duration-300 group-hover:scale-110"
                />
                <h3 className="mt-6 font-display font-bold text-xl text-ivory">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-loose text-muted-foreground transition-colors duration-300 group-hover:text-ivory-muted">
                  {body}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
