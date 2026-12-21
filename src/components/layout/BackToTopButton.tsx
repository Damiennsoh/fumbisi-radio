'use client';

import { ArrowUp } from 'lucide-react';

export function BackToTopButton() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-300 hover:text-white bg-white/10 hover:bg-radio-red px-3 py-1.5 rounded-full transition"
    >
      <ArrowUp size={14} /> Back to top
    </button>
  );
}
