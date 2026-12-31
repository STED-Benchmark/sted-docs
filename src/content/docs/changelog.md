---
title: Changelog
description: What changed in each version of the STED criteria, and why.
---

Every change to the STED criteria is recorded here. Versions are never edited
in place — a new version is issued and the old one stays at its permanent URL,
so a citation always resolves to the rules that were in force when it was
written.

## st-202612 — 27 December 2026

Initial publication.

### Added

- Three pillars: **email authenticity** (40%), **domain integrity** (20%),
  **transport** (40%).
- Thirteen checks across the three pillars, each tied to a published standard —
  RFCs, NIST, W3C and OWASP.
- Grade bands A+ to F, with ceilings: no SPF caps at C, no DMARC or `p=none`
  caps at B, no HTTPS caps at D.
- Accessibility reporting — the 8 of 87 WCAG 2.2 Level AA criteria that can be
  checked automatically, reported separately and not graded.

### Changed

- **Domain integrity weights rebalanced.** Domain servers 10 → 8, DNSSEC 6 → 12.
  The pillar is declared at 20% but its checks summed to 16. DNSSEC takes the
  increase because it protects every other DNS answer in the rubric.
- **Version string standardised** to `st-202612` to match the URL path
  `/criteria/st-202612/`.

### Removed

- **The hosted scanner.** STED is now a published standard with a
  self-assessment rubric. The score model is unchanged — what changed is who
  runs it: the reader, using the commands on the [Rubric](/rubric/) page.

## How versions work

- A version is identified by `st-YYYYMM` and is never reused.
- Superseded versions stay published at their permanent URL.
- Corrections are never applied silently — see [Corrections](/corrections/).
- The current version is always the one listed at the top of this page.
