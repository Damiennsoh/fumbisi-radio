import Link from 'next/link';
import type { VideoItem } from '@/types/database';
import { VideoGalleryClient } from './VideoGalleryClient';

export function VideoHighlights({ videos }: { videos: VideoItem[] }) {
  return (
    <section className="section-padding bg-radio-dark text-white">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold">Video Highlights</h2>
          <Link href="/videos" className="text-radio-red font-semibold hover:underline">
            View All Videos →
          </Link>
        </div>
        <VideoGalleryClient videos={videos} dark />
      </div>
    </section>
  );
}
