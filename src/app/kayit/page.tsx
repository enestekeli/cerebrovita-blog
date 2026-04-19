import type { Metadata } from "next";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { Container } from "@/components/layout/Container";
import { authOptions } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Üye Ol",
  description: "Cerebrovita üyeliği oluşturun ve e-posta doğrulaması ile hesabınızı aktifleştirin.",
};

export default async function RegisterPage() {
  const session = await getServerSession(authOptions);

  if (session?.user) {
    redirect("/profil");
  }

  return (
    <Container className="section-spacing">
      <div className="mx-auto grid max-w-6xl gap-8 rounded-[32px] border border-[var(--color-border)] bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)] md:grid-cols-[0.95fr_1.05fr] md:p-10">
        <div className="space-y-5">
          <p className="eyebrow">Üyelik</p>
          <h1 className="section-title max-w-xl">Cerebrovita topluluğuna katılın.</h1>
          <p className="text-base leading-8 text-[var(--color-text-muted)]">
            Kayıt için yönetici tarafından verilen 7 haneli erişim kodu zorunludur. Doktor kodları
            tek kullanımlıktır; admin kodunu yalnızca yöneticiler kullanabilir.
          </p>
          <div className="grid gap-3 rounded-[28px] bg-[var(--color-bg-soft)] p-5 text-sm leading-7 text-[var(--color-text-muted)]">
            <p>Erişim kodu olmadan kayıt yapılamaz.</p>
            <p>Kayıt sonrası otomatik giriş yapılmaz.</p>
            <p>E-posta doğrulaması tamamlanmadan giriş yapılamaz.</p>
            <p>
              Hesabınız varsa{" "}
              <Link className="font-medium text-[var(--color-primary)] hover:underline" href="/giris">
                giriş yapın
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="rounded-[28px] border border-[var(--color-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(244,248,251,0.92))] p-6">
          <RegisterForm />
        </div>
      </div>
    </Container>
  );
}
