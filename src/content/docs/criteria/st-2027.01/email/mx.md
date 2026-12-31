---
title: "Receiving email"
description: "RFC 5321 §5 — weight 4"
sidebar:
  order: 4
---

`mx` · Email authenticity pillar · weight **4**

## Standard

`RFC 5321 §5`

## How it is tested

MX records on <domain>

## What passes

one or more MX records

## What is a warning

no MX records — the domain cannot receive email

## What fails

never

## What the report tells you to change

Add the MX records your mail provider lists. If the domain deliberately does not receive email, this is expected and can be ignored.

---

[All checks in st-2026.12](/criteria/st-2026.12/) · [Criteria overview](/criteria/)
