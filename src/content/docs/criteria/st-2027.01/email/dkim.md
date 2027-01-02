---
title: "Email signature (DKIM)"
description: "RFC 6376 — weight 10"
sidebar:
  order: 2
---

`dkim` · Email authenticity pillar · weight **10**

## Standard

`RFC 6376` — [read the standard](https://www.rfc-editor.org/rfc/rfc6376)

## How it is tested

TXT record at <selector>._domainkey.<domain> for the six common selectors key1, key2, key3, google, selector1, selector2

## What passes

at least one selector publishes a key with a non-empty p= value

## What is unverified

no key on any of the six common selectors. RFC 6376 has no way to list a domain's selectors, so a missing key cannot be proven missing. Loses 25% of the weight.

## What fails

never

## What the report tells you to change

Your mail provider shows the DKIM record(s) to copy into DNS. Providers use their own selector names, so a missing key on the common selectors does not mean you have none — check your provider's setup page before changing anything.

---

[All checks in st-202701](/criteria/st-202701/) · [Criteria overview](/criteria/)
