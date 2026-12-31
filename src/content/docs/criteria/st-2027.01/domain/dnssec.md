---
title: "DNSSEC"
description: "RFC 4033–4035 — weight 12"
sidebar:
  order: 6
---

`dnssec` · Domain integrity pillar · weight **12**

## Standard

`RFC 4033–4035`

## How it is tested

DS record on <domain>

## What passes

DS record present

## What is a warning

no DS record

## What fails

never

## What the report tells you to change

Turn DNSSEC on at your DNS provider, then add the DS record it shows at your registrar. Both steps are needed or the domain stops resolving.

---

[All checks in st-202701](/criteria/st-202701/) · [Criteria overview](/criteria/)
