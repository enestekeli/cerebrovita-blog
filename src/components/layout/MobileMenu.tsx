"use client";

import type { Role } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { signOut } from "next-auth/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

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
};

const primaryLinks = [
  { href: "/blog", label: "Blog" },
  { href: "/videolar", label: "Videolar" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" },
];

export function MobileMenu({ categories, sessionUser }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <>
      <button
        aria-expanded={open}
        aria-label="Mobil menüyü aç"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-primary)] transition hover:border-[var(--color-accent)] md:hidden"
        onClick={() => setOpen(true)}
        type="button"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div
        className={cn(
          "pointer-events-none fixed inset-0 z-[100] overflow-hidden md:hidden",
          open && "pointer-events-auto",
        )}
      >
        <button
          aria-label="Mobil menüyü kapat"
          className={cn(
            "absolute inset-0 h-full w-full bg-black/40 opacity-0 transition-opacity",
            open && "opacity-100",
          )}
          onClick={() => setOpen(false)}
          tabIndex={open ? 0 : -1}
          type="button"
        />

        <aside
          aria-hidden={!open}
          className={cn(
            "absolute right-0 top-0 h-[100dvh] w-full max-w-sm translate-x-full overflow-y-auto bg-[var(--color-bg)] px-6 py-6 shadow-2xl transition-[transform,visibility] duration-300 invisible flex flex-col",
            open && "translate-x-0 visible",
          )}
        >
        <div className="mb-8 flex items-center justify-between shrink-0">
          <Link
            aria-label="Bilişsel Rehber ana sayfa"
            className="relative block h-16 w-[320px]"
            href="/"
            onClick={() => setOpen(false)}
          >
            <Image
              alt="Bilişsel Rehber"
              className="object-contain object-left"
              fill
              sizes="320px"
              src="/logo.png"
            />
          </Link>
          <button
            aria-label="Mobil menüyü kapat"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)]"
            onClick={() => setOpen(false)}
            type="button"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {sessionUser ? (
          <div className="mb-8 rounded-[28px] border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-5">
            <p className="text-base font-semibold text-[var(--color-primary)]">{sessionUser.name}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
              {sessionUser.role}
            </p>
            <div className="mt-4 grid gap-2">
              <Link
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm font-medium transition hover:border-[var(--color-accent)]"
                href="/profil"
                onClick={() => setOpen(false)}
              >
                Profil
              </Link>
              {sessionUser.role === "ADMIN" ? (
                <Link
                  className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm font-medium transition hover:border-[var(--color-accent)]"
                  href="/admin"
                  onClick={() => setOpen(false)}
                >
                  Admin
                </Link>
              ) : null}
              <button
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-left text-sm font-medium transition hover:border-[var(--color-accent)]"
                onClick={() => signOut({ callbackUrl: "/" })}
                type="button"
              >
                Çıkış Yap
              </button>
            </div>
          </div>
        ) : (
          <div className="mb-8 grid grid-cols-2 gap-3">
            <Link
              className="rounded-full border border-[var(--color-border)] px-4 py-3 text-center text-sm font-medium transition hover:border-[var(--color-accent)]"
              href="/giris"
              onClick={() => setOpen(false)}
            >
              Giriş Yap
            </Link>
            <Link
              className="rounded-full bg-[var(--color-accent)] px-4 py-3 text-center text-sm font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-accent-dark)]"
              href="/kayit"
              onClick={() => setOpen(false)}
            >
              Kayıt Ol
            </Link>
          </div>
        )}

        <nav className="space-y-3">
          {primaryLinks.map((link) => (
            <Link
              key={link.href}
              className="block rounded-2xl border border-[var(--color-border)] px-4 py-3 text-sm font-medium transition hover:border-[var(--color-accent)] hover:bg-[var(--color-bg-soft)]"
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-8 border-t border-[var(--color-border)] pt-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
            Kategoriler
          </p>
          <div className="flex flex-wrap gap-2">
            {categories.length > 0 ? (
              categories.map((category) => (
                <Link
                  key={category.id}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] px-3 py-2 text-xs font-medium transition hover:border-[var(--color-accent)] hover:bg-[var(--color-bg-soft)]"
                  href={`/kategori/${category.slug}`}
                  onClick={() => setOpen(false)}
                >
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  {category.name}
                </Link>
              ))
            ) : (
              <span className="text-sm text-[var(--color-text-muted)]">Kategori listesi yakında burada görünecek.</span>
            )}
          </div>
        </div>
        </aside>
      </div>
    </>
  );
}
