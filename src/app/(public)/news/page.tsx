import Link from 'next/link';
import { Calendar, Tag } from 'lucide-react';
import { getNews } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function NewsPage() {
  const articles = await getNews(false);

  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-radio-dark mb-4">
            Latest News
          </h1>
          <p className="text-lg text-gray-700">
            Stay informed with the latest happenings in Builsa South.
          </p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-3 gap-8">
          {articles.map((news) => (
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
      </section>
    </>
  );
}
