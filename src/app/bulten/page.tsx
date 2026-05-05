import type { Metadata } from "next";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prismaAdmin } from "@/lib/prisma";
import { Container } from "@/components/layout/Container";
import { BulletinListClient } from "./BulletinListClient";

export const metadata: Metadata = {
  title: "Aylık Bülten",
  description: "Bilişsel Rehber üyelerine özel aylık bülten arşivi.",
};

export default async function BulletinsPage() {
  const session = await getServerSession(authOptions);
  const user = session?.user;

  if (!user) {
    return (
      <Container className="section-spacing">
        <div className="mx-auto max-w-4xl rounded-[32px] border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-8 text-center shadow-xl shadow-black/5 md:p-16">
          <p className="eyebrow">Üyelere Özel</p>
          <h1 className="section-title">Aylık bülten arşivi yalnızca üyelere açıktır.</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[var(--color-text-muted)]">
            Aylık bültenlere erişmek için hesabınızla giriş yapın.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              className="rounded-full bg-black px-8 py-4 text-sm font-bold text-white transition hover:bg-gray-800 shadow-lg"
              href="/giris"
            >
              Giriş Yap
            </Link>
            <Link
              className="rounded-full bg-[var(--color-accent)] px-8 py-4 text-sm font-bold text-black transition hover:bg-[var(--color-accent-dark)] shadow-lg"
              href="/kayit"
            >
              Üye Ol
            </Link>
          </div>
        </div>
      </Container>
    );
  }

  const bulletins = await prismaAdmin.monthlyBulletin.findMany({
    where: { isActive: true },
    orderBy: [
      { year: "desc" },
      { month: "desc" }
    ],
  });

  return (
    <Container className="section-spacing">
      <div className="mb-12">
        <p className="eyebrow">Üyelere Özel</p>
        <h1 className="section-title">Aylık Bültenler</h1>
      </div>

      <BulletinListClient bulletins={bulletins} />
    </Container>
  );
}
