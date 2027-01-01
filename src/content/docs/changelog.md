---
title: Changelog
description: What changed in each version of the STED criteria, and why.
---

Every change to the STED criteria is recorded here. Versions are never edited
in place — a new version is issued and the old one stays at its permanent URL,
so a citation always resolves to the rules that were in force when it was
written.

## st-2027.01 — 1 January 2027

### Changed

- **Domain integrity weights rebalanced.** Domain servers 10 → 8, DNSSEC 6 → 12.
  The pillar is declared at 20% but its checks summed to 16. DNSSEC takes the
  increase because it protects every other DNS answer in the rubric.
- **DMARC `p=none` is now a fail.** It was previously a warning, deducting 40%
  of the 14-point weight (8.4 points). It now scores 0 of 14 and triggers the
  B ceiling. A monitoring-only policy protects nobody, and the rubric, criteria
  and methodology now agree on that.
- **DMARC ceiling now applies on fail.** The criteria table read `warn → B`;
  it now reads `fail → B`, matching the ceiling text that names `p=none`.

- **Scoring model stated once.** Check weights are fixed points totalling 100
  and the score is 100 minus the points lost. The pillar percentages are the sum
  of the points inside each pillar. Earlier pages also described each pillar
  starting at 100, which is a different calculation.
- **DKIM not found is now unverified.** RFC 6376 has no way to list selectors, so
  a missing key on the six common selectors loses 25% of the weight instead of
  40%. The six selectors are now listed.
- **DMARC.** More than one record now fails (RFC 7489 §6.6.3). `p=reject` with
  `pct` below 100 is a warning.
- **SPF.** DNS lookups are counted across `include:` chains.
- **Failed DNS lookups are unverified, not missing.**
- **Accessibility reporting** is marked as planned; the scanner does not test it
  yet.
- **Methodology.** Removed the reference to category ceilings and to CAA, which
  the ruleset does not include, and reworded the dependency examples to match the
  weights.

### Fixed

- **Grade bands were overlapping.** "A 90 and above" also matched 95+, so A+
  was unreachable. The bands are now ranges: A 90–94, B 80–89, C 70–79,
  D 60–69, F below 60.

## st-2026.12 — 27 December 2026

Initial publication.

### Added

- Three pillars: **email authenticity** (40%), **domain integrity** (20%),
  **transport** (40%).
- Thirteen checks across the three pillars, each tied to a published standard —
  RFCs, NIST, W3C and OWASP.
- Grade bands A+ to F, with ceilings: no SPF caps at C, no DMARC or `p=none`
  caps at B, no HTTPS caps at D.
- Scoring model: each pillar starts at 100; a failing check deducts its full
  weight, a warning deducts 40% of its weight, and a check that could not be
  verified deducts 25%.
- Accessibility reporting — the 8 of 87 WCAG 2.2 Level AA criteria that can be
  checked automatically, reported separately and not graded.

### Removed

- **The hosted scanner.** STED is now a published standard with a
  self-assessment rubric. The score model is unchanged — what changed is who
  runs it: the reader, using the commands on the [Rubric](/rubric/) page.

## How versions work

- A version is identified by `st-YYYY.MM` and is never reused.
- Superseded versions stay published at their permanent URL.
- Corrections are never applied silently — see [Corrections](/corrections/).
- The current version is always the one listed at the top of this page.
