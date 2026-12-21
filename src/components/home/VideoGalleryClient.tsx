'use client';

import { useState } from 'react';
import { Play, X } from 'lucide-react';
import type { VideoItem } from '@/types/database';

export function VideoGalleryClient({
  videos,
  dark = false,
}: {
  videos: VideoItem[];
  dark?: boolean;
}) {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  return (
    <>
      <div className={`grid md:grid-cols-2 ${dark ? '' : 'lg:grid-cols-3'} gap-8`}>
        {videos.map((vid) => {
          const thumb = `https://img.youtube.com/vi/${vid.youtube_id}/hqdefault.jpg`;
          return (
            <button
              type="button"
              key={vid.id}
              onClick={() => setActiveVideo(vid)}
              className="group text-left cursor-pointer"
            >
              <div className="relative aspect-video rounded-xl overflow-hidden mb-4 bg-gray-800">
                <img
                  src={thumb}
                  alt={vid.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition">
                  <div className="w-16 h-16 bg-radio-red rounded-full flex items-center justify-center shadow-lg">
                    <Play size={32} className="text-white ml-1" />
                  </div>
                </div>
              </div>
              <h3
                className={`font-display text-lg font-bold transition ${
                  dark ? 'text-white group-hover:text-radio-red' : 'text-radio-dark group-hover:text-radio-red'
                }`}
              >
                {vid.title}
              </h3>
              {vid.description && (
                <p className={`text-sm mt-1 line-clamp-2 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {vid.description}
                </p>
              )}
            </button>
          );
        })}
      </div>

      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="bg-radio-dark rounded-2xl overflow-hidden w-full max-w-4xl shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 text-white">
              <h3 className="font-display font-semibold text-lg truncate pr-4">
                {activeVideo.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="p-1.5 rounded-lg hover:bg-white/10 transition"
                aria-label="Close video"
              >
                <X size={20} />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.youtube_id}?autoplay=1`}
                title={activeVideo.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
