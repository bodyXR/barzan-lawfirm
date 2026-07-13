"use client";
import { useState, useRef, useEffect } from "react";
import { ArrowUpLeft, CheckCircle, ChevronDown } from "lucide-react";

const SERVICES: { group?: string; items: string[] }[] = [
  {
    group: "التقاضي والترافع",
    items: [
      "القضايا المدنية",
      "القضايا التجارية",
      "القضايا الجنائية",
      "القضايا الإدارية",
    ],
  },
  {
    group: "التحكيم وتسوية النزاعات",
    items: ["التحكيم التجاري", "الوساطة", "التسويات القانونية"],
  },
  {
    group: "الشركات والأعمال",
    items: ["تأسيس الشركات", "إعادة الهيكلة", "الحوكمة"],
  },
  {
    group: "العقود والاتفاقيات",
    items: ["صياغة العقود", "مراجعة العقود", "إدارة المخاطر التعاقدية"],
  },
  {
    group: "الاستشارات القانونية",
    items: ["الاستشارات المؤسسية", "الاستشارات التجارية", "الرأي القانوني"],
  },
  {
    group: "العقارات والإنشاءات",
    items: [
      "الرأي القانوني",
      "النزاعات العقارية",
      "عقود المقاولات",
      "التطوير العقاري",
    ],
  },
  {
    group: "الجرائم الإلكترونية والأمن السيبراني",
    items: ["الجرائم الإلكترونية", "حماية البيانات", "الامتثال الرقمي"],
  },
  {
    group: "الملكية الفكرية والعلامات التجارية",
    items: [
      "تسجيل العلامات التجارية",
      "حقوق الملكية الفكرية",
      "حماية الحقوق التجارية",
    ],
  },
  { items: ["أخرى"] },
];

type Fields = {
  name: string;
  email: string;
  phone: string;
  date: string;
  service: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (!fields.name.trim()) errors.name = "الاسم الكامل مطلوب";
  if (!fields.email.trim()) {
    errors.email = "البريد الإلكتروني مطلوب";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = "صيغة البريد الإلكتروني غير صحيحة";
  }
  if (!fields.phone.trim()) errors.phone = "رقم الهاتف مطلوب";
  if (!fields.date) errors.date = "التاريخ المفضّل مطلوب";
  if (!fields.service) errors.service = "يرجى اختيار نوع الخدمة";
  if (!fields.message.trim()) errors.message = "تفاصيل الاستشارة مطلوبة";
  return errors;
}

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p className="mt-2 text-xs text-destructive">{msg}</p>;
}

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState(false);

  const [fields, setFields] = useState<Fields>({
    name: "",
    email: "",
    phone: "",
    date: "",
    service: "",
    message: "",
  });

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const errors = touched ? validate(fields) : {};
  const hasErrors = Object.keys(validate(fields)).length > 0;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setTouched(true);
    if (hasErrors) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  }

  if (submitted) {
    return (
      <div className="glass-card p-12 flex flex-col items-center text-center gap-6">
        <CheckCircle strokeWidth={1} className="h-16 w-16 text-gold" />
        <h2 className="font-display font-bold text-2xl text-ivory">
          تم استلام طلبكم
        </h2>
        <p className="text-muted-foreground leading-loose max-w-sm">
          شكراً لتواصلكم مع مكتب برزان. سيتصل بكم أحد محامينا خلال يوم عمل واحد
          لتأكيد موعد الاستشارة.
        </p>
      </div>
    );
  }

  const inputClass = (field: keyof Fields) =>
    `w-full bg-input border px-4 py-3 text-sm text-ivory placeholder:text-muted-foreground focus:outline-none transition-colors ${
      errors[field] ? "border-destructive" : "border-border focus:border-gold"
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass-card p-10 space-y-6"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label htmlFor="booking-name" className="block eyebrow mb-3">
            الاسم الكامل
          </label>
          <input
            id="booking-name"
            name="name"
            type="text"
            value={fields.name}
            onChange={handleChange}
            placeholder="الاسم الكامل"
            className={inputClass("name")}
          />
          <FieldError msg={errors.name} />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="booking-email" className="block eyebrow mb-3">
            البريد الإلكتروني
          </label>
          <input
            id="booking-email"
            name="email"
            type="email"
            value={fields.email}
            onChange={handleChange}
            placeholder="example@domain.com"
            dir="ltr"
            className={inputClass("email")}
          />
          <FieldError msg={errors.email} />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {/* Phone */}
        <div>
          <label htmlFor="booking-phone" className="block eyebrow mb-3">
            رقم الهاتف
          </label>
          <input
            id="booking-phone"
            name="phone"
            type="tel"
            value={fields.phone}
            onChange={handleChange}
            placeholder="+974 XXXX XXXX"
            dir="ltr"
            className={inputClass("phone")}
          />
          <FieldError msg={errors.phone} />
        </div>

        {/* Date */}
        <div>
          <label htmlFor="booking-date" className="block eyebrow mb-3">
            التاريخ المفضّل
          </label>
          <input
            id="booking-date"
            name="date"
            type="date"
            value={fields.date}
            onChange={handleChange}
            className={inputClass("date")}
          />
          <FieldError msg={errors.date} />
        </div>
      </div>

      {/* Service dropdown */}
      <div>
        <label className="block eyebrow mb-3">نوع الخدمة</label>
        <div ref={dropdownRef} className="relative">
          <button
            type="button"
            onClick={() => setDropdownOpen((v) => !v)}
            className={`w-full flex items-center justify-between bg-input border px-4 py-3 text-sm transition-colors ${
              errors.service
                ? "border-destructive"
                : dropdownOpen
                  ? "border-gold"
                  : "border-border"
            } ${fields.service ? "text-ivory" : "text-muted-foreground"}`}
          >
            <span>{fields.service || "اختر نوع الخدمة"}</span>
            <ChevronDown
              size={16}
              className={`text-gold transition-transform duration-200 ${
                dropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {dropdownOpen && (
            <ul className="absolute z-50 w-full mt-1 bg-navy-deep border border-gold/40 shadow-luxe max-h-64 overflow-y-auto">
              {SERVICES.map((group) => (
                <li key={group.group ?? "other"}>
                  {group.group && (
                    <div className="px-4 pt-3 pb-1 text-[0.65rem] tracking-[0.12em] text-gold border-t border-border/60 first:border-t-0">
                      {group.group}
                    </div>
                  )}
                  {group.items.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setFields((prev) => ({ ...prev, service: s }));
                        setDropdownOpen(false);
                      }}
                      className={`w-full text-right px-4 py-2.5 text-sm transition-colors hover:bg-gold/10 hover:text-gold ${
                        fields.service === s
                          ? "text-gold bg-gold/10"
                          : "text-ivory-muted"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </li>
              ))}
            </ul>
          )}
        </div>
        <FieldError msg={errors.service} />
      </div>

      {/* Message */}
      <div>
        <label htmlFor="booking-message" className="block eyebrow mb-3">
          تفاصيل الاستشارة
        </label>
        <textarea
          id="booking-message"
          name="message"
          rows={5}
          value={fields.message}
          onChange={handleChange}
          placeholder="اشرح باختصار موضوع استشارتك القانونية..."
          className={`${inputClass("message")} resize-none`}
        />
        <FieldError msg={errors.message} />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-gold btn-gold-hover w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? (
          "جارٍ الإرسال..."
        ) : (
          <>
            احجز الاستشارة <ArrowUpLeft size={16} />
          </>
        )}
      </button>
    </form>
  );
}
