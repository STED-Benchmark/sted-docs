# STED Benchmark — Documentation Site

Source for the **STED Benchmark** public documentation and criteria reference.

- **Docs:** https://docs.stedbenchmark.com
- **Main site:** https://stedbenchmark.com
- **Framework:** [Astro](https://astro.build) + [Starlight](https://starlight.astro.build)
- **Hosting:** Cloudflare Pages (project `sted-docs`), deployed from `main`

Both hostnames are served from this single Cloudflare Pages project, so one
deployment publishes the docs and the main site together.

---

## Quick start

Requires **Node 22.x** (production builds run on Node 22.23.4) and npm 10.x.

```bash
npm install       # install dependencies
npm run dev       # local dev server at http://localhost:4321
npm run build     # production build to ./dist
npm run preview   # preview the production build locally
```

---

## Project structure

```
.
├── astro.config.mjs        # Starlight config: site URL, sidebar, integrations
├── public/                 # static assets copied verbatim to dist/
│   ├── _headers            # Cloudflare Pages response headers
│   └── sitemap.xml         # static sitemap for the main site (stedbenchmark.com)
├── src/
│   ├── assets/             # images and other imported assets
│   ├── content/
│   │   └── docs/           # all documentation pages (Markdown / MDX)
│   └── styles/             # custom CSS
└── package.json
```

---

## Content model

Pages live in `src/content/docs/` and are routed by file path. Every page needs
frontmatter:

```md
---
title: Page title
description: One-sentence summary used for meta tags and search.
---

Body content goes here.
```

### Criteria pages

The criteria reference is versioned by benchmark release under
`src/content/docs/criteria/<release>/`, grouped by category:

```
criteria/
└── st-202612/
    ├── domain/       # dnssec, ns
    ├── email/        # dkim, dmarc, mx, spf
    └── transport/    # https, hdr_csp, hdr_nosniff, hdr_permissions,
                      # hdr_referrer, hdr_sts, hdr_xfo
```

When a new benchmark release is published, add a new `st-YYYYMM/` directory
rather than editing a previous release in place — the old version must stay
addressable at its original URL.

### Sidebar

Navigation is defined in `astro.config.mjs` under `starlight({ sidebar: [...] })`.
New pages are not linked in the sidebar until they are added there.

---

## Deployment

Deployments are automatic on push:

| Trigger | Environment | URL |
| --- | --- | --- |
| Push to `main` | Production | https://docs.stedbenchmark.com |
| Push to any other branch / PR | Preview | unique `*.sted-docs.pages.dev` URL |

Cloudflare Pages runs the build with:

- **Build command:** `npm run build` (`astro build`)
- **Output directory:** `dist`
- **Install:** `npm clean-install`
- **Node:** 22.23.4

The site is fully static — there is no Functions directory and no Wrangler
configuration.

### Domains

| Hostname | DNS | Target |
| --- | --- | --- |
| `docs.stedbenchmark.com` | CNAME (proxied) | `sted-docs.pages.dev` |
| `stedbenchmark.com` | CNAME (proxied) | `sted-docs.pages.dev` |

### Sitemaps

- `docs.stedbenchmark.com/sitemap-index.xml` — generated automatically at build
  time by `@astrojs/sitemap`. Do not edit by hand.
- `stedbenchmark.com/sitemap.xml` — static file in `public/`, listing the main
  site pages. Update it when a top-level page is added or removed.

Both are submitted to Google Search Console under the `stedbenchmark.com`
property. If you add a top-level page, add it to the static sitemap; docs pages
are picked up automatically.

### Search

Site search is built by [Pagefind](https://pagefind.app) during `npm run build`
and indexes every built HTML page. No configuration is required.

---

## Editing workflow

1. Create a branch: `git checkout -b docs/<short-description>`
2. Make changes and run `npm run dev` to preview locally.
3. Push the branch — Cloudflare Pages posts a preview URL on the pull request.
4. Open a pull request against `main` and review the preview.
5. Merge to `main` to publish to production.

Corrections to published criteria should also be noted on the
[corrections](https://docs.stedbenchmark.com/corrections/) page.

---

## License

<!-- Add the license that applies to this repository. -->

## Contact

<!-- Add the maintainer or contact address for this repository. -->
