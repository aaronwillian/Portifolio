"use client";

import { useState } from "react";
import { personalInfo } from "@/data/personal";
import { useLanguage } from "@/context/LanguageContext";

interface FormData {
  name: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormData, string>>;

const copy = {
  pt: {
    name: "Nome",
    subject: "Assunto",
    message: "Mensagem",
    send: "Abrir no e-mail →",
    note: "O botão abre seu aplicativo de e-mail com a mensagem pronta para enviar.",
    required: "Campo obrigatório",
    short: "Escreva pelo menos 10 caracteres",
  },
  en: {
    name: "Name",
    subject: "Subject",
    message: "Message",
    send: "Open in email →",
    note: "The button opens your email app with the message ready to send.",
    required: "Required field",
    short: "Write at least 10 characters",
  },
};

/**
 * Sem servidor de envio: o formulário monta um link mailto: com os dados.
 * Assim nenhuma mensagem "some" fingindo ter sido enviada.
 */
export default function ContactForm() {
  const { language } = useLanguage();
  const t = copy[language];
  const email = personalInfo[language].email;

  const [data, setData] = useState<FormData>({ name: "", subject: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (d: FormData): FormErrors => {
    const e: FormErrors = {};
    if (!d.name.trim()) e.name = t.required;
    if (!d.subject.trim()) e.subject = t.required;
    if (!d.message.trim()) e.message = t.required;
    else if (d.message.trim().length < 10) e.message = t.short;
    return e;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const body = `${data.message.trim()}\n\n— ${data.name.trim()}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      data.subject.trim()
    )}&body=${encodeURIComponent(body)}`;
  };

  const field =
    "w-full border-0 border-b border-rule bg-transparent px-0 py-2 text-lg text-ink placeholder-ink-faint/60 transition-colors focus:border-accent focus:outline-none focus:ring-0";

  const fields: { key: keyof FormData; label: string; area?: boolean }[] = [
    { key: "name", label: t.name },
    { key: "subject", label: t.subject },
    { key: "message", label: t.message, area: true },
  ];

  return (
    <form onSubmit={handleSubmit} noValidate className="grid max-w-2xl gap-8">
      {fields.map(({ key, label, area }) => {
        const id = `contact-${key}`;
        const props = {
          id,
          name: key,
          value: data[key],
          onChange: handleChange,
          className: `${field} ${errors[key] ? "border-accent" : ""}`,
          "aria-invalid": !!errors[key],
          "aria-describedby": errors[key] ? `${id}-error` : undefined,
        };
        return (
          <div key={key}>
            <label htmlFor={id} className="kicker block">
              {label}
            </label>
            {area ? <textarea rows={4} {...props} className={`${props.className} resize-y`} /> : <input type="text" {...props} />}
            {errors[key] && (
              <p id={`${id}-error`} className="mt-1 text-sm text-accent">
                {errors[key]}
              </p>
            )}
          </div>
        );
      })}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
        <button
          type="submit"
          className="focus-ring self-start bg-ink px-6 py-3 text-sm font-medium tracking-wide text-paper transition-colors hover:bg-accent"
        >
          {t.send}
        </button>
        <p className="text-sm text-ink-faint">{t.note}</p>
      </div>
    </form>
  );
}
