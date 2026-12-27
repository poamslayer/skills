---
name: export-control
description: Apply ITAR and EAR judgment across classification, DDTC registration, CUI boundaries, and unauthorized releases. Use whenever export-controlled items, technical data, foreign persons, cross-border movement, or third-party access come up.
---

# Export control

**Separate export control from CUI and CMMC.** Each regime asks a different question: whether an activity is an export and to whom (ITAR/EAR), whether government-nexus information must be safeguarded (CUI), and whether systems meet security controls (CMMC). Settling one settles none of the others. Privately funded IP can be ITAR-controlled without being CUI ([32 CFR 2002.4(h)](https://www.ecfr.gov/current/title-32/section-2002.4)), and a green card holder is a U.S. person under ITAR ([22 CFR 120.62](https://www.ecfr.gov/current/title-22/section-120.62)) while still failing NOFORN. Settle CUI separately in [is-this-cui](../is-this-cui/SKILL.md).

**Anchor classification in the design owner and trade compliance.** Controls attach to the item and its technical data, not to a customer name or generic warning banner. Whoever owns the design classifies it; downstream parties get it in writing rather than guessing and treat unresolved technical data conservatively. Because willful violations carry criminal penalties ([22 CFR 127.3](https://www.ecfr.gov/current/title-22/section-127.3)), technical teams supply facts while trade compliance or export counsel makes the determination.

**Registration is an activity trigger, not a badge.** "ITAR certified" does not exist, and DDTC registration grants no export authority or proof of protection ([22 CFR 122.1(c)](https://www.ecfr.gov/current/title-22/section-122.1)). Registration turns on what an entity does, not its job title: manufacturing a defense article triggers it even without exporting ([22 CFR 122.1(a)](https://www.ecfr.gov/current/title-22/section-122.1)), while an organization with no registrable activity can still cause a violation.

**Evaluate exposure by capability, across both people and borders.** An export happens two independent ways: releasing controlled data to a foreign person anywhere, including inside the U.S. ([22 CFR 120.50(b)](https://www.ecfr.gov/current/title-22/section-120.50)), or moving unencrypted data, hardware, or a remote session outside the U.S. regardless of nationality ([22 CFR 120.50(a)(1)](https://www.ecfr.gov/current/title-22/section-120.50)). Judge exposure by who can actually access or decrypt it across staff, visitors, vendors, and service providers, not by job titles, NDAs, intent, or whether anyone looked.
