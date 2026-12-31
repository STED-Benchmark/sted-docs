---
title: "MIME-type sniffing protection"
description: "OWASP Secure Headers — weight 2"
sidebar:
  order: 11
---

`hdr_nosniff` · Transport pillar · weight **2**

## Standard

`OWASP Secure Headers`

## How it is tested

X-Content-Type-Options header

## What passes

value is nosniff

## What fails

absent or different

## What the report tells you to change

Send X-Content-Type-Options: nosniff.

---

[All checks in st-2026.12](/criteria/st-2026.12/) · [Criteria overview](/criteria/)
