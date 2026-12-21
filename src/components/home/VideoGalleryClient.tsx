'use client';

import { ExternalLink, Play } from 'lucide-react';
import type { VideoItem } from '@/types/database';

export function VideoGalleryClient({
  videos,
  dark = false,
}: {
  videos: VideoItem[];
  dark?: boolean;
}) {
  return (
    <div className={`grid md:grid-cols-2 ${dark ? '' : 'lg:grid-cols-3'} gap-8`}>
      {videos.map((video) => {
        const href = video.video_url || video.youtube_url;
        const thumbnail = video.thumbnail_url || (video.youtube_id
          ? `https://img.youtube.com/vi/${video.youtube_id}/hqdefault.jpg`
          : '/placeholder.svg?height=360&width=640');
        if (!href || !/^https?:\/\//i.test(href)) return null;
        return (
          <a
            key={video.id}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group text-left"
            aria-label={`Watch ${video.title} on the hosting platform (opens in a new tab)`}
          >
            <div className="relative aspect-video overflow-hidden rounded-xl mb-4 bg-gray-800">
              <img
                src={thumbnail}
                alt={`${video.title} video thumbnail`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition">
                <div className="w-16 h-16 bg-radio-red rounded-full flex items-center justify-center shadow-lg">
                  <Play size={32} className="text-white ml-1" aria-hidden="true" />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3">
              <h3 className={`font-display text-lg font-bold transition ${dark ? 'text-white group-hover:text-radio-red' : 'text-radio-dark group-hover:text-radio-red'}`}>
                {video.title}
              </h3>
              <ExternalLink size={16} className={dark ? 'text-gray-400' : 'text-gray-500'} aria-hidden="true" />
            </div>
            {video.description && (
              <p className={`text-sm mt-1 line-clamp-2 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                {video.description}
              </p>
            )}
          </a>
        );
      })}
    </div>
  );
}
