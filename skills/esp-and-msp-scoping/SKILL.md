---
name: esp-and-msp-scoping
description: Scope cloud, managed IT and managed security services for a CMMC assessment. Use when a CSP, MSP, MSSP, remote support tool or SOC handles CUI or security protection data, or when provider responsibilities need verification.
---

# ESP and MSP scoping

Review each service and deployment separately. An MSP provides managed IT and an MSSP provides managed security. Either can be an External Service Provider (ESP) under 32 CFR § 170.4. A Cloud Service Provider (CSP) supplies cloud services. The same vendor can operate a cloud offering and separately administer the customer's tenant. Determine which provider assets actually process, store or transmit Controlled Unclassified Information (CUI) or Security Protection Data (SPD), such as security logs or configuration data.

## Inputs

- Contract level, DFARS clauses and flowdowns, SSP, data flows and asset inventory.
- Signed service description, order or statement of work, subcontractors, offering and tenant identifiers, and current Customer Responsibility Matrix (CRM) or Shared Responsibility Matrix.
- Data samples or field inventories, admin access paths, retention and restore settings, and provider authorization or equivalency evidence where applicable.

## Apply the Level 2 scope rule

Apply § 170.19(c), Tables 3 and 4. For Level 3, use its separate asset rules and Table 6 in § 170.19(d).

| Provider service handles | Placement and verification |
| --- | --- |
| CUI, with or without SPD, in a cloud service offering | Identify the external CSP and exact offering used. Apply the FedRAMP requirement in DFARS 252.204-7012 and verify the provider's commitments under paragraphs (c)–(g). Record the offering and service dependencies in the OSC's SSP and identify which CUI handling and controls the OSC retains. |
| CUI, with or without SPD, in a non-cloud service | Include the service in the OSC's assessment scope. Identify its CUI Assets and security functions and gather evidence for the provider's assessed responsibilities. Verify applicable contract flowdowns and assessment type. |
| SPD only, in a cloud or non-cloud service | Include the service as Security Protection Assets (SPAs) in the OSC assessment. Assess against Level 2 requirements relevant to its capabilities. Identify security functions such as identity, endpoint protection or logging. The CUI cloud FedRAMP rule does not arise from SPD alone. |
| Neither CUI nor SPD on provider assets | Document why the service falls outside the CMMC ESP definition. Evaluate OSC-side access, assets and protective dependencies separately. For an Out-of-Scope Asset, show that it cannot handle CUI, provides no security protection for CUI Assets and meets the separation criteria in Table 3. |

Trace support tickets and uploads, email, screen sharing, remote shell, recordings, crash dumps, incident exports, logs and backups. Inspect representative records for actual content. A telemetry or ticketing label does not establish what a service handles. Where a path is uncertain, identify who will verify it and leave the classification pending.

## Verify the cloud offering

Match the exact cloud service offering, tenant, region and features to a current FedRAMP Marketplace entry at Moderate or a qualifying higher baseline. Confirm the authorization boundary includes the deployed features and integrations. If relying on DoD Moderate Equivalency, require the applicable body of evidence (BoE) from a FedRAMP-recognized 3PAO assessment demonstrating full compliance with the latest Moderate baseline.

The December 21, 2023 DoD memo organizes the BoE under the SSP, Security Assessment Plan (SAP), Security Assessment Report (SAR), and Plan of Action and Milestones (POA&M). Use six review checks to cover the package and its related evidence. Verify all supporting documents listed in the memo.

1. SSP and supporting materials match the offering boundary.
2. SAP and assessment procedures cover the applicable baseline and offering.
3. SAR and supporting tests substantiate the assessed baseline, including scan and penetration test records.
4. POA&M records show 3PAO-validated closure of every finding from the equivalency assessment. Review operational POA&Ms separately.
5. Continuous monitoring strategy and current monthly summary substantiate ongoing review. Verify annual assessment and validation records required by the memo.
6. The CRM applies to the offered service and can be made available to assessors.

Record dates, access to the full package and any limits on sharing. Validate separately that the agreement and runbook cover DFARS 252.204-7012(c)–(g), including notification in time for the OSC to report, preservation, and DoD forensic and damage assessment support. A provider's voluntary CMMC assessment can reduce duplicated effort. Verify the exact scope and contract terms before relying on it.

## Verify responsibilities and access

Walk through the CRM against the contract and actual deployment with the provider and customer owners. For each inherited or shared responsibility, record what each party operates, who produces evidence, and who acts on failure. For example, tie provider monitoring and notification to an OSC incident owner, after-hours escalation, and a tested handoff. Record the signed version or dated copy and verify access to underlying evidence.

For ITAR or EAR data, route remote-shell and RMM access, EDR file collection, SOC escalation, and support subcontractors to [export-control-overlay](../export-control-overlay/SKILL.md). Identify which staff, locations, tools and access paths the written commitment covers, including escalation tiers. Carry unresolved staffing or access facts into the memo for export review.

```bash
poamslayer scope guide
poamslayer schema environment
poamslayer check
```

Record confirmed provider facts in `environment.yaml` using the installed schema. Verify `crm_path` resolves to the reviewed copy, `crm_version` identifies that copy, and `crm_reviewed_at` records the actual review date. Use `provider_responsibility` and `customer_responsibility` for the confirmed split. Keep missing evidence and disputed facts in open items. Preview and apply `poamslayer sync` after updating the environment and inspect the errors, warnings, gaps and findings from `poamslayer check`. Use the [CLI operating manual](../poamslayer-cli/SKILL.md) for command and workspace details.

## Output

Add or update one provider heading in `scope/external-systems.md`. Include the service and offering boundary, CUI and SPD paths, applicable scope rule and asset placement, contract and FedRAMP evidence, CRM responsibilities and evidence owners, export review status, and open questions with owners and dates. Reconcile the confirmed facts with `environment.yaml`, the SSP, and the assessment diagram.

## Where practitioners disagree

Some prefer to assess a provider's shared responsibilities during each OSC engagement. Others favor independent provider assessment and reusable evidence when several OSCs use the same service. Decide using contract requirements, scope overlap, and the provider's willingness to make current evidence available. Confirm CUI versus SPD from what the service actually handles.

## Seat notes

- **Consultant.** Obtain the service-specific CRM, verify both parties' ownership against configuration and evidence, and record gaps that need an OSC decision.
- **OSC.** Secure evidence access, incident cooperation and subcontractor visibility in the service agreement. Assign customer owners who can perform and demonstrate each retained responsibility.

## Sources

- [32 CFR § 170.4, definitions of CSP, ESP and SPD](https://www.ecfr.gov/current/title-32/section-170.4)
- [32 CFR § 170.19, asset and provider scoping](https://www.ecfr.gov/current/title-32/section-170.19)
- [DFARS 252.204-7012, cloud safeguards, incident cooperation and flowdown](https://www.acquisition.gov/dfars/252.204-7012-safeguarding-covered-defense-information-and-cyber-incident-reporting.)
- [DoD CIO FedRAMP Moderate Equivalency memo, December 21, 2023](https://dodcio.defense.gov/Portals/0/Documents/Library/FEDRAMP-EquivalencyCloudServiceProviders.pdf)
- [FedRAMP Marketplace, current offering records](https://marketplace.fedramp.gov/)
