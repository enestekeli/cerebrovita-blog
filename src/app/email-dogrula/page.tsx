import type { Metadata } from "next";
import Link from "next/link";
import { verifyEmailToken } from "@/lib/auth-service";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "E-posta Doğrulama",
  description: "Bilişsel Rehber hesabınızın e-posta doğrulamasını tamamlayın.",
};

type VerifyEmailPageProps = {
  searchParams?: Promise<{
    token?: string;
  }>;
};

export default async function VerifyEmailPage({ searchParams }: VerifyEmailPageProps) {
  const resolvedSearchParams = await searchParams;
  const result = await verifyEmailToken(resolvedSearchParams?.token ?? "");

  return (
    <Container className="section-spacing">
      <div className="mx-auto max-w-2xl rounded-[32px] border border-[var(--color-border)] bg-white p-8 text-center shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
        <p className="eyebrow">Doğrulama</p>
        <h1 className="section-title mt-3">
          {result.ok ? "E-posta doğrulandı" : "Doğrulama tamamlanamadı"}
        </h1>
        <p
          className={`mt-5 rounded-2xl px-4 py-4 text-sm leading-7 ${
            result.ok ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
          }`}
        >
          {result.message}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            className="rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-accent-dark)]"
            href="/giris"
          >
            Giriş Yap
          </Link>
          <Link
            className="rounded-full border border-[var(--color-border)] px-5 py-3 text-sm font-medium transition hover:border-[var(--color-accent)]"
            href="/"
          >
            Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    </Container>
  );
}
