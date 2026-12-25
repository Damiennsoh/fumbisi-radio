import { Fragment } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calendar, Tag, User, ArrowLeft } from 'lucide-react';
import { getCommentsForArticle, getNewsBySlug } from '@/lib/data';
import { anchorGalleryImages, splitParagraphs } from '@/lib/news';
import { getSiteUrl, SITE_NAME, SITE_DESCRIPTION } from '@/lib/site';
import { CommentSection } from '@/components/news/CommentSection';
import { ShareButtons } from '@/components/news/ShareButtons';
import type { NewsGalleryImage } from '@/types/database';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const article = await getNewsBySlug(params.slug);
  if (!article) return { title: 'Story not found' };

  const url = `${getSiteUrl()}/news/${article.slug}`;
  const description = article.excerpt || SITE_DESCRIPTION;
  const image = article.image_url || `${getSiteUrl()}/images/logo.jpg`;

  return {
    title: article.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: article.title,
      description,
      url,
      siteName: SITE_NAME,
      publishedTime: article.published_at,
      images: [{ url: image, alt: article.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description,
      images: [image],
    },
  };
}

function StoryImage({ img, title }: { img: NewsGalleryImage; title: string }) {
  return (
    <figure className="my-8">
      <div className="rounded-2xl overflow-hidden bg-gray-100">
        <img
          src={img.url}
          alt={img.caption || title}
          loading="lazy"
          className="block w-full max-h-[500px] object-contain"
        />
      </div>
      {img.caption && (
        <figcaption className="mt-3 text-sm text-gray-500 italic text-center">
          {img.caption}
        </figcaption>
      )}
    </figure>
  );
}

export default async function NewsDetailPage({ params }: { params: { slug: string } }) {
  const article = await getNewsBySlug(params.slug);
  if (!article) {
    notFound();
  }

  const comments = await getCommentsForArticle(article.id);
  const paragraphs = splitParagraphs(article.content || article.excerpt || '');
  const { top, end, after } = anchorGalleryImages(article.gallery_images ?? [], paragraphs.length);

  const shareUrl = `${getSiteUrl()}/news/${article.slug}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.excerpt,
    image: article.image_url ? [article.image_url] : [`${getSiteUrl()}/images/logo.jpg`],
    datePublished: article.published_at,
    dateModified: article.published_at,
    articleSection: article.category,
    author: [{ '@type': 'Person', name: article.author }],
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: { '@type': 'ImageObject', url: `${getSiteUrl()}/images/logo.jpg` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': shareUrl },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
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
          <div className="mt-6 pt-6 border-t border-gray-200">
            <ShareButtons url={shareUrl} title={article.title} />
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

          {top.map((img, idx) => (
            <StoryImage key={`top-${idx}`} img={img} title={article.title} />
          ))}

          {paragraphs.length > 0 ? (
            <div className="prose prose-lg max-w-none text-gray-700">
              {paragraphs.map((paragraph, i) => (
                <Fragment key={i}>
                  <p>{paragraph}</p>
                  {(after.get(i + 1) ?? []).map((img, j) => (
                    <StoryImage key={`after-${i}-${j}`} img={img} title={article.title} />
                  ))}
                </Fragment>
              ))}
            </div>
          ) : (
            <div className="prose prose-lg max-w-none text-gray-700 whitespace-pre-line">
              {article.content || article.excerpt}
            </div>
          )}

          {end.length > 0 && (
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h2 className="font-display text-2xl font-bold text-radio-dark mb-6">
                Story Photo Gallery
              </h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                {end.map((img, idx) => (
                  <figure key={`end-${idx}`}>
                    <a
                      href={img.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 border border-gray-200"
                    >
                      <img
                        src={img.url}
                        alt={img.caption || `${article.title} - photo ${idx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </a>
                    {img.caption && (
                      <figcaption className="mt-2 text-sm text-gray-500 italic">
                        {img.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </div>
          )}

          <CommentSection newsId={article.id} initialComments={comments} />
        </div>
      </section>
    </>
  );
}
