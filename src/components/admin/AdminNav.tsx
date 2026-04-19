"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Video, Tag, Users, KeyRound, LayoutDashboard } from "lucide-react";

const links = [
  { href: "/admin/kodlar", label: "Kodlar", icon: KeyRound },
  { href: "/admin/yazilar", label: "Yazılar", icon: FileText },
  { href: "/admin/videolar", label: "Videolar", icon: Video },
  { href: "/admin/kategoriler", label: "Kategoriler", icon: Tag },
  { href: "/admin/kullanicilar", label: "Kullanıcılar", icon: Users },
  { href: "/admin/audit", label: "Denetim", icon: LayoutDashboard },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <div className="border-b border-[var(--color-border)] bg-white">
      <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-6 py-2">
        <span className="mr-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
          <LayoutDashboard className="h-3.5 w-3.5" />
          Admin
        </span>
        {links.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={`flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-[var(--color-primary)] text-white"
                  : "text-[var(--color-text-muted)] hover:bg-[var(--color-bg-soft)] hover:text-[var(--color-primary)]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
