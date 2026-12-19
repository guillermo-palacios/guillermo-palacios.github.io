// Global site settings shared by astro.config.mjs and components.
import type { Locale } from './i18n/config';

export const SITE_URL = 'https://guillermo-palacios.github.io';

// true since launch (task 17): no robots noindex on the pages, the sitemap is built and
// robots.txt names it (pages/robots.txt.ts). false turns all three around. The 404 and the old
// /es/ redirect pages carry noindex either way.
export const SITE_INDEXABLE = true;

// CV PDFs in public/cv/; each page links to the one in its own language.
export const CV_PATHS: Record<Locale, string> = {
  es: '/cv/guillermo-palacios-garcia-cv-es.pdf',
  en: '/cv/guillermo-palacios-garcia-cv-en.pdf',
};

// Open Graph images in public/og/ (scripts/make-og.mjs, which writes the same names), one per
// language, and their size. The -v2 suffix makes LinkedIn and the other networks fetch the image
// again instead of their cached copy: bump it when a new image must replace a cached one.
export const OG_IMAGES: Record<Locale, string> = {
  es: '/og/og-es-v2.png',
  en: '/og/og-en-v2.png',
};
export const OG_IMAGE_SIZE = { width: 1200, height: 630 };
