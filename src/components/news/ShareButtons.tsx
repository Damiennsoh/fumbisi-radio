'use client';

import { useEffect, useState } from 'react';
import {
  Facebook,
  Twitter,
  Linkedin,
  MessageCircle,
  Send,
  Link2,
  Share2,
  Check,
} from 'lucide-react';
import { useToast } from '@/components/ui/toast';

export function ShareButtons({ url, title }: { url: string; title: string }) {
  const { success, error: toastError } = useToast();
  const [copied, setCopied] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);

  useEffect(() => {
    setCanNativeShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function');
  }, []);

  const enc = encodeURIComponent;
  const links = [
    {
      label: 'WhatsApp',
      icon: MessageCircle,
      href: `https://wa.me/?text=${enc(`${title} ${url}`)}`,
      hover: 'hover:bg-[#25D366] hover:text-white hover:border-[#25D366]',
    },
    {
      label: 'Facebook',
      icon: Facebook,
      href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`,
      hover: 'hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]',
    },
    {
      label: 'X',
      icon: Twitter,
      href: `https://twitter.com/intent/tweet?text=${enc(title)}&url=${enc(url)}`,
      hover: 'hover:bg-black hover:text-white hover:border-black',
    },
    {
      label: 'Telegram',
      icon: Send,
      href: `https://t.me/share/url?url=${enc(url)}&text=${enc(title)}`,
      hover: 'hover:bg-[#229ED9] hover:text-white hover:border-[#229ED9]',
    },
    {
      label: 'LinkedIn',
      icon: Linkedin,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`,
      hover: 'hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]',
    },
  ];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      success('Link copied to clipboard.');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toastError('Could not copy the link.');
    }
  };

  const nativeShare = async () => {
    try {
      await navigator.share({ title, url });
    } catch {
      // The user dismissed the share sheet — nothing to do.
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 inline-flex items-center gap-1.5 text-sm font-semibold text-gray-500">
        <Share2 size={15} /> Share
      </span>

      {links.map(({ label, icon: Icon, href, hover }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${label}`}
          title={label}
          className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition ${hover}`}
        >
          <Icon size={16} />
        </a>
      ))}

      <button
        type="button"
        onClick={copyLink}
        aria-label="Copy link"
        title="Copy link"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition hover:border-radio-red hover:bg-radio-red hover:text-white"
      >
        {copied ? <Check size={16} /> : <Link2 size={16} />}
      </button>

      {canNativeShare && (
        <button
          type="button"
          onClick={nativeShare}
          aria-label="More share options"
          title="More options"
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-gray-200 px-3 text-sm font-medium text-gray-600 transition hover:border-radio-dark hover:bg-radio-dark hover:text-white"
        >
          <Share2 size={15} /> More
        </button>
      )}
    </div>
  );
}
