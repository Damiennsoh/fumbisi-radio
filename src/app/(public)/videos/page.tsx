import { getVideos } from '@/lib/data';
import { VideoGalleryClient } from '@/components/home/VideoGalleryClient';

export const dynamic = 'force-dynamic';

export default async function VideosPage() {
  const videos = await getVideos(false);

  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-radio-dark mb-4">
            Video Gallery
          </h1>
          <p className="text-lg text-gray-700">
            Watch news-worthy segments, community events, and interviews.
          </p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom">
          <VideoGalleryClient videos={videos} />
        </div>
      </section>
    </>
  );
}
