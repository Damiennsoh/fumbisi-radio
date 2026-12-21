import Link from 'next/link';
import type { NewsArticle } from '@/types/database';

function NewsTile({ news, featured = false }: { news: NewsArticle; featured?: boolean }) {
  const publishedDate = new Date(news.published_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <Link
      href={`/news/${news.slug}`}
      className={`group relative isolate flex overflow-hidden rounded-xl bg-radio-dark shadow-sm transition-shadow hover:shadow-xl ${
        featured ? 'min-h-[28rem]' : 'min-h-52'
      }`}
    >
      {news.image_url ? (
        <img
          src={news.image_url}
          alt=""
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 bg-radio-slate" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-radio-dark/95 via-radio-dark/45 to-radio-dark/5" />
      <div className={`relative mt-auto w-full text-white ${featured ? 'p-6 md:p-8' : 'p-5'}`}>
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <span className="rounded bg-radio-red px-3 py-1 text-sm font-semibold text-white">
            {news.category}
          </span>
          <span className="text-sm text-white/80">{publishedDate}</span>
        </div>
        <h3
          className={`font-display font-bold leading-tight text-balance ${
            featured ? 'text-2xl md:text-4xl' : 'text-xl md:text-2xl'
          }`}
        >
          {news.title}
        </h3>
      </div>
    </Link>
  );
}

export function LatestNews({ articles }: { articles: NewsArticle[] }) {
  const visibleArticles = articles.slice(0, 6);
  const [leadArticle, ...supportingArticles] = visibleArticles;
  const hasMoreArticles = articles.length > 6;

  return (
    <section className="section-padding bg-radio-light">
      <div className="container-custom">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between md:mb-10">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-radio-red">
              From across Builsa South
            </p>
            <h2 className="section-title mb-0">Featured &amp; Latest News</h2>
          </div>
          {hasMoreArticles && (
            <Link href="/news" className="font-semibold text-radio-red hover:underline">
              View More →
            </Link>
          )}
        </div>

        {leadArticle ? (
          <>
            <div className={`grid gap-4 md:gap-6 ${supportingArticles.length ? 'lg:grid-cols-[1.45fr_1fr]' : ''}`}>
              <NewsTile news={leadArticle} featured />
              {supportingArticles.length > 0 && (
                <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-1 lg:grid-rows-2">
                  {supportingArticles.slice(0, 2).map((news) => (
                    <NewsTile key={news.id} news={news} />
                  ))}
                </div>
              )}
            </div>
            {supportingArticles.length > 2 && (
              <div className="mt-4 grid gap-4 sm:grid-cols-2 md:mt-6 md:gap-6 lg:grid-cols-3">
                {supportingArticles.slice(2).map((news) => (
                  <NewsTile key={news.id} news={news} />
                ))}
              </div>
            )}
          </>
        ) : (
          <p className="rounded-xl border border-gray-200 bg-white p-6 text-radio-dark">
            No featured news is available right now. Please check back soon.
          </p>
        )}
      </div>
    </section>
  );
}
