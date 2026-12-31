---
title: "Website reachable over HTTPS"
description: "RFC 9110 §4.2 — weight 14"
sidebar:
  order: 7
---

`https` · Transport pillar · weight **14**

## Standard

`RFC 9110 §4.2`

## How it is tested

one HTTPS GET to https://<domain>/

## What passes

HTTP 200–399

## What is a warning

HTTP 400–499

## What fails

no answer, or HTTP 5xx

## Limits the grade

fail sets a ceiling of **D**. A ceiling applies however good the other checks are.

## What the report tells you to change

The site did not answer over HTTPS. Check the certificate is installed for this exact hostname and that the server is up.

---

[All checks in st-2026.12](/criteria/st-2026.12/) · [Criteria overview](/criteria/)
