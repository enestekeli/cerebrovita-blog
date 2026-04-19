"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { FormEvent, startTransition, useState } from "react";
import { AuthField } from "@/components/auth/AuthField";
import { loginSchema } from "@/lib/validations";

export function SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  // Open redirect koruması: yalnızca aynı origin'e ait (/ ile başlayan) URL'lere izin ver
  const rawCallback = searchParams.get("callbackUrl") ?? "";
  const callbackUrl = rawCallback.startsWith("/") && !rawCallback.startsWith("//") ? rawCallback : "/profil";
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const values = {
      email: formData.get("email"),
      password: formData.get("password"),
    };

    const parsed = loginSchema.safeParse(values);

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Form alanlarını kontrol edin.");
      return;
    }

    setPending(true);
    setError(null);

    const result = await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirect: false,
      callbackUrl,
    });

    if (!result?.ok) {
      setPending(false);
      setError("Giriş başarısız. Bilgilerinizi ve e-posta doğrulamanızı kontrol edin.");
      return;
    }

    startTransition(() => {
      router.push(result.url ?? callbackUrl);
      router.refresh();
    });
  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit}>
      <AuthField
        autoComplete="email"
        label="E-posta"
        name="email"
        placeholder="ornek@cerebrovita.com"
        required
        type="email"
      />
      <AuthField
        autoComplete="current-password"
        label="Şifre"
        name="password"
        required
        type="password"
      />

      {error ? <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          className="rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-accent-dark)] disabled:cursor-not-allowed disabled:opacity-70"
          disabled={pending}
          type="submit"
        >
          {pending ? "Giriş Yapılıyor..." : "Giriş Yap"}
        </button>
        <Link className="text-sm font-medium text-[var(--color-primary)] hover:underline" href="/sifremi-unuttum">
          Şifremi unuttum
        </Link>
      </div>

      <p className="text-sm text-[var(--color-text-muted)]">
        Hesabınız yoksa{" "}
        <Link className="font-medium text-[var(--color-primary)] hover:underline" href="/kayit">
          üye olun
        </Link>
        .
      </p>
    </form>
  );
}
