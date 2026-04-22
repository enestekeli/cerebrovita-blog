import { CategoryStrip } from "@/components/home/CategoryStrip";
import { EditorialGrid } from "@/components/home/EditorialGrid";
import { HeroSlider } from "@/components/home/HeroSlider";
import { VideoTeaser } from "@/components/home/VideoTeaser";
import { Container } from "@/components/layout/Container";
import { getCategories, getFeaturedPosts, getHeroSlides, getLatestPosts } from "@/lib/content";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { jsonLdScriptContent } from "@/lib/utils";

export const revalidate = 60;

export default async function Home() {
  const [featuredPosts, latestPosts, categories, heroSlides] = await Promise.all([
    getFeaturedPosts(),
    getLatestPosts(7),
    getCategories(),
    getHeroSlides(),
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

      <EditorialGrid featured={featuredPosts} latest={latestPosts} />

      <VideoTeaser />

      <CategoryStrip categories={categories} />
    </Container>
  );
}
