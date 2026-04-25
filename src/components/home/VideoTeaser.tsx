"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen, PlayCircle, ShieldCheck, Stethoscope, Users } from "lucide-react";
import Link from "next/link";

const ease = [0.22, 1, 0.36, 1] as const;

const features = [
  {
    icon: Stethoscope,
    title: "Hekim Odaklı Oturumlar",
    text: "Uzman konuşmacılar tarafından hazırlanan canlı yayın kayıtları ve tematik içerikler.",
  },
  {
    icon: Users,
    title: "Kod ile Kontrollü Erişim",
    text: "Doktor üyelikleri yalnızca admin tarafından üretilen tek kullanımlık erişim koduyla açılır.",
  },
  {
    icon: ShieldCheck,
    title: "Korumalı İzleme Alanı",
    text: "Yetkili kullanıcıya açık, ayrı doğrulama katmanlarıyla korunan güvenli bir yüzey.",
  },
];

export function VideoTeaser() {
  return (
    <section className="relative left-1/2 right-1/2 my-16 w-screen -translate-x-1/2 py-24 md:my-32 md:py-32 lg:py-40">
      {/* Immersive Background */}
      <div className="absolute inset-0 overflow-hidden bg-[#050A14]">
        {/* Abstract animated glow shapes */}
        <motion.div
          animate={{ scale: [1, 1.05, 1], opacity: [0.1, 0.15, 0.1] }}
          className="pointer-events-none absolute -top-[40%] left-[-10%] h-[1000px] w-[1000px] rounded-full bg-[var(--color-accent)] blur-[120px]"
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.2, 0.15] }}
          className="pointer-events-none absolute bottom-[-30%] right-[-10%] h-[800px] w-[800px] rounded-full bg-[var(--color-accent-darker)] blur-[120px]"
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">

          {/* Left */}
          <div className="space-y-8">
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-accent)] backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent)] opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-accent)]"></span>
                </span>
                Özel Video Arşivi
              </span>
              <h2 className="font-display max-w-2xl text-4xl font-black leading-[1.1] tracking-tight text-white md:text-5xl lg:text-[3.5rem]">
                Sadece <span className="text-[var(--color-accent)]">Hekimlere Özel</span> İçerik Havuzu.
              </h2>
              <p className="max-w-lg text-base leading-relaxed text-white/70 md:text-lg">
                Haftalık ritimle büyüyen, kategorik olarak gruplanmış derinlemesine tıp içerikleri. Güvenli erişim ve akıcı video deneyimi.
              </p>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-4 pt-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: 0.2, ease }}
            >
              <Link
                className="group inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold text-[#050A14] shadow-[0_0_40px_rgba(255,255,255,0.15)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(255,255,255,0.25)]"
                href="/videolar"
              >
                <PlayCircle className="h-5 w-5 text-[var(--color-accent)]" />
                Arşivi İncele
              </Link>
              <Link
                className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-sm font-medium text-white backdrop-blur-sm transition-all duration-300 hover:border-white/30 hover:bg-white/10"
                href="/kayit"
              >
                <BookOpen className="h-4 w-4 text-white/70" />
                Üyelik Oluştur
                <ArrowRight className="h-4 w-4 opacity-50 transition-transform group-hover:translate-x-1 group-hover:opacity-100" />
              </Link>
            </motion.div>
          </div>

          {/* Right — staggered feature items */}
          <div className="flex flex-col gap-4 relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-b from-white/5 to-transparent opacity-50 blur-xl" />
            {features.map(({ icon: Icon, title, text }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.15, ease }}
                className="group relative flex items-start gap-5 rounded-2xl border border-white/5 bg-white/[0.02] p-6 backdrop-blur-sm transition-all duration-500 hover:border-white/10 hover:bg-white/[0.04]"
              >
                <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-r from-[var(--color-accent)]/0 via-[var(--color-accent)]/0 to-[var(--color-accent)]/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 ring-1 ring-[var(--color-accent)]/20 transition-transform duration-500 group-hover:scale-110">
                  <Icon className="h-5 w-5 text-[var(--color-accent)]" />
                </div>
                <div>
                  <p className="text-base font-bold text-white md:text-lg">{title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/60 transition-colors duration-300 group-hover:text-white/80">{text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
