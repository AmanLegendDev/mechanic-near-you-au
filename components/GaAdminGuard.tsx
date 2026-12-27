'use client';

import { usePathname } from 'next/navigation';

const GA_ID = 'G-S9RW7M6Z3K';
const PRIVATE = /^\/(admin|login|dashboard)(\/|$)/;

// Stops owner/admin visits from being counted in Google Analytics.
export default function GaAdminGuard() {
  const pathname = usePathname() || '';
  if (typeof window !== 'undefined') {
    (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] =
      PRIVATE.test(pathname);
  }
  return null;
}
