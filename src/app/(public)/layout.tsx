import { Header } from '@/components/layout/Header';
import { ListenLiveProvider } from '@/components/layout/ListenLiveBar';
import { VisitorTracker } from '@/components/analytics/VisitorTracker';
import { getAudios, getSiteSettings } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const [settings, audios] = await Promise.all([getSiteSettings(), getAudios()]);
  const latestAudio = audios.find((a) => Boolean(a.audio_url));

  return (
    <ListenLiveProvider
      settings={settings}
      latestAudioUrl={latestAudio?.audio_url}
      latestAudioTitle={latestAudio?.title}
    >
      <Header settings={settings} />
      <main className="min-h-screen">{children}</main>
      <VisitorTracker />
    </ListenLiveProvider>
  );
}
