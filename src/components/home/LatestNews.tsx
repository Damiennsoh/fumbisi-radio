import Link from 'next/link';
import { Calendar } from 'lucide-react';

const mockNews = [
  { title: 'Community Farmers Receive New Drought-Resistant Seeds', category: 'Agriculture', date: 'Dec 18, 2026', image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80' },
  { title: 'Fumbisi Market Expansion Project Breaks Ground', category: 'Community', date: 'Dec 15, 2026', image: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=800&q=80' },
  { title: 'Health Outreach Provides Free Screenings in Builsa South', category: 'Health', date: 'Dec 12, 2026', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80' },
];

export function LatestNews() {
  return (
    <section className="section-padding bg-radio-light">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-12">
          <h2 className="section-title">Latest News & Updates</h2>
          <Link href="/news" className="text-radio-red font-semibold hover:underline">View All News →</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {mockNews.map((news) => (
            <Link href={`/news/${news.title.toLowerCase().replace(/\s+/g, '-')}`} key={news.title} className="group">
              <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img src={news.image} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-radio-red font-semibold mb-2 uppercase tracking-wide">
                    <Calendar size={12} /> {news.category}
                  </div>
                  <h3 className="font-display text-xl font-bold text-radio-dark mb-2 group-hover:text-radio-red transition">{news.title}</h3>
                  <p className="text-sm text-gray-500">{news.date}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
