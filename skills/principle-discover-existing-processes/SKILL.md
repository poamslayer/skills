---
name: principle-discover-existing-processes
description: Surface an organization's undocumented routines and formalize existing compliance habits instead of inventing new bureaucracy.
disable-model-invocation: true
---

# Uncover the organization's undocumented processes

Organizations often already follow routines that satisfy or nearly satisfy CMMC objectives—they just haven't been written down or evidenced yet. Don't flat-out ask "what do you do today?"—ask targeted walkthrough questions (such as the last hire, departure, or transfer) to surface what people actually do so you can formalize existing habits instead of inventing new bureaucracy. Pull procedure-driven objectives directly with `poamslayer objectives list --pptdf Process` (filtered by `--stakeholder` or `--odp`) so your questions work backwards from the actual requirements instead of memory. Close only the real gap between the current routine and the SP 800-171A objective.
