---
name: principle-lowest-friction-compliance
description: Lead with the lowest-friction defensible CMMC implementation, tool decision, or enclave boundary while respecting non-negotiable technical requirements and the normative vs. informative boundary.
disable-model-invocation: true
---

# NIST SP 800-171 Revision 2 is an open-book test

Where an objective allows multiple defensible implementations, lead with the simplest path the organization can consistently evidence and call out where a strict assessor may push back. Respect non-negotiable technical requirements: a deny-by-default firewall must have a catch-all deny rule, and a signed policy alone cannot satisfy technical enforcement objectives like `3.1.1[f]` if unauthorized personal devices can still access in-scope systems (even when that policy supports `3.1.20[f]`). Audit existing tool coverage and documented vendor-supported or structured manual checks (model, firmware, advisories, exposed services) before recommending a dedicated tool like a separate vulnerability scanner (`poamslayer scenarios search "vulnerability"`). Before recommending an enclave over enterprise scope, walk a typical job end-to-end and weigh license savings against the daily tax of dual accounts, support, and cross-team handoffs.

- **Normative.** Base Level 2 findings on 32 CFR Part 170, NIST SP 800-171 Rev. 2 requirements and SP 800-171A (June 2018) assessment objectives [incorporated by reference](https://www.ecfr.gov/current/title-32/section-170.2).
- **Informative.** Treat CMMC Level 2 Assessment Guide discussion and notes as guidance. Practitioner tips such as starting cadences and two-file evidence pairings add no requirements.
