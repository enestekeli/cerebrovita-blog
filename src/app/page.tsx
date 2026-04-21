import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CategoryStrip } from "@/components/home/CategoryStrip";
import { FeaturedSection } from "@/components/home/FeaturedSection";
import { HeroSlider } from "@/components/home/HeroSlider";
import { LatestPosts } from "@/components/home/LatestPosts";
import { VideoTeaser } from "@/components/home/VideoTeaser";
import { Container } from "@/components/layout/Container";
import { getCategories, getFeaturedPosts, getLatestPosts, heroSlides } from "@/lib/content";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { jsonLdScriptContent } from "@/lib/utils";

export const revalidate = 60;

const signals = [
  { value: "15+", label: "Editoryal makale" },
  { value: "3", label: "Ana odak alanı" },
  { value: "Haftalık", label: "Yayın ritmi" },
];

export default async function Home() {
  const [featuredPosts, latestPosts, categories] = await Promise.all([
    getFeaturedPosts(),
    getLatestPosts(6),
    getCategories(),
  ]);

  const leadStory = featuredPosts[0] ?? latestPosts[0] ?? null;

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: absoluteUrl("/"),
    description: siteConfig.description,
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${absoluteUrl("/blog")}?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: absoluteUrl("/"),
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/image_540.webp"),
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: siteConfig.email,
      contactType: "customer support",
    },
  };

  return (
    <Container>
      <script dangerouslySetInnerHTML={{ __html: jsonLdScriptContent(websiteSchema) }} type="application/ld+json" />
      <script dangerouslySetInnerHTML={{ __html: jsonLdScriptContent(organizationSchema) }} type="application/ld+json" />
      <HeroSlider slides={heroSlides} />

      <section className="section-spacing pt-10 md:pt-14">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)]">
          <div className="editorial-panel p-7 md:p-9">
            <p className="eyebrow">Editoryal Çerçeve</p>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_240px] lg:items-end">
              <div className="space-y-4">
                <h2 className="section-title max-w-2xl text-balance">
                  Bilimsel içeriği yalnızca yayınlamıyor, okunabilir bir karar desteğine dönüştürüyoruz.
                </h2>
              </div>

              <div className="rounded-[1.75rem] border border-[var(--color-border)] bg-white/75 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                  Bu hafta öne çıkan
                </p>
                <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-[var(--color-primary)]">
                  {leadStory?.title ?? "Yeni yazılar yayına girdikçe burada öne çıkarılacak."}
                </h3>
                <Link
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent-darker)] transition hover:gap-3"
                  href={leadStory ? `/blog/${leadStory.slug}` : "/blog"}
                >
                  {leadStory ? "Kapak dosyasını aç" : "Blog akışını incele"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {signals.map((signal) => (
              <div
                key={signal.label}
                className="rounded-[1.75rem] border border-[var(--color-border)] bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.05)]"
              >
                <p className="font-display text-3xl font-bold text-[var(--color-primary)]">
                  {signal.value}
                </p>
                <p className="mt-2 text-sm leading-7 text-[var(--color-text-muted)]">
                  {signal.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeaturedSection posts={featuredPosts} />
      <LatestPosts posts={latestPosts} />
      <CategoryStrip categories={categories} />
      <VideoTeaser />
    </Container>
  );
}
