---
name: remote-access-scoping
description: Identify all remote access paths for CMMC Level 2, including Microsoft 365, VPNs and remote support tools.
---

# Remote access scoping

Identify every remote access path. Under [NIST SP 800-171 Rev. 2, § 3.1.12](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-171r2.pdf#page=26), remote access occurs when a user or a process acting on their behalf connects to an organizational system over an external network such as the Internet. Common examples include an office laptop connecting to Microsoft 365 over the Internet, a remote employee using a VPN to reach on-premises resources, and a technician using a remote monitoring and management (RMM) tool to control a workstation or server over the Internet.

- List each SaaS workload and admin portal separately. “Microsoft 365” hides distinct paths into Exchange Online, SharePoint and the Entra admin center.
- Test privileged server console MFA separately from VPN MFA, including break-glass admin accounts.
- Before marking `3.1.12[a]` N/A, check for cloud, RMM and vendor access even if there’s no VPN.
