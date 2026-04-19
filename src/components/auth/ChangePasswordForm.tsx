"use client";

import { useFormState } from "react-dom";
import { AuthField } from "@/components/auth/AuthField";
import { AuthSubmitButton } from "@/components/auth/AuthSubmitButton";
import { idleActionState } from "@/lib/action-state";
import { changePasswordAction } from "@/lib/auth-actions";

export function ChangePasswordForm() {
  const [state, formAction] = useFormState(changePasswordAction, idleActionState);

  return (
    <form action={formAction} className="grid gap-5 rounded-[28px] border border-[var(--color-border)] bg-white p-6 shadow-[0_20px_80px_rgba(15,23,42,0.06)]">
      <div>
        <p className="eyebrow">Güvenlik</p>
        <h2 className="mt-2 text-2xl font-semibold text-[var(--color-primary)]">Şifre Değiştir</h2>
      </div>

      <AuthField
        autoComplete="current-password"
        error={state.fieldErrors?.currentPassword?.[0]}
        label="Mevcut Şifre"
        name="currentPassword"
        required
        type="password"
      />
      <div className="grid gap-5 md:grid-cols-2">
        <AuthField
          autoComplete="new-password"
          error={state.fieldErrors?.password?.[0]}
          label="Yeni Şifre"
          name="password"
          required
          type="password"
        />
        <AuthField
          autoComplete="new-password"
          error={state.fieldErrors?.confirmPassword?.[0]}
          label="Yeni Şifre Tekrar"
          name="confirmPassword"
          required
          type="password"
        />
      </div>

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

      <div className="flex justify-end">
        <AuthSubmitButton>Şifreyi Güncelle</AuthSubmitButton>
      </div>
    </form>
  );
}
