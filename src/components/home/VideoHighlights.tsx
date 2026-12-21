import Link from 'next/link';
import type { VideoItem } from '@/types/database';
import { VideoGalleryClient } from './VideoGalleryClient';

export function VideoHighlights({ videos }: { videos: VideoItem[] }) {
  return (
    <section className="section-padding bg-radio-dark text-white">
      <div className="container-custom">
        <div className="mb-8 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Video Highlights</h2>
          <Link href="/videos" className="whitespace-nowrap text-radio-red font-semibold hover:underline">
            View All Videos →
          </Link>
        </div>
        {videos.length > 0 ? (
          <VideoGalleryClient videos={videos} dark />
        ) : (
          <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-radio-red">Coming soon</p>
            <p className="mt-3 text-gray-300">
              Video highlights will appear here once recordings are ready to share.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
