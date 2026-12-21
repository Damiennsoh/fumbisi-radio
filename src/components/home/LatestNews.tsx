import Link from 'next/link';
import { Calendar } from 'lucide-react';
import type { NewsArticle } from '@/types/database';

export function LatestNews({ articles }: { articles: NewsArticle[] }) {
  const visibleArticles = articles.slice(0, 6);
  const hasMoreArticles = articles.length > 6;

  return (
    <section className="section-padding bg-radio-light">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-12">
          <h2 className="section-title">Featured &amp; Latest News</h2>
          {hasMoreArticles && (
            <Link href="/news" className="text-radio-red font-semibold hover:underline">
              View More →
            </Link>
          )}
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {visibleArticles.map((news) => (
            <Link href={`/news/${news.slug}`} key={news.id} className="group">
              <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow h-full flex flex-col">
                <div className="h-48 overflow-hidden bg-gray-200">
                  {news.image_url ? (
                    <img
                      src={news.image_url}
                      alt={news.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-radio-dark/10 flex items-center justify-center text-gray-400 text-sm">
                      No Image
                    </div>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-radio-red font-semibold mb-2 uppercase tracking-wide">
                    <Calendar size={12} /> {news.category}
                  </div>
                  <h3 className="font-display text-xl font-bold text-radio-dark mb-2 group-hover:text-radio-red transition">
                    {news.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-auto">
                    {new Date(news.published_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
