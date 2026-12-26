---
name: fips-crypto-scoping
description: Identify which cryptographic modules protect CUI and verify FIPS validation and approved mode for each deployment.
---

# FIPS cryptography scoping

Follow the CUI through the OSI model. Identify where encryption begins, where it terminates, and which cryptographic modules are responsible for maintaining confidentiality. For example, a firewall forwarding HTTPS traffic between a laptop and Microsoft 365 GCC High does not need FIPS mode simply because CUI traverses it. However, if that firewall terminates an IPsec VPN relied upon to protect CUI, both the VPN client and firewall must use [FIPS-validated cryptographic modules](https://dodcio.defense.gov/Portals/0/Documents/CMMC/AssessmentGuideL2v2.pdf#page=243) operating in approved mode. Apply the same reasoning to TLS inspection, wireless networks, disk encryption and backups. Verify the deployed module and configuration against its [NIST CMVP certificate](https://csrc.nist.gov/projects/cryptographic-module-validation-program/validated-modules) and security policy.
