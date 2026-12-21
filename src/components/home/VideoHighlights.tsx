import { Play } from 'lucide-react';

const mockVideos = [
  { title: 'Chief of Fumbisi Addresses Youth Employment', thumb: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg' },
  { title: 'Harvest Festival Highlights 2026', thumb: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg' },
];

export function VideoHighlights() {
  return (
    <section className="section-padding bg-radio-dark text-white">
      <div className="container-custom">
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-12">Video Highlights</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {mockVideos.map((vid) => (
            <div key={vid.title} className="group cursor-pointer">
              <div className="relative aspect-video rounded-xl overflow-hidden mb-4">
                <img src={vid.thumb} alt={vid.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition">
                  <div className="w-16 h-16 bg-radio-red rounded-full flex items-center justify-center shadow-lg">
                    <Play size={32} className="text-white ml-1" />
                  </div>
                </div>
              </div>
              <h3 className="font-display text-lg font-bold">{vid.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
