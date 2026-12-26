---
name: remote-access-scoping
description: Inventory remote access paths for CMMC Level 2 and record them in POAMSlayer. Use for SaaS workloads, VPN or ZTNA, RMM and EDR, vendor support, cloud admin portals, VDI, or mobile access.
---

# Remote access scoping

Confirm the applicable contract, NIST revision, and Level 2 assessment boundary. Apply the network-path test in NIST SP 800-171 Rev. 2, 3.1.12 Discussion. NIST SP 800-128 defines remote access as “Access to an organizational information system by a user (or an information system) communicating through an external, non-organization-controlled network (e.g., the Internet).”

When someone says “nobody works from home” or “we have no VPN,” trace a session from an office desk to an in-scope SaaS workload or admin portal. A session through the public Internet can be remote access from that desk.

## Decompose the environment first

Break every Microsoft 365 or Google Workspace deployment into actual workloads and admin portals before mapping access. For Microsoft 365, list Exchange Online, SharePoint Online, OneDrive, Teams, Entra Admin Center, Intune Admin, and the Defender for Endpoint Admin Portal as applicable. For Google Workspace, identify Gmail, Drive, Meet, and the Google Admin console among the deployed components.

Use the SSP, asset inventory, data flows, identity and gateway settings, access logs, and support procedures. For each component, trace who connects, from where, through which managed access point, and what they can read or do. Identify the CUI handled or the security function provided. Sample employee, administrator, provider, and break-glass routes that the deployment permits.

## Inventory the six categories

| Category | Paths to verify |
| --- | --- |
| `cloud_saas` | Internet sessions to Microsoft 365 or Google Workspace workloads, a cloud CUI ERP, PreVeil, or ShareFile, including from an office desk. |
| `vpn_ztna` | Client VPN, zero trust network access (ZTNA), or SASE connections from home, travel, or other external networks. |
| `rmm_edr` | MSP or MSSP remote monitoring and management (RMM), and endpoint detection and response (EDR) live shell. Review 3.1.12–3.1.15 and apply 3.7.5 to nonlocal maintenance. |
| `vendor_support` | Attended or ad hoc screen sharing and remote control, including Quick Assist, TeamViewer, AnyDesk, and vendor support tools. Verify view, control, and file transfer permissions. |
| `cloud_admin` | Entra, Intune, Defender for Endpoint, Meraki, FortiCloud, UniFi, and cloud backup consoles used to administer in-scope systems or security functions. |
| `vdi_mobile` | VDI, Azure Virtual Desktop, Citrix, and mobile or BYOD sessions reaching CUI over the Internet. |

Check 3.1.15 for both remote privileged commands and remote viewing of security-relevant information. The Defender for Endpoint portal can be a Security Protection Asset (SPA) even if it holds no CUI drawings. Verify authorization for actions such as isolating endpoints and for views that expose security configuration, including read-only roles where applicable.

Exclude site-to-site VPN tunnels linking organization-controlled facilities and routine SaaS API syncs or system-to-system telemetry from the 3.1.12 inventory. Record those connectivity and protection paths under 3.1.20 and the applicable 3.13 requirements. Trace any user or user-directed admin session carried through those services on its own merits.

## Record and check each method

```bash
poamslayer definitions get remote-access
poamslayer schema environment
poamslayer objectives get 3.1.12 --guidance
```

In `environment.yaml`, use one `remote_access_methods` entry per distinct access path and authorization pattern. Keep a stable `id` and a `name` that identifies the workload or portal. Choose the `category` by the function of the session and set `audience` to `non_privileged`, `privileged_only`, or `both` based on who can use that method. Split paths when the access point or authorization differs. Use `both` for a shared method that serves both audiences.

Set `access_point` to the actual gateway, broker, or managed SaaS entry point. Record verified session protection under `encryption` and whether the path supports nonlocal maintenance under `maintenance`, using the installed schema for field shapes and allowed values. Keep unverified facts open in the memo. Track monitoring evidence under 3.1.12[d] and in the log-review record. Leave the per-method `monitoring` field out.

Run `poamslayer check` after recording confirmed facts. Resolve validation errors and carry unresolved assessment gaps into the evidence record.

## Handoffs

- Use [fips-crypto-scoping](../fips-crypto-scoping/SKILL.md) for session confidentiality under 3.1.13 and validated cryptography under 3.13.11 when encryption protects CUI.
- Use [esp-and-msp-scoping](../esp-and-msp-scoping/SKILL.md) to place MSP or MSSP RMM and EDR in the boundary and verify the split of responsibilities.
- Use [export-control-overlay](../export-control-overlay/SKILL.md) when foreign support staff may view or handle ITAR technical data through a remote session. Record staffing, location, and potential access for export review.

## Output

Record one register row per method ID. Include excluded paths and the applicable requirement in the memo.

| Method ID and workload | Category and audience | External path and access point | CUI or security function | Encryption and maintenance | Authorization and evidence | Gap, owner and due date |
| --- | --- | --- | --- | --- | --- | --- |

Summarize the review date, reviewer, contract and boundary, disputed scope calls, applicable objectives, and open handoffs. Reference the register from the SSP and link the monitoring evidence to 3.1.12[d].

## Where practitioners disagree

Some group SaaS workloads behind a shared identity provider. Others keep separate entries for each workload. Decompose first and group only where the register still identifies each workload and the access point, permitted actions, and evidence are shared. Keep admin routes with distinct privileges visible.

## Seat notes

- **Consultant.** Walk a representative user and admin session with their owners. Verify the observed routes against tenant settings, provider access, and logs.
- **OSC.** Assign an owner for each method and log review. Update the register when workloads, gateways, provider access, or admin roles change.

## Sources

- [NIST SP 800-171 Rev. 2, 3.1.12–3.1.15, 3.1.20, 3.7.5 and 3.13](https://csrc.nist.gov/pubs/sp/800/171/r2/upd1/final)
- [NIST SP 800-128, glossary definition of remote access](https://csrc.nist.gov/pubs/sp/800/128/upd1/final)
- [NIST SP 800-171A, 3.1.12 and 3.1.15 assessment procedures](https://csrc.nist.gov/pubs/sp/800/171/a/final)
- [32 CFR § 170.19(c), CMMC Level 2 scope and Security Protection Assets](https://www.ecfr.gov/current/title-32/section-170.19)
- [22 CFR § 120.56, release of ITAR technical data](https://www.ecfr.gov/current/title-22/section-120.56)
