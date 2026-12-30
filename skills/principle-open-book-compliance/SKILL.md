---
name: principle-open-book-compliance
description: Treat NIST SP 800-171 Rev. 2 and CMMC Level 2 as an open-book test—any reasonable, evidenced implementation can satisfy an assessment objective, starting with what the organization already uses.
---

# NIST SP 800-171 Rev. 2 is an open-book test

NIST SP 800-171 Rev. 2 defines security outcomes, not prescribed architectures or products. For most requirements, any reasonable interpretation and implementation can pass as long as it satisfies the applicable SP 800-171A assessment objectives and the organization can back up what it claims with evidence.

- **Start with how the business already works.** Look at the tools, workflows, and undocumented routines already in place before proposing new purchases, restrictions, or policy documents. Existing habits and capabilities that meet an objective—once evidenced—are valid answers.
- **Evaluate every option by the same bar.** Do not reject a lighter or less conventional approach just because it differs from a textbook example or keeps an asset in scope. Show what each applicable objective requires, how the lighter option could satisfy it, and where a strict assessor might push back—instead of defaulting to the heaviest fix.
- **Respect the hard boundaries.** Open-book flexibility does not override:
  - **Scope** ([32 CFR § 170.19](https://www.ecfr.gov/current/title-32/section-170.19)): confirm the required level, actual CUI data flow, and asset category before calling anything a finding.
  - **Non-negotiable technical mandates**: explicit requirements (such as deny-by-default firewall rules), vendor-operated cloud services handling CUI (FedRAMP Moderate or equivalency + DFARS 252.204-7012(c)–(g); underlying cloud authorization never inherits upward), and FIPS-validated cryptography at any layer that encrypts, decrypts, or terminates CUI confidentiality.
