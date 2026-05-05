"use client";

import Link from "next/link";
import { useFormState } from "react-dom";
import { AuthField } from "@/components/auth/AuthField";
import { AuthSubmitButton } from "@/components/auth/AuthSubmitButton";
import { idleActionState } from "@/lib/action-state";
import { resendVerificationAction } from "@/lib/auth-actions";

export function ResendVerificationForm() {
  const [state, formAction] = useFormState(resendVerificationAction, idleActionState);

  return (
    <form action={formAction} className="grid gap-5">
      <AuthField
        autoComplete="email"
        error={state.fieldErrors?.email?.[0]}
        label="E-posta"
        name="email"
        placeholder="ornek@bilisselrehber.com"
        required
        type="email"
      />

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
        <AuthSubmitButton>Doğrulama Bağlantısı Gönder</AuthSubmitButton>
        <Link className="text-sm font-medium text-[var(--color-primary)] hover:underline" href="/giris">
          Giriş ekranına dön
        </Link>
      </div>
    </form>
  );
}
