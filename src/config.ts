// Global site settings shared by astro.config.mjs and components.
import type { Locale } from './i18n/config';

export const SITE_URL = 'https://guillermo-palacios.github.io';

// Keep false until pre-launch (task 17): emits robots noindex, no sitemap and a robots.txt that
// does not name one (pages/robots.txt.ts). true turns all three around.
export const SITE_INDEXABLE = false;

// CV PDFs in public/cv/; each page links to the one in its own language.
export const CV_PATHS: Record<Locale, string> = {
  es: '/cv/guillermo-palacios-garcia-cv-es.pdf',
  en: '/cv/guillermo-palacios-garcia-cv-en.pdf',
};

// Open Graph images in public/og/ (scripts/make-og.mjs), one per language, and their size.
export const OG_IMAGES: Record<Locale, string> = {
  es: '/og/og-es.png',
  en: '/og/og-en.png',
};
export const OG_IMAGE_SIZE = { width: 1200, height: 630 };
