import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Şifremi Unuttum",
  description: "Cerebrovita hesabınız için şifre sıfırlama bağlantısı talep edin.",
};

export default function ForgotPasswordPage() {
  return (
    <Container className="section-spacing">
      <div className="mx-auto max-w-2xl rounded-[32px] border border-[var(--color-border)] bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
        <div className="mb-6 space-y-3">
          <p className="eyebrow">Şifre Sıfırlama</p>
          <h1 className="section-title">Şifrenizi yenilemek için bağlantı isteyin.</h1>
          <p className="text-base leading-8 text-[var(--color-text-muted)]">
            Sistemde kayıtlı ve doğrulanmış bir e-posta adresi girerseniz size sıfırlama bağlantısı gönderilir.
          </p>
        </div>
        <ForgotPasswordForm />
      </div>
    </Container>
  );
}
