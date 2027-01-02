---
title: References
description: The external standards every STED check is based on, with links to the source documents.
---

Each STED check is based on an external standard. This page lists them all, with a
link to the source document, so you can read the rule for yourself and judge whether
we apply it fairly. If you think a check departs from its standard, please
[tell us](/corrections/).

## Email authenticity

| Check | Standard | Source |
| --- | --- | --- |
| Sender permission list (SPF) | RFC 7208 | [rfc-editor.org/rfc/rfc7208](https://www.rfc-editor.org/rfc/rfc7208) |
| Email signature (DKIM) | RFC 6376 | [rfc-editor.org/rfc/rfc6376](https://www.rfc-editor.org/rfc/rfc6376) |
| DMARC policy | RFC 7489, and RFC 9989 | [RFC 7489](https://www.rfc-editor.org/rfc/rfc7489), [RFC 9989](https://www.rfc-editor.org/rfc/rfc9989) |
| Receiving email | RFC 5321 | [rfc-editor.org/rfc/rfc5321](https://www.rfc-editor.org/rfc/rfc5321) |

## Domain integrity

| Check | Standard | Source |
| --- | --- | --- |
| Domain servers | RFC 1035 | [rfc-editor.org/rfc/rfc1035](https://www.rfc-editor.org/rfc/rfc1035) |
| DNSSEC | RFC 4033, 4034, 4035 | [RFC 4033](https://www.rfc-editor.org/rfc/rfc4033), [RFC 4034](https://www.rfc-editor.org/rfc/rfc4034), [RFC 4035](https://www.rfc-editor.org/rfc/rfc4035) |

## Transport

| Check | Standard | Source |
| --- | --- | --- |
| Website reachable over HTTPS | RFC 9110 | [rfc-editor.org/rfc/rfc9110](https://www.rfc-editor.org/rfc/rfc9110) |
| Strict-Transport-Security | RFC 6797 | [rfc-editor.org/rfc/rfc6797](https://www.rfc-editor.org/rfc/rfc6797) |
| Content-Security-Policy | W3C CSP Level 3 | [w3.org/TR/CSP3](https://www.w3.org/TR/CSP3/) |
| Clickjacking protection | OWASP Secure Headers | [owasp.org/www-project-secure-headers](https://owasp.org/www-project-secure-headers/) |
| MIME-type sniffing protection | OWASP Secure Headers | [owasp.org/www-project-secure-headers](https://owasp.org/www-project-secure-headers/) |
| Referrer-Policy | W3C Referrer Policy | [w3.org/TR/referrer-policy](https://www.w3.org/TR/referrer-policy/) |
| Permissions-Policy | W3C Permissions Policy | [w3.org/TR/permissions-policy](https://www.w3.org/TR/permissions-policy/) |

## Where to read more

- [Criteria](/criteria/) lists every check with its weight.
- [Rubric](/rubric/) gives a command to reproduce each check by hand.
- [Methodology](/methodology/) explains how the standards were turned into a score, and where we make judgement calls.
