import { Play, Pause, Clock } from 'lucide-react';

const mockAudio = Array.from({ length: 5 }).map((_, i) => ({
  title: `Morning Show Highlight - Episode ${i + 1}`,
  duration: `${Math.floor(Math.random() * 10) + 2}:${Math.floor(Math.random() * 50) + 10}`,
}));

export default function AudioPage() {
  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-radio-dark mb-4">Audio Snippets & Podcasts</h1>
          <p className="text-lg text-gray-700">Listen to highlights from our best shows and community interviews.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom max-w-4xl space-y-4">
          {mockAudio.map((clip, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-6">
              <button className="w-14 h-14 bg-radio-red rounded-full flex items-center justify-center text-white shrink-0 hover:bg-radio-red-dark transition">
                <Play size={24} className="ml-1" />
              </button>
              <div className="flex-1">
                <h3 className="font-display text-lg font-bold text-radio-dark mb-1">{clip.title}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Clock size={14} /> {clip.duration} mins
                </div>
              </div>
              <div className="hidden md:block w-48 h-1 bg-gray-200 rounded-full overflow-hidden">
                <div className="w-1/3 h-full bg-radio-red"></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
