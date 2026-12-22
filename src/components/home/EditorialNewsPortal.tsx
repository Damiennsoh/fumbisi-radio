import Link from 'next/link';
import { Calendar, MapPin, Radio } from 'lucide-react';
import type { NewsArticle, SiteSettings } from '@/types/database';
import { ListenLiveSidebarCard } from './ListenLiveSidebarCard';

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function CategorySection({
  title,
  category,
  articles,
  dark = false,
}: {
  title: string;
  category: string;
  articles: NewsArticle[];
  dark?: boolean;
}) {
  if (articles.length === 0) return null;
  const [lead, ...others] = articles;

  return (
    <div
      className={`rounded-2xl p-6 shadow-sm border ${
        dark
          ? 'bg-radio-dark text-white border-white/10'
          : 'bg-white text-radio-dark border-gray-100'
      }`}
    >
      <div
        className={`flex items-center justify-between pb-4 mb-6 border-b ${
          dark ? 'border-white/10' : 'border-gray-100'
        }`}
      >
        <h2 className="font-display text-xl font-bold flex items-center gap-2">
          <span className="w-1.5 h-6 bg-radio-red rounded-full inline-block" />
          {title}
        </h2>
        <Link
          href={`/news?category=${encodeURIComponent(category)}`}
          className="text-xs font-semibold text-radio-red hover:underline"
        >
          View All →
        </Link>
      </div>

      {/* Lead Article */}
      {lead && (
        <div className="grid sm:grid-cols-12 gap-5 mb-6">
          <Link
            href={`/news/${lead.slug}`}
            className="sm:col-span-5 aspect-[16/10] rounded-xl overflow-hidden bg-gray-200 block group"
          >
            {lead.image_url ? (
              <img
                src={lead.image_url}
                alt={lead.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">
                No Image
              </div>
            )}
          </Link>
          <div className="sm:col-span-7 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-xs text-radio-red font-semibold mb-2 uppercase">
              <Calendar size={12} /> {formatDate(lead.published_at)}
            </div>
            <Link href={`/news/${lead.slug}`} className="group">
              <h3
                className={`font-display text-lg md:text-xl font-bold mb-2 group-hover:text-radio-red transition ${
                  dark ? 'text-white' : 'text-radio-dark'
                }`}
              >
                {lead.title}
              </h3>
            </Link>
            {lead.excerpt && (
              <p className={`text-sm line-clamp-2 mb-4 ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
                {lead.excerpt}
              </p>
            )}
            <Link
              href={`/news/${lead.slug}`}
              className="inline-flex w-fit items-center text-xs font-semibold bg-radio-red hover:bg-radio-red-dark text-white px-4 py-2 rounded-lg transition"
            >
              Read More
            </Link>
          </div>
        </div>
      )}

      {/* 2x2 Compact Stories */}
      {others.length > 0 && (
        <div
          className={`grid sm:grid-cols-2 gap-4 pt-5 border-t ${
            dark ? 'border-white/10' : 'border-gray-100'
          }`}
        >
          {others.slice(0, 4).map((item) => (
            <Link
              href={`/news/${item.slug}`}
              key={item.id}
              className="flex items-start gap-3 group"
            >
              <div className="w-20 h-16 rounded-lg overflow-hidden bg-gray-200 shrink-0">
                {item.image_url && (
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                )}
              </div>
              <div className="min-w-0">
                <div className={`text-[11px] mb-1 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                  {formatDate(item.published_at)}
                </div>
                <h4
                  className={`font-semibold text-sm leading-snug line-clamp-2 group-hover:text-radio-red transition ${
                    dark ? 'text-gray-100' : 'text-radio-dark'
                  }`}
                >
                  {item.title}
                </h4>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function EditorialNewsPortal({
  featuredArticles,
  allArticles,
  categories,
  settings,
}: {
  featuredArticles: NewsArticle[];
  allArticles: NewsArticle[];
  categories: string[];
  settings: SiteSettings;
}) {
  const mosaicSource = featuredArticles.length > 0 ? featuredArticles : allArticles;
  const [heroStory, ...sideStories] = mosaicSource.slice(0, 5);

  const primaryCategory = categories[0] || 'Local News';
  const primaryArticles = allArticles.filter((a) => a.category === primaryCategory);
  const editorsPick = (primaryArticles.length > 0 ? primaryArticles : allArticles).slice(0, 5);
  const [pickLead, ...pickRest] = editorsPick;

  const secondarySections = categories
    .filter((cat) => cat !== primaryCategory)
    .map((cat, idx) => ({
      name: cat,
      articles: allArticles.filter((a) => a.category === cat),
      dark: idx === 0,
    }))
    .filter((sec) => sec.articles.length > 0);

  const categoryCounts = categories.map((cat) => ({
    name: cat,
    count: allArticles.filter((a) => a.category === cat).length,
  }));

  if (allArticles.length === 0) {
    return (
      <section className="section-padding bg-radio-light">
        <div className="container-custom">
          <div className="bg-white rounded-2xl border border-gray-200/80 p-10 text-center">
            <p className="font-display text-lg font-bold text-radio-dark">
              Newsroom dispatches coming soon
            </p>
            <p className="text-sm text-gray-600 mt-2 max-w-lg mx-auto">
              Our reporters are preparing the latest stories across Local News, Business, Sports, and
              Entertainment.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding bg-radio-light">
      <div className="container-custom space-y-10">
        {/* 1. Top Featured Mosaic (1 Lead + up to 4 Side Cards) */}
        {heroStory && (
          <div className="grid lg:grid-cols-12 gap-4">
            <Link
              href={`/news/${heroStory.slug}`}
              className={`${
                sideStories.length > 0 ? 'lg:col-span-6' : 'lg:col-span-12'
              } relative h-[320px] md:h-[410px] rounded-2xl overflow-hidden group block bg-radio-dark`}
            >
              {heroStory.image_url && (
                <img
                  src={heroStory.image_url}
                  alt={heroStory.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                <span className="inline-block bg-radio-red text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded mb-3">
                  {heroStory.category}
                </span>
                <h2 className="font-display text-xl md:text-2xl font-bold leading-snug group-hover:text-amber-300 transition">
                  {heroStory.title}
                </h2>
                <p className="text-xs text-gray-300 mt-2">{formatDate(heroStory.published_at)}</p>
              </div>
            </Link>

            {sideStories.length > 0 && (
              <div
                className={`lg:col-span-6 grid gap-4 ${
                  sideStories.length === 1 ? 'grid-cols-1' : 'sm:grid-cols-2'
                }`}
              >
                {sideStories.map((story) => (
                  <Link
                    href={`/news/${story.slug}`}
                    key={story.id}
                    className={`relative rounded-xl overflow-hidden group block bg-radio-dark ${
                      sideStories.length <= 2 ? 'h-[200px] md:h-[410px]' : 'h-[180px] md:h-[197px]'
                    }`}
                  >
                    {story.image_url && (
                      <img
                        src={story.image_url}
                        alt={story.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                    <div className="absolute bottom-0 inset-x-0 p-4 text-white">
                      <span className="inline-block bg-radio-red text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded mb-1.5">
                        {story.category}
                      </span>
                      <h3 className="font-display text-sm font-bold leading-snug line-clamp-2 group-hover:text-amber-300 transition">
                        {story.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 2. Main 2-Column Editorial Layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left / Main 8 Columns */}
          <div className="lg:col-span-8 space-y-8">
            {/* Editor's Pick / Local News */}
            {pickLead && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-gray-100">
                  <h2 className="font-display text-xl font-bold text-radio-dark flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-radio-red rounded-full inline-block" />
                    Editor&apos;s Pick &amp; {primaryCategory}
                  </h2>
                  <Link
                    href={`/news?category=${encodeURIComponent(primaryCategory)}`}
                    className="text-xs font-semibold text-radio-red hover:underline"
                  >
                    View All →
                  </Link>
                </div>

                <div className="grid md:grid-cols-12 gap-6">
                  <Link
                    href={`/news/${pickLead.slug}`}
                    className="md:col-span-6 relative min-h-[280px] rounded-xl overflow-hidden group block bg-radio-dark"
                  >
                    {pickLead.image_url && (
                      <img
                        src={pickLead.image_url}
                        alt={pickLead.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                    <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                      <span className="inline-block bg-radio-red text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded mb-2">
                        {pickLead.category}
                      </span>
                      <h3 className="font-display text-lg font-bold leading-snug group-hover:text-amber-300 transition">
                        {pickLead.title}
                      </h3>
                      <p className="text-xs text-gray-300 mt-1.5">
                        {formatDate(pickLead.published_at)}
                      </p>
                    </div>
                  </Link>

                  <div className="md:col-span-6 space-y-4">
                    {pickRest.map((item) => (
                      <Link
                        href={`/news/${item.slug}`}
                        key={item.id}
                        className="flex items-start gap-3 group"
                      >
                        <div className="w-24 h-18 aspect-[4/3] rounded-lg overflow-hidden bg-gray-200 shrink-0">
                          {item.image_url && (
                            <img
                              src={item.image_url}
                              alt={item.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11px] text-gray-500 mb-1">
                            {formatDate(item.published_at)}
                          </div>
                          <h4 className="font-semibold text-sm text-radio-dark leading-snug line-clamp-2 group-hover:text-radio-red transition">
                            {item.title}
                          </h4>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {secondarySections.map((sec) => (
              <CategorySection
                key={sec.name}
                title={sec.name}
                category={sec.name}
                articles={sec.articles}
                dark={sec.dark}
              />
            ))}
          </div>

          {/* Right Sidebar (4 Columns) */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Station Location & Frequency Card */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-radio-dark">Fumbisi, Upper East</span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-radio-red bg-radio-red/10 px-2.5 py-1 rounded-full">
                  <Radio size={12} /> {settings.station_frequency}
                </span>
              </div>
              <p className="text-xs text-gray-600 flex items-start gap-1.5">
                <MapPin size={14} className="text-radio-red shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </p>
            </div>

            {/* Listen Live Widget */}
            <ListenLiveSidebarCard
              stationName={settings.station_name}
              frequency={settings.station_frequency}
            />

            {/* Popular / Recent Stories */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-display font-bold text-radio-dark pb-3 mb-4 border-b border-gray-100">
                Popular News
              </h3>
              <div className="space-y-4">
                {allArticles.slice(0, 4).map((item) => (
                  <Link
                    href={`/news/${item.slug}`}
                    key={item.id}
                    className="flex items-start gap-3 group"
                  >
                    <div className="w-16 h-14 rounded-lg overflow-hidden bg-gray-200 shrink-0">
                      {item.image_url && (
                        <img
                          src={item.image_url}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-xs text-radio-dark leading-snug line-clamp-2 group-hover:text-radio-red transition">
                        {item.title}
                      </h4>
                      <div className="text-[11px] text-gray-500 mt-1">
                        {formatDate(item.published_at)}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Categories List */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-display font-bold text-radio-dark pb-3 mb-3 border-b border-gray-100">
                Categories
              </h3>
              <ul className="divide-y divide-gray-100 text-sm">
                {categoryCounts.map((cat) => (
                  <li key={cat.name}>
                    <Link
                      href={`/news?category=${encodeURIComponent(cat.name)}`}
                      className="py-2.5 flex items-center justify-between hover:text-radio-red transition"
                    >
                      <span className="font-medium">{cat.name}</span>
                      <span className="text-xs font-bold bg-radio-red/10 text-radio-red px-2 py-0.5 rounded">
                        {cat.count}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
