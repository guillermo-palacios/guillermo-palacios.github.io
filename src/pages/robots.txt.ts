// robots.txt follows SITE_INDEXABLE. Crawling stays allowed either way: a page blocked here could
// not show crawlers its noindex. While the site is noindex there is no sitemap to point to; once
// SITE_INDEXABLE is true the file names the sitemap index that @astrojs/sitemap writes.
import type { APIRoute } from 'astro';
import { SITE_INDEXABLE } from '../config';
import { getAbsoluteUrl } from '../i18n/utils';

export const GET: APIRoute = () => {
  const lines = ['User-agent: *', 'Allow: /'];
  if (SITE_INDEXABLE) {
    lines.push('', `Sitemap: ${getAbsoluteUrl('/sitemap-index.xml')}`);
  }
  return new Response(`${lines.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
