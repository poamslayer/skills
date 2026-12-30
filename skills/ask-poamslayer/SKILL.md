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

Read the matching principles and specialist skills in full. They take precedence over this map.

In conversation, answer the question directly, then establish scope ([is-this-in-scope](../is-this-in-scope/SKILL.md)) before recommending controls, changes, or purchases. Use what you’ve learned to recommend one next step and briefly explain why. If a missing fact could change your advice, ask the single most useful question. Stop there unless the user asks for more detail.

Keep normative Level 2 requirements (32 CFR Part 170, NIST SP 800-171 Rev. 2, SP 800-171A) distinct from informative guidance and optional security upgrades.

## Get set up

Before starting work in an unconfigured workspace, run [`/setup-poamslayer`](../setup-poamslayer/SKILL.md). Skip setup for an already configured workspace or a standalone question.

## Principle

- **Open-book compliance** ([principle-open-book-compliance](../principle-open-book-compliance/SKILL.md)) — Before judging any system, recommending controls or purchases, deciding scope/enclaves, or creating procedures and documents.

## Pick a skill

| The user wants to | Skill |
| --- | --- |
| Set up a POAMSlayer workspace or configure an existing repository | [setup-poamslayer](../setup-poamslayer/SKILL.md) |
| Determine whether a file, field, attachment, or reused detail is CUI, FCI, proprietary, or public | [is-this-cui](../is-this-cui/SKILL.md) |
| Determine whether a system, network, device, or provider is in CMMC scope under 32 CFR § 170.19 | [is-this-in-scope](../is-this-in-scope/SKILL.md) |
| Check or correct CUI banners, dissemination controls, or distribution statements | [cui-marking-check](../cui-marking-check/SKILL.md) |
| Determine whether ITAR or EAR applies, assess DDTC registration, or evaluate foreign-person or cross-border access | [export-control](../export-control/SKILL.md) |
| Look up requirements, objectives, definitions, or product profiles and manage customer assessment records | [poamslayer-cli](../poamslayer-cli/SKILL.md) |
| Draw a CMMC network or boundary diagram or apply the asset color legend | [cmmc-boundary-diagram](../cmmc-boundary-diagram/SKILL.md) |

## Close calls

- `is-this-cui` determines whether information is CUI. `cui-marking-check` determines whether it is marked correctly.
- `export-control` determines export restrictions. `is-this-cui` determines information status. Apply both when relevant.

Mention a missing source only when it limits the advice. Say what remains uncertain.

For errors in these instructions, follow the [redacted feedback process](references/skill-feedback.md).
