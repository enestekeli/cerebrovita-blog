import { BookOpen, CalendarDays, PlayCircle, ShieldCheck, Stethoscope, Users } from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Stethoscope,
    title: "Hekim odaklı oturumlar",
    text: "Uzman konuşmacılar tarafından hazırlanan canlı yayın kayıtları ve tematik dosyalar.",
  },
  {
    icon: Users,
    title: "Kod ile kontrollü erişim",
    text: "Doktor üyelikleri yalnızca admin tarafından üretilen tek kullanımlık erişim koduyla açılır.",
  },
  {
    icon: CalendarDays,
    title: "Düzenli arşiv akışı",
    text: "Yeni yayınlar haftalık ritimle arşive eklenir ve kategorik olarak gruplanır.",
  },
  {
    icon: ShieldCheck,
    title: "Korumalı izleme alanı",
    text: "Yetkili kullanıcıya açık, ayrı doğrulama ve rate-limit katmanlarıyla korunan bir yüzey.",
  },
];

export function VideoTeaser() {
  return (
    <section className="section-spacing">
      <div className="overflow-hidden rounded-[2rem] border border-[var(--color-border)] bg-[linear-gradient(135deg,#081018_0%,#112738_55%,#183d49_100%)] p-8 text-white shadow-[0_20px_70px_rgba(8,16,24,0.16)] md:p-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
          <div className="space-y-6">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.22em]">
              Video Arşivi
            </span>
            <h2 className="font-display max-w-2xl text-3xl font-bold leading-tight text-balance md:text-4xl">
              Doktorlar için ayrı tasarlanmış arşiv, blog akışının devamı gibi çalışır.
            </h2>
            <p className="max-w-2xl text-base leading-8 text-white/75">
              Public içerik tarafında başlayan okuma akışı, doktorlara açık yayın kayıtlarıyla daha
              derin bir profesyonel katmana taşınıyor. Yani burası ayrı bir ürün değil, aynı içerik
              sisteminin kontrollü ikinci yüzeyi.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-accent-dark)] hover:shadow-[0_8px_20px_rgba(13,148,136,0.4)]"
                href="/videolar"
              >
                <div className="relative flex items-center justify-center">
                  <PlayCircle className="absolute h-4 w-4 animate-ping opacity-75" />
                  <PlayCircle className="relative h-4 w-4" />
                </div>
                Arşivi incele
              </Link>
              <Link
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-medium transition hover:bg-white/10"
                href="/kayit"
              >
                <BookOpen className="h-4 w-4" />
                Doktor üyeliği oluştur
              </Link>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {features.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="group rounded-[1.5rem] border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:shadow-lg"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent)]/20">
                    <Icon className="h-5 w-5 text-[#99f6e4]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{title}</p>
                    <p className="mt-2 text-sm leading-7 text-white/75">{text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
