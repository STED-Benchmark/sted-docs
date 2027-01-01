---
title: Overview
description: What STED measures, how a grade is worked out, and what it does not tell you.
---

STED grades how well a domain's public records are set up — the ones that decide
whether your email can be trusted and whether your website answers securely.

The current ruleset is **st-2027.01**, published 1 January 2027.

## What it measures

Three pillars, weighted by dependency:

| Pillar | Weight | Checks |
| --- | --- | --- |
| Email authenticity | 40% | SPF, DKIM, DMARC, receiving email |
| Domain integrity | 20% | Domain servers, DNSSEC |
| Transport | 40% | HTTPS, HSTS, CSP, clickjacking, MIME sniffing, Referrer-Policy, Permissions-Policy |

## What a grade means

Every check is worth a fixed number of points, and the points total 100. A passing check keeps all its points, a warning loses 40% of them, a check that could not be verified loses 25%, and a failing check loses all of them. The score is 100 minus the points lost, rounded to the nearest whole number (halves round up). The pillar percentages are the sum of the check points inside each pillar.

| Grade | Score |
| --- | --- |
| A+ | 95 and above |
| A | 90–94 |
| B | 80–89 |
| C | 70–79 |
| D | 60–69 |
| F | below 60 |

Three checks set a ceiling on the final grade, so a good result elsewhere cannot
offset them:

- no SPF record, or more than one — the grade cannot exceed **C**
- no DMARC record, or DMARC at `p=none` — the grade cannot exceed **B**
- the website does not answer over HTTPS — the grade cannot exceed **D**

Every finding carries its evidence: the DNS query, the resolver, and the time it
was asked.

## What a grade is not

It is a check of public records at one moment. It is not a security audit, not a
penetration test, and not a guarantee. A domain can score 100 and still be
compromised.

STED does not measure reputation or blocklist status, the content of the mail you
send, application-layer vulnerabilities, Certificate Transparency and CAA, or
registrar and registration security. The rubric measures configuration, not
behaviour.

Accessibility is not yet tested by the scanner. When it is, it will be reported separately and carry no weight.

## Where the rules live

The principles and two worked examples are on [How we grade](/how-we-grade/).
Every check, its standard and its weight is published in [Criteria](/criteria/),
the reasoning behind the weights and the limits of the method are in
[Methodology](/methodology/), and the command to verify each check is in the
[Rubric](/rubric/). A grade can be recomputed by hand from those pages.
