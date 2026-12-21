import { Hero } from '@/components/home/Hero';
import { LatestNews } from '@/components/home/LatestNews';
import { VideoHighlights } from '@/components/home/VideoHighlights';
import { SchedulePreview } from '@/components/home/SchedulePreview';

export default function HomePage() {
  return (
    <>
      <Hero />
      <LatestNews />
      <VideoHighlights />
      <SchedulePreview />
    </>
  );
}
