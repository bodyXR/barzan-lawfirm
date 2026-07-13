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
  title: "من نحن",
  description:
    "تعرّف على مكتب برزان للمحاماة — شريك النمو القانوني للبنوك والمؤسسات المالية والشركات الكبرى في قطر.",
};

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />

      <main>
        <PageHero
          eyebrow="من نحن"
          title={
            <>
              شريك النمو{" "}
              <span className="font-display-light text-gold block">
                القانوني
              </span>
            </>
          }
          description="مكتب برزان للمحاماة والاستشارات القانونية مكتب قانوني قطري يقدم خدمات قانونية واستشارية متخصصة وفق أعلى معايير المهنية والاحتراف، مع التركيز على تلبية احتياجات البنوك والمؤسسات المالية والشركات الكبرى."
          cta={{ label: "استشارة مجانية", href: "/book-consultation" }}
          backdrop="برزان"
        />

        {/* EXCELLENCE SECTION */}
        <section className="py-24 bg-background">
          <div className="container-luxe grid gap-16 lg:grid-cols-2 lg:gap-24 items-center">
            <div className="relative">
              <div className="absolute -inset-4 border border-gold/30" />
              <img
                src="/about.jpg"
                alt="مكتب برزان القانوني في الدوحة"
                loading="lazy"
                width={1600}
                height={1200}
                className="relative w-full h-[500px] object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-4">
                <span className="gold-rule" />
                <span className="eyebrow">التميز في الحلول القانونية</span>
              </div>
              <FadeUp>
                <h2 className="mt-6 font-display font-extrabold text-4xl leading-tight text-ivory md:text-5xl">
                  خبرة قانونية
                  <span className="block font-display-light text-gold">
                    ومالية متقدمة
                  </span>
                </h2>
              </FadeUp>
              <p className="mt-8 text-base leading-loose text-ivory-muted md:text-lg">
                يتميز المكتب بخبرة واسعة في مجالات القانون المصرفي، والقانون
                التجاري، والتمويل، والحوكمة والامتثال، وصياغة العقود، وإدارة
                النزاعات، والتقاضي والتحكيم.
              </p>
              <p className="mt-6 text-base leading-loose text-ivory-muted md:text-lg">
                نقدم الاستشارات القانونية الاستراتيجية التي تمكّن العملاء من
                اتخاذ قرارات مدروسة وتحقيق أهدافهم المؤسسية بكفاءة وثقة.
              </p>
              <div className="mt-10">
                <RippleButton href="/book-consultation">
                  استشارة مجانية
                </RippleButton>
              </div>
            </div>
          </div>
        </section>

        {/* CHAIRMAN SECTION */}
        <section className="py-24 bg-noise">
          <div className="container-luxe">
            <div className="max-w-3xl">
              <div className="flex items-center gap-4">
                <span className="gold-rule" />
                <span className="eyebrow">عن رئيس المكتب</span>
              </div>
              <FadeUp>
                <h2 className="mt-6 font-display font-extrabold text-4xl leading-tight text-ivory md:text-5xl">
                  المحامي / فهد بن يوسف
                  <span className="block font-display-light text-gold">
                    الهيدوس
                  </span>
                </h2>
              </FadeUp>
              <p className="mt-8 text-base leading-loose text-ivory-muted md:text-lg">
                يقود المكتب المحامي فهد بن يوسف الهيدوس، رئيس مجلس الإدارة،
                والذي يمتلك خبرة قانونية ومصرفية متقدمة في مجالات الامتثال،
                والتحصيل، وإدارة المخاطر البنكية، والحوكمة، والتحقيقات المالية،
                ومكافحة غسل الأموال وتمويل الإرهاب.
              </p>
              <p className="mt-6 text-base leading-loose text-ivory-muted md:text-lg">
                شغل مناصب قانونية وتنظيمية في القطاع المصرفي، وأسهم في إدارة
                ومتابعة الملفات القانونية والائتمانية والتنظيمية، والتعامل مع
                القضايا المدنية والتجارية والجنائية، وتمثيل الجهات أمام السلطات
                القضائية والتنظيمية في دولة قطر.
              </p>
            </div>

            {/* Expertise tags */}
            <div className="mt-12 flex flex-wrap gap-3">
              {[
                "الامتثال المصرفي",
                "مكافحة غسل الأموال",
                "إدارة المخاطر",
                "الحوكمة",
                "التحقيقات المالية",
                "القضايا المدنية والتجارية",
                "التمثيل القضائي",
              ].map((tag) => (
                <span
                  key={tag}
                  className="border border-gold/40 px-4 py-2 text-xs text-gold tracking-[0.1em]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-10">
              <RippleButton href="/chairmans-message">
                اقرأ كلمة رئيس المكتب <ArrowUpLeft size={14} />
              </RippleButton>
            </div>
          </div>
        </section>

        {/* APPROACH & VISION */}
        <section className="py-24 bg-background">
          <div className="container-luxe">
            <div className="max-w-3xl">
              <div className="flex items-center gap-4">
                <span className="gold-rule" />
                <span className="eyebrow">منهجنا ورؤيتنا</span>
              </div>
              <FadeUp>
                <h2 className="mt-6 font-display font-extrabold text-4xl leading-tight text-ivory md:text-5xl">
                  نهج مؤسسي يجمع
                  <span className="block font-display-light text-gold">
                    الخبرة بالمصداقية
                  </span>
                </h2>
              </FadeUp>
              <p className="mt-8 text-base leading-loose text-ivory-muted md:text-lg">
                يعتمد مكتب برزان نهجاً مؤسسياً يجمع بين الخبرة القانونية العميقة
                والفهم المتقدم للقطاع المصرفي والمالي، مما يمكنه من تقديم خدمات
                قانونية واستشارية عالية الجودة للبنوك والمؤسسات المالية والشركات
                المحلية والدولية.
              </p>
              <p className="mt-6 text-base leading-loose text-ivory-muted md:text-lg">
                يلتزم المكتب بأعلى معايير النزاهة والسرية والكفاءة المهنية،
                ويحرص على بناء شراكات طويلة الأمد مع عملائه من خلال تقديم حلول
                عملية ومستدامة تسهم في حماية مصالحهم وتعزيز استقرار أعمالهم
                ونموها.
              </p>
            </div>
          </div>
        </section>

        <ClosingCTA />
      </main>

      <Footer />
    </div>
  );
}
