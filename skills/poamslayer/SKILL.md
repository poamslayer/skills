---
name: poamslayer
description: >-
  Entry point for CMMC Level 1 or Level 2, NIST SP 800-171, DFARS, CUI vs FCI,
  ITAR or EAR, scoping, asset categorization, provider access, remote access,
  Microsoft 365, Google Workspace, FIPS validation, SSPs and POA&M closeout. Use for
  any CMMC or defense-contractor compliance question before jumping to control
  findings or remediation.
---

# POAMSlayer

## Precondition

Before starting work in an unconfigured workspace, run [`/setup-poamslayer`](../setup-poamslayer/SKILL.md) to configure the repository and, if using GitHub Issues, the issue tracker and triage labels. Skip setup for an already configured workspace or a standalone question.

## Non-negotiables

1. **Read matching principles in full before answering.** Scan the triggers below and open every leaf skill that applies to the task.
2. **Retrieve before asserting.** Use the `poamslayer` CLI ([poamslayer-cli](../poamslayer-cli/SKILL.md)) for definitions (`definitions get`), worked cases (`scenarios search` / `get`), scope rules (`scope guide`), and objectives (`objectives list/get`) instead of relying on memory.
3. **Separate mandates from advice.** Keep normative Level 2 requirements (32 CFR Part 170, NIST SP 800-171 Rev. 2, SP 800-171A) distinct from informative guidance and optional security upgrades.

## Principles

Read the leaf skill in full for any trigger that matches:

- **Scope before controls** ([principle-scope-before-controls](../principle-scope-before-controls/SKILL.md)) — Before judging any system, VLAN, provider, MSP/RMM tool, or configuration as a CMMC finding.
- **Verify each layer** ([principle-verify-each-layer](../principle-verify-each-layer/SKILL.md)) — Scoping cloud vs. self-hosted services, FedRAMP claims, or cryptographic/FIPS boundaries across a stack.
- **Lowest-friction compliance** ([principle-lowest-friction-compliance](../principle-lowest-friction-compliance/SKILL.md)) — Choosing an implementation, weighing a tool purchase (such as a vulnerability scanner), or deciding enclave vs. enterprise.
- **Compliance vs. security** ([principle-compliance-vs-security](../principle-compliance-vs-security/SKILL.md)) — Multiple options satisfy a requirement, or a stronger security practice exceeds the normative baseline.
- **Research before asking** ([principle-research-before-asking](../principle-research-before-asking/SKILL.md)) — Interpreting NIST/32 CFR terms or answering questions that depend on offline CLI records or public vendor, FedRAMP, ITAR/cloud, or NIST CMVP facts.
- **Discover existing processes** ([principle-discover-existing-processes](../principle-discover-existing-processes/SKILL.md)) — An organization lacks a written policy/SOP or before proposing new procedures or tools.
- **Minimize documents** ([principle-minimize-documents](../principle-minimize-documents/SKILL.md)) — Before creating any new policy, SOP, or compliance document.

## Engine and system of record

Use the `poamslayer` CLI ([poamslayer-cli](../poamslayer-cli/SKILL.md)) as the system of record for the Git-tracked workspace, mechanical checks, definitions, scenarios, and deliverables. Look up normative requirements, definitions, and scenarios offline even without a workspace. Treat specialist recommendations as informative consulting guidance.

## Route to the right specialist

Load the linked specialist for bounded workflows, legal regimes, or artifact production. Never invoke a planned skill. If a linked skill or the CLI is unavailable, say so and keep dependent conclusions provisional.

| Task | Use now | Planned specialist |
| --- | --- | --- |
| Initialize a POAMSlayer workspace or wire an existing repo so agents use POAMSlayer by default | [setup-poamslayer](../setup-poamslayer/SKILL.md). | — |
| Decide whether a file, field, attachment or reused detail is CUI, FCI, proprietary or public | [is-this-cui](../is-this-cui/SKILL.md) for each item. Record marking discrepancies separately. | `cui-re-use-triage` |
| Review banners, dissemination controls or distribution statements after a CUI determination | [cui-marking-check](../cui-marking-check/SKILL.md) for marking requirements and correction. | — |
| Apply ITAR or EAR judgment across classification, DDTC registration, CUI boundaries, and foreign-person or cross-border access | [export-control](../export-control/SKILL.md) | — |
| Map CUI flows, categorize assets, check findings, look up definitions/scenarios, or draft an SSP and deliverables | [poamslayer-cli](../poamslayer-cli/SKILL.md) for scope guidance, workspace records, checks and rendering. | — |
| Draw a CMMC network or boundary diagram or apply the asset color legend | [cmmc-boundary-diagram](../cmmc-boundary-diagram/SKILL.md) | — |
| Check Conditional Level 2 eligibility or prepare formal POA&M closeout | [poam-closeout](../poam-closeout/SKILL.md) for deadlines, evidence and independent retest. | — |

For errors in these instructions, follow the [redacted feedback process](references/skill-feedback.md).
