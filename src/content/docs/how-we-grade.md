---
title: How we grade
description: The principles behind STED grades, and two worked examples you can reproduce by hand.
---

A grade is only worth trusting if you can check it. This page is the short
version of how STED produces one: the principles we hold ourselves to, then two
worked examples. Every number comes from the [Rubric](/rubric/) and the
[Criteria](/criteria/).

## Principles

1. **The method is public before it is applied.** Every check, weight, ceiling
   and threshold is published. There is no hidden scoring.
2. **Every rule cites a standard.** A check is judged against an RFC, a W3C
   specification or a named framework, and the citation sits next to the check.
   STED does not invent requirements.
3. **Weight follows dependency.** A control that others rely on carries more
   weight than one that depends on it. See the [Methodology](/methodology/).
4. **Every finding carries its evidence.** The DNS query, the resolver and the
   time it was asked. You can run the same command and compare.
5. **A grade can be recomputed by hand.** The arithmetic is simple and shown
   below. If you cannot reproduce a grade from the published rules, that is a
   fault in STED, not in your arithmetic.
6. **Versions are never edited in place.** A change produces a new ruleset
   version with its own URL. Old versions stay published, so a citation always
   resolves to the rules in force when it was written. See the
   [Changelog](/changelog/).
7. **Mistakes are fixed in public.** If a rule misstates its standard, we
   correct it and say so. See [Corrections](/corrections/).
8. **Limits are stated.** A grade checks public records at one moment. It is not
   an audit, a penetration test or a guarantee. What STED does not measure is
   listed in the [Overview](/overview/#what-a-grade-is-not).

## How a score is worked out

1. Each check has a fixed number of points. Together they total 100.
2. A passing check keeps all its points. A warning loses 40% of them. A check
   that could not be verified loses 25%. Examples are a DNS outage, or a DKIM
   key not found on the six common selectors. A failing check loses all of them.
3. Subtract the losses from 100 and round to the nearest whole number, halves
   up. That is the score.
4. Look the score up in the grade bands: A+ 95 and above, A 90–94, B 80–89,
   C 70–79, D 60–69, F below 60.
5. Apply the ceilings. No SPF record, or more than one, caps the grade at **C**.
   No DMARC record, or DMARC at `p=none`, caps it at **B**. A website that does
   not answer over HTTPS caps it at **D**. A ceiling can only lower a grade.

## Example 1: two warnings

A domain passes everything except two checks:

| Check | Result | Points | Lost |
| --- | --- | --- | --- |
| SPF | Warning: ends `~all` | 12 | 4.8 (40% of 12) |
| Content-Security-Policy | Warning: contains `'unsafe-inline'` | 8 | 3.2 (40% of 8) |

Score: 100 − 4.8 − 3.2 = **92**. The band is A. No ceiling applies, so the
grade is **A**.

## Example 2: a ceiling

A domain passes every check except one: it has no SPF record.

| Check | Result | Points | Lost |
| --- | --- | --- | --- |
| SPF | Fail: no record | 12 | 12 |

Score: 100 − 12 = **88**. The band is B. But a missing SPF record caps the grade
at **C**, so the final grade is **C**.

The ceiling exists because a strong result elsewhere should not offset a missing
control that other controls depend on.

## Check it yourself

Every check on the [Rubric](/rubric/) includes the command to verify it. Run the
commands against your own domain, apply the steps above, and you should reach the
same grade. If you do not, [tell us](/corrections/).
