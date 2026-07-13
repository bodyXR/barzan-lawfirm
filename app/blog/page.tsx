import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpLeft, Calendar, Clock } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ClosingCTA from "../components/ClosingCTA";
import PageHero from "../components/PageHero";
import FadeUp from "../components/FadeUp";

export const metadata: Metadata = {
  title: "المدونة",
  description:
    "المدونة القانونية لمكتب برزان — مقالات ودراسات قانونية متخصصة في التشريعات القطرية وبيئة الأعمال.",
};

const POSTS = [
  {
    slug: "foreign-investment-qatar",
    title: "التنظيم القانوني للاستثمار الأجنبي في قطر",
    titleSub: "نحو بيئة اقتصادية منفتحة",
    excerpt:
      "في إطار تحقيق رؤية قطر الوطنية، حرص المشرّع القطري على تحديث المنظومة القانونية التجارية لتعزيز تدفق رؤوس الأموال الأجنبية وتوطين التكنولوجيا والمعرفة...",
    date: "28 يونيو، 2026",
    readTime: "دقيقتان",
  },
  {
    slug: "qatar-employment-contract",
    title: "الإطار القانوني في عقد العمل القطري",
    titleSub: "وحماية حقوق الطرفين",
    excerpt:
      "يُشكل قانون العمل القطري (رقم 14 لسنة 2004 والتعديلات الجوهرية التي طرأت عليه لاحقاً) الركيزة الأساسية لتنظيم العلاقة بين أصحاب العمل والعمال...",
    date: "28 يونيو، 2026",
    readTime: "دقيقتان",
  },
];

export default function BlogPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />

      <main>
        <PageHero
          eyebrow="الأبحاث والمقالات"
          title={
            <>
              المدونة{" "}
              <span className="font-display-light text-gold block">
                القانونية
              </span>
            </>
          }
          description="مقالات ودراسات متخصصة في التشريعات القطرية وبيئة الأعمال — بقلم فريق مكتب برزان."
          backdrop="المدونة"
        />

        {/* POSTS */}
        <section className="py-16 bg-background">
          <div className="container-luxe">
            <div className="grid gap-8 md:grid-cols-2">
              {POSTS.map((post) => (
                <FadeUp key={post.slug}>
                  <article className="group glass-card p-10 transition-all duration-500 hover:border-gold/30">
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

                    <h2 className="mt-6 font-display font-bold text-2xl text-ivory leading-snug">
                      {post.title}
                      <span className="block font-display-light text-gold text-xl mt-1">
                        {post.titleSub}
                      </span>
                    </h2>

                    <span className="gold-rule mt-4" />

                    <p className="mt-5 text-sm leading-loose text-muted-foreground line-clamp-3">
                      {post.excerpt}
                    </p>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="mt-8 inline-flex items-center gap-2 text-xs tracking-[0.15em] text-gold hover:opacity-80 transition-opacity"
                    >
                      قراءة المزيد <ArrowUpLeft size={14} />
                    </Link>
                  </article>
                </FadeUp>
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
