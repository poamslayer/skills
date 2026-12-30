---
name: ask-poamslayer
description: >-
  Entry point for CMMC Level 1 or Level 2, NIST SP 800-171, DFARS, CUI vs FCI,
  ITAR or EAR, scoping, asset categorization, provider access, remote access,
  Microsoft 365, Google Workspace, FIPS validation and SSPs. Use for
  any CMMC or defense-contractor compliance question before jumping to control
  findings or remediation.
---

# Ask POAMSlayer

Infer what the user needs from their message and the conversation. Read the matching principles and specialist skills in full before answering. Those files own the details. Trust them when they disagree with this map.

Keep normative Level 2 requirements (32 CFR Part 170, NIST SP 800-171 Rev. 2, SP 800-171A) distinct from informative guidance and optional security upgrades.

## Get set up

Before starting work in an unconfigured workspace, run [`/setup-poamslayer`](../setup-poamslayer/SKILL.md). Skip setup for an already configured workspace or a standalone question.

## Principles

- **Scope before controls** ([principle-scope-before-controls](../principle-scope-before-controls/SKILL.md)) — Before judging any system, VLAN, provider, MSP/RMM tool, or configuration as a CMMC finding.
- **Verify each layer** ([principle-verify-each-layer](../principle-verify-each-layer/SKILL.md)) — Scoping cloud vs. self-hosted services, FedRAMP claims, or cryptographic/FIPS boundaries across a stack.
- **Compliance vs. security** ([principle-compliance-vs-security](../principle-compliance-vs-security/SKILL.md)) — Whenever interpreting a requirement, evaluating an implementation, or recommending a solution.
- **Lowest-friction compliance** ([principle-lowest-friction-compliance](../principle-lowest-friction-compliance/SKILL.md)) — Choosing an implementation, weighing a tool purchase, or deciding enclave vs. enterprise.
- **Discover existing processes** ([principle-discover-existing-processes](../principle-discover-existing-processes/SKILL.md)) — Before proposing new procedures or tools, or when an organization lacks a written policy or SOP.
- **Minimize documents** ([principle-minimize-documents](../principle-minimize-documents/SKILL.md)) — Before creating any new policy, SOP, or compliance document.

## Pick a skill

| The user wants to | Skill |
| --- | --- |
| Set up a POAMSlayer workspace or configure an existing repository | [setup-poamslayer](../setup-poamslayer/SKILL.md) |
| Determine whether a file, field, attachment, or reused detail is CUI, FCI, proprietary, or public | [is-this-cui](../is-this-cui/SKILL.md) |
| Check or correct CUI banners, dissemination controls, or distribution statements | [cui-marking-check](../cui-marking-check/SKILL.md) |
| Determine whether ITAR or EAR applies, assess DDTC registration, or evaluate foreign-person or cross-border access | [export-control](../export-control/SKILL.md) |
| Look up requirements, objectives, definitions, or product profiles and manage customer assessment records | [poamslayer-cli](../poamslayer-cli/SKILL.md) |
| Draw a CMMC network or boundary diagram or apply the asset color legend | [cmmc-boundary-diagram](../cmmc-boundary-diagram/SKILL.md) |

## Close calls

- `is-this-cui` determines whether information is CUI. `cui-marking-check` determines whether it is marked correctly.
- `export-control` determines export restrictions. `is-this-cui` determines information status. Apply both when relevant.
- `lowest-friction-compliance` identifies the simplest defensible implementation. `compliance-vs-security` weighs the security benefit of stronger alternatives.

If a linked skill or the CLI is unavailable, say so and keep dependent conclusions provisional.

For errors in these instructions, follow the [redacted feedback process](references/skill-feedback.md).
