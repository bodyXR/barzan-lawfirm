import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpLeft, Calendar, Clock, ChevronRight } from "lucide-react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ClosingCTA from "../../components/ClosingCTA";
import FadeUp from "../../components/FadeUp";

type BlogPost = {
  slug: string;
  title: string;
  titleSub: string;
  date: string;
  readTime: string;
  sections: { heading?: string; body: string }[];
  relatedSlug?: string;
  relatedTitle?: string;
};

const POSTS: Record<string, BlogPost> = {
  "foreign-investment-qatar": {
    slug: "foreign-investment-qatar",
    title: "التنظيم القانوني للاستثمار الأجنبي في قطر",
    titleSub: "نحو بيئة اقتصادية منفتحة",
    date: "28 يونيو، 2026",
    readTime: "دقيقتان",
    sections: [
      {
        body: "في إطار تحقيق رؤية قطر الوطنية، حرص المشرّع القطري على تحديث المنظومة القانونية التجارية لتعزيز تدفق رؤوس الأموال الأجنبية وتوطين التكنولوجيا والمعرفة. ويأتي القانون رقم (1) لسنة 2019 بتنظيم استثمار رأس المال غير القطري في النشاط الاقتصادي كحجر زاوية في هذا التحول الاستراتيجي.",
      },
      {
        heading: "الملكية الكاملة بنسبة 100%",
        body: "أحدث هذا القانون ثورة في بيئة الأعمال القطرية؛ حيث سمح للمستثمر غير القطري بتملك نسبة تصل إلى 100% من رأس مال الشركات في معظم القطاعات والمجالات الاقتصادية والتجارية، بعد أن كان الاستثمار الأجنبي في السابق مقيداً بنسبة لا تتجاوز 49% مع وجود شريك قطري.",
      },
      {
        heading: "الحوافز والمزايا القانونية للمستثمر الأجنبي",
        body: "تتضمن المزايا القانونية: تخصيص الأراضي عبر عقود إيجار طويلة الأمد أو حق الانتفاع للمشروع الاستثماري، إضافة إلى الإعفاءات الجمركية والضريبية على الآلات والمعدات وقرارات الإعفاء من ضريبة الدخل، وحرية تحويل الأموال والأرباح إلى الخارج دون تأخير.",
      },
      {
        heading: "حماية الاستثمارات من نزع الملكية",
        body: "تضمن التشريعات القطرية حماية صارمة لرأس المال الأجنبي؛ إذ لا يجوز نزع ملكية الاستثمارات الأجنبية بشكل مباشر أو غير مباشر إلا للمنفعة العامة، وبطريقة غير تمييزية، ومقابل تعويض عادل وسريع يعادل القيمة السوقية الحقيقية للاستثمار وقت نزع الملكية.",
      },
      {
        heading: "خلاصة",
        body: "نجح القانون القطري في صياغة بيئة استثمارية آمنة ومتطورة، قادرة على حماية الحقوق الاقتصادية وتوفير المرونة اللازمة للشركات العالمية، مما يرسخ مكانة دولة قطر كمركز مالي وتجاري إقليمي بارز.",
      },
    ],
    relatedSlug: "qatar-employment-contract",
    relatedTitle: "الإطار القانوني في عقد العمل القطري وحماية حقوق الطرفين",
  },
  "qatar-employment-contract": {
    slug: "qatar-employment-contract",
    title: "الإطار القانوني في عقد العمل القطري",
    titleSub: "وحماية حقوق الطرفين",
    date: "28 يونيو، 2026",
    readTime: "دقيقتان",
    sections: [
      {
        body: "يُشكل قانون العمل القطري (رقم 14 لسنة 2004 والتعديلات الجوهرية التي طرأت عليه لاحقاً) الركيزة الأساسية لتنظيم العلاقة بين أصحاب العمل والعمال. وقد شهدت البيئة التشريعية في قطر تحديثات رائدة تهدف إلى خلق بيئة عمل جاذبة وآمنة تُوازن بين الإنتاجية الاقتصادية وحفظ الكرامة الإنسانية والعمالية.",
      },
      {
        heading: "إلغاء نظام الكفالة وحرية انتقال العامل",
        body: "من أبرز القفزات التشريعية في القانون القطري هو إلغاء مأذونية الخروج وتسهيل انتقال العمالة بين الشركات. أصبح بإمكان العامل تغيير جهة عمله وفقاً لضوابط محددة دون الحاجة لشهادة عدم ممانعة من صاحب العمل السابق، بشرط إخطار الطرف الآخر في المواعيد القانونية (شهر أو شهرين بحسب مدة الخدمة)، مما يساهم في مرونة سوق العمل ودعم التنافسية.",
      },
      {
        heading: "الحد الأدنى للأجور وحماية الرواتب",
        body: "تُعدّ دولة قطر من الدول السبّاقة في المنطقة التي وضعت حداً أدنى غير تمييزي للأجور يشمل جميع العمال. ولضمان التزام الشركات، فعّل المشرّع نظام حماية الأجور (WPS)، وهو نظام إلكتروني ملزم يتم من خلاله تحويل الرواتب عبر المؤسسات المالية، مما يتيح لوزارة العمل مراقبة الالتزام بدقة وفرض عقوبات صارمة على الجهات المخالفة.",
      },
      {
        heading: "مكافأة نهاية الخدمة والإجازات",
        body: "كفل القانون للعامل حق الحصول على إجازة سنوية مدفوعة الأجر لا تقل عن ثلاثة أسابيع (تزيد إلى أربعة أسابيع لمن أمضى أكثر من خمس سنوات في الخدمة). كما يستحق العامل عند انتهاء عقده مكافأة نهاية خدمة تحسب بما لا يقل عن أجر ثلاثة أسابيع عن كل سنة من سنوات الخدمة.",
      },
      {
        heading: "خلاصة",
        body: "إن التطور التشريعي في قانون العمل القطري يعكس رؤية الدولة في بناء سوق عمل مستدام يعتمد على الشفافية والعدالة، ويحمي الاستثمارات وأصحاب العمل بالتوازي مع صون حقوق العمالة.",
      },
    ],
    relatedSlug: "foreign-investment-qatar",
    relatedTitle: "التنظيم القانوني للاستثمار الأجنبي في قطر",
  },
};

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS[slug];
  if (!post) return { title: "مقال غير موجود" };
  return {
    title: post.title,
    description: post.sections[0]?.body.slice(0, 160),
  };
}

export function generateStaticParams() {
  return Object.keys(POSTS).map((slug) => ({ slug }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = POSTS[slug];
  if (!post) notFound();

  return (
    <div className="bg-background text-foreground">
      <Header />

      <main>
        {/* POST HEADER */}
        <section className="relative pt-40 pb-16 bg-ink overflow-hidden">
          {/* Geometric lines */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full"
            preserveAspectRatio="none"
          >
            <line
              x1="0"
              y1="100%"
              x2="40%"
              y2="0"
              stroke="oklch(0.78 0.13 82 / 0.07)"
              strokeWidth="1"
            />
            <line
              x1="0"
              y1="100%"
              x2="65%"
              y2="0"
              stroke="oklch(0.78 0.13 82 / 0.04)"
              strokeWidth="1"
            />
            <line
              x1="100%"
              y1="100%"
              x2="60%"
              y2="0"
              stroke="oklch(0.78 0.13 82 / 0.05)"
              strokeWidth="1"
            />
            <line
              x1="0"
              y1="100%"
              x2="100%"
              y2="100%"
              stroke="oklch(0.78 0.13 82 / 0.12)"
              strokeWidth="1"
            />
          </svg>
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute top-24 right-6 md:right-12 w-16 h-16 opacity-20"
            viewBox="0 0 64 64"
            fill="none"
          >
            <path
              d="M64 0 H20 M64 0 V44"
              stroke="oklch(0.78 0.13 82)"
              strokeWidth="1.5"
            />
          </svg>
          <div className="container-luxe">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-10">
              <Link href="/" className="hover:text-gold transition-colors">
                الرئيسية
              </Link>
              <ChevronRight size={12} className="rotate-180" />
              <Link href="/blog" className="hover:text-gold transition-colors">
                المدونة
              </Link>
              <ChevronRight size={12} className="rotate-180" />
              <span className="text-ivory-muted">{post.title}</span>
            </nav>

            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-2">
                <Calendar size={12} className="text-gold" />
                {post.date}
              </span>
              <span className="flex items-center gap-2">
                <Clock size={12} className="text-gold" />
                {post.readTime}
              </span>
            </div>

            <h1 className="mt-6 font-display font-extrabold text-4xl leading-tight text-ivory md:text-6xl">
              {post.title}
              <span className="block font-display-light text-gold mt-2">
                {post.titleSub}
              </span>
            </h1>
          </div>
        </section>

        {/* POST BODY */}
        <section className="py-16 bg-background">
          <div className="container-luxe">
            <div className="max-w-3xl mx-auto">
              {post.sections.map((section, i) => (
                <FadeUp key={i} delay={i * 60}>
                  <div className="mb-12">
                    {section.heading && (
                      <h2 className="font-display font-bold text-2xl text-ivory mb-4">
                        <span className="text-gold ml-2">
                          {String(i).padStart(2, "0")}.
                        </span>
                        {section.heading}
                      </h2>
                    )}
                    <p className="text-base leading-loose text-ivory-muted">
                      {section.body}
                    </p>
                  </div>
                </FadeUp>
              ))}

              <div className="mt-16 pt-10 border-t border-border">
                <span className="eyebrow">مقال ذو صلة</span>
                {post.relatedSlug && (
                  <Link
                    href={`/blog/${post.relatedSlug}`}
                    className="mt-4 flex items-center justify-between glass-card p-6 hover:border-gold/30 transition-all"
                  >
                    <span className="font-display font-bold text-xl text-ivory">
                      {post.relatedTitle}
                    </span>
                    <ArrowUpLeft size={18} className="text-gold shrink-0" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>

        <ClosingCTA />
      </main>

      <Footer />
    </div>
  );
}
