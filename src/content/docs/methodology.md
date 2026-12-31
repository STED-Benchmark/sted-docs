---
title: Methodology
description: What is measured, how, and what is deliberately left out.
---

## What is looked at

Only records that are already public: DNS entries for the domain, its mail servers and the
email authentication records, plus one HTTPS request to the website to read its status and
response headers. For the accessibility line, the HTML of that same response is read.

## How

- DNS is queried over HTTPS using Cloudflare's resolver (`cloudflare-dns.com`).
- Each DNS lookup has a 5-second timeout; the website request has 8 seconds.
- Every finding carries the query, the resolver and the time it was made.
- The same domain scanned at the same moment gives the same fingerprint.

## What is not done

- No login, no account, no change to any record.
- No port scanning, no vulnerability probing, no attempt to get in.
- Nothing that is not published — no email content, traffic or visitor data.
- TLS version, cipher and certificate details are **not** graded. That needs a TLS handshake
  this tool does not make. Use Qualys SSL Labs for that.
- JavaScript is not executed, so anything rendered in the browser is invisible here.
- Accessibility is the automated subset only: 8 of 87 WCAG 2.2 AA criteria. It cannot judge
  colour contrast, focus order, keyboard traps, or whether text is meaningful.

## Privacy

A scan stores nothing. If you choose to save a report, the findings are kept for 90 days
under a random id so the report can be verified later — no address, no cookie, no account.
Badges exist only where someone asked for one.