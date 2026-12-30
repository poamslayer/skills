---
name: is-this-in-scope
description: Determine whether an asset, network, device, or provider is in CMMC scope under 32 CFR § 170.19. Use whenever someone asks if something is in scope.
---

# Is this in scope?

Evaluate one asset at a time under [32 CFR § 170.19](https://www.ecfr.gov/current/title-32/section-170.19). Never default to "treat it as in scope for now"—find the single boundary fact that decides the category, state the outcome each way, and ask only that question.

Walk in order and stop at the first match:

1. **Specialized or KVM-only VDI** — OT/IoT/GFE/test equipment → **Specialized Asset**. Endpoint running only a KVM-only VDI client → **Out-of-Scope**.
2. **Direct CUI** — Processes, stores, transmits, or decrypts CUI → **CUI Asset** (if vendor-operated cloud, also requires FedRAMP Moderate or DoD equivalency + DFARS 252.204-7012(c)–(g)). Forwarding already-encrypted CUI does *not* match here; keep going.
3. **Security protection** — Provides a security function or handles Security Protection Data for in-scope assets (boundary firewall, IdP, EDR, MDM/MAM, logging, RMM/MSP) → **Security Protection Asset (SPA)**.
4. **Separation boundary** — Physically or logically separated from all CUI Assets?
   - Encryption alone is not separation, **and separation does not have to live on the network**. An enforced **host firewall** on endpoints blocking inbound and lateral traffic (with no on-prem CUI servers) puts the boundary on the endpoint—making office Wi-Fi, switches, or home routers carrying encrypted traffic **Out-of-Scope** (DoD CMMC FAQs C-Q11, C-Q12).
   - Separated → **Out-of-Scope**. Not separated → **Contractor Risk Managed Asset (CRMA)**.

Use [is-this-cui](../is-this-cui/SKILL.md) if data status is unclear. Being in scope sets assessment treatment, never noncompliance—use [principle-open-book-compliance](../principle-open-book-compliance/SKILL.md) for how to meet requirements.
