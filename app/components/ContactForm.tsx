"use client";
import { useState } from "react";
import { ArrowUpLeft, CheckCircle } from "lucide-react";

type Fields = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (!fields.name.trim()) errors.name = "الاسم مطلوب";
  if (!fields.email.trim()) {
    errors.email = "البريد الإلكتروني مطلوب";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = "صيغة البريد الإلكتروني غير صحيحة";
  }
  if (!fields.message.trim()) errors.message = "الرسالة مطلوبة";
  return errors;
}

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p className="mt-2 text-xs text-destructive">{msg}</p>;
}

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState(false);
  const [fields, setFields] = useState<Fields>({
    name: "",
    email: "",
    message: "",
  });

  const errors = touched ? validate(fields) : {};
  const hasErrors = Object.keys(validate(fields)).length > 0;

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
          تم الإرسال بنجاح
        </h2>
        <p className="text-muted-foreground leading-loose">
          شكراً على تواصلكم. سيتواصل معكم فريقنا في أقرب وقت ممكن.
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
      <div>
        <label htmlFor="contact-name" className="block eyebrow mb-3">
          الاسم
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          value={fields.name}
          onChange={handleChange}
          placeholder="الاسم الكامل"
          className={inputClass("name")}
        />
        <FieldError msg={errors.name} />
      </div>

      <div>
        <label htmlFor="contact-email" className="block eyebrow mb-3">
          البريد الإلكتروني
        </label>
        <input
          id="contact-email"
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

      <div>
        <label htmlFor="contact-message" className="block eyebrow mb-3">
          رسالتك
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          value={fields.message}
          onChange={handleChange}
          placeholder="اكتب استفسارك أو طلبك هنا..."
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
            إرسال <ArrowUpLeft size={16} />
          </>
        )}
      </button>
    </form>
  );
}
