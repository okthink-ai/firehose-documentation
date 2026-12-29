import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

// "Firehose" alone is also an Amazon product, so search results and shared links say whose it is.
const SITE_NAME = 'Firehose by okthink';
const SHARE_IMAGE = { path: '/share.png', width: '1200', height: '630', alt: 'Firehose documentation: run Claude Code and Codex agents. By okthink.' };

export const onRequest = defineRouteMiddleware((context) => {
  const { entry, head } = context.locals.starlightRoute;
  const title = entry.data.searchTitle ?? entry.data.title;
  for (const tag of head) {
    if (tag.tag === 'title') tag.content = `${title} | ${SITE_NAME}`;
    if (tag.attrs?.property === 'og:title') tag.attrs.content = title;
    if (tag.attrs?.property === 'og:site_name') tag.attrs.content = SITE_NAME;
  }
  const meta = (attrs: Record<string, string>) => head.push({ tag: 'meta', attrs, content: '' });
  meta({ property: 'og:image', content: new URL(SHARE_IMAGE.path, context.site).href });
  meta({ property: 'og:image:width', content: SHARE_IMAGE.width });
  meta({ property: 'og:image:height', content: SHARE_IMAGE.height });
  meta({ property: 'og:image:alt', content: SHARE_IMAGE.alt });
});
