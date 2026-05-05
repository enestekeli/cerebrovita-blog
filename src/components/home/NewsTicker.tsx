"use client";

import { motion } from "framer-motion";

const tickerItems = [
  "Bilişsel Rehber: Sağlık Profesyonelleri İçin Bilimsel İçerik Platformu",
  "Yeni Canlı Yayınlar Çok Yakında Yayında Olacak!",
  "Aylık Bültenimize Abone Olmayı Unutmayın.",
  "Nöroloji ve Beslenme Dünyasından Güncel Gelişmeler...",
];

export function NewsTicker() {
  return (
    <div className="relative flex overflow-hidden border-b border-[var(--color-border)] bg-white py-2">
      <div className="flex h-full items-center bg-[var(--color-accent)] px-4 py-1">
        <span className="text-[10px] font-black uppercase tracking-widest text-white">DUYURULAR</span>
      </div>
      
      <div className="relative flex flex-1 overflow-hidden">
        <motion.div
          animate={{ x: "-50%" }}
          transition={{
            duration: 30,
            ease: "linear",
            repeat: Infinity,
          }}
          className="flex whitespace-nowrap"
        >
          {/* We duplicate items for seamless loop */}
          {[...tickerItems, ...tickerItems].map((item, index) => (
            <div
              key={index}
              className="flex items-center px-12 text-[11px] font-bold uppercase tracking-wider text-[var(--color-primary)]"
            >
              <span className="mr-3 h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
              {item}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
