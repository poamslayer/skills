---
name: setup-poamslayer
description: Configure a project so AI agents automatically start CMMC and defense compliance work with POAMSlayer and its CLI. Use when asked to set up or verify POAMSlayer in a project.
---

# Set up POAMSlayer

Run this when a user wants a project wired up so future sessions reliably orient with POAMSlayer instead of bypassing it.

1. **Check the CLI.** Run `poamslayer --version`. If it is missing, point the user to [poamslayer-cli](../poamslayer-cli/SKILL.md) for installation rather than installing software implicitly.
2. **Locate the project instruction file.** Check the project root for the instruction file the user's coding agent reads (`AGENTS.md`, `CLAUDE.md`, or another host-specific file). Preserve all existing instructions and watch for contradictions.
3. **Add or update a short POAMSlayer section.** Insert a concise, high-level routing note—not a scenario checklist—such as:

```markdown
## POAMSlayer

For CMMC, NIST SP 800-171, DFARS, CUI, or export-control work, start with the `poamslayer` skill and use the `poamslayer` CLI as the source of truth for scope rules, controls, objectives, definitions, and scenarios. Establish scope, data classification, and asset categorization before assessing controls or recommending remediation, and ask clarifying questions whenever missing facts would change the answer.
```

Report the CLI version, which instruction file was updated, and remind the user to start a fresh session so the host picks up the updated instructions.
