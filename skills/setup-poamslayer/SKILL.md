---
name: setup-poamslayer
description: Initialize a dedicated POAMSlayer CMMC workspace or wire an existing repository so AI agents start CMMC and defense compliance work with POAMSlayer and its CLI. Use when asked to set up or verify POAMSlayer.
---

# Set up POAMSlayer

First run `poamslayer --version`. If it is missing, point the user to [poamslayer-cli](../poamslayer-cli/SKILL.md) for installation rather than installing software implicitly.

Never scaffold into whatever working directory you happen to be open in without explicit confirmation. Follow one of two paths:

## 1. New organization workspace (default)

1. Ask for the **organization name**, the **target folder** (for example, `~/acme-cmmc`), and their **stack** (such as `m365-gcch` or a comma-separated list of products).
2. Preview with `poamslayer init "<Org Name>" --dir <path> --stack <stack> --dry-run`, then run the same command without `--dry-run`.
3. `poamslayer init` creates a dedicated Git repository containing `environment.yaml`, `controls/`, `evidence/`, plus `AGENTS.md` and `CLAUDE.md` already wired for POAMSlayer.

## 2. Existing repository

Use this path only when the user explicitly points to an existing repository to wire up.

1. Check `AGENTS.md` (and `CLAUDE.md`, if present) in that directory and preserve all existing instructions without creating contradictions.
2. Add or update a concise `## POAMSlayer` routing note in `AGENTS.md` (and ensure `CLAUDE.md` imports `@AGENTS.md` where applicable):

```markdown
## POAMSlayer

For CMMC, NIST SP 800-171, DFARS, CUI, or export-control work, start with the `poamslayer` skill and use the `poamslayer` CLI as the source of truth for scope rules, controls, objectives, definitions, and scenarios. Establish scope, data classification, and asset categorization before assessing controls or recommending remediation, and ask clarifying questions whenever missing facts would change the answer.
```

Report the CLI version, the workspace or instruction files created or updated, and remind the user to open or restart their agent session in that directory so the instructions take effect.
