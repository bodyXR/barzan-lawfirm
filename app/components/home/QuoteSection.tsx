import FadeUp from "../FadeUp";

export default function QuoteSection() {
  return (
    <section className="relative py-28 md:py-40 bg-noise overflow-hidden">
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
        <div className="container-luxe h-full flex items-center">
          <span className="font-display text-[24rem] leading-none text-gold">
            "
          </span>
        </div>
      </div>
      <div className="container-luxe relative">
        <FadeUp>
          <div className="mx-auto max-w-4xl text-center">
            <span className="eyebrow">رؤية قانونية حديثة</span>
            <blockquote className="mt-8 font-display font-bold text-3xl leading-normal text-ivory md:text-5xl">
              رؤية قانونية حديثة تجمع بين
              <span className="font-display-light text-gold">
                {" "}
                التميّز المهني{" "}
              </span>
              والحوكمة المؤسسية والابتكار القانوني — تواكب المستجدّات التشريعية
              والتحوّل الرقمي وترتقي بجودة الخدمات القانونية.
            </blockquote>
            <div className="mt-10 flex justify-center">
              <span className="gold-rule" />
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
