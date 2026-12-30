'use client';

import { useEffect } from 'react';

export default function CallTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement)?.closest?.(
        'a[href^="tel:"]'
      ) as HTMLAnchorElement | null;
      const gtag = (window as unknown as {
        gtag?: (
          command: string,
          eventName: string,
          params: Record<string, string | null>
        ) => void;
      }).gtag;

      if (typeof gtag !== 'function') return;

      if (!a) {
        const wa = (e.target as HTMLElement)?.closest?.(
          'a[href^="https://wa.me/"]'
        ) as HTMLAnchorElement | null;
        if (wa) {
          gtag('event', 'whatsapp_click', {
            button_location: wa.getAttribute('data-cta') || 'page',
            page_path: window.location.pathname,
            transport_type: 'beacon',
          });
          return;
        }

        const book = (e.target as HTMLElement)?.closest?.(
          'a[href^="/book-service"]'
        ) as HTMLAnchorElement | null;
        if (book) {
          gtag('event', 'book_click', {
            link_text: (book.innerText || '').trim().slice(0, 100),
            page_path: window.location.pathname,
            transport_type: 'beacon',
          });
        }
        return;
      }

      gtag('event', 'phone_call_click', {
        link_url: a.getAttribute('href'),
        link_text: (a.innerText || '').trim().slice(0, 100),
        button_location: a.closest('header')
          ? 'header'
          : a.closest('footer')
            ? 'footer'
            : 'page',
        transport_type: 'beacon',
      });
    };

    document.addEventListener('click', onClick, true);

    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
}