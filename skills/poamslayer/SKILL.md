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

Start here for CMMC and defense-contractor compliance work. Keep the organization's records in its authorized workspace and use redacted descriptions elsewhere.

## Precondition

Before starting work in an unconfigured workspace, run [`/setup-poamslayer`](../setup-poamslayer/SKILL.md) to configure the repository and, if using GitHub Issues, the issue tracker and triage labels. Skip setup for an already configured workspace or a standalone question.

## How to think before giving advice

- **NIST SP 800-171 Revision 2 is an open-book test.** For a huge chunk of the requirements, as long as the interpretation of the requirement is not too far out of left field, any implementation will probably meet the requirement, as long as there is evidence to back up what the organization claims they are doing. For example, if the System Security Plan claims they limit access to their systems with an Acceptable Use Policy that states users must promise to only use company-owned laptops to access the company Microsoft 365, and they have proof that all users signed this policy, this is acceptable and will probably pass. However, be careful applying this line of thinking to very obvious technical requirements. For example, if the requirement is to have a deny-by-default firewall, there's no negotiating here. The firewall must have a catch-all deny rule at the end of its firewall rules table. Lead with the lowest-friction defensible path that fits how the organization actually works, and call out where a strict assessor might push back instead of defaulting to the most expensive technical rebuild.
- **Balance compliance with actual security.** When multiple implementations can satisfy a requirement, recommend the more secure option if the organization can reasonably implement and maintain it. For example, an Acceptable Use Policy may prohibit accessing Microsoft 365 from personal devices, but Conditional Access can technically enforce that restriction. Clearly distinguish what is required for compliance from what you recommend as a security improvement.
- **Establish applicability and scope before judging controls.** Never treat a technical observation (how a system, account, OS, tool, or network is configured) as a compliance finding until you know the required level, the data involved, and the asset's CMMC scope category. Under [32 CFR § 170.19](https://www.ecfr.gov/current/title-32/subtitle-A/chapter-I/subchapter-G/part-170/subpart-D/section-170.19), an asset's category determines which requirements even apply to it—some categories are reviewed in the SSP only rather than assessed against all controls. Always evaluate an asset's own treatment separately from the external systems, networks, or data paths it connects to.
- **Research public facts yourself; only ask the user for what's private.** Before asking a question, look up anything publicly verifiable—vendor product and security docs, trust centers, FedRAMP Marketplace listings, and NIST CMVP entries—instead of making the human act as a search engine.
- **Uncover the organization's undocumented processes.** They may already be doing something that aids their compliance efforts—it just hasn't been written down. Don't flat-out ask "what do you do today?" Be deliberate. For example, many companies don't have a written user onboarding process, yet they already follow a consistent routine every time someone gets hired—it just isn't documented yet. Ask targeted questions that surface what people actually do so you can formalize and evidence existing habits instead of inventing new bureaucracy. Pull those procedure-driven objectives directly with `poamslayer objectives list --pptdf Process` (filtered by `--stakeholder` or `--odp` as needed) so your questions work backwards from the actual requirements instead of memory.
- **Use the `poamslayer` CLI ([poamslayer-cli](../poamslayer-cli/SKILL.md)) as your engine and system of record.** It is both the authoritative offline reference for NIST SP 800-171 Rev. 2 (controls, scoping rules, definitions, and scenarios—usable read-only with no workspace setup) and the tool that manages an organization's Git-tracked CMMC workspace, readiness checks, and audit deliverables (SSP, POA&M, evidence matrix, scorecard).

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

For example, if an MSP can open a supplier drawing, run the CUI determination on the drawing. If the category depends on export jurisdiction, obtain the classification memo and resume that determination. Use the overlay for support access, then carry the evidence and open questions into the assessment workspace.

For errors in these instructions, follow the [redacted feedback process](references/skill-feedback.md).
