"use client";

import Link from "next/link";
import { useFormState } from "react-dom";
import { AuthField } from "@/components/auth/AuthField";
import { AuthSubmitButton } from "@/components/auth/AuthSubmitButton";
import { idleActionState } from "@/lib/action-state";
import { registerAction } from "@/lib/auth-actions";

export function RegisterForm() {
  const [state, formAction] = useFormState(registerAction, idleActionState);

  return (
    <form action={formAction} className="grid gap-5">
      <div className="grid gap-5 md:grid-cols-2">
        <AuthField
          autoComplete="name"
          error={state.fieldErrors?.name?.[0]}
          label="Ad Soyad"
          name="name"
          placeholder="Dr. Ayşe Yılmaz"
          required
        />
        <AuthField
          autoComplete="email"
          error={state.fieldErrors?.email?.[0]}
          label="E-posta"
          name="email"
          placeholder="ornek@cerebrovita.com"
          required
          type="email"
        />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <AuthField
          autoComplete="new-password"
          error={state.fieldErrors?.password?.[0]}
          label="Şifre"
          name="password"
          required
          type="password"
        />
        <AuthField
          autoComplete="organization-title"
          error={state.fieldErrors?.specialty?.[0]}
          label="Uzmanlık"
          name="specialty"
          placeholder="Nöroloji, Diyetetik..."
        />
      </div>

      <AuthField
        error={state.fieldErrors?.doctorAccessCode?.[0]}
        label="Erişim Kodu"
        name="doctorAccessCode"
        placeholder="7 haneli erişim kodunuzu girin"
        required
      />

      <p className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-4 py-3 text-sm leading-7 text-[var(--color-text-muted)]">
        Kayıt olmak için 7 haneli erişim kodu gereklidir. Doktor kodları tek kullanımlıktır ve
        yönetici tarafından size iletilir. Hesabınız oluşturulduktan sonra giriş yapmadan önce
        e-posta adresinizi doğrulamanız gerekir.
      </p>

      {state.message ? (
        <p
          className={`rounded-2xl px-4 py-3 text-sm ${
            state.status === "success"
              ? "bg-emerald-50 text-emerald-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {state.message}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <AuthSubmitButton>Hesap Oluştur</AuthSubmitButton>
        <Link className="text-sm font-medium text-[var(--color-primary)] hover:underline" href="/giris">
          Zaten hesabınız var mı? Giriş yapın
        </Link>
      </div>
    </form>
  );
}
