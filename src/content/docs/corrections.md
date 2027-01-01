---
title: Corrections
description: How to report an error in STED st-2027.01, and what happens next.
---

STED is a published standard. If something in it is wrong — a rule that
contradicts the standard it cites, a command that does not work, a weight that
does not follow the dependency principle — we want to know.

## What counts as a correction

- A rule that misstates its cited RFC or framework
- A verification command that returns the wrong result
- A weight that contradicts the dependency principle in the [Methodology](/methodology/)
- A broken link, or a typo that changes meaning

## What does not

- **Disagreement with a weight or a threshold.** That is a change, not a
  correction. Raise it on the [Changelog](/changelog/) so it can be considered
  for the next version.
- **A domain that scores differently than you expected.** Run the command on
  the [Rubric](/rubric/) first — the rubric is the source of truth for how a
  check is evaluated.

## How to report

Email **corrections@stedbenchmark.com** with:

1. The version — `st-2027.01`
2. The check or section
3. What it currently says, and what it should say
4. The source that supports your correction — an RFC section, a NIST
   publication, or a reproducible command output

## What happens next

Every report is acknowledged within **5 business days**. If the correction is
accepted, it is published in the next version and recorded in the
[Changelog](/changelog/) with credit to the reporter unless you ask otherwise.

Corrections are never applied silently. A version that has been cited is not
edited in place — a new version is issued and the old one stays at its
permanent URL.

## Published corrections

| Version | Date | Change | Reported by |
|---|---|---|---|
| st-2027.01 | 2027-01-01 | Grade bands in st-2026.12 overlapped ("A 90 and above"), making A+ unreachable — corrected to ranges. | Internal review |
| st-2027.01 | 2027-01-01 | Domain integrity weights summed to 16 against a declared 20% — rebalanced to 8 / 12. | Internal review |
| st-2027.01 | 2027-01-01 | Scoring was described two ways (pillars starting at 100, and fixed points totalling 100). The scanner used the first, so a missing SPF cost 4.8 points instead of 12. The scanner now follows the published fixed-points model. | Internal review |
| st-2027.01 | 2027-01-01 | Methodology described category ceilings and CAA that the ruleset does not contain; accessibility reporting was described as live. Corrected. | Internal review |
| st-2027.01 | 2027-01-01 | DMARC `p=none` was a warning in the rubric but scored 0 in the methodology — now a fail, ceiling B. | Internal review |
