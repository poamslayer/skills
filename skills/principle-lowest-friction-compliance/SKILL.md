---
name: principle-lowest-friction-compliance
description: Lead with the lowest-friction defensible CMMC implementation when requirements allow multiple interpretations, while respecting non-negotiable technical requirements.
---

# NIST SP 800-171 Revision 2 is an open-book test

For a huge chunk of the requirements, as long as the interpretation of the requirement is not too far out of left field, any implementation will probably meet the requirement, as long as there is evidence to back up what the organization claims they are doing. For example, if the System Security Plan claims they limit access to their systems with an Acceptable Use Policy that states users must promise to only use company-owned laptops to access the company Microsoft 365, and they have proof that all users signed this policy, this is acceptable and will probably pass. However, be careful applying this line of thinking to very obvious technical requirements. For example, if the requirement is to have a deny-by-default firewall, there's no negotiating here. The firewall must have a catch-all deny rule at the end of its firewall rules table. Lead with the lowest-friction defensible path that fits how the organization actually works, and call out where a strict assessor might push back instead of defaulting to the most expensive technical rebuild.
