---
name: poamslayer
description: >-
  Entry point for CMMC Level 1 or Level 2, NIST SP 800-171, DFARS, CUI vs FCI,
  ITAR or EAR, scoping, asset categorization, provider access, remote access,
  Microsoft 365, Google Workspace, FIPS validation, mock assessments, SSPs and POA&M closeout. Use for
  any CMMC or defense-contractor compliance question before jumping to control
  findings or remediation.
---

# POAMSlayer

## Precondition

Before starting work in an unconfigured workspace, run [`/setup-poamslayer`](../setup-poamslayer/SKILL.md) to configure the repository and, if using GitHub Issues, the issue tracker and triage labels. Skip setup for an already configured workspace or a standalone question.

## Principles

Read the leaf skill in full for any principle that applies to the task.

- Choosing a defensible CMMC implementation or remediation → [principle-lowest-friction-compliance](../principle-lowest-friction-compliance/SKILL.md)
- Weighing a compliance requirement against a stronger security option → [principle-compliance-vs-security](../principle-compliance-vs-security/SKILL.md)
- Evaluating an asset, configuration, or potential finding → [principle-scope-before-controls](../principle-scope-before-controls/SKILL.md)
- Answering questions that depend on public vendor, FedRAMP, or NIST CMVP facts → [principle-research-before-asking](../principle-research-before-asking/SKILL.md)
- Discovering or formalizing undocumented procedures → [principle-discover-existing-processes](../principle-discover-existing-processes/SKILL.md)

## Engine and system of record

Use the `poamslayer` CLI ([poamslayer-cli](../poamslayer-cli/SKILL.md)) as your engine and system of record. It is both the authoritative offline reference for NIST SP 800-171 Rev. 2 (controls, scoping rules, definitions, and scenarios—usable read-only with no workspace setup) and the tool that manages an organization's Git-tracked CMMC workspace, readiness checks, and audit deliverables (SSP, POA&M, evidence matrix, scorecard).

## Route to the right specialist

Load the linked skill for the closest task. The right column names future specialists only. Never invoke a planned skill. If a linked skill or the CLI is unavailable, say so and keep dependent conclusions provisional.

| Task | Use now | Planned specialist |
| --- | --- | --- |
| Initialize a POAMSlayer workspace or wire an existing repo so agents use POAMSlayer by default | [setup-poamslayer](../setup-poamslayer/SKILL.md). | — |
| Decide whether a file, field, attachment or reused detail is CUI, FCI, proprietary or public | [is-this-cui](../is-this-cui/SKILL.md) for each item. Record marking discrepancies separately. | `cui-re-use-triage` |
| Review banners, dissemination controls or distribution statements after a CUI determination | [cui-marking-check](../cui-marking-check/SKILL.md) for marking requirements and correction. | — |
| Determine whether a part or its data is subject to ITAR or EAR and identify a USML entry or ECCN | [export-classification](../export-classification/SKILL.md) for the classification memo. Identify who can resolve pending questions. | — |
| Review support access, foreign persons, deemed exports, hosting locations or encryption for controlled data | [export-control-overlay](../export-control-overlay/SKILL.md) with the classification memo. Record unresolved export access questions. | — |
| Scope CUI encryption and verify FIPS module evidence | [fips-crypto-scoping](../fips-crypto-scoping/SKILL.md) for module validation and approved mode. | — |
| Choose an email and file sharing platform for CUI | [cui-collaboration-platform](../cui-collaboration-platform/SKILL.md) | — |
| Map CUI flows, categorize assets, check findings, or draft an SSP and deliverables | [poamslayer-cli](../poamslayer-cli/SKILL.md) for scope guidance, workspace records, checks and rendering. | — |
| Draw a CMMC network or assessment boundary diagram in draw.io | [cmmc-boundary-diagram](../cmmc-boundary-diagram/SKILL.md) with [cmmc-diagram-legend](../cmmc-diagram-legend/SKILL.md) for the five-category color legend. | — |
| Inventory remote access through VPN, Microsoft 365, RMM or cloud admin consoles | [remote-access-scoping](../remote-access-scoping/SKILL.md) | — |
| Place a CSP, MSP or MSSP service in scope and verify shared responsibilities | [esp-and-msp-scoping](../esp-and-msp-scoping/SKILL.md) for provider scope, cloud evidence and the CRM. | — |
| Decide whether an enclave makes sense for the people and workflows that need CUI | [enclave-or-enterprise-decision](../enclave-or-enterprise-decision/SKILL.md) | — |
| Sample objectives, test evidence or prepare stakeholder questions | [mock-assessment](../mock-assessment/SKILL.md) for sampling, evidence pairing and retest. | — |
| Decide whether existing vulnerability scanning covers all in-scope devices or another tool is needed | [vulnerability-scanning](../vulnerability-scanning/SKILL.md) | — |
| Check Conditional Level 2 eligibility or prepare formal POA&M closeout | [poam-closeout](../poam-closeout/SKILL.md) for deadlines, evidence and independent retest. | — |

For errors in these instructions, follow the [redacted feedback process](references/skill-feedback.md).
