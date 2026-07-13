import RippleButton from "../RippleButton";
import FadeUp from "../FadeUp";

export default function AboutSnippet() {
  return (
    <section id="about" className="bg-noise overflow-hidden">
      {/* ── Mobile: cinematic image banner ── */}
      <div className="relative h-64 sm:h-80 lg:hidden">
        <img
          src="/about-office.jpg"
          alt="مكتب حديث يطلّ على أفق الدوحة"
          loading="lazy"
          width={1600}
          height={1200}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-[oklch(0.14_0.025_260)]" />
        <div className="absolute inset-0 bg-linear-to-bl from-[oklch(0.78_0.13_82/0.12)] to-transparent" />
      </div>

      {/* ── Content ── */}
      <div className="container-luxe grid gap-16 lg:grid-cols-2 lg:gap-24 items-center py-16 md:py-28 lg:py-40">
        <FadeUp>
          <div>
            <div className="flex items-center gap-4">
              <span className="gold-rule" />
              <span className="eyebrow">من نحن</span>
            </div>
            <h2 className="mt-6 font-display font-extrabold text-5xl leading-tight text-ivory md:text-6xl">
              مكتب قطري بُنيت
              <span className="block font-display-light text-gold">
                على الاستشارات المؤسسية.
              </span>
            </h2>
            <p className="mt-8 text-base leading-loose text-ivory-muted md:text-lg">
              مكتب برزان للمحاماة والاستشارات القانونية مكتب قطري متخصّص يقدّم
              خدمات قانونية واستشارية وفق أعلى المعايير المهنية — بتركيز خاص على
              احتياجات البنوك والمؤسسات المالية والشركات الكبرى.
            </p>
            <p className="mt-6 text-base leading-loose text-ivory-muted md:text-lg">
              نُقدّم حلولاً قانونية متكاملة تدعم الامتثال والحوكمة وإدارة
              المخاطر وحماية المصالح التجارية والاستثمارية لعملائنا.
            </p>
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-10">
              {[
                { n: "210+", label: "عميل سعيد" },
                { n: "190+", label: "قضية متداولة" },
                { n: "15+", label: "سنة خبرة" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-display text-3xl text-gold">{s.n}</div>
                  <div className="eyebrow mt-1">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <RippleButton href="/about">تعرّف على المكتب</RippleButton>
            </div>
          </div>
        </FadeUp>

        {/* ── Desktop: side image ── */}
        <FadeUp delay={150} className="hidden lg:block">
          <div className="relative">
            <div className="absolute -inset-4 border border-gold/30" />
            <img
              src="/about-office.jpg"
              alt="مكتب حديث يطلّ على أفق الدوحة"
              loading="lazy"
              width={1600}
              height={1200}
              className="relative w-full h-[520px] object-cover object-center"
            />
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
