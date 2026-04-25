"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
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

  return (
    <section className="section-spacing py-12 md:py-16">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 md:text-2xl">
          İlginizi Çekebilecek Konular
        </h2>
      </div>
      
      <div className="flex flex-wrap items-center gap-3 md:gap-4">
        {categories.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Link
              href={`/kategori/${category.slug}`}
              className="group flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-[15px] font-medium text-slate-600 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 hover:shadow"
            >
              <span 
                className="h-2 w-2 rounded-full" 
                style={{ backgroundColor: category.color || "var(--color-primary)" }}
              />
              {category.name}
            </Link>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: categories.length * 0.05 }}
        >
          <Link
            href="/blog"
            className="group flex items-center gap-2 rounded-full border border-transparent bg-slate-100 px-5 py-2.5 text-[15px] font-medium text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-200 hover:shadow"
          >
            Tümünü Gör
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
