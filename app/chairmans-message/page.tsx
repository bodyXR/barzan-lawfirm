import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ClosingCTA from "../components/ClosingCTA";
import StatsBand from "../components/StatsBand";
import PageHero from "../components/PageHero";
import RippleButton from "../components/RippleButton";
import Image from "next/image";
import FadeUp from "../components/FadeUp";

export const metadata: Metadata = {
  title: "كلمة رئيس المكتب",
  description:
    "كلمة المحامي فهد بن يوسف الهيدوس، رئيس مكتب برزان للمحاماة والاستشارات القانونية والتحكيم.",
};

const CHAIRMAN_STATS = [
  { target: 210, suffix: "+", label: "عملاء سعداء" },
  { target: 190, suffix: "+", label: "قضايا متداولة" },
  { target: 6, suffix: "", label: "جوائز وانجازات" },
  { target: 300, suffix: "+", label: "قضايا منتهية" },
];

const PARTNER_LOGOS = [
  "بنك قطر الوطني",
  "الدوحة القابضة",
  "مجموعة الريان",
  "مشيرب العقارية",
  "Ooredoo",
  "بروة العقارية",
];

export default function ChairmanMessagePage() {
  return (
    <div className="bg-background text-foreground">
      <Header />

      <main>
        <PageHero
          eyebrow="رئيس المكتب"
          title={
            <>
              كلمة رئيس{" "}
              <span className="font-display-light text-gold block">المكتب</span>
            </>
          }
          backdrop="الكلمة"
        />

        {/* LETTER SECTION */}
        <section className="py-16 bg-background">
          <div className="container-luxe">
            <div className="grid gap-16 md:grid-cols-[1fr_2fr] lg:gap-24 items-start">
              {/* Chairman portrait placeholder */}
              <div className="relative lg:sticky lg:top-32">
                <div className="absolute -inset-3 border border-gold/20" />
                <div className="relative bg-navy-deep sm:w-100 aspect-[3/4] flex flex-col items-center justify-end p-8">
                  <Image
                    src={"/boss.jpg"}
                    alt="boss photo"
                    width={300}
                    height={400}
                  />
                  <div className="relative text-center">
                    <span className="gold-rule" />
                    <p className="mt-4 font-display font-bold text-xl text-ivory">
                      فهد بن يوسف الهيدوس
                    </p>
                    <p className="eyebrow mt-2">رئيس المكتب</p>
                  </div>
                </div>
              </div>

              {/* Letter content */}
              <FadeUp>
                <div className="space-y-8">
                  <p className="text-base leading-loose text-ivory-muted md:text-lg">
                    نؤمن في مكتب برزان للمحاماة والاستشارات القانونية والتحكيم
                    بأن العمل القانوني لا يقتصر على تقديم الرأي أو مباشرة
                    الإجراءات القضائية فحسب، بل يقوم على بناء الثقة، وفهم
                    احتياجات العملاء، وتقديم حلول قانونية عملية تحفظ الحقوق
                    وتدعم المصالح وفق أعلى درجات المهنية والالتزام.
                  </p>

                  <p className="text-base leading-loose text-ivory-muted md:text-lg">
                    وقد جاء تأسيس المكتب انطلاقاً من رؤية تسعى إلى تقديم نموذج
                    قانوني مؤسسي حديث يجمع بين الخبرة القانونية المتخصصة،
                    والاحتراف في الأداء، والقدرة على مواكبة التطورات التشريعية
                    ومتطلبات بيئة الأعمال المعاصرة، بما يحقق قيمة حقيقية للعملاء
                    ويعزز جودة الخدمات القانونية المقدمة لهم.
                  </p>

                  <div className="pt-8">
                    <div className="flex flex-col">
                      <span className="eyebrow">
                        التزامنا المهني ورؤيتنا المستقبلية
                      </span>
                      <span className="gold-rule mt-3 mb-6" />
                    </div>

                    <p className="text-base leading-loose text-ivory-muted md:text-lg">
                      نحرص في جميع أعمالنا على الالتزام بالدقة، والسرية،
                      والنزاهة المهنية، مع تبني نهج عملي قائم على الدراسة
                      المتأنية، وسرعة الاستجابة، وتقديم الحلول القانونية
                      المناسبة لكل حالة وفق طبيعتها وظروفها الخاصة.
                    </p>

                    <p className="mt-6 text-base leading-loose text-ivory-muted md:text-lg">
                      كما نؤمن بأهمية التطوير المستمر ومواكبة التحول الرقمي في
                      القطاع القانوني بما يسهم في رفع كفاءة العمل وتحسين تجربة
                      العملاء.
                    </p>

                    <p className="mt-6 text-base leading-loose text-ivory-muted md:text-lg">
                      إن ثقة عملائنا تمثل مسؤولية كبيرة نعتز بها، ونسعى دائماً
                      إلى المحافظة عليها من خلال تقديم خدمات قانونية واستشارية
                      ترتكز على الجودة والاحترافية والمصداقية.
                    </p>
                  </div>

                  {/* Signature */}
                  <div className="pt-6">
                    <span className="gold-rule" />
                    <p className="mt-4 font-display font-bold text-xl text-ivory">
                      فهد بن يوسف الهيدوس
                    </p>
                    <p className="eyebrow mt-1">رئيس مجلس الإدارة</p>
                  </div>

                  <div className="pt-4">
                    <RippleButton href="/about">
                      تعرّف على المكتب <ArrowUpLeft size={14} />
                    </RippleButton>
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="py-16 bg-noise">
          <div className="container-luxe">
            <StatsBand items={CHAIRMAN_STATS} />
          </div>
        </section>

        {/* PARTNER LOGOS */}
        <section className="py-20 bg-background border-y border-border">
          <div className="container-luxe">
            <p className="text-center eyebrow mb-10">شركاؤنا وعملاؤنا</p>
            <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6 items-center">
              {PARTNER_LOGOS.map((logo) => (
                <div
                  key={logo}
                  className="h-16 border border-border/50 flex items-center justify-center text-xs text-muted-foreground tracking-widest hover:border-gold/40 transition-colors"
                >
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </section>

        <ClosingCTA />
      </main>

      <Footer />
    </div>
  );
}
