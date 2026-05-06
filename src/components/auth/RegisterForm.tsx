"use client";

import Link from "next/link";
import { useFormState } from "react-dom";
import { AuthField } from "@/components/auth/AuthField";
import { AuthSubmitButton } from "@/components/auth/AuthSubmitButton";
import { idleActionState } from "@/lib/action-state";
import { registerAction } from "@/lib/auth-actions";

const specialtyOptions = [
  { label: "Nöroloji", value: "Nöroloji" },
  { label: "Psikiyatri", value: "Psikiyatri" },
  { label: "Çocuk Ergen Psikiyatri", value: "Çocuk Ergen Psikiyatri" },
  { label: "Beslenme ve Diyetetik", value: "Beslenme ve Diyetetik" },
  { label: "Dahiliye", value: "Dahiliye" },
  { label: "Kardiyoloji", value: "Kardiyoloji" },
  { label: "Endokrinoloji", value: "Endokrinoloji" },
  { label: "Geriatri", value: "Geriatri" },
  { label: "Fizik Tedavi ve Rehabilitasyon", value: "Fizik Tedavi ve Rehabilitasyon" },
  { label: "Aile Hekimliği", value: "Aile Hekimliği" },
  { label: "Halk Sağlığı", value: "Halk Sağlığı" },
  { label: "Farmakoloji", value: "Farmakoloji" },
  { label: "Genetik", value: "Genetik" },
  { label: "Diğer", value: "Diğer" },
];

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
          placeholder="ornek@bilisselrehber.com"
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
          error={state.fieldErrors?.specialty?.[0]}
          label="Uzmanlık"
          name="specialty"
          placeholder="Uzmanlık Seçiniz"
          options={specialtyOptions}
          required
        />
      </div>

      <p className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-4 py-3 text-sm leading-7 text-[var(--color-text-muted)]">
        Kayıt olduktan sonra e-posta adresinize bir doğrulama bağlantısı gönderilecektir. E-postanızı
        doğruladıktan sonra hesabınız yöneticilerimiz tarafından incelenecek ve onaylandığında giriş yapabileceksiniz.
      </p>

      {state.message ? (
        <p
          className={`rounded-2xl px-4 py-3 text-sm ${
            state.status === "success" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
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
