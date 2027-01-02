---
title: "DMARC policy"
description: "RFC 7489 §6.3 (Standards Track, RFC 9989) — weight 14"
sidebar:
  order: 3
---

`dmarc` · Email authenticity pillar · weight **14**

## Standard

`RFC 7489 §6.3 (Standards Track, RFC 9989)` — [RFC 7489](https://www.rfc-editor.org/rfc/rfc7489), [RFC 9989](https://www.rfc-editor.org/rfc/rfc9989)

## How it is tested

TXT record at _dmarc.<domain> starting v=DMARC1

## What passes

policy is p=reject and pct is absent or 100

## What is a warning

policy is p=quarantine, or p=reject with pct below 100

## What fails

no record, more than one record (receivers ignore them all, RFC 7489 §6.6.3), or policy is p=none

## Limits the grade

fail sets a ceiling of **B**. A ceiling applies however good the other checks are.

## What the report tells you to change

Publish TXT at _dmarc.<domain>: v=DMARC1; p=quarantine; rua=mailto:you@yourdomain.com — then, once the reports show your own mail passing, tighten p=quarantine to p=reject. A monitoring-only p=none policy scores nothing here.

---

[All checks in st-202701](/criteria/st-202701/) · [Criteria overview](/criteria/)
