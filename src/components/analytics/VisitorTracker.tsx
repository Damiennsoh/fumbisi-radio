'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const VISITOR_KEY = 'fr_vid';
const SESSION_KEY = 'fr_sid';

function randomId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

/**
 * Fires a single anonymous page-view beacon per navigation to /api/track.
 * No personal data is sent; the server only adds coarse geo + device info.
 */
export function VisitorTracker() {
  const pathname = usePathname();
  const lastSent = useRef('');

  useEffect(() => {
    try {
      let visitorId = localStorage.getItem(VISITOR_KEY);
      if (!visitorId) {
        visitorId = randomId();
        localStorage.setItem(VISITOR_KEY, visitorId);
      }

      let sessionId = sessionStorage.getItem(SESSION_KEY);
      if (!sessionId) {
        sessionId = randomId();
        sessionStorage.setItem(SESSION_KEY, sessionId);
      }

      const path = `${window.location.pathname}${window.location.search}`;
      if (lastSent.current === path) return;
      lastSent.current = path;

      const payload = JSON.stringify({
        path: path.slice(0, 300),
        referrer: document.referrer || '',
        visitorId,
        sessionId,
      });

      if (typeof navigator.sendBeacon === 'function') {
        navigator.sendBeacon('/api/track', new Blob([payload], { type: 'application/json' }));
      } else {
        void fetch('/api/track', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payload,
          keepalive: true,
        });
      }
    } catch {
      // Tracking must never affect the visitor experience.
    }
  }, [pathname]);

  return null;
}
