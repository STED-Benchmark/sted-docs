---
title: Self-assessment rubric
description: Score your own domain against STED st-202612 — weighted by dependency, with the standard behind every check.
---

STED st-202612 scores a domain out of **100**. Weight follows dependency: a
control that other controls rely on carries more, because failing it makes
everything downstream meaningless.

Every check includes the command to verify it yourself.

## 1. Email authenticity — 40 points

### SPF — 15 points · RFC 7208

```sh
dig +short TXT example.com | grep -i "v=spf1"
```

**Full marks:** one record, ending `-all`, with 10 or fewer DNS lookups.
**Partial:** `~all` → 10. **Zero:** missing, duplicated, or over the lookup limit.

*Why 15:* DMARC cannot pass without SPF or DKIM alignment. SPF is the cheaper
of the two to get right, so it carries the heavier weight.

### DKIM — 10 points · RFC 6376

```sh
dig +short TXT <selector>._domainkey.example.com
```

**Full marks:** a `v=DKIM1` record with a key of at least 2048 bits.
**Partial:** 1024-bit key → 5.

*Why 10:* the second alignment path for DMARC. Valuable but substitutable —
SPF alone can satisfy alignment.

### DMARC — 15 points · RFC 7489

```sh
dig +short TXT _dmarc.example.com
```

**Full marks:** `p=reject` with a `rua=` reporting address.
**Partial:** `p=quarantine` → 8.
**Zero:** `p=none` — monitoring only, it protects nobody.

*Why 15:* it is the policy that turns SPF and DKIM into an enforceable
outcome. Without it the other two are advisory.

## 2. Domain integrity — 20 points

### DNSSEC — 12 points · RFC 4033–4035, NIST SP 800-81-2

```sh
dig +dnssec example.com | grep -E "RRSIG|ad"
```

**Full marks:** the zone is signed and a DS record is published at the parent.

*Why 12:* every other check on this page is a DNS answer. DNSSEC is what stops
those answers being forged in transit.

### CAA — 8 points · RFC 8659

```sh
dig +short CAA example.com
```

**Full marks:** at least one CAA record restricting which CAs may issue.

*Why 8:* limits which certificate authorities may issue for your domain.
Important, but it only matters if a CA is already misbehaving.

## 3. Transport — 40 points

### HTTPS — 15 points · RFC 8446, CA/Browser Forum Baseline Requirements

```sh
curl -sI https://example.com | head -1
```

**Full marks:** a valid certificate and HTTPS serving. **Zero:** no HTTPS.

*Why 15:* the precondition for HSTS and MTA-STS, and the only check a visitor
can see for themselves.

### HSTS — 10 points · RFC 6797

```sh
curl -sI https://example.com | grep -i strict-transport-security
```

**Full marks:** `max-age=31536000` or greater, with `includeSubDomains`.

*Why 10:* converts HTTPS from a default into a requirement. Useless without
HTTPS, which is why it sits below it.

### MTA-STS — 6 points · RFC 8461

```sh
dig +short TXT _mta-sts.example.com
curl -s https://mta-sts.example.com/.well-known/mta-sts.txt
```

**Full marks:** a `v=STSv1` TXT record and a policy served with `mode: enforce`.

*Why 6:* protects mail delivery in transit. Depends on HTTPS being in place.

### TLS-RPT — 4 points · RFC 8460

```sh
dig +short TXT _smtp._tls.example.com
```

**Full marks:** a `v=TLSRPTv1` record with a `rua=` address.

*Why 4:* reporting only — it tells you about failures, it does not prevent them.

### Security headers — 5 points · OWASP Secure Headers Project

```sh
curl -sI https://example.com | grep -iE "x-content-type-options|x-frame-options|referrer-policy"
```

**Full marks:** `X-Content-Type-Options: nosniff` plus either `X-Frame-Options`
or a CSP `frame-ancestors` directive.

*Why 5:* hardening. Real value, but it mitigates rather than prevents.

---

## Scoring

| Category | Ceiling |
|---|---|
| Email authenticity | 40 |
| Domain integrity | 20 |
| Transport | 40 |
| **Total** | **100** |

A domain scoring 100 meets STED st-202612. Below 60 is not safe to publish.

## Standards referenced

| Check | Standard |
|---|---|
| SPF | RFC 7208 |
| DKIM | RFC 6376 |
| DMARC | RFC 7489 |
| DNSSEC | RFC 4033–4035 · NIST SP 800-81-2 |
| CAA | RFC 8659 |
| HTTPS | RFC 8446 · CA/Browser Forum Baseline Requirements |
| HSTS | RFC 6797 |
| MTA-STS | RFC 8461 |
| TLS-RPT | RFC 8460 |
| Security headers | OWASP Secure Headers Project · RFC 7034 · W3C CSP Level 3 |

See [Methodology](/methodology/) for why weight follows dependency, and
[Criteria](/criteria/) for the full rule definitions.
