import { Lock, Users, Zap, Lightbulb } from "lucide-react";
import FadeUp from "../FadeUp";

const TRUST = [
  {
    icon: Lock,
    title: "السرّية والخصوصية",
    body: "معلومات العميل محميّة بأعلى معايير التكتّم والحفاظ على الخصوصية.",
  },
  {
    icon: Users,
    title: "فريق متخصّص",
    body: "محامون ومستشارون ذوو خبرة في مختلف التخصّصات ذات الصلة.",
  },
  {
    icon: Zap,
    title: "استجابة سريعة",
    body: "التزام بتقديم حلول قانونية دقيقة وسريعة حين تشتدّ الحاجة.",
  },
  {
    icon: Lightbulb,
    title: "حلول مبتكرة",
    body: "استراتيجية قانونية مصمّمة خصيصاً لكل تكليف.",
  },
];

export default function TrustSection() {
  return (
    <section className="py-28 md:py-40 bg-noise">
      <div className="container-luxe grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-24 items-start">
        <FadeUp>
          <div>
            <div className="flex items-center gap-4">
              <span className="gold-rule" />
              <span className="eyebrow">لماذا يثق بنا العملاء</span>
            </div>
            <h2 className="mt-6 font-display font-extrabold text-5xl leading-tight text-ivory md:text-6xl">
              تكتّم.
              <span className="block font-display-light text-gold">
                دقّة. سرعة.
              </span>
            </h2>
            <p className="mt-8 text-ivory-muted leading-loose md:text-lg">
              نخدم مؤسسات تكون فيها المخاطر عالية. كل تكليف يُعالَج بالسرّية
              والصرامة والاستجابة التي يستحقّها.
            </p>
          </div>
        </FadeUp>

        <div className="grid gap-8 sm:grid-cols-2">
          {TRUST.map(({ icon: Icon, title, body }, i) => (
            <FadeUp key={title} delay={i * 80}>
              <div className="group glass-card p-8 transition-all duration-300 hover:border-gold/40 hover:bg-card/80 cursor-default">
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
