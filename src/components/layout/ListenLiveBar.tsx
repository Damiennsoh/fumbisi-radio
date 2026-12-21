'use client';

import { createContext, useContext, useRef, useState } from 'react';
import Link from 'next/link';
import { Radio, Play, Pause, X, Volume2 } from 'lucide-react';
import type { SiteSettings } from '@/types/database';

interface ListenLiveContextValue {
  isOpen: boolean;
  isPlaying: boolean;
  openAndToggle: () => void;
}

const ListenLiveContext = createContext<ListenLiveContextValue>({
  isOpen: false,
  isPlaying: false,
  openAndToggle: () => {},
});

export function useListenLive() {
  return useContext(ListenLiveContext);
}

export function ListenLiveProvider({
  children,
  settings,
  latestAudioUrl,
  latestAudioTitle,
}: {
  children: React.ReactNode;
  settings: SiteSettings;
  latestAudioUrl?: string;
  latestAudioTitle?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const streamUrl = settings.live_stream_url?.trim() || latestAudioUrl?.trim() || '';
  const isLiveStream = Boolean(settings.live_stream_url?.trim());

  const openAndToggle = () => {
    setIsOpen(true);
    if (!streamUrl) return;

    if (!audioRef.current) {
      audioRef.current = new Audio(streamUrl);
      audioRef.current.onended = () => setIsPlaying(false);
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const closeBar = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
    setIsOpen(false);
  };

  return (
    <ListenLiveContext.Provider value={{ isOpen, isPlaying, openAndToggle }}>
      {children}
      {isOpen && (
        <div className="fixed bottom-0 inset-x-0 z-50 bg-radio-dark text-white border-t border-white/15 shadow-2xl">
          <div className="container-custom py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              {streamUrl ? (
                <button
                  type="button"
                  onClick={openAndToggle}
                  className="w-10 h-10 bg-radio-red hover:bg-radio-red-dark rounded-full flex items-center justify-center shrink-0 transition"
                  aria-label={isPlaying ? 'Pause stream' : 'Play stream'}
                >
                  {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
                </button>
              ) : (
                <div className="w-10 h-10 bg-radio-red/20 text-radio-red rounded-full flex items-center justify-center shrink-0">
                  <Radio size={18} />
                </div>
              )}

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider bg-radio-red px-2 py-0.5 rounded text-white">
                    <Volume2 size={11} /> {isLiveStream ? 'LIVE STREAM' : settings.station_frequency}
                  </span>
                  <span className="font-display font-semibold text-sm truncate">
                    {isLiveStream
                      ? `${settings.station_name} (${settings.station_frequency})`
                      : latestAudioTitle || `${settings.station_name} • On Air on ${settings.station_frequency}`}
                  </span>
                </div>
                <p className="text-xs text-gray-300 truncate mt-0.5">
                  {streamUrl
                    ? isLiveStream
                      ? 'Streaming live from Fumbisi, Builsa South.'
                      : 'Playing latest broadcast from Audio & Podcasts.'
                    : 'Broadcasts live on 99.7 FM in Builsa South. Online stream URL can be configured in Admin Settings.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/audio"
                className="hidden sm:inline-block text-xs font-semibold text-amber-400 hover:underline"
              >
                Audio &amp; Podcasts →
              </Link>
              <button
                type="button"
                onClick={closeBar}
                className="p-1.5 rounded-lg hover:bg-white/10 text-gray-300 hover:text-white"
                aria-label="Close player"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </ListenLiveContext.Provider>
  );
}
