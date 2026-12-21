import { Play } from 'lucide-react';

const mockVideos = Array.from({ length: 6 }).map((_, i) => ({
  title: `News Segment Video Highlight ${i + 1}`,
  thumb: i % 2 === 0 ? 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg' : 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
}));

export default function VideosPage() {
  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-radio-dark mb-4">Video Gallery</h1>
          <p className="text-lg text-gray-700">Watch news-worthy segments, community events, and interviews.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockVideos.map((vid, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative aspect-video rounded-xl overflow-hidden mb-4 bg-gray-200">
                <img src={vid.thumb} alt={vid.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition">
                  <div className="w-16 h-16 bg-radio-red rounded-full flex items-center justify-center shadow-lg">
                    <Play size={32} className="text-white ml-1" />
                  </div>
                </div>
              </div>
              <h3 className="font-display text-lg font-bold text-radio-dark group-hover:text-radio-red transition">{vid.title}</h3>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
