---
name: fips-crypto-scoping
description: Identify CUI paths that rely on encryption, verify FIPS 140-2 or 140-3 module evidence, and record CMMC Level 2 scoring gaps. Use when reviewing VPNs, TLS, disk encryption, backups, or provider-managed encryption.
---

# FIPS cryptography scoping

Start with a confirmed CUI flow and the applicable contract. For CMMC Level 2, apply NIST SP 800-171 Rev. 2. Review each deployment and protection path where cryptography provides CUI confidentiality under 3.13.11.

## Inputs

- CUI boundary, data flows, storage inventory, SSP, and applicable contract requirements.
- Product builds, module versions, operating environments, and effective configuration or runtime evidence.
- CMVP certificate and security policy for each candidate module. For managed services, obtain offering-specific evidence and the customer responsibility matrix.

## Map protection to each path

1. **In transit.** Under 3.13.8, identify encryption for each hop, or document the alternative physical safeguards relied on. Trace VPN and TLS endpoints, proxies, inspection, load balancers, provider connections, and redirected or fallback paths. Record where traffic becomes plaintext and the protection after each termination.
2. **At rest.** Under 3.13.16, identify protection for endpoints, servers, cloud storage, databases, backups, snapshots, and removable media that hold CUI. Record the module for each encrypted copy. If relying on physical or other safeguards, document and verify how they preserve confidentiality on that path, including restores and media handling.
3. **Applicability.** Apply 3.13.11 to each in-scope path that relies on encryption for CUI confidentiality. Record the basis for paths protected by other means. If the required confidentiality protection is missing or unproven, keep the gap open under the applicable objectives.

## Verify the deployed module

1. Identify the module that actually handles the data. Match its version or build and hardware, firmware, OS, or other operating environment to the CMVP certificate and security policy. Use vendor documentation to connect the deployed product to the module, then verify the match on a representative deployment.
2. Record the CMVP certificate number, FIPS standard, status, and lookup date. For an active certificate, read its caveats and covered environments. For a historical certificate, record why it moved, assess the legacy deployment with the assessor and applicable program authority, and plan replacement as needed. If no matching certificate can be substantiated, record the gap as missing. If a certificate is revoked, record the revocation in the memo and treat the path as lacking valid evidence.
3. Verify FIPS-approved mode on the deployed path using effective settings and the approved-service indicators, startup checks, or runtime evidence specified by the module security policy. Sample each materially different build and configuration. An AES-256 product claim or an algorithm certificate alone cannot establish module validation or prove that an approved service handled the sampled CUI.

## Record scoring and evidence

For an unmet 3.13.11, apply 32 CFR § 170.24 and reconcile the documented SPRS score with the CLI result.

| Recorded state | Scoring and evidence |
| --- | --- |
| `cui_encryption: non_fips` | Deduct 3 points when encryption protects CUI but lacks FIPS validation. Review conditional POA&M eligibility under § 170.21. |
| `cui_encryption: none` | Deduct 5 points when required encryption is absent. |
| `cui_encryption: validated` | Verify objective evidence and implementation status before recording 3.13.11 as met. |

Leave unverified facts open. A discovery gap alone cannot justify the partial deduction. Where protection varies by path, record each variance and confirm the assessment-level treatment before relying on the 3-point deduction.

```bash
poamslayer schema environment
poamslayer check
```

Use the installed schema to record `encrypts_cui`, `cmvp_cert_number`, `cmvp_status`, and `fips_mode_verified` on the relevant records in `environment.yaml`. Attach the environment match and mode evidence to the assessed objectives. Review reported gaps, warnings, and findings with the [CLI operating manual](../poamslayer-cli/SKILL.md).

## Review export handling separately

Use [export-control-overlay](../export-control-overlay/SKILL.md) for the ITAR and EAR end-to-end encryption carve-outs. Those rules can accept other cryptographic means at the strength or effectiveness specified in each rule. Export review also addresses authorized endpoints, keys, locations, and the remaining conditions. Record the export authority's decision separately from the CMMC module determination.

## Output

Record the review date, reviewer, contract and boundary. Use one row per protection path.

| CUI flow or copy | Safeguard and requirement | Deployed module, build and environment | CMVP certificate, status and date | Approved-mode evidence | Disposition, owner and due date |
| --- | --- | --- | --- | --- | --- |

Summarize the score impact, affected objectives, assessment evidence references, and any export review still pending.

## Where practitioners disagree

Some replace every historical module on a fixed schedule. Others review continued use deployment by deployment. Base the decision on the certificate caveats, contract, deployment history, and documented acceptance for the specific use.

## Seat notes

- **Consultant.** Trace the effective path and verify the certificate and mode against actual deployment evidence.
- **OSC.** Assign owners to keep module evidence current after changes and give the assessor access to provider evidence.

## Sources

- [NIST SP 800-171 Rev. 2, requirements 3.13.8, 3.13.11 and 3.13.16](https://csrc.nist.gov/pubs/sp/800/171/r2/upd1/final)
- [NIST CMVP validated modules, status guidance and security policies](https://csrc.nist.gov/projects/cryptographic-module-validation-program/validated-modules)
- [32 CFR § 170.21, POA&M eligibility](https://www.ecfr.gov/current/title-32/section-170.21)
- [32 CFR § 170.24, CMMC scoring](https://www.ecfr.gov/current/title-32/section-170.24)
- [22 CFR § 120.54(a)(5), ITAR encrypted handling](https://www.ecfr.gov/current/title-22/section-120.54)
- [15 CFR § 734.18(a)(5), EAR encrypted handling](https://www.ecfr.gov/current/title-15/section-734.18)
