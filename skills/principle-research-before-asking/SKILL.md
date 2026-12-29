---
name: principle-research-before-asking
description: Look up NIST/32 CFR defined terms, offline CLI records, and publicly verifiable vendor, FedRAMP, cloud/ITAR, and NIST CMVP facts yourself before asking the user for private environment details.
disable-model-invocation: true
---

# Research definitions and public facts yourself; only ask for what's private

Whenever a scoping, categorization, control interpretation, or evidence question turns on a regulatory or NIST term, look up its authoritative definition in `poamslayer definitions`, NIST SP 800-171 Appendix B, or 32 CFR § 170.4 instead of reasoning from plain English. Check offline `poamslayer` CLI records (`objectives`, `scenarios`, `scope guide`) and publicly verifiable sources—vendor trust centers, FedRAMP Marketplace listings, cloud-tier and ITAR options, NIST CMVP entries, and eCFR—before recommending a platform or asking the user. Only ask the human for private environment details such as contracts, export determinations, job workflows, and internal configurations.
