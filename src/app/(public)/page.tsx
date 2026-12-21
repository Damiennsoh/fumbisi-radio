import { Hero } from '@/components/home/Hero';
import { EditorialNewsPortal } from '@/components/home/EditorialNewsPortal';
import { VideoHighlights } from '@/components/home/VideoHighlights';
import { SchedulePreview } from '@/components/home/SchedulePreview';
import { Footer } from '@/components/layout/Footer';
import { getNews, getPrograms, getSiteSettings, getVideos } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [settings, featuredNews, allNews, featuredVideos, programs] = await Promise.all([
    getSiteSettings(),
    getNews(true),
    getNews(false),
    getVideos(true),
    getPrograms(),
  ]);

  return (
    <>
      <Hero settings={settings} programs={programs} />
      <EditorialNewsPortal
        featuredArticles={featuredNews}
        allArticles={allNews}
        settings={settings}
      />
      {featuredVideos.length > 0 && <VideoHighlights videos={featuredVideos} />}
      <SchedulePreview programs={programs} />
      <Footer settings={settings} />
    </>
  );
}
