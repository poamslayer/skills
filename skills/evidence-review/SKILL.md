---
name: evidence-review
description: Review evidence freshness and pair records with tests for a CMMC Level 2 C3PAO assessment.
---

# Evidence review for C3PAO prep

**Informative.** Judge sufficiency against the assessment objective. Neither age alone nor a missing second file establishes a finding.

## Freshness

Follow organization-defined parameters (ODPs) and policies. Where they leave timing open, start with these review intervals.

- Weekly (7 days) for operational logs and backup results.
- Monthly (30 days) for vulnerability scans and remediation status.
- Quarterly (90 days) for access lists and effective configurations.
- Annually (365 days) for policies and exercise records.

Refresh evidence after a change that invalidates the sample, even if the record is recent.

## Examine and test the same sample

- `3.1.1[a]` Match directory users to independent access approvals. A second directory export still shows only who has access.
- `3.1.10[b–c]`, `3.4.1–2` Compare the policy or baseline with the endpoint’s effective settings from Intune or a Group Policy Object (GPO). Observe the idle lock and screen concealment. Entra sign-in logs alone show neither.
- `3.11.2–3` Trace a scan finding through risk-based remediation and retest on the same asset.
- `3.8.9` Pair backup protection settings with a restore test. Verify confidentiality separately by checking who can read the stored backup.
- `3.6.3` Compare the incident response plan with exercise results showing which steps the team actually tested.
