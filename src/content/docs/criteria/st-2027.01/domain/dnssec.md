---
title: "DNSSEC"
description: "RFC 4033–4035 — weight 12"
sidebar:
  order: 6
---

`dnssec` · Domain integrity pillar · weight **12**

## Standard

`RFC 4033–4035` — [RFC 4033](https://www.rfc-editor.org/rfc/rfc4033), [RFC 4034](https://www.rfc-editor.org/rfc/rfc4034), [RFC 4035](https://www.rfc-editor.org/rfc/rfc4035)

## How it is tested

DS record on <domain>. The delegation is checked; the chain is not validated. Scan the registered domain, because DS records exist only at the zone apex.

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
