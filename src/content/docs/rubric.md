---
title: Self-assessment rubric
description: Score your own domain against STED st-2027.01 — every check, its weight, and the command to verify it.
---

STED st-2027.01 grades a domain out of 100 across three pillars. This page is
the rubric: every check, its weight, the standard behind it, and the command
to verify it yourself.

The authoritative rule definitions are on the [Criteria](/criteria/) page.

## How scoring works

Each pillar starts at 100. A failing check deducts its full weight; a warning
deducts 40% of its weight; a check you could not verify deducts 25%. Pillars
are then combined by their weight.

Some checks set a ceiling on the final grade:

- no SPF record, or more than one — the grade cannot exceed **C**
- no DMARC record, or DMARC at `p=none` — the grade cannot exceed **B**
- the website does not answer over HTTPS — the grade cannot exceed **D**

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

**Pass:** one record, ending `-all`, with 10 or fewer DNS lookups.
**Warning:** `~all`, or over the lookup limit.
**Fail:** no record, or more than one. *Ceiling: grade cannot exceed C.*

### Email signature (DKIM) — 10 · RFC 6376

```sh
dig +short TXT <selector>._domainkey.example.com
```

**Pass:** a `v=DKIM1` record with a key of at least 2048 bits.
**Warning:** a 1024-bit key.
**Fail:** no record.

### DMARC policy — 14 · RFC 7489 §6.3 (RFC 9989)

```sh
dig +short TXT _dmarc.example.com
```

**Pass:** `p=reject` with a `rua=` reporting address.
**Warning:** `p=quarantine`.
**Fail:** no DMARC record, or `p=none`. *Ceiling: grade cannot exceed B.*

### Receiving email — 4 · RFC 5321 §5

```sh
dig +short MX example.com
```

**Pass:** one or more MX records pointing at hosts that resolve.
**Fail:** no MX record, or a target that does not resolve.

## 2. Domain integrity — 20%

### Domain servers — 8 · RFC 1035 §2.2

```sh
dig +short NS example.com
```

**Pass:** at least two name servers.
**Warning:** one name server.
**Fail:** no NS records.

### DNSSEC — 12 · RFC 4033–4035

```sh
dig +dnssec example.com | grep -E "RRSIG|ad"
dig +short DS example.com
```

**Pass:** the zone is signed and a DS record is published at the parent.
**Fail:** unsigned.

## 3. Transport — 40%

### Website reachable over HTTPS — 14 · RFC 9110 §4.2

```sh
curl -sI https://example.com | head -1
```

**Pass:** a valid certificate and HTTPS serving.
**Fail:** no HTTPS. *Ceiling: grade cannot exceed D.*

### Strict-Transport-Security — 8 · RFC 6797

```sh
curl -sI https://example.com | grep -i strict-transport-security
```

**Pass:** `max-age=31536000` or greater, with `includeSubDomains`.
**Warning:** present but below that.
**Fail:** no header.

### Content-Security-Policy — 8 · W3C CSP Level 3

```sh
curl -sI https://example.com | grep -i content-security-policy
```

**Pass:** a Content-Security-Policy header is present.
**Fail:** no header.

### Clickjacking protection — 3 · OWASP Secure Headers

```sh
curl -sI https://example.com | grep -iE "x-frame-options|content-security-policy"
```

**Pass:** `X-Frame-Options: DENY` or `SAMEORIGIN`, or a CSP `frame-ancestors`
directive.
**Fail:** neither.

### MIME-type sniffing protection — 2 · OWASP Secure Headers

```sh
curl -sI https://example.com | grep -i x-content-type-options
```

**Pass:** `X-Content-Type-Options: nosniff`.
**Fail:** no header.

### Referrer-Policy — 2 · W3C Referrer Policy

```sh
curl -sI https://example.com | grep -i referrer-policy
```

**Pass:** a Referrer-Policy header is set.
**Fail:** no header.

### Permissions-Policy — 3 · W3C Permissions Policy

```sh
curl -sI https://example.com | grep -i permissions-policy
```

**Pass:** a Permissions-Policy header is set.
**Fail:** no header.

## Accessibility — reported, not graded

Eight of the 87 success criteria in WCAG 2.2 Level AA (ISO/IEC 40500:2025) can
be checked automatically. They are listed separately and carry no weight in the
grade. This is not a conformance statement.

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
