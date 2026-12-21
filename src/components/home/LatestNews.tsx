import Link from 'next/link';
import { Calendar } from 'lucide-react';
import type { NewsArticle } from '@/types/database';

export function LatestNews({ articles }: { articles: NewsArticle[] }) {
  const [lead, ...rest] = articles;

  return (
    <section className="section-padding bg-radio-light">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="section-title">Featured &amp; Latest News</h2>
            <p className="text-sm text-gray-600 mt-1">
              Community reporting, agriculture, health, and regional updates from Builsa South.
            </p>
          </div>
          <Link href="/news" className="text-radio-red font-semibold hover:underline shrink-0">
            View All News →
          </Link>
        </div>

        {articles.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200/80 p-10 text-center">
            <p className="font-display text-lg font-bold text-radio-dark">
              Newsroom dispatches coming soon
            </p>
            <p className="text-sm text-gray-600 mt-2 max-w-lg mx-auto">
              Our reporters are preparing the latest community stories. Check our program schedule or
              contact the station to share a local update.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {lead && (
              <Link href={`/news/${lead.slug}`} className="group block">
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow grid md:grid-cols-12 border border-gray-100">
                  <div className="md:col-span-6 h-64 md:h-80 overflow-hidden bg-gray-200">
                    {lead.image_url ? (
                      <img
                        src={lead.image_url}
                        alt={lead.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-radio-dark/10 flex items-center justify-center text-gray-400 text-sm">
                        Fumbisi Radio News
                      </div>
                    )}
                  </div>
                  <div className="md:col-span-6 p-6 md:p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-2 text-xs text-radio-red font-semibold mb-3 uppercase tracking-wide">
                      <Calendar size={12} /> {lead.category} • Lead Story
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl font-bold text-radio-dark mb-3 group-hover:text-radio-red transition">
                      {lead.title}
                    </h3>
                    {lead.excerpt && (
                      <p className="text-gray-600 text-sm md:text-base line-clamp-3 mb-4">
                        {lead.excerpt}
                      </p>
                    )}
                    <p className="text-xs text-gray-500 mt-auto">
                      {new Date(lead.published_at).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
              </Link>
            )}

            {rest.length > 0 && (
              <div className="grid md:grid-cols-3 gap-8">
                {rest.map((news) => (
                  <Link href={`/news/${news.slug}`} key={news.id} className="group">
                    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow h-full flex flex-col border border-gray-100">
                      <div className="h-48 overflow-hidden bg-gray-200">
                        {news.image_url ? (
                          <img
                            src={news.image_url}
                            alt={news.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full bg-radio-dark/10 flex items-center justify-center text-gray-400 text-sm">
                            Fumbisi Radio News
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
            )}
          </div>
        )}
      </div>
    </section>
  );
}
