import { NextResponse } from 'next/server';
import { extractYouTubeId } from '@/lib/defaults';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const url = searchParams.get('url')?.trim() || '';
  const youtubeId = extractYouTubeId(url);

  if (!youtubeId) {
    return NextResponse.json({ error: 'Not a valid YouTube URL' }, { status: 400 });
  }

  const canonicalUrl = `https://www.youtube.com/watch?v=${youtubeId}`;
  const fallbackThumb = `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;

  try {
    const res = await fetch(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(canonicalUrl)}&format=json`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) {
      return NextResponse.json({ youtubeId, title: '', thumbnailUrl: fallbackThumb });
    }
    const data = (await res.json()) as { title?: string; thumbnail_url?: string };
    return NextResponse.json({
      youtubeId,
      title: data.title || '',
      thumbnailUrl: data.thumbnail_url || fallbackThumb,
    });
  } catch {
    return NextResponse.json({ youtubeId, title: '', thumbnailUrl: fallbackThumb });
  }
}
