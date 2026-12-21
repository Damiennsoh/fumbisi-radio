import Link from 'next/link';
import { Radio, Play } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-radio-dark via-radio-slate to-radio-dark text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 25% 25%, white 2px, transparent 2px)', backgroundSize: '40px 40px' }} />
      <div className="container-custom relative py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-6">
            <span className="inline-flex items-center gap-2 bg-radio-red/20 text-radio-red px-4 py-1 rounded-full text-sm font-semibold border border-radio-red/30">
              <Radio size={16} /> LIVE ON AIR • 95.5 FM
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight mb-6">
            The Voice of <span className="text-radio-red">Builsa South</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
            Broadcasting news, culture, agriculture, and community updates from the heart of Fumbisi to the entire Upper East Region.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/schedule" className="btn-primary flex items-center gap-2"><Play size={20} /> View Today's Schedule</Link>
            <Link href="/news" className="bg-white/10 backdrop-blur border-2 border-white/20 text-white hover:bg-white hover:text-radio-dark font-semibold px-6 py-3 rounded-lg transition">
              Read Latest News
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
