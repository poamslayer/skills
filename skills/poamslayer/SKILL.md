---
name: poamslayer
description: >-
  Entry point for CMMC Level 1 or Level 2, NIST SP 800-171, DFARS, CUI vs FCI,
  ITAR or EAR, scoping, asset categorization, provider access, remote access,
  GCC High, FIPS validation, mock assessments, SSPs and POA&M closeout. Use for
  any CMMC or defense-contractor compliance question before jumping to control
  findings or remediation.
---

# POAMSlayer

Start here for CMMC and defense-contractor compliance work. Keep customer records in the authorized engagement workspace and use redacted descriptions elsewhere.

## How to think before giving advice

- **Establish applicability and scope before judging controls.** Never treat a technical observation (how a system, account, OS, tool, or network is configured) as a compliance finding until you know the required level, the data involved, and the asset's CMMC scope category. Under [32 CFR § 170.19](https://www.ecfr.gov/current/title-32/subtitle-A/chapter-I/subchapter-G/part-170/subpart-D/section-170.19), an asset's category determines which requirements even apply to it—some categories are reviewed in the SSP only rather than assessed against all controls. Always evaluate an asset's own treatment separately from the external systems, networks, or data paths it connects to.
- **Resolve dependencies by asking, not assuming.** Reason in dependency order: contract and level -> information type -> asset role and category -> applicable requirements -> evidence. When a missing fact could flip the category, applicability, or finding, surface the uncertainty and ask the few high-leverage questions that settle it before recommending remediation.
- **Ground in deterministic tools and primary sources.** Use the `poamslayer` CLI ([poamslayer-cli](../poamslayer-cli/SKILL.md)) as your source of truth for scope categorization rules (`poamslayer scope guide`), definitions, objectives, and scenarios rather than relying on memory—read-only lookups require no workspace setup. For CUI determinations, run [is_this_cui.mjs](../is-this-cui/is_this_cui.mjs) against its [state table](../is-this-cui/transitions.json). Cite the governing CFR section, NIST publication, or DoD instruction; the [authority register](../is-this-cui/reference/authorities.md) and [DoD mirrors](../is-this-cui/reference/README.md) are starting points.

## Route to the right specialist

Load the linked skill for the closest task. The right column names future specialists only. Never invoke a planned skill. If a linked skill or the CLI is unavailable, say so and keep dependent conclusions provisional.

| Task | Use now | Planned specialist |
| --- | --- | --- |
| Configure a project so agents use POAMSlayer by default | [setup-poamslayer](../setup-poamslayer/SKILL.md) on explicit setup requests. | — |
| Decide whether a file, field, attachment or reused detail is CUI, FCI, proprietary or public | [is-this-cui](../is-this-cui/SKILL.md) for each item. Record marking discrepancies separately. | `cui-re-use-triage` |
| Review banners, dissemination controls or distribution statements after a CUI determination | [cui-marking-check](../cui-marking-check/SKILL.md) for marking requirements and correction. | — |
| Determine whether a part or its data is subject to ITAR or EAR and identify a USML entry or ECCN | [export-classification](../export-classification/SKILL.md) for the classification memo. Identify who can resolve pending questions. | — |
| Review support access, foreign persons, deemed exports, hosting locations or encryption for controlled data | [export-control-overlay](../export-control-overlay/SKILL.md) with the classification memo. Record unresolved export access questions. | — |
| Scope CUI encryption and verify FIPS module evidence | [fips-crypto-scoping](../fips-crypto-scoping/SKILL.md) for deployment, approved mode and scoring. | — |
| Decide whether a contract, export restriction or workflow requires GCC High or another hosting option | [gcc-high-decision](../gcc-high-decision/SKILL.md) to compare offerings, terms and operating cost. | — |
| Map CUI flows, categorize assets, check findings, or draft an SSP and deliverables | [poamslayer-cli](../poamslayer-cli/SKILL.md) for scope guidance, workspace records, checks and rendering. | — |
| Inventory remote access through VPN, Microsoft 365, RMM or cloud admin consoles | [remote-access-scoping](../remote-access-scoping/SKILL.md) for access paths, privileged sessions and the method register. | — |
| Place a CSP, MSP or MSSP service in scope and verify shared responsibilities | [esp-and-msp-scoping](../esp-and-msp-scoping/SKILL.md) for provider scope, cloud evidence and the CRM. | — |
| Compare an enclave against the existing scope | [enclave-or-enterprise-decision](../enclave-or-enterprise-decision/SKILL.md) to compare boundaries and test retained copies and alternate routes. | — |
| Sample objectives, test evidence or prepare stakeholder questions | [mock-assessment](../mock-assessment/SKILL.md) for sampling, evidence pairing and retest. | — |
| Check Conditional Level 2 eligibility or prepare formal POA&M closeout | [poam-closeout](../poam-closeout/SKILL.md) for deadlines, evidence and independent retest. | — |

For example, if an MSP can open a supplier drawing, run the CUI determination on the drawing. If the category depends on export jurisdiction, obtain the classification memo and resume that determination. Use the overlay for support access, then carry the evidence and open questions into the assessment workspace.

For errors in these instructions, follow the [redacted feedback process](references/skill-feedback.md).
