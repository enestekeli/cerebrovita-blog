"use client";

import { motion } from "framer-motion";
import { ArrowRight, Box } from "lucide-react";
import Link from "next/link";

export function CategoryStrip({
  categories,
}: {
  categories: {
    id: number;
    name: string;
    slug: string;
    color: string;
    description?: string | null;
  }[];
}) {
  if (categories.length === 0) return null;

  const visible = categories.slice(0, 6);

  return (
    <section className="relative left-1/2 right-1/2 w-screen -mx-[50vw] overflow-hidden bg-[#030712] py-20 lg:py-32">
      {/* Subtle Background Grid Pattern */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* Floating Ambient Lights */}
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-teal-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-purple-500/10 blur-[120px]" />

      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <div className="relative z-10">
            <h2 className="font-display text-3xl font-black tracking-tight text-white md:text-5xl">
              Odak Alanları
            </h2>
            <p className="mt-4 max-w-xl text-base text-white/60">
              Platformumuzda öne çıkan ana tıp disiplinleri. İlgilendiğiniz alanı seçerek en güncel içeriklere anında ulaşın.
            </p>
          </div>
          <Link
            href="/blog"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white/5 px-6 py-3 text-sm font-semibold text-white shadow-sm ring-1 ring-white/10 transition-all duration-300 hover:bg-white/10 hover:ring-white/30"
          >
            Tümünü Gör
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {visible.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={`/kategori/${category.slug}`}
                className="group relative flex h-[220px] flex-col justify-between overflow-hidden rounded-3xl bg-white/[0.02] p-8 ring-1 ring-white/10 transition-all duration-500 hover:-translate-y-2 hover:bg-white/[0.04] hover:ring-white/20 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
              >
                {/* Neon Glow Background */}
                <div
                  className="absolute -right-20 -top-20 h-48 w-48 rounded-full opacity-0 mix-blend-screen blur-[50px] transition-all duration-700 ease-out group-hover:scale-150 group-hover:opacity-40"
                  style={{ backgroundColor: category.color }}
                />
                
                {/* Bottom Line Accent */}
                <div 
                  className="absolute bottom-0 left-0 h-1 w-0 transition-all duration-500 group-hover:w-full"
                  style={{ backgroundColor: category.color }}
                />

                <div className="relative z-10 flex items-start justify-between">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10 transition-transform duration-500 group-hover:scale-110 group-hover:bg-white/10"
                    style={{ color: category.color }}
                  >
                    <Box className="h-5 w-5" />
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-white/40 ring-1 ring-white/10 transition-all duration-300 group-hover:bg-white group-hover:text-black group-hover:ring-white">
                    <ArrowRight className="h-4 w-4 -rotate-45 transition-transform duration-300 group-hover:rotate-0" />
                  </div>
                </div>

                <div className="relative z-10 mt-auto">
                  <h3 className="font-display text-2xl font-black tracking-tight text-white transition-colors duration-300">
                    {category.name}
                  </h3>
                  {category.description && (
                    <p className="mt-2 line-clamp-1 text-sm font-medium text-white/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      {category.description}
                    </p>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
