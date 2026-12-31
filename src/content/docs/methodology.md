---
title: Methodology
description: How STED st-2027.01 is built — why weight follows dependency, and the frameworks it draws on.
---

STED st-2027.01 is a rubric, not a scanner. This page explains how it is
constructed: where the weights come from, which frameworks it draws on, and
what it deliberately does not measure.

## The dependency principle

Weight follows dependency. If a control is a prerequisite for another, it
carries more — because failing it makes everything downstream meaningless.

Three examples:

- **HTTPS before HSTS.** HSTS tells browsers to refuse plaintext. Without HTTPS
  there is nothing to refuse to.
- **SPF and DKIM before DMARC.** DMARC is a policy about what receivers do when
  alignment fails. Without SPF or DKIM there is no alignment to evaluate.
- **DNSSEC underneath everything.** Every other check on the rubric is a DNS
  answer. DNSSEC is what stops those answers being forged in transit.

This is why the weights are not equal. A domain with a perfect DMARC record and
no HTTPS has not secured anything.

## The three categories

| Category | Weight | Checks |
|---|---|---|
| Email authenticity | 40 | SPF, DKIM, DMARC, receiving email |
| Domain integrity | 20 | Domain servers, DNSSEC |
| Transport | 40 | HTTPS, HSTS, CSP, clickjacking, MIME sniffing, Referrer-Policy, Permissions-Policy |


Each category has a ceiling. A perfect email score cannot make up for a missing
transport policy — the categories measure different failure modes, and a domain
is only as secure as its weakest one.

## How scoring works

- Every check is worth a fixed number of points, summing to 100.
- Partial credit is defined per check. `~all` is a warning on SPF, so it scores
  7.2 of 12; `p=none` scores 0 on DMARC because a monitoring-only policy
  protects nobody.
- Category ceilings stop a strong category from masking a weak one.
- A domain scoring 100 meets STED st-2027.01. Below 60 is not safe to publish.

The full rubric, with the command to verify each check, is on the
[Rubric](/rubric/) page.

## The frameworks

STED does not invent requirements. Every check is judged against a published
standard, and the rubric cites the standard next to the check.

| Check | Standard |
|---|---|
| SPF | RFC 7208 §3.1 |
| DKIM | RFC 6376 |
| DMARC | RFC 7489 §6.3 (RFC 9989) |
| Receiving email | RFC 5321 §5 |
| Domain servers | RFC 1035 §2.2 |
| DNSSEC | RFC 4033–4035 |
| HTTPS | RFC 9110 §4.2 |
| HSTS | RFC 6797 |
| CSP | W3C CSP Level 3 |
| Clickjacking | OWASP Secure Headers |
| MIME sniffing | OWASP Secure Headers |
| Referrer-Policy | W3C Referrer Policy |
| Permissions-Policy | W3C Permissions Policy |


Four documents frame the rubric as a whole:

- **NIST SP 800-177 Rev. 1 — Trustworthy Email.** The framing for the email
  authenticity category: SPF, DKIM and DMARC treated as one system rather than
  three separate records.
- **CA/Browser Forum Baseline Requirements.** The certificate issuance rules
  behind HTTPS and CAA — what a CA must verify before issuing.
- **NIST SP 800-81-2 — Secure DNS Deployment Guide.** The guidance behind the
  DNSSEC check.
- **Google's Email Sender Guidelines.** The practical reason SPF, DKIM and
  DMARC stopped being optional: bulk senders are now required to publish all
  three.

## What is not measured

A benchmark is defined as much by what it excludes as by what it includes.

- **Reputation and blocklists.** Whether your domain is currently listed is a
  live state, not a configuration.
- **Mail content and phishing.** STED grades the domain, not the messages sent
  from it.
- **Application-layer vulnerabilities.** No scanning of the site itself.
- **Certificate Transparency monitoring.** Whether a certificate was issued for
  your domain is a separate concern from whether you restricted issuance.
- **Registrar and registration security.** Registrar lock, WHOIS accuracy and
  transfer protection are out of scope.

A domain can score 100 and still be compromised. The rubric measures
configuration, not behaviour.

## Versioning

The version string — `st-2027.01` — is part of the URL and is never reused.
Superseded versions stay published at their permanent URL so that a citation
always resolves to the rules that were in force when it was written.

See the [Changelog](/changelog/) for what changed between versions and
[Criteria](/criteria/) for the full rule definitions.
