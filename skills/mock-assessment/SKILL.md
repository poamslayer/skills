---
name: mock-assessment
description: Plan and run a CMMC readiness rehearsal, sample objectives, pair evidence, and retest termination, transfer, and other findings. Use when an assessment team needs a sampling plan, stakeholder agenda, or evidence-based retest.
---

# Mock assessment

Use the authorized assessment workspace. A rehearsal produces readiness findings and an agenda with owners and due dates. Record the agreed CMMC level and assessment type before choosing a sample.

## Inputs

- Contract requirements, SSP, assessment boundary, asset and dependency inventory, and evidence access.
- Previous findings, control owners, and the period covered by the evidence.
- Population records for the selected workflows, such as HR events, approvals, access changes, and the audit sources that show enforcement.

## Choose the sample

Use the [CLI operating manual](../poamslayer-cli/SKILL.md) for syntax and patch behavior. Substitute a real in-scope asset ID for the synthetic ERP example.

```bash
poamslayer objectives list --family AC --stakeholder IT
poamslayer objectives list --asset erp-app
poamslayer objectives get '3.1.1[a]' --guidance
poamslayer scenarios search "ERP"
poamslayer scenarios get erp-generated-cui-boundary
poamslayer findings list
poamslayer check --group-by stakeholder
```

Use objective guidance to choose what to examine, who to interview, and which behavior to test. Record the population and period, sample selection, rationale, and any uncovered path. Include each materially different implementation, such as tenant SSO, local ERP accounts, or a provider-managed console. Prioritize privilege changes, manual exceptions, recurring findings, recent migrations, and controls shared across boundaries. Expand the sample when a mismatch suggests a different or inconsistent implementation. When a stratum has no events, record that limit and use an authorized test account to demonstrate the workflow where feasible. Keep the demonstration distinct from historical operating evidence.

## Retest termination and privileged transfer

1. Pick a recent termination and a privileged transfer. Match the person and account IDs across the HR record, approved ticket, directory, application roles, and independent audit records. Normalize timestamps to one time zone. Compare the effective event, approval, and actual enforcement times against the applicable requirement and documented deadline.
2. For termination, check directory disablement, session and token revocation, local ERP and provider accounts, and active sessions. Verify the status of alternate and emergency access routes where they apply. Use logs or a sanctioned test account to verify denial.
3. For transfer, compare previous and approved new privileges. Verify removal of old roles, groups, delegated rights, and standing or eligible admin grants. Verify any retained privilege is justified, approved, and current. Check the applications that enforce access independently of the directory.
4. If a local path survives or timestamps disagree, sample a second case on that path. Preserve the original discrepancy, then inspect the approver, elapsed time, and enforcement record. After remediation, repeat the failing path and sample a later event when available. Record the test date, result, and any remaining coverage limits.

## Pair evidence and record the result

Pair the approved action and timeline with independent evidence of what the system enforced. For example, tie an approved offboarding ticket to directory revocation events and ERP removal logs for the same account. A current export proves state at collection time. Use time-stamped changes or an observed test for claims about when or how the state changed. Where a configuration governs multiple assets, confirm its effective assignment to the sampled assets. Capture source, date, asset or account identifier, and reviewer using evidence references inside the authorized workspace.

Use `contradictory` for conflicting evidence and `partial` when evidence covers only part of the claim. Keep evidence status and objective implementation status separate. Review `poamslayer objectives edit --help` or `poamslayer schema objectives edit`, preserve existing evidence entries, and preview the edit before applying it. Rerun `poamslayer check --group-by stakeholder` and review findings, gaps, and warnings in the returned agenda.

## Output

Record the rehearsal date, reviewer, contract level and assessment type, boundary, and sampling rationale. Use one row per objective and materially different path.

| Objective and path | Population, period and sample | Expected and observed behavior | Evidence pair and evidence status | Readiness finding | Owner, due date and retest result |
| --- | --- | --- | --- | --- | --- |

Keep open findings on the stakeholder agenda until the recorded retest addresses the original issue.

## Where practitioners disagree

Some start with a broad sample for consistency across controls. Others start with high-risk transactions and expand where evidence diverges. Set depth by implementation variation, prior findings, and what the evidence can substantiate. A sample count alone gives little assurance when all records came through one path.

## Seat notes

- **Consultant.** Ask the control owner to demonstrate the workflow and have a second reviewer challenge the evidence pair and coverage claims.
- **OSC.** Arrange access to HR, application, provider and audit records. Name an owner for each discrepancy and reserve time to retest with fresh evidence.

## Sources

- [32 CFR § 170.2, incorporated NIST publications](https://www.ecfr.gov/current/title-32/section-170.2)
- [NIST SP 800-171 Rev. 2, requirements incorporated for CMMC Level 2](https://csrc.nist.gov/pubs/sp/800/171/r2/upd1/final)
- [NIST SP 800-171A, June 2018, assessment methods and sampling attributes](https://csrc.nist.gov/pubs/sp/800/171/a/final)
- [DoD CMMC Level 2 Assessment Guide](https://dodcio.defense.gov/Portals/0/Documents/CMMC/AssessmentGuideL2v2.pdf)
