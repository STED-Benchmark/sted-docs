import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

// The logo/title links to the marketing site; the docs home is in the sidebar.
export const onRequest = defineRouteMiddleware((context) => {
  context.locals.starlightRoute.siteTitleHref = 'https://stedbenchmark.com';
});
