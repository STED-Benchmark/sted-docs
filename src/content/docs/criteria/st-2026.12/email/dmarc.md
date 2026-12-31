---
title: "DMARC policy"
description: "RFC 7489 §6.3 (Standards Track, RFC 9989) — weight 14"
sidebar:
  order: 3
---

`dmarc` · Email authenticity pillar · weight **14**

## Standard

`RFC 7489 §6.3 (Standards Track, RFC 9989)`

## How it is tested

TXT record at _dmarc.<domain> starting v=DMARC1

## What passes

policy is p=quarantine or p=reject

## What is a warning

policy is p=none, or no record

## What fails

never

## Limits the grade

warn sets a ceiling of **B**. A ceiling applies however good the other checks are.

## What the report tells you to change

Publish TXT at _dmarc.<domain>: v=DMARC1; p=none; rua=mailto:you@yourdomain.com — then, once the reports show your own mail passing, change p=none to p=quarantine.

---

[All checks in st-2026.12](/criteria/st-2026.12/) · [Criteria overview](/criteria/)
