import { Hero } from '@/components/home/Hero';
import { LatestNews } from '@/components/home/LatestNews';
import { VideoHighlights } from '@/components/home/VideoHighlights';
import { SchedulePreview } from '@/components/home/SchedulePreview';
import { getNews, getPrograms, getSiteSettings, getVideos } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [settings, featuredNews, featuredVideos, programs] = await Promise.all([
    getSiteSettings(),
    getNews(true),
    getVideos(true),
    getPrograms(),
  ]);

  return (
    <>
      <Hero settings={settings} />
      <LatestNews articles={featuredNews} />
      <VideoHighlights videos={featuredVideos} />
      <SchedulePreview programs={programs} />
    </>
  );
}
