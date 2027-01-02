---
title: "Strict-Transport-Security header"
description: "RFC 6797 — weight 8"
sidebar:
  order: 8
---

`hdr_sts` · Transport pillar · weight **8**

## Standard

`RFC 6797` — [read the standard](https://www.rfc-editor.org/rfc/rfc6797)

## How it is tested

response header on the HTTPS GET

## What passes

present with max-age of at least one year

## What is a warning

present with a shorter max-age

## What fails

absent

## What the report tells you to change

Send Strict-Transport-Security: max-age=31536000. Only add includeSubDomains once every subdomain answers over HTTPS.

---

[All checks in st-202701](/criteria/st-202701/) · [Criteria overview](/criteria/)
