import Link from 'next/link';
import { Calendar, Tag } from 'lucide-react';

const allNews = Array.from({ length: 9 }).map((_, i) => ({
  title: `Community Update Article Number ${i + 1}`,
  category: ['Agriculture', 'Health', 'Community', 'Education'][i % 4],
  date: 'Dec 18, 2026',
  image: `https://images.unsplash.com/photo-${1600000000000 + i * 1000}?w=800&q=80`,
}));

export default function NewsPage() {
  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-radio-dark mb-4">Latest News</h1>
          <p className="text-lg text-gray-700">Stay informed with the latest happenings in Builsa South.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-3 gap-8">
          {allNews.map((news, i) => (
            <Link href={`/news/article-${i}`} key={i} className="group">
              <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow h-full flex flex-col">
                <div className="h-48 overflow-hidden bg-gray-200">
                  <img src={news.image} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-radio-red font-semibold mb-2 uppercase tracking-wide">
                    <Tag size={12} /> {news.category}
                  </div>
                  <h3 className="font-display text-xl font-bold text-radio-dark mb-2 group-hover:text-radio-red transition">{news.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mt-auto"><Calendar size={12} /> {news.date}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
