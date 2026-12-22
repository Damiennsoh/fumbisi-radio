import Link from 'next/link';
import { Calendar, Tag } from 'lucide-react';
import { getNews, getNewsCategories } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function NewsPage({
  searchParams,
}: {
  searchParams?: { category?: string };
}) {
  const activeCategory = searchParams?.category || 'All';
  const [articles, categories] = await Promise.all([
    getNews(false, activeCategory),
    getNewsCategories(),
  ]);
  const tabs = ['All', ...categories];

  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-radio-dark mb-4">
            {activeCategory === 'All' ? 'Latest News' : activeCategory}
          </h1>
          <p className="text-lg text-gray-700 mb-6">
            Stay informed with stories from Fumbisi, Builsa South, and the Upper East Region.
          </p>
          <div className="flex flex-wrap gap-2">
            {tabs.map((cat) => {
              const selected = activeCategory === cat;
              return (
                <Link
                  key={cat}
                  href={cat === 'All' ? '/news' : `/news?category=${encodeURIComponent(cat)}`}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                    selected
                      ? 'bg-radio-red text-white'
                      : 'bg-white text-gray-700 border border-gray-200 hover:border-radio-red hover:text-radio-red'
                  }`}
                >
                  {cat}
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom">
          {articles.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
              <p className="font-semibold text-radio-dark">No articles in this category yet</p>
              <Link href="/news" className="text-sm text-radio-red font-semibold hover:underline mt-2 inline-block">
                View all news →
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {articles.map((news) => (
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
                        <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                          No Image
                        </div>
                      )}
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center gap-2 text-xs text-radio-red font-semibold mb-2 uppercase tracking-wide">
                        <Tag size={12} /> {news.category}
                      </div>
                      <h3 className="font-display text-xl font-bold text-radio-dark mb-2 group-hover:text-radio-red transition">
                        {news.title}
                      </h3>
                      {news.excerpt && (
                        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{news.excerpt}</p>
                      )}
                      <div className="flex items-center gap-2 text-sm text-gray-500 mt-auto">
                        <Calendar size={12} />{' '}
                        {new Date(news.published_at).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
