"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { isInternalImageProxy } from "@/lib/utils";

export function ParallaxHero({
  src,
  alt,
  postId,
}: {
  src: string;
  alt: string;
  postId: number;
}) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const attachListener = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", attachListener, { passive: true });
    return () => window.removeEventListener("scroll", attachListener);
  }, []);

  return (
    <div
      className="relative w-full overflow-hidden bg-[var(--color-primary)]"
      style={
        {
          aspectRatio: "21/7",
          viewTransitionName: `post-img-${postId}`,
        } as React.CSSProperties
      }
    >
      <div
        className="absolute inset-0 h-[120%] w-full"
        style={{ transform: `translateY(${scrollY * 0.4}px)` }}
      >
        <Image
          alt={alt}
          className="object-cover"
          fill
          priority
          sizes="100vw"
          src={src}
          unoptimized={isInternalImageProxy(src)}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/70 via-[#0f172a]/20 to-transparent" />
    </div>
  );
}
