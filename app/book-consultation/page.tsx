import type { Metadata } from "next";
import { Phone, Mail, Clock } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BookingForm from "../components/BookingForm";
import PageHero from "../components/PageHero";

export const metadata: Metadata = {
  title: "احجز استشارة",
  description:
    "احجز استشارتك القانونية مع مكتب برزان للمحاماة — خبراء قانونيون في خدمتكم.",
};

export default function BookConsultationPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />

      <main>
        <PageHero
          eyebrow="استشارة مجانية"
          title={
            <>
              احجز{" "}
              <span className="font-display-light text-gold block">
                استشارة
              </span>
            </>
          }
          description="أخبرنا عن احتياجاتك القانونية وسيتواصل معك أحد محامينا المتخصصين في أقرب وقت ممكن."
          backdrop="استشارة"
        />

        {/* BOOKING CONTENT */}
        <section className="py-16 bg-background">
          <div className="container-luxe grid gap-16 lg:grid-cols-[1fr_1.8fr] lg:gap-24 items-start">
            {/* Quick contact info */}
            <div className="space-y-8">
              <div>
                <div className="flex flex-col">
                  <span className="eyebrow">معلومات سريعة</span>
                  <span className="gold-rule mt-3 mb-6" />
                </div>
                <ul className="space-y-5 text-sm text-ivory-muted">
                  <li className="flex gap-4">
                    <Phone size={16} className="mt-0.5 text-gold shrink-0" />
                    <div>
                      <p className="font-bold text-ivory mb-1">هاتف</p>
                      <a
                        href="tel:+97400000000"
                        dir="ltr"
                        className="hover:text-gold transition-colors"
                      >
                        +974 0000 0000
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Mail size={16} className="mt-0.5 text-gold shrink-0" />
                    <div>
                      <p className="font-bold text-ivory mb-1">
                        البريد الإلكتروني
                      </p>
                      <a
                        href="mailto:info@barzanlawfirm.com"
                        dir="ltr"
                        className="hover:text-gold transition-colors"
                      >
                        info@barzanlawfirm.com
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Clock size={16} className="mt-0.5 text-gold shrink-0" />
                    <div>
                      <p className="font-bold text-ivory mb-1">ساعات العمل</p>
                      <p>الأحد – الخميس</p>
                      <p>8:00 صباحاً – 5:00 مساءً</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="glass-card p-8">
                <p className="eyebrow mb-3">متاحون على مدار الساعة</p>
                <p className="text-sm leading-loose text-muted-foreground">
                  للحالات العاجلة، تواصل معنا مباشرة عبر الهاتف أو البريد
                  الإلكتروني.
                </p>
              </div>
            </div>

            {/* Booking form */}
            <BookingForm />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
