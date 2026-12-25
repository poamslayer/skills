---
name: gcc-high-decision
description: Compare Microsoft 365 GCC High, GCC, Google Workspace and dedicated CUI enclaves against actual contract, export, cloud and collaboration requirements. Use when choosing a tenant, licensing plan or migration boundary for defense work.
---

# GCC High decision

Start with the data, signed contract and proposed workflows. CMMC Level 2 by itself specifies no Microsoft product. Identify the exact clause, access restriction or required capability that eliminates each candidate. A sales quote can establish cost and availability. Obtain the applicable agreement and service description for compliance commitments.

## Inputs

- Signed contracts and purchase orders, including prime flowdowns, CMMC level and assessment type, and any explicit cloud, residency or personnel requirements.
- CUI and covered defense information (CDI) flows, the export classification and handling decision, user roles, supplier collaboration and candidate provider boundaries.
- Written offering terms, authorization records, Customer Responsibility Matrix, support and incident procedures, licensing quote and feature availability.

## Determine the requirements

1. **Cloud safeguards.** For an external CSP handling CDI under DFARS 252.204-7012(b)(2)(ii)(D), require the FedRAMP Moderate baseline through a qualifying authorization or DoD Moderate Equivalency, and verify the authorized offering and enabled workloads. Apply [esp-and-msp-scoping](../esp-and-msp-scoping/SKILL.md) to the CSP and the separate MSP, backup and security services. Check whether contract terms or a DoD mission authorization impose FedRAMP High or a specific DoD Impact Level such as IL4 or IL5. Verify the applicable DoD authorization for that offering. FedRAMP and DoD Impact Levels describe different authorization requirements.
2. **Incident obligations.** Obtain the terms covering DFARS 252.204-7012(c)–(g). Confirm how the provider identifies and escalates incidents in time for the contractor's 72-hour reporting window from discovery. Verify malicious software coordination, preservation of affected images and relevant monitoring data for at least 90 days from submitting the report, and cooperation with DoD forensic analysis and damage assessment. Check paragraph (m) for applicable subcontract flowdown and incident-report number handling. Record who notifies whom, evidence access, and the after-hours contact.
3. **Export and personnel restrictions.** Have the designated export authority identify the ITAR or EAR restrictions. Route the exact deployment to [export-control-overlay](../export-control-overlay/SKILL.md). If U.S.-person-only access is required, obtain a written commitment for each support and operations path that can reach plaintext, including provider escalation, MSPs, diagnostics, keys and subcontractors. Verify residency separately and record any approved authorization or handling arrangement. Microsoft describes a screened personnel boundary for GCC High. Its service description calls out separate support handling, so verify whether the contracted support channel can accept controlled data before use. IT records the export decision and its owner.
4. **Explicit program terms.** If the prime or agency specifies GCC High, a specific sovereign tenant, or a customer portal and supported collaboration mode, obtain the written requirement and confirm its scope. Ask the contract owner to resolve ambiguous requirements or obtain written approval for an alternative.

## Compare the deployment options

| Option | What to verify |
| --- | --- |
| Microsoft 365 GCC High | Check eligibility, quoted workloads, sovereign tenant, authorized boundary, terms and support coverage. Compare Business Premium for GCC High for a smaller user population with Microsoft 365 G3/G5 plus applicable add-ons. Map users to required features and verify seat limits, identity, endpoint, retention, audit and data protection features with a current authorized reseller quote. |
| Microsoft 365 GCC | Microsoft's government offering lists FedRAMP High. Verify the exact workload authorization, DFARS terms, personnel commitments and tenant features for the intended data. Check whether program terms or export handling require a commitment the quote cannot supply. |
| Google Workspace Enterprise Plus with Assured Controls Plus | Use only the qualified services and required configuration. Verify the current FedRAMP High boundary, Google Workspace CRM and DFARS commitments. Google specifies Assured Controls Plus for exclusively U.S. storage in its Workspace CMMC guidance. Independently verify personnel and export arrangements, add-ons and integrations. |
| Commercial Microsoft 365 with a dedicated CUI enclave | Keep workflows such as general email and collaboration in commercial M365 where the boundary permits. Evaluate a separate managed enclave such as PreVeil, restricted VDI or a separate tenant for CUI. Verify the exact enclave offering and all supporting services independently, and test that attachments, sync, previews, common identities and backups preserve the boundary. |

Use [enclave-or-enterprise-decision](../enclave-or-enterprise-decision/SKILL.md) to compare a small regulated population with a full migration and verify the excluded routes. For commercial-to-GCC High B2B, pilot with a real partner tenant using approved test data. Confirm both administrators can configure the relevant cross-cloud settings and validate the required Teams, SharePoint, guest lifecycle, device trust, download and revocation behavior by workload. Record which partners cannot configure the relationship and the approved way they will exchange data.

Price the same planning period for each viable option. Count in-scope and dual-licensed users, add-ons, VDI devices and licenses, migration services, identity and endpoint reenrollment, archive retention, help desk training, ongoing staffing, and partner onboarding. Include who operates each tenant, who is on call, and what downtime and workflow changes the users can absorb.

## Output

File the decision memo with the assessment scope records. Include the decision date and owner, contract or export authority for each trigger, the chosen offering and workloads, applicable cloud and provider evidence, and alternatives with their deciding constraints. Record quote dates, seat counts, recurring and one-time costs, staffing assumptions, pilot and boundary test results, required approvals, and open questions with owners and dates. Hold any path that depends on an unresolved contract, export or provider commitment.

## Where practitioners disagree

Some favor a single government tenant when controlled work touches several departments and partner flows are stable. Others favor a small enclave that avoids moving ordinary collaboration. Compare how often users cross the boundary and the cost of policing those crossings against the migration and continuing cost of a single regulated tenant.

## Seat notes

- **Consultant.** Ask for the signed clause and written offering terms behind each asserted mandate. Track SaaS, provider and customer responsibilities separately in the decision memo.
- **OSC.** Have contracts, export compliance, IT and workflow owners review the same data paths. Obtain current quotes and pilot with the partners who will actually need access.

## Sources

- [32 CFR Part 170, including § 170.19 on CMMC scope](https://www.ecfr.gov/current/title-32/part-170)
- [DFARS 252.204-7012, cloud requirements, incident duties and flowdown](https://www.acquisition.gov/dfars/252.204-7012-safeguarding-covered-defense-information-and-cyber-incident-reporting.)
- [DoD Cloud Computing Security Requirements Guide resources](https://www.cyber.mil/dccs/)
- [DoD CIO FedRAMP Moderate Equivalency memo, December 21, 2023](https://dodcio.defense.gov/Portals/0/Documents/Library/FEDRAMP-EquivalencyCloudServiceProviders.pdf)
- [Microsoft 365 Government eligibility and environment commitments](https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/microsoft-365-government-how-to-buy)
- [Microsoft GCC High and DoD service description, including support handling](https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/gcc-high-and-dod)
- [Microsoft 365 Government offerings and Business Premium for GCC High](https://www.microsoft.com/en-us/microsoft-365/government)
- [Microsoft cross-cloud collaboration by workload](https://learn.microsoft.com/en-us/microsoft-365/enterprise/cross-cloud-collaboration)
- [Google Workspace CMMC deployment and Assured Controls Plus](https://cloud.google.com/security/compliance/cmmc)
- [Google Workspace DFARS commitments](https://cloud.google.com/security/compliance/dfars)
- [Google Workspace FedRAMP and DoD service scope](https://docs.cloud.google.com/docs/security/compliance/fedramp-dod-compliance-scope)
