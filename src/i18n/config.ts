// Locale settings shared by astro.config.mjs, routes and SeoHead.

export const LOCALES = ['es', 'en'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'es';

// Pages of the site and their slug in each locale, after the locale's prefix, which the default
// locale has not (utils/getPagePath): home is the one-page portfolio and a11y the accessibility
// statement.
export const PAGE_SLUGS = {
  home: { es: '', en: '' },
  a11y: { es: 'accesibilidad', en: 'accessibility' },
} as const satisfies Record<string, Record<Locale, string>>;

export type PageId = keyof typeof PAGE_SLUGS;

export const OG_LOCALES: Record<Locale, string> = {
  es: 'es_ES',
  en: 'en_US',
};
