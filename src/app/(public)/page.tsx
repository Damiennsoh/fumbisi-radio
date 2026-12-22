import { Hero } from '@/components/home/Hero';
import { EditorialNewsPortal } from '@/components/home/EditorialNewsPortal';
import { VideoHighlights } from '@/components/home/VideoHighlights';
import { SchedulePreview } from '@/components/home/SchedulePreview';
import { Footer } from '@/components/layout/Footer';
import { getNews, getNewsCategories, getPrograms, getSiteSettings, getVideos } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [settings, featuredNews, allNews, categories, featuredVideos, programs] = await Promise.all([
    getSiteSettings(),
    getNews(true),
    getNews(false),
    getNewsCategories(),
    getVideos(true),
    getPrograms(),
  ]);

  const heroHeadlines = featuredNews.length > 0 ? featuredNews : allNews.slice(0, 5);

  return (
    <>
      <Hero settings={settings} programs={programs} headlineArticles={heroHeadlines} />
      <EditorialNewsPortal
        featuredArticles={featuredNews}
        allArticles={allNews}
        categories={categories}
        settings={settings}
      />
      {featuredVideos.length > 0 && <VideoHighlights videos={featuredVideos} />}
      <SchedulePreview programs={programs} />
      <Footer settings={settings} />
    </>
  );
}
