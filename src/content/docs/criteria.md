---
title: Criteria
description: Every rule, its standard, its weight, and the grade bands.
---

The current ruleset is **st-2027.01**, published 1 January 2027. The
[Self-assessment rubric](/rubric/) has the command to verify each check.

## Pillars and weights

| Pillar | Weight | Checks |
| --- | --- | --- |
| Email authenticity | 40% | SPF, DKIM, DMARC, receiving email |
| Domain integrity | 20% | Domain servers, DNSSEC |
| Transport | 40% | HTTPS, HSTS, CSP, clickjacking, MIME sniffing, Referrer-Policy, Permissions-Policy |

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

Every check is worth a fixed number of points, and the points total 100. A passing check keeps all its points, a warning loses 40% of them, a check that could not be verified loses 25%, and a failing check loses all of them. The score is 100 minus the points lost, rounded to the nearest whole number (halves round up). The pillar percentages are the sum of the check points inside each pillar.

Some checks set a ceiling on the final grade, so a good result elsewhere cannot
offset them:

- no SPF record, or more than one — the grade cannot exceed **C**
- no DMARC record, or DMARC at `p=none` — the grade cannot exceed **B**
- the website does not answer over HTTPS — the grade cannot exceed **D**

Each standard links to its source document. All of them are also listed on the [References](/references/) page.

## Email authenticity — 40%

| Check | Standard | Weight | Ceiling |
| --- | --- | --- | --- |
| Sender permission list (SPF) | RFC 7208 §3.1 | 12 | fail → C |
| Email signature (DKIM) | RFC 6376 | 10 | — |
| DMARC policy | RFC 7489 §6.3 (RFC 9989) | 14 | fail → B |
| Receiving email | RFC 5321 §5 | 4 | — |

## Domain integrity — 20%

| Check | Standard | Weight | Ceiling |
| --- | --- | --- | --- |
| Domain servers | RFC 1035 §2.2 | 8 | — |
| DNSSEC | RFC 4033–4035 | 12 | — |

## Transport — 40%

| Check | Standard | Weight | Ceiling |
| --- | --- | --- | --- |
| Website reachable over HTTPS | RFC 9110 §4.2 | 14 | fail → D |
| Strict-Transport-Security | RFC 6797 | 8 | — |
| Content-Security-Policy | W3C CSP Level 3 | 8 | — |
| Clickjacking protection | OWASP Secure Headers | 3 | — |
| MIME-type sniffing protection | OWASP Secure Headers | 2 | — |
| Referrer-Policy | W3C Referrer Policy | 2 | — |
| Permissions-Policy | W3C Permissions Policy | 3 | — |

## Accessibility — planned, not graded

The scanner does not yet test accessibility. When it does, the 8 of 87 WCAG 2.2 Level AA success criteria (ISO/IEC 40500:2025) that can be checked automatically will be reported separately, carry no weight and never affect the grade. This is not a conformance statement.
