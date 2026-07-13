const CLIENTS = [
  "بنك قطر الوطني",
  "الدوحة القابضة",
  "مجموعة الريان",
  "مشيرب العقارية",
  "Ooredoo",
  "بروة العقارية",
];

export default function ClientsStrip() {
  return (
    <section className="py-20 bg-background border-y border-border">
      <div className="container-luxe">
        <p className="text-center eyebrow">موضع ثقة مؤسسات في قطر</p>
        <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6 items-center">
          {CLIENTS.map((c) => (
            <div
              key={c}
              className="text-center font-display text-lg text-ivory-muted/60 transition-colors hover:text-gold"
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
