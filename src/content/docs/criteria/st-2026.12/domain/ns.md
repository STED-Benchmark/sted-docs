---
title: "Domain servers"
description: "RFC 1035 §2.2 — weight 10"
sidebar:
  order: 5
---

`ns` · Domain integrity pillar · weight **10**

## Standard

`RFC 1035 §2.2`

## How it is tested

NS records on <domain>

## What passes

two or more nameservers

## What is a warning

only one nameserver

## What fails

none found

## What the report tells you to change

Use the nameservers your DNS provider assigns — most providers give two. A single nameserver means one outage takes the domain offline.

---

[All checks in st-2026.12](/criteria/st-2026.12/) · [Criteria overview](/criteria/)
