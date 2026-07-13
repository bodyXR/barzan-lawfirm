import RippleButton from "../RippleButton";
import FadeUp from "../FadeUp";

const CARDS = [
  {
    label: "الرؤية",
    text: "أن يصبح مكتب برزان للمحاماة أحد المكاتب الرائدة في تقديم الخدمات القانونية المؤسسية الحديثة، القائمة على التميّز المهني والموثوقية والابتكار القانوني — بما يواكب المستجدّات التشريعية والتحوّل الرقمي ومتطلّبات بيئة الأعمال المعاصرة.",
  },
  {
    label: "الرسالة",
    text: "تقديم خدمات قانونية واستشارية متخصّصة وفق أعلى المعايير المهنية والأخلاقية، من خلال نهج مؤسسي حديث يقوم على الجودة والسرّية والاحترافية — لحماية مصالح العملاء وتعزيز الثقة ضمن إطار قانوني متطوّر.",
  },
];

export default function VisionMission() {
  return (
    <section id="vision" className="py-28 md:py-40 bg-noise">
      <div className="container-luxe">
        <FadeUp>
          <div className="max-w-3xl">
            <div className="flex items-center gap-4">
              <span className="gold-rule" />
              <span className="eyebrow">الرؤية والرسالة</span>
            </div>
            <h2 className="mt-6 font-display font-extrabold text-5xl leading-tight text-ivory md:text-6xl">
              من أين ننطلق،
              <span className="font-display-light text-gold">
                {" "}
                وإلى أين نمضي.
              </span>
            </h2>
          </div>
        </FadeUp>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {CARDS.map((v, i) => (
            <FadeUp key={v.label} delay={i * 120}>
              <div className="glass-card p-10 md:p-12 h-full">
                <div className="flex flex-col">
                  <span className="eyebrow">{v.label}</span>
                  <span className="gold-rule mt-4 mb-6" />
                </div>
                <p className="text-base leading-loose text-ivory-muted md:text-lg">
                  {v.text}
                </p>
                <RippleButton href="/about" className="mt-8">
                  تعرّف على المكتب
                </RippleButton>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
