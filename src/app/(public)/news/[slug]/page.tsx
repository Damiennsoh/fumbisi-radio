import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calendar, Tag, User, ArrowLeft } from 'lucide-react';
import { getNewsBySlug } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function NewsDetailPage({ params }: { params: { slug: string } }) {
  const article = await getNewsBySlug(params.slug);
  if (!article) {
    notFound();
  }

  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom max-w-4xl">
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-radio-red mb-6"
          >
            <ArrowLeft size={16} /> Back to News
          </Link>
          <div className="flex items-center gap-2 text-xs text-radio-red font-semibold mb-4 uppercase tracking-wide">
            <Tag size={12} /> {article.category}
          </div>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-radio-dark mb-6">
            {article.title}
          </h1>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Calendar size={16} />{' '}
              {new Date(article.published_at).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </div>
            <div className="flex items-center gap-2">
              <User size={16} /> By {article.author}
            </div>
          </div>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          {article.image_url && (
            <div className="h-96 rounded-2xl overflow-hidden mb-12 bg-gray-200">
              <img
                src={article.image_url}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <div className="prose prose-lg max-w-none text-gray-700 space-y-6 whitespace-pre-line">
            {article.content || article.excerpt}
          </div>

          {Array.isArray(article.gallery_images) && article.gallery_images.length > 0 && (
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h2 className="font-display text-2xl font-bold text-radio-dark mb-6">
                Story Photo Gallery
              </h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {article.gallery_images.map((imgUrl, idx) => (
                  <a
                    key={`${imgUrl}-${idx}`}
                    href={imgUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 border border-gray-200"
                  >
                    <img
                      src={imgUrl}
                      alt={`${article.title} - angle ${idx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
