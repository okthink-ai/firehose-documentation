import sitemap from '@astrojs/sitemap';
import { readDocs } from '../scripts/content.mjs';

/** The list of pages for search engines, with the date each page was last checked (`verified`). */
export async function datedSitemap(site: string) {
  const dates = new Map((await readDocs()).map((doc) => [new URL(doc.url, site).href, doc.data.verified as string]));
  return sitemap({ serialize: (item) => ({ ...item, lastmod: dates.get(item.url) }) });
}
