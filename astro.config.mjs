import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightThemeNord from 'starlight-theme-nord';

import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: 'https://docs.stedbenchmark.com',
  integrations: [starlight({
    title: 'STED',
    head: [
      { tag: 'script', attrs: { src: '/external-links.js', defer: true } },
      { tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon-48.png' } },
      { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
      { tag: 'meta', attrs: { property: 'og:site_name', content: 'STED Benchmark' } },
      { tag: 'meta', attrs: { property: 'og:image', content: 'https://docs.stedbenchmark.com/og-image.png' } },
      { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
      { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
      { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
      { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://docs.stedbenchmark.com/og-image.png' } },
    ],
    plugins: [starlightThemeNord()],
    customCss: ['./src/styles/theme.css'],
    routeMiddleware: './src/routeData.ts',
    social: [
    {
      icon: 'github',
      label: 'GitHub',
      href: 'https://github.com/STED-Benchmark/sted-docs',
    },
  ],
  components: {
    Footer: './src/components/Footer.astro',
  },
    sidebar: [
{ label: "Overview", slug: "overview" },
{ label: "How we grade", slug: "how-we-grade" },
{ label: "Criteria", slug: "criteria" },
{ label: "st-2027.01", items: [{ autogenerate: { directory: "criteria/st-2027.01" } }] },
{ label: "st-2026.12", items: [{ autogenerate: { directory: "criteria/st-2026.12" } }] },
{ label: "References", slug: "references" },
{ label: "Rubric", slug: "rubric" },
{ label: "Methodology", slug: "methodology" },
{ label: "Changelog", slug: "changelog" },
{ label: "Corrections", slug: "corrections" },
{ label: "How to cite", slug: "cite" },
{ label: 'Contact', slug: "contact" },
],
  }), sitemap()],
});