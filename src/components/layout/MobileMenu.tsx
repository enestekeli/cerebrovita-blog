"use client";

import type { Role } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { signOut } from "next-auth/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { createPortal } from "react-dom";
import { HeaderBulletinTrigger } from "./HeaderBulletinTrigger";

type MobileMenuProps = {
  categories: {
    id: number;
    name: string;
    slug: string;
    color: string;
  }[];
  sessionUser: {
    name: string;
    role: Role;
    isApproved: boolean;
  } | null;
  latestBulletin: any; // Bülten verisi
};

const primaryLinks = [
  { href: "/blog", label: "Blog" },
  { href: "/videolar", label: "Canlı Yayınlar" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" },
];

export function MobileMenu({ categories, sessionUser, latestBulletin }: MobileMenuProps) {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  if (!mounted) return null;

  const menuContent = (
    <div
      className={cn(
        "fixed inset-0 z-[99999] md:hidden transition-all duration-300",
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      )}
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setOpen(false)}
      />

      <aside
        className={cn(
          "absolute right-0 top-0 h-[100dvh] w-full max-w-[320px] bg-[var(--color-bg)] shadow-2xl transition-transform duration-300 ease-out flex flex-col",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between border-b border-[var(--color-border)] p-5 shrink-0">
          <Link
            aria-label="Bilişsel Rehber ana sayfa"
            className="block"
            href="/"
            onClick={() => setOpen(false)}
          >
            <Image
              alt="Bilişsel Rehber"
              src="/logo.png"
              width={320}
              height={80}
              className="h-16 w-auto object-contain"
              priority
              unoptimized
            />
          </Link>
          <button
            onClick={() => setOpen(false)}
            className="rounded-full p-2 text-[var(--color-text-muted)] hover:bg-black/5"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
          {latestBulletin && sessionUser?.isApproved && (
            <div className="mb-6">
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-accent)]">Aylık Bülten</p>
              <HeaderBulletinTrigger bulletin={latestBulletin} />
            </div>
          )}

          {sessionUser ? (
            <div className="mb-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-5">
              <p className="text-base font-bold text-[var(--color-primary)]">{sessionUser.name}</p>
              <p className="mt-1 text-[10px] uppercase tracking-widest text-[var(--color-text-muted)]">
                {sessionUser.role === "ADMIN" ? "Yönetici" : "Üye"}
              </p>
              <div className="mt-4 grid gap-2">
                {sessionUser.role === "ADMIN" && (
                  <Link
                    href="/admin"
                    onClick={() => setOpen(false)}
                    className="flex h-10 items-center justify-center rounded-xl bg-[var(--color-primary)] text-xs font-bold text-white transition hover:bg-[var(--color-primary)]/90"
                  >
                    Admin Paneli
                  </Link>
                )}
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="flex h-10 items-center justify-center rounded-xl border border-[var(--color-border)] text-xs font-bold text-red-500 transition hover:bg-red-50"
                >
                  Çıkış Yap
                </button>
              </div>
            </div>
          ) : (
            <div className="mb-8 grid grid-cols-2 gap-3">
              <Link
                href="/giris"
                onClick={() => setOpen(false)}
                className="flex h-11 items-center justify-center rounded-full border border-[var(--color-border)] text-sm font-bold text-[var(--color-primary)]"
              >
                Giriş Yap
              </Link>
              <Link
                href="/kayit"
                onClick={() => setOpen(false)}
                className="flex h-11 items-center justify-center rounded-full bg-[var(--color-accent)] text-sm font-bold text-black"
              >
                Üye Ol
              </Link>
            </div>
          )}

          <nav className="space-y-1 mb-8">
            {primaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex h-12 items-center rounded-xl px-4 text-sm font-bold text-[var(--color-primary)] transition hover:bg-[var(--color-bg-soft)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="pt-6 border-t border-[var(--color-border)]">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-text-muted)]">Kategoriler</p>
            <div className="grid grid-cols-1 gap-2">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/kategori/${category.slug}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] p-3 text-xs font-bold transition hover:border-[var(--color-accent)]"
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );

  return (
    <>
      <button
        aria-label="Mobil menüyü aç"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-primary)] md:hidden"
        onClick={() => setOpen(true)}
      >
        <Menu className="h-5 w-5" />
      </button>

      {createPortal(menuContent, document.body)}
    </>
  );
}
