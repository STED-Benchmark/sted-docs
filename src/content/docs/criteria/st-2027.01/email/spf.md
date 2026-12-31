---
title: "Sender permission list (SPF)"
description: "RFC 7208 §3.1 — weight 12"
sidebar:
  order: 1
---

`spf` · Email authenticity pillar · weight **12**

## Standard

`RFC 7208 §3.1`

## How it is tested

TXT record on <domain> starting v=spf1

## What passes

exactly one record, ends in -all or ~all

## What is a warning

ends in +all or ?all, or is a redirect

## What fails

no record, or more than one

## Limits the grade

fail sets a ceiling of **C**. A ceiling applies however good the other checks are.

## What the report tells you to change

Publish one TXT record beginning v=spf1 listing every service you send email from, ending with -all. Your mail provider's setup page lists the include values. Remove any second v=spf1 record.

---

[All checks in st-2026.12](/criteria/st-2026.12/) · [Criteria overview](/criteria/)
