import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { AdminNav } from "@/components/admin/AdminNav";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/giris?callbackUrl=/admin");
  }

  if (session.user.role !== "ADMIN") {
    redirect("/profil");
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-soft)]">
      <AdminNav />
      <main>{children}</main>
    </div>
  );
}
