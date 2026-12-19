// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { SITE_INDEXABLE, SITE_URL } from './src/config.ts';
import { DEFAULT_LOCALE, LOCALES, PAGE_SLUGS } from './src/i18n/config.ts';
import { getAlternates } from './src/i18n/utils.ts';

// Sitemap entries: each page of PAGE_SLUGS in every locale, with the same hreflang alternates as
// its <head> (x-default included). The integration's own i18n option pairs URLs by path, and the
// statement's slug differs between locales. The old /es/ redirect pages and the 404 are left out.
const alternatesByUrl = new Map(
  Object.keys(PAGE_SLUGS).flatMap((page) => {
    const alternates = getAlternates(
      /** @type {keyof typeof PAGE_SLUGS} */ (page),
    );
    return alternates
      .filter(({ hreflang }) => hreflang !== 'x-default')
      .map(({ href }) => [href, alternates]);
  }),
);

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  i18n: {
    locales: [...LOCALES],
    defaultLocale: DEFAULT_LOCALE,
    // Spanish at the root, English under /en/ (utils/getPagePath). The old /es/ URLs are
    // redirect pages (src/pages/es/).
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      // No URLs are advertised while the site is noindex.
      filter: (page) => SITE_INDEXABLE && alternatesByUrl.has(page),
      serialize: (item) => ({
        ...item,
        links: (alternatesByUrl.get(item.url) ?? []).map(
          ({ hreflang, href }) => ({ lang: hreflang, url: href }),
        ),
      }),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Astro builds with target "esnext", which makes the CSS minifier drop vendor prefixes
      // such as -webkit-backdrop-filter. Same baseline as Tailwind v4 (Safari 16.4+).
      cssTarget: [
        'chrome111',
        'edge111',
        'firefox114',
        'safari16.4',
        'ios16.4',
      ],
    },
  },
});
