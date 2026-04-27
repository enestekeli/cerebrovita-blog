"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { signOut } from "next-auth/react";
import { useEffect, useRef, useState } from "react";
import type { Role } from "@prisma/client";

type UserMenuProps = {
  name: string;
  role: Role;
};

export function UserMenu({ name, role }: UserMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        className="inline-flex items-center gap-2.5 rounded-full border border-[var(--color-border)] px-3 py-1.5"
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-bg-soft)] text-xs font-semibold">
          {name.slice(0, 1).toUpperCase()}
        </span>
        <span className="text-xs font-medium">{name}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[var(--color-text-muted)] transition ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open ? (
        <div className="absolute right-0 top-full z-50 mt-2 min-w-[220px] rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-2 shadow-[0_20px_80px_rgba(15,23,42,0.12)]">
          <div className="border-b border-[var(--color-border)] px-3 py-2">
            <p className="text-sm font-semibold text-[var(--color-primary)]">{name}</p>
            <p className="text-xs uppercase tracking-[0.14em] text-[var(--color-text-muted)]">{role}</p>
          </div>
          <div className="grid gap-1 pt-2">
            <Link
              className="rounded-xl px-3 py-2 text-sm font-medium text-[var(--color-primary)] transition hover:bg-[var(--color-bg-soft)]"
              href="/profil"
              onClick={() => setOpen(false)}
            >
              Profil
            </Link>
            {role === "ADMIN" ? (
              <Link
                className="rounded-xl px-3 py-2 text-sm font-medium text-[var(--color-primary)] transition hover:bg-[var(--color-bg-soft)]"
                href="/admin"
                onClick={() => setOpen(false)}
              >
                Admin
              </Link>
            ) : null}
            <button
              className="rounded-xl px-3 py-2 text-left text-sm font-medium text-[var(--color-primary)] transition hover:bg-[var(--color-bg-soft)]"
              onClick={() => signOut({ callbackUrl: "/" })}
              type="button"
            >
              Çıkış Yap
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
