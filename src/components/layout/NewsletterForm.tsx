"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    // Simulated delay — newsletter entegrasyonu Faz 5'te eklenecek
    await new Promise((r) => setTimeout(r, 800));
    setStatus("success");
  }

  if (status === "success") {
    return (
      <div className="flex w-full items-center gap-3 md:w-auto">
        <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--color-accent)]" />
        <p className="text-sm font-semibold text-white">Kaydınız alındı, teşekkürler!</p>
      </div>
    );
  }

  return (
    <form className="flex w-full gap-2 md:w-auto" onSubmit={handleSubmit}>
      <input
        className="flex-1 rounded-full border border-white/10 bg-black/20 px-5 py-3 text-sm text-white placeholder-white/40 focus:border-[var(--color-accent)] focus:outline-none focus:ring-1 focus:ring-[var(--color-accent)] md:w-72"
        placeholder="E-posta adresiniz"
        required
        type="email"
      />
      <button
        className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-[var(--color-primary)] transition hover:scale-105 hover:bg-[var(--color-accent-dark)] hover:text-white disabled:opacity-60"
        disabled={status === "loading"}
        type="submit"
      >
        {status === "loading" && <Loader2 className="h-4 w-4 animate-spin" />}
        Kayıt Ol
      </button>
    </form>
  );
}
