import type { Metadata } from "next";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { ChangePasswordForm } from "@/components/auth/ChangePasswordForm";
import { ProfileDetailsForm } from "@/components/auth/ProfileDetailsForm";
import { Container } from "@/components/layout/Container";
import { authOptions } from "@/lib/auth";
import { prismaAdmin } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Profil",
  description: "Cerebrovita profil bilgilerinizi ve güvenlik ayarlarınızı yönetin.",
};

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/giris?callbackUrl=/profil");
  }

  const user = await prismaAdmin.user.findUnique({
    where: { id: Number(session.user.id) },
    select: {
      id: true,
      name: true,
      email: true,
      pendingEmail: true,
      specialty: true,
      role: true,
      emailVerifiedAt: true,
      isApproved: true,
    },
  });

  if (!user) {
    redirect("/giris?callbackUrl=/profil");
  }

  return (
    <Container className="section-spacing">
      <div className="mb-8 grid gap-6 rounded-[32px] border border-[var(--color-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(244,248,251,0.94))] p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)] md:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-4">
          <p className="eyebrow">Hesap Merkezi</p>
          <h1 className="section-title max-w-xl">Profil, güvenlik ve üyelik durumunuz tek yerde.</h1>
          <p className="text-base leading-8 text-[var(--color-text-muted)]">
            E-posta değişiklikleri doğrulama bağlantısı ile tamamlanır. Doktor erişimi yalnızca
            admin tarafından verilen tek kullanımlık kod ile verilir.
          </p>
        </div>
        <div className="grid gap-3 rounded-[28px] border border-[var(--color-border)] bg-white p-5 text-sm">
          <div className="flex items-center justify-between rounded-2xl bg-[var(--color-bg-soft)] px-4 py-3">
            <span className="text-[var(--color-text-muted)]">Rol</span>
            <strong className="text-[var(--color-primary)]">{user.role}</strong>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-[var(--color-bg-soft)] px-4 py-3">
            <span className="text-[var(--color-text-muted)]">Onay</span>
            <strong className="text-[var(--color-primary)]">
              {user.isApproved ? "Aktif" : "Beklemede"}
            </strong>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-[var(--color-bg-soft)] px-4 py-3">
            <span className="text-[var(--color-text-muted)]">E-posta Doğrulama</span>
            <strong className="text-[var(--color-primary)]">
              {user.emailVerifiedAt ? "Tamamlandı" : "Bekliyor"}
            </strong>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <ProfileDetailsForm
          email={user.email}
          name={user.name}
          pendingEmail={user.pendingEmail}
          specialty={user.specialty}
        />
        <ChangePasswordForm />
      </div>
    </Container>
  );
}
