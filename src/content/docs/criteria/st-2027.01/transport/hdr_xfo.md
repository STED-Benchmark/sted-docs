---
title: "Clickjacking protection"
description: "OWASP Secure Headers — weight 3"
sidebar:
  order: 10
---

`hdr_xfo` · Transport pillar · weight **3**

## Standard

`OWASP Secure Headers`

## How it is tested

X-Frame-Options header, or CSP frame-ancestors

## What passes

X-Frame-Options DENY/SAMEORIGIN, or frame-ancestors in CSP

## What fails

neither present

## What the report tells you to change

Send X-Frame-Options: DENY (or SAMEORIGIN if you must be framed by your own pages).

---

[All checks in st-2026.12](/criteria/st-2026.12/) · [Criteria overview](/criteria/)
