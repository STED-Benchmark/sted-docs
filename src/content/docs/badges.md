---
title: Badges
description: What a badge shows, who can have one, how to install it, and how to ask.
---

A badge is a small image that shows a domain's grade and the ruleset it was graded against,
for example `A · st-2026.12`. It links to a saved report with the evidence behind it.

## Opt-in

A domain has a badge because its owner — or whoever manages it — asked for one. Nothing is
published otherwise: a domain nobody has asked about returns a grey "not rated" image.

Removing a badge takes one request, and the record is deleted.

## What it says

The grade, and the ruleset version that produced it. The version is part of the badge
because a grade without the ruleset it came from cannot be interpreted later.

## What it does not say

It is not a certificate, not an audit, and not an endorsement. It records what public
records looked like at one moment.

## The snippet

Two forms of the same thing. Replace `example.com` with your domain, and `REPORT_ID` with
the id of your saved report — the badge page fills both in for you once a domain is checked.

HTML:

```html
<a href="https://stedbenchmark.com/r/REPORT_ID">
  <img
    src="https://stedbenchmark.com/badge/example.com.svg"
    alt="STED grade for example.com"
    width="180"
    height="20"
  />
</a>
```

Markdown:

```md
[![STED grade for example.com](https://stedbenchmark.com/badge/example.com.svg)](https://stedbenchmark.com/r/REPORT_ID)
```

Keep the `width` and `height` attributes. The image is exactly 180 × 20 pixels, and stating
the size stops the page shifting while it loads.

## Installing it

The badge is a plain `<img>` inside a link, so it works anywhere you can paste HTML. Below
are the routes for the common site builders. In every case you want the **HTML** version
unless the instructions say otherwise.

### Plain HTML

Paste it into your footer template, an about page, or anywhere inside `<body>`:

```html
<footer>
  <a href="https://stedbenchmark.com/r/REPORT_ID">
    <img src="https://stedbenchmark.com/badge/example.com.svg"
         alt="STED grade for example.com" width="180" height="20" />
  </a>
</footer>
```

### WordPress

**Block editor (Gutenberg):** add a **Custom HTML** block where you want the badge and
paste the HTML snippet into it. Do not use an Image block — it will strip the link.

**Classic editor:** switch the editor to **Text** mode and paste the snippet.

**Theme footer:** Appearance → Theme File Editor → `footer.php`, paste the snippet just
before `</footer>`. If you are using a block theme, use the Site Editor instead: Appearance
→ Editor → Patterns → your footer template, and add a Custom HTML block.

Some security plugins strip `<a>` and `<img>` tags from post content. If the badge renders
as plain text, that is the cause — put it in a widget or the footer template instead.

### Squarespace

Add a **Code Block** (Edit page → **+** → Code) and paste the HTML snippet. Code Blocks are
available on all plans.

For a site-wide footer badge, use **Settings → Advanced → Code Injection → Footer** and
paste the snippet there. Code Injection requires a Business plan or above; the Code Block
works on any plan.

### Wix

Add an **Embed HTML** element (Add → Embed → Embed HTML), then paste the snippet into the
code box. Wix renders it inside an iframe, so the badge will not inherit your site's fonts —
that is fine, the badge carries its own styling.

### Shopify

**Theme footer:** Online Store → Themes → **⋯** → Edit code → `sections/footer.liquid`,
paste the snippet before the closing `</footer>`.

**On a page:** use a **Custom Liquid** block in the page editor and paste the HTML snippet.

### Ghost

**Site-wide:** Settings → **Code injection → Site footer**, paste the snippet.

**On a post or page:** add an **HTML** card and paste the snippet into it.

### Webflow

Add an **Embed** element (Add panel → Components → Embed) and paste the HTML snippet. For a
site-wide footer, put the Embed inside your footer symbol so it appears on every page.

### GitHub README

Use the Markdown version:

```md
[![STED grade for example.com](https://stedbenchmark.com/badge/example.com.svg)](https://stedbenchmark.com/r/REPORT_ID)
```

GitHub proxies external images through its own cache, so the badge may take a few minutes to
appear the first time and will not update instantly when your grade changes.

### Astro, Next.js and other frameworks

Paste the HTML directly into a component — it is valid JSX/JSX-like markup apart from the
`class` attribute, which the snippet does not use:

```astro
<a href="https://stedbenchmark.com/r/REPORT_ID">
  <img
    src="https://stedbenchmark.com/badge/example.com.svg"
    alt="STED grade for example.com"
    width="180"
    height="20"
  />
</a>
```

## If the badge does not appear

**It shows "not rated".** The domain has not opted in yet. That is the default, not an
error — see [Getting one](#getting-one).

**It is broken or missing entirely.** Check your site's Content-Security-Policy. If you set
one, `img-src` must include `https://stedbenchmark.com`:

```
Content-Security-Policy: img-src 'self' https://stedbenchmark.com
```

This is the most common cause on sites with a strict CSP, and it fails silently — the browser
blocks the image without any visible error on the page.

**It shows an old grade.** The image is cached for five minutes, and your browser may hold
it longer. A hard reload (Ctrl+Shift+R, or Cmd+Shift+R on macOS) will fetch the current one.

## Getting one

See [/badge](https://stedbenchmark.com/badge) on the main site, or use the contact link there.
