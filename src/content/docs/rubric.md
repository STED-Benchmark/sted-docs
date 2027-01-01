---
title: Self-assessment rubric
description: Score your own domain against STED st-2027.01 — every check, its weight, and the command to verify it.
---

STED st-2027.01 grades a domain out of 100 across three pillars. This page is
the rubric: every check, its weight, the standard behind it, and the command
to verify it yourself.

The authoritative rule definitions are on the [Criteria](/criteria/) page.

## How scoring works

Every check is worth a fixed number of points, and the points total 100. A passing check keeps all its points, a warning loses 40% of them, a check that could not be verified loses 25%, and a failing check loses all of them. The score is 100 minus the points lost, rounded to the nearest whole number (halves round up). The pillar percentages are the sum of the check points inside each pillar.

Some checks set a ceiling on the final grade:

- no SPF record, or more than one — the grade cannot exceed **C**
- no DMARC record, or DMARC at `p=none` — the grade cannot exceed **B**
- the website does not answer over HTTPS — the grade cannot exceed **D**

A DNS lookup that fails (a timeout or a SERVFAIL) is reported as unverified, not
as a missing record. An authoritative "no such record" answer is a real result.
Every finding records the query, the resolver (`cloudflare-dns.com`) and the
time it was asked. A check that could not be verified is shown as unverified
and loses 25% of its weight.

## Grade bands

| Grade | Score |
| --- | --- |
| A+ | 95 and above |
| A | 90–94 |
| B | 80–89 |
| C | 70–79 |
| D | 60–69 |
| F | below 60 |

## 1. Email authenticity — 40%

### Sender permission list (SPF) — 12 · RFC 7208 §3.1

```sh
dig +short TXT example.com | grep -i "v=spf1"
```

**Pass:** exactly one record, ending `-all`, within the 10-lookup limit.
**Warning:** ends `~all`, `+all` or `?all`, has no `all` mechanism, is a
redirect, or needs more than 10 DNS lookups. Lookups are counted across
`include:` chains (RFC 7208 §4.6.4).
**Fail:** no record, or more than one. *Ceiling: grade cannot exceed C.*

### Email signature (DKIM) — 10 · RFC 6376

```sh
dig +short TXT <selector>._domainkey.example.com
```

The six selectors tried are `key1`, `key2`, `key3`, `google`, `selector1` and
`selector2`. RFC 6376 provides no way to list a domain's selectors, so a missing
key cannot be proven missing.

**Pass:** at least one of the six selectors publishes a key with a non-empty
`p=` value (an empty `p=` means the key is revoked).
**Unverified:** no key on any of the six selectors. Loses 25% of the weight.
**Fail:** never.

### DMARC policy — 14 · RFC 7489 §6.3 (RFC 9989)

```sh
dig +short TXT _dmarc.example.com
```

**Pass:** `p=reject`, with `pct` absent or 100.
**Warning:** `p=quarantine`, or `p=reject` with `pct` below 100.
**Fail:** no DMARC record, more than one record (receivers ignore them all,
RFC 7489 §6.6.3), or `p=none`. *Ceiling: grade cannot exceed B.*

### Receiving email — 4 · RFC 5321 §5

```sh
dig +short MX example.com
```

**Pass:** one or more MX records. A null MX (`0 .`, RFC 7505) counts as a record.
**Warning:** no MX records — the domain cannot receive email.
**Fail:** never.

## 2. Domain integrity — 20%

### Domain servers — 8 · RFC 1035 §2.2

```sh
dig +short NS example.com
```

**Pass:** two or more nameservers.
**Warning:** only one nameserver.
**Fail:** none found.

### DNSSEC — 12 · RFC 4033–4035

```sh
dig +short DS example.com
```

**Pass:** a DS record is present. STED checks that the delegation is signed; it
does not validate the chain. Scan the registered domain, because DS records
exist only at the zone apex.
**Warning:** no DS record.
**Fail:** never.

## 3. Transport — 40%

### Website reachable over HTTPS — 14 · RFC 9110 §4.2

```sh
curl -sI https://example.com | head -1
```

One GET to `https://<domain>/`, redirects followed. The final response is used
for this check and for every header check below, so a redirect from the bare
domain to `www` means the `www` headers are graded. A response that blocks
automated clients (HTTP 403) is a warning and its headers are those of the block
page.

**Pass:** HTTP 200–399.
**Warning:** HTTP 400–499.
**Fail:** no answer (including an invalid certificate), or HTTP 5xx. *Ceiling: grade cannot exceed D.*

### Strict-Transport-Security — 8 · RFC 6797

```sh
curl -sI https://example.com | grep -i strict-transport-security
```

**Pass:** present with a max-age of at least one year.
**Warning:** present with a shorter max-age.
**Fail:** absent.

### Content-Security-Policy — 8 · W3C CSP Level 3

```sh
curl -sI https://example.com | grep -i content-security-policy
```

**Pass:** present and does not contain `'unsafe-inline'` or `'unsafe-eval'`.
**Warning:** present but contains `'unsafe-inline'` or `'unsafe-eval'`.
**Fail:** absent.

### Clickjacking protection — 3 · OWASP Secure Headers

```sh
curl -sI https://example.com | grep -iE "x-frame-options|content-security-policy"
```

**Pass:** `X-Frame-Options: DENY` or `SAMEORIGIN`, or a CSP `frame-ancestors`
directive.
**Fail:** neither present.

### MIME-type sniffing protection — 2 · OWASP Secure Headers

```sh
curl -sI https://example.com | grep -i x-content-type-options
```

**Pass:** `X-Content-Type-Options: nosniff`.
**Fail:** absent or different.

### Referrer-Policy — 2 · W3C Referrer Policy

```sh
curl -sI https://example.com | grep -i referrer-policy
```

**Pass:** present.
**Fail:** absent.

### Permissions-Policy — 3 · W3C Permissions Policy

```sh
curl -sI https://example.com | grep -i permissions-policy
```

**Pass:** present.
**Fail:** absent.

## Accessibility — planned, not graded

The scanner does not yet test accessibility. When it does, the 8 of 87 WCAG 2.2 Level AA success criteria (ISO/IEC 40500:2025) that can be checked automatically will be reported separately, carry no weight and never affect the grade. This is not a conformance statement.

## Standards referenced

| Check | Standard |
| --- | --- |
| SPF | RFC 7208 §3.1 |
| DKIM | RFC 6376 |
| DMARC | RFC 7489 §6.3 (RFC 9989) |
| Receiving email | RFC 5321 §5 |
| Domain servers | RFC 1035 §2.2 |
| DNSSEC | RFC 4033–4035 |
| HTTPS | RFC 9110 §4.2 |
| HSTS | RFC 6797 |
| CSP | W3C CSP Level 3 |
| Clickjacking | OWASP Secure Headers |
| MIME sniffing | OWASP Secure Headers |
| Referrer-Policy | W3C Referrer Policy |
| Permissions-Policy | W3C Permissions Policy |
