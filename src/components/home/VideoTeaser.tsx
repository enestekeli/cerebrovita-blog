"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen, PlayCircle, ShieldCheck, Stethoscope, Users } from "lucide-react";
import Link from "next/link";

const ease = [0.22, 1, 0.36, 1] as const;

const features = [
  {
    icon: Stethoscope,
    title: "Hekim odaklı oturumlar",
    text: "Uzman konuşmacılar tarafından hazırlanan canlı yayın kayıtları ve tematik içerikler.",
  },
  {
    icon: Users,
    title: "Kod ile kontrollü erişim",
    text: "Doktor üyelikleri yalnızca admin tarafından üretilen tek kullanımlık erişim koduyla açılır.",
  },
  {
    icon: ShieldCheck,
    title: "Korumalı izleme alanı",
    text: "Yetkili kullanıcıya açık, ayrı doğrulama katmanlarıyla korunan güvenli bir yüzey.",
  },
];

export function VideoTeaser() {
  return (
    <section className="section-spacing">
      <div className="relative overflow-hidden rounded-[2rem] shadow-[0_24px_80px_rgba(8,16,24,0.22)]">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#060e18_0%,#0d2234_50%,#163040_100%)]" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--color-accent)]/20 blur-[80px]" />
        <div className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-[var(--color-accent)]/10 blur-[60px]" />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-10 right-0 font-display text-[260px] font-black leading-none text-white/[0.03] select-none"
        >
          V
        </div>

        <div className="relative z-10 p-8 text-white md:p-12 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">

            {/* Left */}
            <div className="space-y-7">
              <motion.div
                className="space-y-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--color-accent)]" />
                  Video Arşivi
                </span>
                <h2 className="font-display max-w-xl text-3xl font-black leading-tight text-balance md:text-4xl lg:text-[2.6rem]">
                  Doktorlar için ayrı tasarlanmış arşiv, blog akışının devamı gibi çalışır.
                </h2>
                <p className="max-w-md text-sm leading-7 text-white/65">
                  Haftalık ritimle büyüyen, kategorik olarak gruplanmış içerikler — yalnızca yetkili hekimler için.
                </p>
              </motion.div>

              <motion.div
                className="flex flex-wrap gap-3"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: 0.15, ease }}
              >
                <Link
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-bold text-white shadow-[0_0_30px_rgba(13,148,136,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-accent-dark)] hover:shadow-[0_8px_30px_rgba(13,148,136,0.55)]"
                  href="/videolar"
                >
                  <div className="relative flex items-center justify-center">
                    <PlayCircle className="absolute h-4 w-4 animate-ping opacity-60" />
                    <PlayCircle className="relative h-4 w-4" />
                  </div>
                  Arşivi incele
                </Link>
                <Link
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium transition-all duration-300 hover:border-white/40 hover:bg-white/10"
                  href="/kayit"
                >
                  <BookOpen className="h-4 w-4" />
                  Doktor üyeliği oluştur
                  <ArrowRight className="h-4 w-4 opacity-60" />
                </Link>
              </motion.div>
            </div>

            {/* Right — staggered feature items */}
            <div className="flex flex-col gap-3">
              {features.map(({ icon: Icon, title, text }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease }}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:border-white/20 hover:bg-white/10"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent)]/25">
                    <Icon className="h-4 w-4 text-[var(--color-accent)]" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{title}</p>
                    <p className="mt-1 text-xs leading-6 text-white/65">{text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
