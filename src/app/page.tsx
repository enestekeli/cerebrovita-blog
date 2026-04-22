import Link from "next/link";
import { CategoryStrip } from "@/components/home/CategoryStrip";
import { FeaturedSection } from "@/components/home/FeaturedSection";
import { HeroSlider } from "@/components/home/HeroSlider";
import { LatestPosts } from "@/components/home/LatestPosts";
import { VideoTeaser } from "@/components/home/VideoTeaser";
import { Container } from "@/components/layout/Container";
import { getCategories, getFeaturedPosts, getHeroSlides, getHomepageStats, getLatestPosts } from "@/lib/content";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { jsonLdScriptContent } from "@/lib/utils";

export const revalidate = 60;

export default async function Home() {
  const [featuredPosts, latestPosts, categories, heroSlides, signals] = await Promise.all([
    getFeaturedPosts(),
    getLatestPosts(6),
    getCategories(),
    getHeroSlides(),
    getHomepageStats(),
  ]);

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

      {/* Stats band — only render when data exists */}
      {signals.length > 0 && (
        <div className="my-1 flex divide-x divide-[var(--color-border)] overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-[0_4px_20px_rgba(15,23,42,0.06)]">
          {signals.map((signal) => (
            <div key={signal.label} className="flex-1 px-4 py-5 text-center sm:px-6">
              <p className="font-display text-2xl font-black text-[var(--color-primary)] sm:text-3xl md:text-4xl">
                {signal.value}
              </p>
              <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-text-muted)] sm:text-xs">
                {signal.label}
              </p>
            </div>
          ))}
        </div>
      )}

      <FeaturedSection posts={featuredPosts} />
      <LatestPosts posts={latestPosts} />
      <CategoryStrip categories={categories} />
      <VideoTeaser />
    </Container>
  );
}
