---
name: principle-scope-before-controls
description: Establish CMMC applicability, actual data flow, runtime capability, and 32 CFR § 170.19 asset scope category before treating any technical observation, provider, or tool as a compliance finding.
---

# Understand the system as a whole

Start with the work the organization needs to perform and trace how information moves through the environment. Establish which assets are in scope and what role each plays.

Security requirements can be satisfied across multiple components, services and processes. Determine where each applicable assessment objective is addressed and what evidence demonstrates it before identifying gaps or recommending changes.

Establish the required CMMC level and classify each asset under [32 CFR § 170.19](https://www.ecfr.gov/current/title-32/section-170.19) separately from the systems, networks and data paths it connects to.

For third-party providers and management tools (MSPs, MSSPs, RMMs), judge by actual data flow (CUI vs. Security Protection Data → SPA) and runtime capability rather than admin privileges: if CUI enters the service, apply [32 CFR § 170.19, Table 4](https://www.ecfr.gov/current/title-32/section-170.19), document the provider and CRM in the SSP, and verify individual technician attribution/revocation, what operators can view/move/decrypt, and export authorization under [export-control](../export-control/SKILL.md) where ITAR data could be exposed.
