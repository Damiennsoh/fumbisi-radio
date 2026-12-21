import { getAudios } from '@/lib/data';
import { AudioPlayerList } from '@/components/audio/AudioPlayerList';

export const dynamic = 'force-dynamic';

export default async function AudioPage() {
  const audios = await getAudios();

  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-radio-dark mb-4">
            Audio Snippets &amp; Podcasts
          </h1>
          <p className="text-lg text-gray-700">
            Listen to highlights from our best shows and community interviews.
          </p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          {audios.length > 0 ? (
            <AudioPlayerList audios={audios} />
          ) : (
            <div className="rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm">
              <p className="font-semibold text-radio-red">Audio coming soon</p>
              <p className="mt-2 text-gray-600">
                We&apos;re preparing programme highlights and community interviews for this archive.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
