---
title: Overview
description: What STED measures, who runs it, and what a grade means.
---

STED grades how well a domain's public records are set up — the ones that decide
whether your email can be trusted and whether your website answers securely.

It looks at three things:

- **Email authenticity** (40%) — SPF, DKIM, DMARC, and whether the domain can receive mail.
- **Domain integrity** (20%) — nameservers and DNSSEC.
- **Transport** (40%) — HTTPS, and the security headers the site sends.

The result is a letter grade from A+ to F, a score out of 100, and the evidence behind every
finding: the DNS query, the resolver, and the time it was asked.

## What a grade is not

It is a check of public records at one moment. It is not a security audit, not a penetration
test, and not a guarantee. A domain can score A here and still be insecure in ways this tool
cannot see.

## Where the rules live

Every check, its standard and its weight is published in [Criteria](/criteria/), and the
limits of the method are in [Methodology](/methodology/). A grade can be recomputed by hand
from those two pages.