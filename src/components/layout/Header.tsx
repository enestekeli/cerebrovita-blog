import Link from "next/link";
import { getServerSession } from "next-auth";
import { PlayCircle } from "lucide-react";
import { UserMenu } from "@/components/auth/UserMenu";
import { Container } from "@/components/layout/Container";
import { CategoriesDropdown } from "@/components/layout/CategoriesDropdown";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { authOptions } from "@/lib/auth";
import { getCategories } from "@/lib/content";
import { prismaAdmin } from "@/lib/prisma";
import { HeaderBulletinTrigger } from "./HeaderBulletinTrigger";

export async function Header() {
  const [categories, session, latestBulletin] = await Promise.all([
    getCategories(),
    getServerSession(authOptions),
    prismaAdmin.monthlyBulletin.findFirst({
      where: { isActive: true },
      orderBy: [{ year: "desc" }, { month: "desc" }],
      select: { title: true, pdfUrl: true },
    })
  ]);

  const sessionUser = session?.user
    ? {
        name: session.user.name ?? "Kullanıcı",
        role: session.user.role,
        isApproved: session.user.isApproved,
      }
    : null;

  return (
    <header className="sticky top-0 z-[100] border-b border-black/5 bg-[var(--color-bg)]/80 backdrop-blur-xl">
      <Container className="relative flex h-20 items-center gap-4">
        <Link
          aria-label="Bilişsel Rehber ana sayfa"
          className="flex h-20 shrink-0 items-center"
          href="/"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="Bilişsel Rehber"
            src="/logo.png"
            className="h-[90px] w-auto object-contain transition-transform hover:scale-105 md:h-[150px]"
          />
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-10 lg:flex">
          <Link
            className="group relative inline-flex items-center gap-1.5 leading-none text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-text-muted)] transition hover:text-[var(--color-primary)]"
            href="/blog"
          >
            Blog
            <span className="absolute -bottom-2.5 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-[var(--color-accent)] transition-all duration-300 group-hover:w-full" />
          </Link>

          <Link
            className="group relative flex items-center gap-2 leading-none text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)] transition hover:text-[var(--color-primary)] md:text-[13px]"
            href="/videolar"
          >
            <div className="relative flex h-4 w-4 items-center justify-center">
              <PlayCircle className="relative z-10 h-4 w-4 transition-transform group-hover:scale-110" />
              <span className="absolute h-full w-full animate-ping rounded-full bg-[var(--color-accent)] opacity-20" />
            </div>
            <span>Canlı Yayınlar</span>
            <span className="absolute -bottom-2.5 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-[var(--color-accent)] transition-all duration-300 group-hover:w-full" />
          </Link>

          <CategoriesDropdown
            categories={categories.map((category) => ({
              id: category.id,
              name: category.name,
              slug: category.slug,
              color: category.color,
            }))}
          />
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <Link
            className="group relative flex items-center gap-2 leading-none text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)] transition hover:text-[var(--color-primary)] lg:hidden"
            href="/videolar"
          >
            <div className="relative flex h-4 w-4 items-center justify-center">
              <PlayCircle className="relative z-10 h-4 w-4 transition-transform group-hover:scale-110" />
              <span className="absolute h-full w-full animate-ping rounded-full bg-[var(--color-accent)] opacity-20" />
            </div>
            <span className="hidden sm:inline">Canlı Yayınlar</span>
            <span className="sm:hidden">Canlı</span>
            <span className="absolute -bottom-2.5 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-[var(--color-accent)] transition-all duration-300 group-hover:w-full" />
          </Link>

          <div className="hidden items-center gap-3 lg:flex">
            {sessionUser ? (
              <>
                {latestBulletin && sessionUser.isApproved && (
                  <HeaderBulletinTrigger bulletin={latestBulletin} />
                )}
                <UserMenu name={sessionUser.name} role={sessionUser.role} />
              </>
            ) : (
              <>
                <Link
                  className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-text-muted)] transition hover:text-[var(--color-primary)]"
                  href="/giris"
                >
                  Giriş Yap
                </Link>
                <Link
                  className="rounded-full bg-[var(--color-accent)] px-6 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-primary)] transition hover:bg-[var(--color-accent-dark)] shadow-lg shadow-[var(--color-accent)]/20"
                  href="/kayit"
                >
                  Üye Ol
                </Link>
              </>
            )}
          </div>

          <MobileMenu
            categories={categories.map((category) => ({
              id: category.id,
              name: category.name,
              slug: category.slug,
              color: category.color,
            }))}
            latestBulletin={latestBulletin}
            sessionUser={sessionUser}
          />
        </div>
      </Container>
      
      {sessionUser && !sessionUser.isApproved && (
        <div className="border-t border-black/5 bg-transparent py-2.5">
          <Container>
            <p className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
              <span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--color-accent)]" />
              Hesabınız onay bekliyor. Onaylandıktan sonra tüm içeriklere erişebilirsiniz.
            </p>
          </Container>
        </div>
      )}
    </header>
  );
}
