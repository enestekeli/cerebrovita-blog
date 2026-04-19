"use client";

import DOMPurify from "isomorphic-dompurify";

export function PostContent({ content }: { content: string }) {
  const sanitized = DOMPurify.sanitize(content, {
    USE_PROFILES: { html: true },
  });

  return (
    <article
      className={[
        "prose prose-slate max-w-none",
        // Başlıklar
        "prose-headings:font-display prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-[var(--color-primary)]",
        "prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4",
        "prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3",
        // Paragraf
        "prose-p:text-base prose-p:leading-[1.9] prose-p:text-[#334155]",
        // İlk paragraf biraz daha büyük
        "[&>p:first-of-type]:text-lg [&>p:first-of-type]:leading-8 [&>p:first-of-type]:text-[#1e293b]",
        // Linkler
        "prose-a:text-[var(--color-accent)] prose-a:font-medium prose-a:no-underline hover:prose-a:underline",
        // Görseller
        "prose-img:rounded-2xl prose-img:shadow-md prose-img:transition-transform prose-img:duration-500 hover:prose-img:scale-[1.02] hover:prose-img:shadow-lg",
        // Bold
        "prose-strong:text-[var(--color-primary)] prose-strong:font-semibold",
        // Blockquote
        "prose-blockquote:relative prose-blockquote:overflow-hidden prose-blockquote:border-l-[3px] prose-blockquote:border-[var(--color-accent)] prose-blockquote:bg-[var(--color-bg-soft)] prose-blockquote:rounded-r-xl prose-blockquote:px-8 prose-blockquote:py-6 prose-blockquote:not-italic prose-blockquote:text-[var(--color-text-muted)] prose-blockquote:before:content-['\"'] prose-blockquote:before:absolute prose-blockquote:before:text-[140px] prose-blockquote:before:font-serif prose-blockquote:before:text-[var(--color-accent)] prose-blockquote:before:-top-8 prose-blockquote:before:-right-2 prose-blockquote:before:opacity-10 prose-blockquote:shadow-sm",
        // Liste
        "prose-li:leading-[1.9] prose-li:text-[#334155]",
        "prose-ul:space-y-1 prose-ol:space-y-1",
        // Code
        "prose-code:text-[var(--color-accent-darker)] prose-code:bg-[var(--color-bg-soft)] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:font-normal prose-code:before:content-none prose-code:after:content-none",
      ].join(" ")}
      dangerouslySetInnerHTML={{ __html: sanitized }}
    />
  );
}
