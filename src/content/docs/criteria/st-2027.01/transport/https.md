---
title: "Website reachable over HTTPS"
description: "RFC 9110 §4.2 — weight 14"
sidebar:
  order: 7
---

`https` · Transport pillar · weight **14**

## Standard

`RFC 9110 §4.2` — [read the standard](https://www.rfc-editor.org/rfc/rfc9110)

## How it is tested

one HTTPS GET to https://<domain>/ with redirects followed. The final response is used for this check and every header check, so a redirect to www means the www headers are graded.

## What passes

HTTP 200–399

## What is a warning

HTTP 400–499, including a 403 from a site that blocks automated clients

## What fails

no answer (including an invalid certificate), or HTTP 5xx

## Limits the grade

fail sets a ceiling of **D**. A ceiling applies however good the other checks are.

## What the report tells you to change

The site did not answer over HTTPS. Check the certificate is installed for this exact hostname and that the server is up.

---

[All checks in st-202701](/criteria/st-202701/) · [Criteria overview](/criteria/)
