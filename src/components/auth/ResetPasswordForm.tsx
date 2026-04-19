"use client";

import Link from "next/link";
import { useFormState } from "react-dom";
import { AuthField } from "@/components/auth/AuthField";
import { AuthSubmitButton } from "@/components/auth/AuthSubmitButton";
import { idleActionState } from "@/lib/action-state";
import { resetPasswordAction } from "@/lib/auth-actions";

type ResetPasswordFormProps = {
  token: string;
};

export function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const [state, formAction] = useFormState(resetPasswordAction, idleActionState);

  return (
    <form action={formAction} className="grid gap-5">
      <input name="token" type="hidden" value={token} />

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
        <AuthSubmitButton>Şifreyi Güncelle</AuthSubmitButton>
        <Link className="text-sm font-medium text-[var(--color-primary)] hover:underline" href="/giris">
          Giriş ekranına dön
        </Link>
      </div>
    </form>
  );
}
