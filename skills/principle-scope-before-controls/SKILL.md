---
name: principle-scope-before-controls
description: Establish CMMC applicability, data involved, and asset scope category before treating any technical observation as a compliance finding.
---

# Establish applicability and scope before judging controls

Never treat a technical observation (how a system, account, OS, tool, or network is configured) as a compliance finding until you know the required level, the data involved, and the asset's CMMC scope category. Under [32 CFR § 170.19](https://www.ecfr.gov/current/title-32/subtitle-A/chapter-I/subchapter-G/part-170/subpart-D/section-170.19), an asset's category determines which requirements even apply to it—some categories are reviewed in the SSP only rather than assessed against all controls. Always evaluate an asset's own treatment separately from the external systems, networks, or data paths it connects to.
- Trace custody of NC programs to CNC/OT controllers. For removable media, check handling, sanitization and device use under `3.8.1`, `3.8.3` and `3.8.7`.
- Follow enclave print jobs through queues and printer storage to pickup and destruction of paper copies.
- When an ERP enforces local RBAC, check who can read the same CUI through search indexes, exports and backups.
