---
name: esp-and-msp-scoping
description: Verify FedRAMP claims for cloud services such as ERP software and scope MSP, MSSP and RMM services for CMMC Level 2.
---

# ESP and MSP scoping

**Cloud ERP.** Hosting an ERP application in Azure Government or AWS GovCloud does not give the application FedRAMP authorization. That hosting choice may help meet [ITAR or other export restrictions](../export-control/SKILL.md). Before putting CUI in the application, verify the exact SaaS offering’s FedRAMP Moderate or High authorization in the [FedRAMP Marketplace](https://marketplace.fedramp.gov/) or review its [FedRAMP Moderate equivalency body of evidence](https://dodcio.defense.gov/Portals/0/Documents/Library/FEDRAMP-EquivalencyCloudServiceProviders.pdf). Confirm the provider also meets [DFARS 252.204-7012(c)–(g)](https://www.acquisition.gov/dfars/252.204-7012-safeguarding-covered-defense-information-and-cyber-incident-reporting.).

**Self-hosted ERP.** If an organization deploys and manages the same ERP software within its own Azure or AWS tenant, the ERP application itself does not require FedRAMP authorization. The organization is responsible for securing the application and its supporting infrastructure in accordance with NIST SP 800-171. Verify that the underlying cloud services meet applicable FedRAMP requirements.

**MSPs.** Admin privileges alone don’t make an MSP’s tools CUI Assets. Check whether tickets, session recordings or backups actually process, store or transmit CUI. If the service handles only Security Protection Data, such as security logs or configurations, assess it as a Security Protection Asset. If it handles CUI, apply the cloud or non-cloud rules in [32 CFR § 170.19, Table 4](https://www.ecfr.gov/current/title-32/section-170.19). Document each provider’s role in the SSP and verify responsibilities against the customer responsibility matrix.

**RMM tools.** Do you need FedRAMP-authorized NinjaOne? Commercial NinjaOne may be sufficient if your procedures and settings keep CUI out of the service. Instruct users to close all sensitive files, emails and browser tabs before an IT technician connects through NinjaOne. Technicians must not open, view or transfer CUI during the session. If the service handles only Security Protection Data, assess it as a Security Protection Asset.

- When technicians use shared or service accounts, verify how the provider attributes actions to each technician and revokes individual access.
- Check who can open a remote shell, who holds encryption keys and what keeps CUI out of file transfers and session recordings.
- If technicians could access ITAR technical data, verify each technician’s U.S. person status and use [export-control](../export-control/SKILL.md) to assess authorization.
