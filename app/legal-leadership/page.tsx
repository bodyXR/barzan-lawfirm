import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ClosingCTA from "../components/ClosingCTA";
import PageHero from "../components/PageHero";
import RippleButton from "../components/RippleButton";
import FadeUp from "../components/FadeUp";

export const metadata: Metadata = {
  title: "الريادة القانونية",
  description:
    "في مكتب برزان نؤمن بأن العمل القانوني الحديث يقوم على بناء شراكة قانونية موثوقة ترتكز على الاحتراف والدقة والالتزام.",
};

export default function LegalLeadershipPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />

      <main>
        <PageHero
          eyebrow="الريادة القانونية"
          title={
            <>
              الريادة القانونية
              <span className="font-display-light text-gold block">
                بثقة واحتراف
              </span>
            </>
          }
          backdrop="الريادة"
        />

        {/* MANIFESTO BODY */}
        <section className="py-24">
          <div className="container-luxe">
            <div className="max-w-3xl space-y-8">
              <p className="text-lg leading-loose text-ivory-muted md:text-xl">
                في مكتب برزان للمحاماة والاستشارات القانونية والتحكيم، نؤمن بأن
                العمل القانوني الحديث لا يقتصر على تقديم الاستشارات أو الترافع
                فحسب، بل يقوم على بناء شراكة قانونية موثوقة ترتكز على الاحتراف،
                والدقة، والالتزام بأعلى المعايير المهنية والأخلاقية.
              </p>
              <p className="text-lg leading-loose text-ivory-muted md:text-xl">
                نقدم لعملائنا حلولاً قانونية متكاملة برؤية مؤسسية حديثة تجمع بين
                الخبرة القانونية المتخصصة، والفهم العميق للأنظمة والتشريعات،
                والقدرة على مواكبة التطورات القانونية والاقتصادية المتسارعة، بما
                يضمن حماية المصالح وتحقيق أفضل النتائج بكفاءة وموثوقية.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 pt-4">
                <Link
                  href="/book-consultation"
                  className="btn-gold justify-center"
                >
                  احصل على استشارة <ArrowUpLeft size={16} />
                </Link>
                <RippleButton href="/about" className="justify-center">
                  تعرّف على المكتب
                </RippleButton>
              </div>
            </div>
          </div>
        </section>

        {/* PILLARS */}
        <section className="py-24 bg-background bg-noise">
          <div className="container-luxe">
            <div className="flex items-center gap-4">
              <span className="gold-rule" />
              <span className="eyebrow">ركائز الريادة</span>
            </div>
            <FadeUp>
              <div className="mt-12 grid gap-px bg-border border border-border md:grid-cols-3">
                {[
                  {
                    n: "01",
                    title: "الاحتراف",
                    body: "كل تكليف يُعالَج بمعايير المهنية القانونية الأعلى — دراسة متأنية، استراتيجية مدروسة، تنفيذ دقيق.",
                  },
                  {
                    n: "02",
                    title: "الدقة",
                    body: "تفاصيل القانون تصنع الفارق. نبني كل موقف قانوني على أساس تحليل معمّق للنصوص والتشريعات والسوابق.",
                  },
                  {
                    n: "03",
                    title: "الالتزام",
                    body: "ثقة عملائنا تمثّل مسؤولية كبيرة نعتز بها، ونسعى دائماً إلى المحافظة عليها من خلال الجودة والاحترافية.",
                  },
                ].map((p) => (
                  <div key={p.n} className="bg-background p-10 md:p-12">
                    <span className="font-display text-5xl text-gold/30">
                      {p.n}
                    </span>
                    <h2 className="mt-6 font-display font-bold text-2xl text-ivory">
                      {p.title}
                    </h2>
                    <span className="gold-rule mt-4" />
                    <p className="mt-5 text-sm leading-loose text-muted-foreground">
                      {p.body}
                    </p>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </section>

        <ClosingCTA />
      </main>

      <Footer />
    </div>
  );
}
