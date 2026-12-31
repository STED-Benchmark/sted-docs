import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightThemeNord from 'starlight-theme-nord';

import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: 'https://docs.stedbenchmark.com',
  integrations: [starlight({
    title: 'STED',
    plugins: [starlightThemeNord()],
    sidebar: [
{ label: "Overview", slug: "overview" },
{ label: "Criteria", slug: "criteria" },
{ label: "Badges", slug: "badges" },
{
  label: "st-2026.12",
  items: [{ autogenerate: { directory: "criteria/st-2026.12" } }],
},
{ label: "Rubric", slug: "rubric" },
{ label: "Methodology", slug: "methodology" },
{ label: "Changelog", slug: "changelog" },
{ label: "Corrections", slug: "corrections" },
{ label: "How to cite", slug: "cite" },
{ label: 'Contact', slug: "contact" },
{ label: "Run a check", link: "https://stedbenchmark.com/", attrs: { target: "_blank" } },
],
  }), sitemap()],
});