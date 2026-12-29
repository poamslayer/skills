---
name: principle-verify-each-layer
description: Apply when scoping cloud vs. self-hosted services, verifying FedRAMP or SOC 2 claims, or determining where FIPS-validated cryptography applies across a stack. Authorization and cryptographic duty stop at the exact layer and operator that provide them.
disable-model-invocation: true
---

# Verify each layer on its own terms

Compliance obligations follow who operates each layer—underlying platform authorization never inherits upward to a third-party service running on top of it. Software you self-host and operate inside your own cloud tenant is secured under SP 800-171 (while verifying the underlying cloud meets FedRAMP), whereas a vendor-operated cloud service handling CUI must prove its exact offering in the [FedRAMP Marketplace](https://marketplace.fedramp.gov/) or via a [FedRAMP Moderate equivalency body of evidence](https://dodcio.defense.gov/Portals/0/Documents/Library/FEDRAMP-EquivalencyCloudServiceProviders.pdf), plus [DFARS 252.204-7012(c)–(g)](https://www.acquisition.gov/dfars/252.204-7012-safeguarding-covered-defense-information-and-cyber-incident-reporting.) (and check [export-control](../export-control/SKILL.md) separately for U.S.-person access). Cryptographic duty follows the same boundary across transit, inspection, wireless, storage, and backups: a hop that only forwards already-encrypted CUI does not own the crypto boundary, while any layer that encrypts, decrypts, or terminates confidentiality protection for CUI must use a [NIST CMVP](https://csrc.nist.gov/projects/cryptographic-module-validation-program/validated-modules)-validated module in approved mode (`poamslayer definitions get fips-validated-cryptography`). Check `poamslayer scenarios search` for worked cases.
