---
title: "Content-Security-Policy header"
description: "W3C CSP Level 3 — weight 8"
sidebar:
  order: 9
---

`hdr_csp` · Transport pillar · weight **8**

## Standard

`W3C CSP Level 3` — [read the standard](https://www.w3.org/TR/CSP3/)

## How it is tested

response header on the HTTPS GET

## What passes

present and does not contain 'unsafe-inline' or 'unsafe-eval'

## What is a warning

present but contains 'unsafe-inline' or 'unsafe-eval'

## What fails

absent

## What the report tells you to change

Send a Content-Security-Policy header restricting scripts to your own origin. It must be a header — a meta tag does not cover everything.

---

[All checks in st-202701](/criteria/st-202701/) · [Criteria overview](/criteria/)
