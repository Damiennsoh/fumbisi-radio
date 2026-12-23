import type { NewsGalleryImage } from '@/types/database';

/**
 * Older articles stored gallery entries as plain URL strings. Normalize both
 * shapes (string and object) into the current object form so every reader
 * gets the same structure.
 */
export function normalizeGalleryImages(raw: unknown): NewsGalleryImage[] {
  if (!Array.isArray(raw)) return [];
  const out: NewsGalleryImage[] = [];

  for (const item of raw) {
    if (typeof item === 'string') {
      const url = item.trim();
      if (url) out.push({ url, caption: '', position: null });
      continue;
    }
    if (item && typeof item === 'object') {
      const obj = item as Record<string, unknown>;
      const url = typeof obj.url === 'string' ? obj.url.trim() : '';
      if (!url) continue;
      out.push({
        url,
        caption: typeof obj.caption === 'string' ? obj.caption : '',
        position:
          typeof obj.position === 'number' && Number.isFinite(obj.position)
            ? obj.position
            : null,
      });
    }
  }

  return out;
}

/** Split article text into paragraphs on blank lines. */
export function splitParagraphs(content: string): string[] {
  return (content ?? '')
    .replace(/\r\n/g, '\n')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
}

/**
 * Bucket gallery images by where they should appear relative to the article
 * paragraphs. Anchors beyond the last paragraph fall back to the end gallery.
 */
export function anchorGalleryImages(images: NewsGalleryImage[], paragraphCount: number) {
  const top: NewsGalleryImage[] = [];
  const end: NewsGalleryImage[] = [];
  const after = new Map<number, NewsGalleryImage[]>();

  for (const img of images) {
    const pos = typeof img.position === 'number' ? img.position : null;
    if (pos === null) {
      end.push(img);
    } else if (pos <= 0) {
      top.push(img);
    } else if (pos > paragraphCount) {
      end.push(img);
    } else {
      const list = after.get(pos) ?? [];
      list.push(img);
      after.set(pos, list);
    }
  }

  return { top, end, after };
}
