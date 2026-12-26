---
name: poamslayer
description: >-
  Choose the right POAMSlayer workflow for CMMC Level 1 or Level 2, NIST SP 800-171,
  CUI vs FCI, ITAR or EAR, USML or ECCN classification, provider access, ESP or MSP
  scoping, remote access, GCC High, FIPS validation, mock assessments, evidence, SSPs and POA&M
  closeout. Use when the user describes a compliance question or an assessment
  deliverable without naming a particular skill.
---

# Choose a POAMSlayer workflow

Start with the decision the user needs. A drawing, the people allowed to open it, and the systems storing it can each require a different review. Use a redacted description and keep customer records in the authorized engagement workspace.

Prefer deterministic tools and primary sources over memory. Check `poamslayer --version`, then use `poamslayer cli search "<task>"`, `--help` and the relevant schema for commands. For CUI, choose events from the evidence and run [is_this_cui.mjs](../is-this-cui/is_this_cui.mjs) with Node.js against its [state table](../is-this-cui/transitions.json). Stop at the first missing fact. Keep any holding status visible.

For a requirement, identify the contract clause, applicable revision and effective date. Check the relevant CFR section, NIST publication or DoD instruction (DoDI) and cite the provision used. The [authority register](../is-this-cui/reference/authorities.md) and [DoD mirrors](../is-this-cui/reference/README.md) are starting points. Distinguish local recording conventions from regulatory requirements.

## What are you trying to do?

Load the linked skill for the closest task. The right column names future specialists only. Never invoke a planned skill. If a linked skill is missing from a partial installation, say which one is needed and leave its determination open.

| Task | Use now | Planned specialist |
| --- | --- | --- |
| Decide whether a file, field, attachment or reused detail is CUI, FCI, proprietary or public | [is-this-cui](../is-this-cui/SKILL.md) for each item. Record marking discrepancies separately. | `cui-re-use-triage` |
| Review banners, dissemination controls or distribution statements after a CUI determination | [cui-marking-check](../cui-marking-check/SKILL.md) for marking requirements and correction. | — |
| Determine whether a part or its data is subject to ITAR or EAR and identify a USML entry or ECCN | [export-classification](../export-classification/SKILL.md) for the classification memo. Identify who can resolve pending questions. | — |
| Review support access, foreign persons, deemed exports, hosting locations or encryption for controlled data | [export-control-overlay](../export-control-overlay/SKILL.md) with the classification memo. Record unresolved export access questions. | — |
| Scope CUI encryption and verify FIPS module evidence | [fips-crypto-scoping](../fips-crypto-scoping/SKILL.md) for deployment, approved mode and scoring. | — |
| Decide whether a contract, export restriction or workflow requires GCC High or another hosting option | [gcc-high-decision](../gcc-high-decision/SKILL.md) to compare offerings, terms and operating cost. | — |
| Map CUI flows and the assessment boundary | [poamslayer-cli](../poamslayer-cli/SKILL.md) for scope guidance, dependency records and flow previews. | — |
| Inventory remote access through VPN, Microsoft 365, RMM or cloud admin consoles | [remote-access-scoping](../remote-access-scoping/SKILL.md) for access paths, privileged sessions and the method register. | — |
| Place a CSP, MSP or MSSP service in scope and verify shared responsibilities | [esp-and-msp-scoping](../esp-and-msp-scoping/SKILL.md) for provider scope, cloud evidence and the CRM. | — |
| Compare an enclave against the existing scope | [enclave-or-enterprise-decision](../enclave-or-enterprise-decision/SKILL.md) to compare boundaries and test retained copies and alternate routes. | — |
| Sample objectives, test evidence or prepare stakeholder questions | [mock-assessment](../mock-assessment/SKILL.md) for sampling, evidence pairing and retest. | — |
| Check findings or draft an SSP or evidence matrix | [poamslayer-cli](../poamslayer-cli/SKILL.md) for checks and rendering. | — |
| Check Conditional Level 2 eligibility or prepare formal POA&M closeout | [poam-closeout](../poam-closeout/SKILL.md) for deadlines, evidence and independent retest. | — |

For example, if an MSP can open a supplier drawing, run the CUI determination on the drawing. If the category depends on export jurisdiction, obtain the classification memo and resume that determination. Use the overlay for support access, then carry the evidence and open questions into the assessment workspace.

For errors in these instructions, follow the [redacted feedback process](references/skill-feedback.md).
