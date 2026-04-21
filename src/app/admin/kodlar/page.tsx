import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Doktor Kodları | Admin",
};

export const dynamic = "force-dynamic";

export default async function AdminKodlarPage() {
  redirect("/admin/kullanicilar/erisim-kodlari");
}
