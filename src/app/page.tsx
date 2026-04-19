import { CategoryStrip } from "@/components/home/CategoryStrip";
import { FeaturedSection } from "@/components/home/FeaturedSection";
import { HeroSlider } from "@/components/home/HeroSlider";
import { LatestPosts } from "@/components/home/LatestPosts";
import { VideoTeaser } from "@/components/home/VideoTeaser";
import { Container } from "@/components/layout/Container";
import { getCategories, getFeaturedPosts, getLatestPosts, heroSlides } from "@/lib/content";

export const revalidate = 60;

export default async function Home() {
  const [featuredPosts, latestPosts, categories] = await Promise.all([
    getFeaturedPosts(),
    getLatestPosts(6),
    getCategories(),
  ]);

  return (
    <>
      <Container>
        <HeroSlider slides={heroSlides} />
        <FeaturedSection posts={featuredPosts} />
        <LatestPosts posts={latestPosts} />
        <CategoryStrip categories={categories} />
        <VideoTeaser />
      </Container>
    </>
  );
}
