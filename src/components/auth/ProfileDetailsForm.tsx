"use client";

import { useFormState } from "react-dom";
import { AuthField } from "@/components/auth/AuthField";
import { AuthSubmitButton } from "@/components/auth/AuthSubmitButton";
import { idleActionState } from "@/lib/action-state";
import { updateProfileAction } from "@/lib/auth-actions";

type ProfileDetailsFormProps = {
  name: string;
  email: string;
  specialty: string | null;
  pendingEmail: string | null;
};

export function ProfileDetailsForm({
  name,
  email,
  specialty,
  pendingEmail,
}: ProfileDetailsFormProps) {
  const [state, formAction] = useFormState(updateProfileAction, idleActionState);

  return (
    <form action={formAction} className="grid gap-5 rounded-[28px] border border-[var(--color-border)] bg-white p-6 shadow-[0_20px_80px_rgba(15,23,42,0.06)]">
      <div>
        <p className="eyebrow">Profil</p>
        <h2 className="mt-2 text-2xl font-semibold text-[var(--color-primary)]">Hesap Bilgileri</h2>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <AuthField defaultValue={name} error={state.fieldErrors?.name?.[0]} label="Ad Soyad" name="name" required />
        <AuthField
          defaultValue={email}
          error={state.fieldErrors?.email?.[0]}
          label="E-posta"
          name="email"
          required
          type="email"
        />
      </div>

      <AuthField
        defaultValue={specialty ?? ""}
        error={state.fieldErrors?.specialty?.[0]}
        label="Uzmanlık"
        name="specialty"
      />

      {pendingEmail ? (
        <p className="rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-700">
          Bekleyen e-posta değişikliği: <strong>{pendingEmail}</strong>. Yeni adresinizi doğrulayana kadar
          giriş adresiniz değişmez.
        </p>
      ) : null}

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
        <AuthSubmitButton>Profili Güncelle</AuthSubmitButton>
      </div>
    </form>
  );
}
