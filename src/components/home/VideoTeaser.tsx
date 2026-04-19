import Link from "next/link";
import { BookOpen, CalendarDays, PlayCircle, ShieldCheck, Stethoscope, Users } from "lucide-react";

const features = [
  {
    icon: Stethoscope,
    text: "Uzman hekimler tarafından hazırlanan içerikler",
  },
  {
    icon: Users,
    text: "Doktorlara özel içerik erişimi",
  },
  {
    icon: CalendarDays,
    text: "Her hafta yeni canlı yayın arşivi",
  },
  {
    icon: ShieldCheck,
    text: "Güvenli ve şifreli erişim altyapısı",
  },
];

export function VideoTeaser() {
  return (
    <section className="section-spacing">
      <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[linear-gradient(135deg,#0b0f14_0%,#163142_100%)] p-8 text-white md:p-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
          <div className="space-y-6">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.22em]">
              Video Arşivi
            </span>
            <h2 className="font-display text-3xl font-bold leading-tight md:text-4xl">
              Doktor üyeler için arşivlenmiş canlı yayın kütüphanesine erişim hazır.
            </h2>
            <p className="max-w-2xl text-base leading-8 text-white/75">
              Cerebrovita&apos;nın doktora özel içerik platformuna erişmek için üyeliğinizi oluşturun ve canlı yayın arşivinin tüm içeriklerinden yararlanın.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                className="group relative inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-accent-dark)] hover:shadow-[0_8px_20px_rgba(13,148,136,0.4)]"
                href="/videolar"
              >
                <div className="relative flex items-center justify-center">
                  <PlayCircle className="absolute h-4 w-4 animate-ping opacity-75" />
                  <PlayCircle className="relative h-4 w-4" />
                </div>
                Videoları İncele
              </Link>
              <Link
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-medium transition hover:bg-white/10"
                href="/kayit"
              >
                <BookOpen className="h-4 w-4" />
                Üye Ol
              </Link>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {features.map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="group flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:shadow-lg"
              >
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent)]/20">
                  <Icon className="h-4 w-4 text-[var(--color-accent)]" style={{ color: "#5eead4" }} />
                </div>
                <p className="text-sm leading-7 text-white/80">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
