---
name: cui-collaboration-platform
description: Choose between Microsoft 365 GCC, GCC High and Google Workspace for email and file sharing involving CUI.
---

# CUI collaboration platform

**Will the system store, process or transmit export-controlled information?** Use [export-classification](../export-classification/SKILL.md) if unsure. [Microsoft 365 GCC and GCC High](https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/microsoft-365-government-how-to-buy) and [Google Workspace](https://knowledge.workspace.google.com/admin/compliance/google-workspace-fedramp-configuration-guide) all offer FedRAMP High services. If the answer is yes, use [export-control-overlay](../export-control-overlay/SKILL.md) to determine who may access the data, including support staff. For ITAR technical data, evaluate GCC High or [Google Workspace with client-side encryption](https://cloud.google.com/security/compliance/itar). If the answer is no, GCC may suffice. In either case, verify that the selected services and configuration meet the contract.
