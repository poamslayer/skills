---
name: poam-closeout
description: Check CMMC Level 2 POA&M eligibility, plan the 180-day closeout, and verify remediation evidence before recording closure. Use for Conditional Level 2 self-assessment or C3PAO closeout and readiness reviews.
---

# POA&M closeout

Start with the assessment record for the specific information system and boundary. Keep internal remediation items distinct from the formal Plan of Action and Milestones (POA&M) used for Conditional Level 2 status.

## Inputs

- Assessment type, boundary, score, original NOT MET requirements and objectives, and official Conditional CMMC Status Date.
- Formal POA&M entries, control owners, remediation milestones, and the authorized workspace.
- Original failure evidence, implementation artifacts, and access for a reviewer to retest.

## Check the conditional gate

Apply 32 CFR §§ 170.21(a)(2) and 170.24 to the assessed scope, using the documented objective results. All three conditions must hold for either Level 2 assessment type.

1. Confirm a minimum score of 80% (88 of 110).
2. Exclude any NOT MET requirement worth more than one point, except 3.13.11 when CUI is encrypted using non-FIPS-validated cryptography. Confirm the actual implementation and the 3-point deduction recorded as `cui_encryption: non_fips`. An unmet 3.13.11 with no encryption takes the 5-point deduction and is ineligible. Use [fips-crypto-scoping](../fips-crypto-scoping/SKILL.md) for module evidence.
3. Exclude 3.1.20, 3.1.22, 3.12.4, 3.10.3, 3.10.4, and 3.10.5 regardless of score.

If any condition fails, record the blocking requirements and keep their remediation in the internal plan. Reconcile the CLI result with the applicable assessment record and confirm eligibility with the responsible assessor.

## Schedule formal closeout

- Record the official status date as `conditional_status_date`. Schedule implementation, independent retest, and the closeout assessment early enough for the official result to be recorded within 180 calendar days of that date.
- Set a day-120 reminder as a planning checkpoint. Verify assessor availability, results submission arrangements, remaining evidence, and milestones. Escalate any item that puts the day-180 deadline at risk.
- For Conditional Level 2 (Self), the Organization Seeking Assessment performs the closeout self-assessment and posts the result to SPRS. For Conditional Level 2 (C3PAO), an authorized or accredited C3PAO performs the closeout and posts the result to CMMC eMASS. The closeout assessment covers the NOT MET requirements on the original formal POA&M.
- If closeout misses the 180-day window, record the expiration and notify the contract owner. Record official assessment and affirmation status using the relevant assessment procedures.

## Verify the fix before recording closure

1. Trace each item to the original failed objectives, affected paths, and root cause. Confirm the approved change is deployed across the assessed population. Document what was sampled and why.
2. Pair the implementation artifact with independent evidence of effective operation. For example, pair the approved VPN rollout and deployed configuration with a dated retest of the affected connections and module evidence on both relevant endpoints. A policy, ticket, purchase order, or planned milestone alone is insufficient.
3. Have a reviewer independent of the implementation reproduce the original test after remediation. Record reviewer, date, assets and sample, expected and actual results, and residual gaps. Use [mock-assessment](../mock-assessment/SKILL.md) for sampling and evidence pairing. Keep failed, partially demonstrated, or contradictory items open.
4. Store the dated verification files in the authorized workspace and record their workspace-relative paths in `closure_evidence`. Verify every reference resolves. Set `closed_at` to the verified closure date only after a passing retest and the required evidence are recorded. Track the official closeout assessment and posting separately.

## Validate and render

Use the [CLI operating manual](../poamslayer-cli/SKILL.md) for workspace and command details.

```bash
poamslayer check --strict-evidence
poamslayer render poam --dry-run
poamslayer render scorecard --dry-run
poamslayer render readiness --dry-run
```

Review all errors, warnings, gaps, and findings, even when the check exits zero. Reconcile the rendered POA&M, scorecard, and readiness summary against the same boundary, evidence and dates. Generate the final outputs after resolving any discrepancy that affects the closeout decision.

## Output

Record the assessment identifier and type, boundary, eligibility decision and score, conditional status date, day-120 checkpoint, deadline, and official assessment and posting status. File one row per formal entry.

| Requirement and failed objectives | Owner, root cause and milestones | Independent retest and evidence pair | Closure decision and date | Remaining action and owner |
| --- | --- | --- | --- | --- |

## Where practitioners disagree

Some batch all retests to make the final review easier to coordinate. Others retest each fix as soon as it is stable and collect the results into one closeout package. Account for evidence freshness, dependencies, assessor availability, and the time left before expiration.

## Seat notes

- **Consultant.** Verify eligibility and challenge whether the retest covers each original failure. Identify any remaining evidence the assessor needs.
- **OSC.** Assign a deadline owner, reserve assessor and system-owner time, and track official submission and affirmation.

## Sources

- [32 CFR § 170.16, Level 2 self-assessment and closeout](https://www.ecfr.gov/current/title-32/section-170.16)
- [32 CFR § 170.17, Level 2 certification assessment and closeout](https://www.ecfr.gov/current/title-32/section-170.17)
- [32 CFR § 170.21, POA&M eligibility and closeout requirements](https://www.ecfr.gov/current/title-32/section-170.21)
- [32 CFR § 170.22, affirmation](https://www.ecfr.gov/current/title-32/section-170.22)
- [32 CFR § 170.24, CMMC scoring methodology](https://www.ecfr.gov/current/title-32/section-170.24)
