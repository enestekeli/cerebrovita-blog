import type { Metadata } from "next";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Şifre Sıfırla",
  description: "Yeni şifrenizi belirleyin.",
};

type ResetPasswordPageProps = {
  searchParams?: Promise<{
    token?: string;
  }>;
};

export default async function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
  const resolvedSearchParams = await searchParams;
  const token = resolvedSearchParams?.token;

  return (
    <Container className="section-spacing">
      <div className="mx-auto max-w-2xl rounded-[32px] border border-[var(--color-border)] bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
        <div className="mb-6 space-y-3">
          <p className="eyebrow">Yeni Şifre</p>
          <h1 className="section-title">Şifrenizi güncelleyin.</h1>
        </div>

        {token ? (
          <ResetPasswordForm token={token} />
        ) : (
          <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
            Geçersiz sıfırlama bağlantısı.
          </p>
        )}
      </div>
    </Container>
  );
}
