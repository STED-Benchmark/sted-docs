---
title: "Email signature (DKIM)"
description: "RFC 6376 — weight 10"
sidebar:
  order: 2
---

`dkim` · Email authenticity pillar · weight **10**

## Standard

`RFC 6376`

## How it is tested

TXT record at <selector>._domainkey.<domain> for the six common selectors key1, key2, key3, google, selector1, selector2

## What passes

at least one selector publishes a key

## What is a warning

no key on any of the six common selectors

## What fails

never — key location is chosen by the provider

## What the report tells you to change

Your mail provider shows the DKIM record(s) to copy into DNS. Providers use their own selector names, so a missing key on the common selectors does not mean you have none — check your provider's setup page before changing anything.

---

[All checks in st-2026.12](/criteria/st-2026.12/) · [Criteria overview](/criteria/)
