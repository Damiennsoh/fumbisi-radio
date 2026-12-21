import Link from 'next/link';
import { Video, Radio, Headphones, CalendarDays, Newspaper, ExternalLink } from 'lucide-react';
import { getSiteSettings, getVideos } from '@/lib/data';
import { VideoGalleryClient } from '@/components/home/VideoGalleryClient';

export const dynamic = 'force-dynamic';

const coverageAreas = [
  {
    title: 'Studio Interviews & Talk Shows',
    description:
      'In-studio conversations with community leaders, educators, health workers, and local entrepreneurs across Builsa South.',
  },
  {
    title: 'Community Events & Festivals',
    description:
      'On-the-ground coverage of traditional durbars, cultural celebrations, town hall meetings, and youth forums.',
  },
  {
    title: 'Agriculture & Local Development',
    description:
      'Field reports highlighting farming innovations, market activity, and regional infrastructure progress.',
  },
];

export default async function VideosPage() {
  const [videos, settings] = await Promise.all([getVideos(false), getSiteSettings()]);
  const coverImage = settings.hero_image_url || '/images/hero-fumbisi.jpg';

  return (
    <>
      <section className="bg-radio-light py-16 border-b border-gray-100">
        <div className="container-custom">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-radio-red mb-3">
            <Video size={14} /> {settings.station_frequency} • Visual Broadcasts
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-radio-dark mb-4">
            Video Gallery
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl">
            Watch news-worthy segments, studio interviews, and community events from Fumbisi and the
            Upper East Region.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          {videos.length > 0 ? (
            <VideoGalleryClient videos={videos} />
          ) : (
            <div className="space-y-10">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden grid lg:grid-cols-12">
                <div className="lg:col-span-6 relative min-h-[280px] bg-radio-dark">
                  <img
                    src={coverImage}
                    alt={`${settings.station_name} Studio`}
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-radio-dark/90 via-radio-dark/30 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <span className="inline-flex items-center gap-1.5 bg-radio-red text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
                      <Radio size={12} /> {settings.station_frequency} • ...Zurugaluu!
                    </span>
                    <h2 className="font-display text-2xl font-bold">
                      {settings.station_name} Video Desk
                    </h2>
                    <p className="text-sm text-gray-200 mt-1">
                      {settings.address}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-6 p-8 md:p-10 flex flex-col justify-center space-y-5">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-radio-dark">
                      Video Highlights Preparing for Release
                    </h3>
                    <p className="text-gray-600 text-sm md:text-base mt-2 leading-relaxed">
                      Our production team is curating studio recordings and community dispatches for
                      this gallery. In the meantime, catch our latest broadcasts on{' '}
                      <strong className="text-radio-dark">{settings.station_frequency}</strong>, read
                      local stories, or listen to recorded segments.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <Link
                      href="/audio"
                      className="btn-primary inline-flex items-center gap-2 text-sm px-5 py-2.5"
                    >
                      <Headphones size={16} /> Audio &amp; Podcasts
                    </Link>
                    <Link
                      href="/schedule"
                      className="inline-flex items-center gap-2 text-sm font-semibold border border-gray-300 text-radio-dark hover:border-radio-red hover:text-radio-red px-5 py-2.5 rounded-lg transition"
                    >
                      <CalendarDays size={16} /> Program Schedule
                    </Link>
                    <Link
                      href="/news"
                      className="inline-flex items-center gap-2 text-sm font-semibold border border-gray-300 text-radio-dark hover:border-radio-red hover:text-radio-red px-5 py-2.5 rounded-lg transition"
                    >
                      <Newspaper size={16} /> Latest News
                    </Link>
                    {settings.youtube_url && (
                      <a
                        href={settings.youtube_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold bg-radio-dark text-white hover:bg-radio-slate px-5 py-2.5 rounded-lg transition"
                      >
                        YouTube Channel <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {coverageAreas.map((area) => (
                  <div
                    key={area.title}
                    className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-lg bg-radio-red/10 text-radio-red flex items-center justify-center mb-4">
                      <Video size={20} />
                    </div>
                    <h4 className="font-display font-bold text-lg text-radio-dark mb-2">
                      {area.title}
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{area.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
