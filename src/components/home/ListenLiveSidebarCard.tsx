'use client';

import { Radio, Play, Pause } from 'lucide-react';
import { useListenLive } from '@/components/layout/ListenLiveBar';

export function ListenLiveSidebarCard({
  stationName,
  frequency,
}: {
  stationName: string;
  frequency: string;
}) {
  const { isPlaying, openAndToggle } = useListenLive();

  return (
    <div className="bg-radio-dark text-white rounded-2xl p-5 shadow-sm space-y-3">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-radio-red">
          <Radio size={14} /> On Air Now
        </span>
        <span className="text-xs bg-white/10 px-2.5 py-0.5 rounded-full">{frequency}</span>
      </div>
      <div className="font-display font-bold text-lg leading-snug">{stationName}</div>
      <p className="text-xs text-gray-300">
        Click below to listen to our live broadcast or latest station audio.
      </p>
      <button
        type="button"
        onClick={openAndToggle}
        className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm py-2.5 px-4 rounded-xl transition"
      >
        {isPlaying ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
        {isPlaying ? 'Pause Stream' : 'Listen Live'}
      </button>
    </div>
  );
}
