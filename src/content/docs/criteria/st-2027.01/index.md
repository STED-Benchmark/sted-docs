---
title: "Ruleset st-2027.01"
description: "Published 2027-01-01 — weights, ceilings and bands."
sidebar:
  order: 0
---

Published **2027-01-01**. This version is fixed; a change creates a new one.

## Pillars and weights

| Pillar | Weight |
| --- | --- |
| [Email authenticity](#email-authenticity) | 40% |
| [Domain integrity](#domain-integrity) | 20% |
| [Transport](#transport) | 40% |

## Grade bands

| Grade | Score |
| --- | --- |
| A+ | 95 and above |
| A | 90–94 |
| B | 80–89 |
| C | 70–79 |
| D | 60–69 |
| F | below 60 |

## How the score is worked out

Every check is worth a fixed number of points, and the points total 100. A passing check keeps all its points, a warning loses 40% of them, a check that could not be verified loses 25%, and a failing check loses all of them. The score is 100 minus the points lost, rounded to the nearest whole number (halves round up). The pillar percentages are the sum of the check points inside each pillar. A check with a ceiling sets a limit on the final grade, named next to it below.

## Email authenticity

| Check | Standard | Weight | Ceiling |
| --- | --- | --- | --- |
| [Sender permission list (SPF)](/criteria/st-202701/email/spf/) | `RFC 7208 §3.1` | 12 | fail → C |
| [Email signature (DKIM)](/criteria/st-202701/email/dkim/) | `RFC 6376` | 10 | — |
| [DMARC policy](/criteria/st-202701/email/dmarc/) | `RFC 7489 §6.3 (Standards Track, RFC 9989)` | 14 | fail → B |
| [Receiving email](/criteria/st-202701/email/mx/) | `RFC 5321 §5` | 4 | — |

## Domain integrity

| Check | Standard | Weight | Ceiling |
| --- | --- | --- | --- |
| [Domain servers](/criteria/st-202701/domain/ns/) | `RFC 1035 §2.2` | 8 | — |
| [DNSSEC](/criteria/st-202701/domain/dnssec/) | `RFC 4033–4035` | 12 | — |

## Transport

| Check | Standard | Weight | Ceiling |
| --- | --- | --- | --- |
| [Website reachable over HTTPS](/criteria/st-202701/transport/https/) | `RFC 9110 §4.2` | 14 | fail → D |
| [Strict-Transport-Security header](/criteria/st-202701/transport/hdr_sts/) | `RFC 6797` | 8 | — |
| [Content-Security-Policy header](/criteria/st-202701/transport/hdr_csp/) | `W3C CSP Level 3` | 8 | — |
| [Clickjacking protection](/criteria/st-202701/transport/hdr_xfo/) | `OWASP Secure Headers` | 3 | — |
| [MIME-type sniffing protection](/criteria/st-202701/transport/hdr_nosniff/) | `OWASP Secure Headers` | 2 | — |
| [Referrer-Policy header](/criteria/st-202701/transport/hdr_referrer/) | `W3C Referrer Policy` | 2 | — |
| [Permissions-Policy header](/criteria/st-202701/transport/hdr_permissions/) | `W3C Permissions Policy` | 3 | — |

## Accessibility — planned, not graded

The scanner does not yet test accessibility. When it does, the 8 of 87 WCAG 2.2 Level AA success criteria (ISO/IEC 40500:2025) that can be checked automatically will be reported separately, carry no weight and never affect the grade. This is not a conformance statement.
