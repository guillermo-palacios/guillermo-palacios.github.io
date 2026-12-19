import en from '../content/en.json';
import es from '../content/es.json';
import type { SiteContent } from '../content/types';
import { SITE_URL } from '../config';
import {
  DEFAULT_LOCALE,
  LOCALES,
  PAGE_SLUGS,
  type Locale,
  type PageId,
} from './config';

// `satisfies` makes `astro check` fail if either file misses a key or has a wrong type.
const content: Record<Locale, SiteContent> = {
  es: es satisfies SiteContent,
  en: en satisfies SiteContent,
};

export function getContent(lang: Locale): SiteContent {
  return content[lang];
}

// Capital first letter for display only: the JSON keeps the approved text, which often starts
// in lowercase because the spec writes it after a label.
export function capitalizeFirst(text: string, lang: Locale): string {
  const [first = '', ...rest] = text;
  return first.toLocaleUpperCase(lang) + rest.join('');
}

// Pending content (types.ts): rendered through ui/Todo, never as plain text or as a link.
export function isTodo(text: string): boolean {
  return text.startsWith('TODO');
}

// Every mailto link opens a message with the subject from profile.mailSubject.
export function getMailHref(lang: Locale): string {
  const { profile } = getContent(lang);
  return `mailto:${profile.email}?subject=${encodeURIComponent(profile.mailSubject)}`;
}

// First path segment of a locale's pages: none for the default locale, served from the root
// (astro.config, prefixDefaultLocale: false). undefined is what a rest param takes for "no
// segment" in getStaticPaths.
export function getLocaleSegment(lang: Locale): string | undefined {
  return lang === DEFAULT_LOCALE ? undefined : lang;
}

// Path of a page in a locale, with the trailing slash astro.config asks for: / and
// /accesibilidad/ in Spanish, /en/ and /en/accessibility/ in English.
export function getPagePath(lang: Locale, page: PageId = 'home'): string {
  const segment = getLocaleSegment(lang);
  const prefix = segment ? `/${segment}/` : '/';
  const slug = PAGE_SLUGS[page][lang];
  return slug ? `${prefix}${slug}/` : prefix;
}

// Title and description of a page: the portfolio's, or the statement's own.
export function getPageMeta(
  lang: Locale,
  page: PageId,
): { title: string; description: string } {
  const content = getContent(lang);
  return page === 'a11y' ? content.a11y.meta : content.meta;
}

// Link to a section of the one-page portfolio: a bare anchor there, the home path plus the
// anchor from any other page.
export function getSectionHref(lang: Locale, page: PageId, id: string): string {
  return page === 'home' ? `#${id}` : `${getPagePath(lang)}#${id}`;
}

export function getAbsoluteUrl(path: string): string {
  return new URL(path, SITE_URL).href;
}

export function getAlternates(
  page: PageId = 'home',
): { hreflang: string; href: string }[] {
  return [
    ...LOCALES.map((lang) => ({
      hreflang: lang,
      href: getAbsoluteUrl(getPagePath(lang, page)),
    })),
    {
      hreflang: 'x-default',
      href: getAbsoluteUrl(getPagePath(DEFAULT_LOCALE, page)),
    },
  ];
}
