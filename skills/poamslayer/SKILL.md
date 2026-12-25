---
name: poamslayer
description: >-
  Choose the right POAMSlayer workflow for CMMC Level 1 or Level 2, NIST SP 800-171,
  CUI vs FCI, ITAR or EAR, USML or ECCN classification, provider access, ESP or MSP
  scoping, GCC High, FIPS validation, mock assessments, evidence, SSPs and POA&M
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
| Decide whether a file, field, attachment or reused detail is CUI, FCI, proprietary or public | [is-this-cui](../is-this-cui/SKILL.md) for each item. Record marking discrepancies separately. | `cui-marking-check`, `cui-re-use-triage` |
| Determine whether a part or its data is subject to ITAR or EAR and identify a USML entry or ECCN | [export-classification](../export-classification/SKILL.md) for the classification memo. Identify who can resolve pending questions. | — |
| Review support access, foreign persons, deemed exports, hosting locations or encryption for controlled data | [export-control-overlay](../export-control-overlay/SKILL.md) with the classification memo. Record unresolved hosting or module questions. | `gcc-high-decision`, `fips-crypto-scoping` |
| Map CUI flows, service providers and the assessment boundary | [poamslayer-cli](../poamslayer-cli/SKILL.md) for scope guidance, dependency records and flow previews. Check export access separately if applicable. | `esp-and-msp-scoping` |
| Compare an enclave against the existing scope | [CLI simplification playbook](../poamslayer-cli/simplification.md) to test retained copies and alternate routes | `enclave-or-enterprise-decision` |
| Sample objectives, test evidence or prepare stakeholder questions | [CLI mock assessment playbook](../poamslayer-cli/mock-assessment.md) for sampling and follow-up | `mock-assessment` |
| Check findings, draft an SSP or evidence matrix, or prepare POA&M closeout | [poamslayer-cli](../poamslayer-cli/SKILL.md) for checks and rendering. Identify missing retest evidence before recommending closure. | `poam-closeout` |

For example, if an MSP can open a supplier drawing, run the CUI determination on the drawing. If the category depends on export jurisdiction, obtain the classification memo and resume that determination. Use the overlay for support access, then carry the evidence and open questions into the assessment workspace.

For errors in these instructions, follow the [redacted feedback process](references/skill-feedback.md).
