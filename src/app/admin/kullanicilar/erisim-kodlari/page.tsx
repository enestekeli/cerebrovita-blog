import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { DoctorAccessCodeManager } from "@/components/admin/DoctorAccessCodeManager";

export const metadata: Metadata = {
  title: "Doktor Erişim Kodları | Admin",
};

export const dynamic = "force-dynamic";

export default async function AdminDoctorAccessCodesPage() {
  return (
    <Container className="section-spacing">
      <div className="mx-auto max-w-5xl space-y-6">
        <Link
          href="/admin/kullanicilar"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-muted)] transition hover:text-[var(--color-primary)]"
        >
          <ChevronLeft className="h-4 w-4" />
          Kullanıcılara dön
        </Link>
        <DoctorAccessCodeManager />
      </div>
    </Container>
  );
}
