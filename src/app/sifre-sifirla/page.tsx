import type { Metadata } from "next";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Şifre Sıfırla",
  description: "Yeni şifrenizi belirleyin.",
};

type ResetPasswordPageProps = {
  searchParams?: {
    token?: string;
  };
};

export default function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
  const token = searchParams?.token;

  return (
    <Container className="section-spacing">
      <div className="mx-auto max-w-2xl rounded-[32px] border border-[var(--color-border)] bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
        <div className="mb-6 space-y-3">
          <p className="eyebrow">Yeni Şifre</p>
          <h1 className="section-title">Şifrenizi güncelleyin.</h1>
          <p className="text-base leading-8 text-[var(--color-text-muted)]">
            Sıfırlama bağlantınız geçerliyse aşağıdan yeni şifrenizi belirleyebilirsiniz.
          </p>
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
