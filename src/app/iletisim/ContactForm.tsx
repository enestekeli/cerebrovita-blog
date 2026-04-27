"use client";

import { useFormState, useFormStatus } from "react-dom";
import { sendContactAction, type ContactFormState } from "@/lib/contact-actions";
import { CheckCircle2, Loader2 } from "lucide-react";

const initialState: ContactFormState = { success: false };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accent-dark)] disabled:opacity-60"
      disabled={pending}
      type="submit"
    >
      {pending && <Loader2 className="h-4 w-4 animate-spin" />}
      {pending ? "Gönderiliyor…" : "Gönder"}
    </button>
  );
}

export function ContactForm() {
  const [state, action] = useFormState(sendContactAction, initialState);

  if (state.success) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-10 shadow-[0_4px_24px_rgba(15,23,42,0.06)] text-center">
        <CheckCircle2 className="h-14 w-14 text-[var(--color-accent-dark)]" />
        <div className="space-y-2">
          <h2 className="font-display text-2xl font-bold">Mesajınız iletildi</h2>
          <p className="text-sm leading-7 text-[var(--color-text-muted)]">
            En kısa sürede geri dönüş yapılacaktır.
          </p>
        </div>
      </div>
    );
  }

  const fieldClass =
    "w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm outline-none transition focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/10";
  const errorClass = "mt-1 text-xs text-red-500";

  return (
    <form
      action={action}
      className="space-y-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6 shadow-[0_4px_24px_rgba(15,23,42,0.06)] md:p-8"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-medium">Ad Soyad</span>
          <input className={fieldClass} name="name" placeholder="Adınızı girin" type="text" />
          {state.fieldErrors?.name && <p className={errorClass}>{state.fieldErrors.name}</p>}
        </label>
        <label className="space-y-2">
          <span className="text-sm font-medium">E-posta</span>
          <input className={fieldClass} name="email" placeholder="ornek@mail.com" type="email" />
          {state.fieldErrors?.email && <p className={errorClass}>{state.fieldErrors.email}</p>}
        </label>
      </div>

      <label className="space-y-2">
        <span className="text-sm font-medium">Konu</span>
        <input className={fieldClass} name="subject" placeholder="Mesaj konusu" type="text" />
        {state.fieldErrors?.subject && <p className={errorClass}>{state.fieldErrors.subject}</p>}
      </label>

      <label className="space-y-2">
        <span className="text-sm font-medium">Mesaj</span>
        <textarea
          className={`${fieldClass} min-h-[160px] resize-none`}
          name="message"
          placeholder="Mesajınızı yazın"
        />
        {state.fieldErrors?.message && <p className={errorClass}>{state.fieldErrors.message}</p>}
      </label>

      {state.error && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{state.error}</p>
      )}

      <SubmitButton />
    </form>
  );
}
