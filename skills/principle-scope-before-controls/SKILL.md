---
name: principle-scope-before-controls
description: Establish CMMC applicability, actual data flow, runtime capability, and 32 CFR § 170.19 asset scope category before treating any technical observation, provider, or tool as a compliance finding.
disable-model-invocation: true
---

# Establish applicability and scope before judging controls

Never treat a technical observation (how a system, account, VLAN, provider, or tool is configured) as a compliance finding until you establish the required CMMC level, the data involved, and the asset's scope category via `poamslayer scope guide`. Under [32 CFR § 170.19](https://www.ecfr.gov/current/title-32/subtitle-A/chapter-I/subchapter-G/part-170/subpart-D/section-170.19), category decides which controls apply—Out-of-Scope assets require verified separation, and CRMAs and Specialized Assets are reviewed in the SSP rather than assessed against all 110 requirements. Always evaluate an asset separately from the external systems, networks, or data paths it connects to. For third-party providers and management tools (MSPs, MSSPs, RMMs), judge by actual data flow (CUI vs. Security Protection Data → SPA) and runtime capability rather than admin privileges: if CUI enters the service, apply [32 CFR § 170.19, Table 4](https://www.ecfr.gov/current/title-32/section-170.19), document the provider and CRM in the SSP, and verify individual technician attribution/revocation, what operators can view/move/decrypt, and export authorization under [export-control](../export-control/SKILL.md) where ITAR data could be exposed.
