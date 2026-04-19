import type { Metadata } from "next";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { ResendVerificationForm } from "@/components/auth/ResendVerificationForm";
import { Container } from "@/components/layout/Container";
import { authOptions } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Doğrulama E-postası Gönder",
  description: "Hesabınız için yeni bir e-posta doğrulama bağlantısı talep edin.",
};

export default async function ResendVerificationPage() {
  const session = await getServerSession(authOptions);

  // Zaten doğrulanmış ve giriş yapmış kullanıcıyı profile yönlendir
  if (session?.user) {
    redirect("/profil");
  }

  return (
    <Container className="section-spacing">
      <div className="mx-auto max-w-2xl rounded-[32px] border border-[var(--color-border)] bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
        <div className="mb-6 space-y-3">
          <p className="eyebrow">E-posta Doğrulama</p>
          <h1 className="section-title">Doğrulama bağlantısı yeniden gönderilsin mi?</h1>
          <p className="text-base leading-8 text-[var(--color-text-muted)]">
            Kayıt olurken gönderilen bağlantının süresi 24 saat sonra dolar. Aşağıya e-posta
            adresinizi girerek yeni bir bağlantı talep edebilirsiniz.
          </p>
        </div>

        <ResendVerificationForm />
      </div>
    </Container>
  );
}
