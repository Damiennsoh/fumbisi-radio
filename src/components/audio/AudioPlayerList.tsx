'use client';

import { useRef, useState } from 'react';
import { Play, Pause, Clock, Volume2 } from 'lucide-react';
import type { AudioItem } from '@/types/database';

export function AudioPlayerList({ audios }: { audios: AudioItem[] }) {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = (clip: AudioItem) => {
    if (!clip.audio_url) return;

    if (playingId === clip.id) {
      audioRef.current?.pause();
      setPlayingId(null);
      return;
    }

    if (audioRef.current) {
      audioRef.current.pause();
    }
    const audio = new Audio(clip.audio_url);
    audioRef.current = audio;
    audio.onended = () => setPlayingId(null);
    audio.play().catch(() => setPlayingId(null));
    setPlayingId(clip.id);
  };

  return (
    <div className="space-y-4">
      {audios.map((clip) => {
        const isPlaying = playingId === clip.id;
        return (
          <div
            key={clip.id}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col sm:flex-row sm:items-center gap-5"
          >
            <button
              type="button"
              onClick={() => togglePlay(clip)}
              disabled={!clip.audio_url}
              title={clip.audio_url ? (isPlaying ? 'Pause' : 'Play') : 'Audio file not uploaded yet'}
              className="w-14 h-14 bg-radio-red disabled:bg-gray-300 rounded-full flex items-center justify-center text-white shrink-0 hover:bg-radio-red-dark transition"
            >
              {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
            </button>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold uppercase tracking-wide text-radio-red mb-1">
                {clip.category}
              </div>
              <h3 className="font-display text-lg font-bold text-radio-dark mb-1">{clip.title}</h3>
              {clip.description && <p className="text-sm text-gray-600 mb-2">{clip.description}</p>}
              <div className="flex items-center gap-4 text-sm text-gray-500">
                {clip.duration && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={14} /> {clip.duration}
                  </span>
                )}
                {clip.audio_url ? (
                  <span className="inline-flex items-center gap-1.5 text-green-700">
                    <Volume2 size={14} /> {isPlaying ? 'Playing...' : 'Ready to play'}
                  </span>
                ) : (
                  <span className="text-xs text-gray-400">Preview placeholder</span>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
