# POAMSlayer skills

A private collection of [Agent Skills](https://agentskills.io/) for CMMC assessments, CUI determinations and export reviews. Start with `poamslayer` when a question crosses workflows. For example, “Can our MSP open this drawing?” may require a CUI determination, an export classification, an access review and an update to the assessment boundary.

Keep customer workspaces and evidence outside this repository. Use synthetic examples in tests and follow the [feedback guide](skills/poamslayer/references/skill-feedback.md) before sharing a report.

## Install from a private checkout

Authenticate GitHub CLI with an account that has access. Clone once, then run the installer from the project where the skills should be available. If you already have a checkout, use its path and skip the clone.

```sh
gh repo clone poamslayer/poamslayer-skills "$HOME/poamslayer-skills"
npx skills add "$HOME/poamslayer-skills" --list
npx skills add "$HOME/poamslayer-skills"
```

Install all five together to keep the cross-skill links available. For a manual installation, copy the five directories under `skills/` into your agent's skill directory as siblings, retaining their subdirectories. Check for existing copies before replacing anything.

For Claude Code, run `/plugin marketplace add /absolute/path/to/poamslayer-skills` with your local path, then `/plugin install poamslayer@poamslayer`.

For a future direct install when the installer has repository access, use `npx skills add poamslayer/poamslayer-skills`. The repository is private.

The CUI script uses Python 3 and the standard library. The assessment skill requires a separate [POAMSlayer CLI installation](skills/poamslayer-cli/SKILL.md). Check it with `poamslayer --version`.

## Shipped skills

| Skill | What it does |
| --- | --- |
| [poamslayer](skills/poamslayer/SKILL.md) | Routes a question to the available specialists and identifies any open decisions. |
| [poamslayer-cli](skills/poamslayer-cli/SKILL.md) | Uses the local assessment CLI for discovery, scoping, evidence, findings and deliverables. |
| [is-this-cui](skills/is-this-cui/SKILL.md) | Walks one item through a deterministic state table and records the decision or holding status. |
| [export-classification](skills/export-classification/SKILL.md) | Documents the technical data test and the ITAR or EAR classification review. |
| [export-control-overlay](skills/export-control-overlay/SKILL.md) | Applies a classification to a proposed access, handling or hosting arrangement. |

The [CLI repository's skill directory](https://github.com/poamslayer/poamslayer-cli/tree/main/skills/poamslayer-cli) is the source of truth for `poamslayer-cli`. Make changes alongside the CLI, then refresh all three files here together and rerun validation. This repository carries a distribution copy.

## CLI vs. Skills boundary

- **`poamslayer-cli` (TypeScript, Node.js 22.12+)** owns deterministic lookup data (110 controls, 320 objectives, definitions, scenarios and stack profiles), workspace state (`environment.yaml` and `controls/*.yaml`), mechanical checks and calculations (`check`, SPRS and POA&M gates), and document rendering (`render`). Its `SKILL.md` is the CLI operating manual.
- **`poamslayer-skills`** owns judgment calls, decision procedures, consulting playbooks, practitioner disagreements and role-specific guidance. Skills use `poamslayer` commands for lookup data and keep that data in the CLI.

The CUI runner (`is_this_cui.py`) is tracked for migration to Node.js so the stack uses one runtime.

## Roadmap

These are planned standalone skills. The playbooks linked below are available today inside `poamslayer-cli`.

| Area | Planned skill | Question to answer |
| --- | --- | --- |
| Architecture | `esp-and-msp-scoping` | Which provider services and responsibilities belong in scope? |
| Architecture | `gcc-high-decision` | Which contractual and access requirements drive the hosting choice? |
| Architecture | `fips-crypto-scoping` | Where is validated cryptography required, and which module evidence applies? |
| CUI | `cui-marking-check` | Do the markings match the recorded determination? |
| CUI | `cui-re-use-triage` | Which downstream documents need an item-by-item review? |
| Assessment | `mock-assessment` | What should the assessor sample and retest? See the [sampling playbook](skills/poamslayer-cli/mock-assessment.md). |
| Assessment | `enclave-or-enterprise-decision` | Which changes actually reduce scope? See the [simplification playbook](skills/poamslayer-cli/simplification.md). |
| Assessment | `poam-closeout` | Which items have sufficient retest evidence for closeout? |

## Repository layout

```text
.claude-plugin/                Local marketplace and plugin manifests
.github/workflows/ci.yml       Push and pull request checks
scripts/                       Validators, test traces and validation dependencies
skills/
  poamslayer/                  Router and feedback guide
  poamslayer-cli/              CLI instructions and two playbooks
  is-this-cui/                 Decision table, Python runner and reference mirrors
  export-classification/       Classification memo workflow
  export-control-overlay/      Access and handling review
```

## Validate locally

From the repository root with Python 3.12, run the same checks as CI.

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r scripts/requirements.txt
.venv/bin/python scripts/check_skills.py
.venv/bin/python scripts/check_is_this_cui.py
```

The first check parses YAML frontmatter and follows local Markdown links in the skills and this README. The second walks every decision path, enforces the guards, compares the printed table with the skill and exercises the script with worked traces. To change the decision logic, edit [transitions.json](skills/is-this-cui/transitions.json), refresh the table using `python3 skills/is-this-cui/is_this_cui.py --table`, and add a [regression trace](scripts/is_this_cui_traces.json).

These checks cover repository integrity and behavior. Verify current regulatory text, applicable contract terms and the authority for each determination separately.
