import type { Metadata } from "next";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { SignInForm } from "@/components/auth/SignInForm";
import { Container } from "@/components/layout/Container";
import { authOptions } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Giriş Yap",
  description: "Cerebrovita hesabınızla giriş yapın.",
};

export default async function SignInPage() {
  const session = await getServerSession(authOptions);

  if (session?.user) {
    redirect("/profil");
  }

  return (
    <Container className="section-spacing">
      <div className="mx-auto grid max-w-5xl gap-8 rounded-[32px] border border-[var(--color-border)] bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)] md:grid-cols-[1.1fr_0.9fr] md:p-10">
        <div className="space-y-5">
          <p className="eyebrow">Giriş</p>
          <h1 className="section-title max-w-xl">Hesabınıza giriş yapın ve profil alanınıza geçin.</h1>
          <p className="text-base leading-8 text-[var(--color-text-muted)]">
            Giriş için e-posta doğrulamasını tamamlamış olmanız gerekir. Doktor hesabı yalnızca
            admin tarafından verilen tek kullanımlık 7 haneli kodla açılabilir.
          </p>
          <div className="grid gap-3 rounded-[28px] bg-[var(--color-bg-soft)] p-5 text-sm leading-7 text-[var(--color-text-muted)]">
            <p>Doğrulama e-postası gelmediyse spam klasörünüzü kontrol edin.</p>
            <p>
              Bağlantının süresi dolduysa{" "}
              <Link className="font-medium text-[var(--color-primary)] hover:underline" href="/dogrulama-gonder">
                yeni doğrulama e-postası isteyin
              </Link>
              .
            </p>
            <p>
              Hesabınız yoksa{" "}
              <Link className="font-medium text-[var(--color-primary)] hover:underline" href="/kayit">
                kayıt olun
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="rounded-[28px] border border-[var(--color-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(244,248,251,0.92))] p-6">
          <SignInForm />
        </div>
      </div>
    </Container>
  );
}
