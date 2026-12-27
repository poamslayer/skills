# POAMSlayer skills

A private collection of [Agent Skills](https://agentskills.io/) for CMMC assessments, CUI determinations and export reviews. Start with `poamslayer` when a question crosses workflows. For example, “Can our MSP open this drawing?” may require a CUI determination, an export classification, an access review and an update to the assessment boundary.

Keep customer workspaces and evidence outside this repository. Use synthetic examples in tests and follow the [feedback guide](skills/poamslayer/references/skill-feedback.md) before sharing a report.

## Install from a private checkout

Authenticate GitHub CLI with an account that has access. Clone once, then run the installer from the project where the skills should be available. If you already have a checkout, use its path and skip the clone.

```sh
gh repo clone poamslayer/skills "$HOME/skills"
npx skills add "$HOME/skills" --list
npx skills add "$HOME/skills"
```

Install all skills together to keep the cross-skill links available. For a manual installation, copy the skill directories under `skills/` into your agent's skill directory as siblings, retaining their subdirectories. Check for existing copies before replacing anything.

For Claude Code, run `/plugin marketplace add /absolute/path/to/skills` with your local path, then `/plugin install poamslayer@poamslayer`.

For a future direct install when the installer has repository access, use `npx skills add poamslayer/skills`. The repository is private.

The CUI runner and repository validators use Node.js 22.12 or later and require no npm dependencies. The assessment skill requires a separate [POAMSlayer CLI installation](skills/poamslayer-cli/SKILL.md). Check it with `poamslayer --version`.

## Shipped skills

After installing the skills, ask your agent to run `setup-poamslayer` (or `/poamslayer:setup-poamslayer` in Claude Code) to verify the CLI and either initialize a dedicated organization workspace via `poamslayer init` or wire a short POAMSlayer note into an existing repository's `AGENTS.md` / `CLAUDE.md`.

| Skill | What it does |
| --- | --- |
| [poamslayer](skills/poamslayer/SKILL.md) | Entry point and router that points to POAMSlayer principles and specialists. |
| [principle-lowest-friction-compliance](skills/principle-lowest-friction-compliance/SKILL.md) | Leads with the lowest-friction defensible CMMC implementation while respecting non-negotiable technical requirements. |
| [principle-compliance-vs-security](skills/principle-compliance-vs-security/SKILL.md) | Balances compliance obligations against stronger security options and keeps the two distinct. |
| [principle-scope-before-controls](skills/principle-scope-before-controls/SKILL.md) | Establishes level, data, and asset scope category before treating any observation as a finding. |
| [principle-research-before-asking](skills/principle-research-before-asking/SKILL.md) | Checks public vendor, FedRAMP, and NIST CMVP sources before asking the user for private facts. |
| [principle-discover-existing-processes](skills/principle-discover-existing-processes/SKILL.md) | Surfaces and formalizes undocumented compliance routines instead of inventing new bureaucracy. |
| [setup-poamslayer](skills/setup-poamslayer/SKILL.md) | Verifies the CLI and initializes a dedicated POAMSlayer workspace or wires an existing repo's instructions. |
| [poamslayer-cli](skills/poamslayer-cli/SKILL.md) | Uses the local assessment CLI for discovery, scoping, evidence, findings and deliverables. |
| [cmmc-boundary-diagram](skills/cmmc-boundary-diagram/SKILL.md) | Draws a color-coded CMMC Level 2 assessment boundary and network diagram in draw.io. |
| [cmmc-diagram-legend](skills/cmmc-diagram-legend/SKILL.md) | Applies the standard five-category CMMC asset color legend to draw.io diagrams. |
| [cui-marking-check](skills/cui-marking-check/SKILL.md) | Checks CUI markings against the recorded determination and routes corrections. |
| [is-this-cui](skills/is-this-cui/SKILL.md) | Walks one item through a deterministic state table and records the decision or holding status. |
| [export-classification](skills/export-classification/SKILL.md) | Documents the technical data test and the ITAR or EAR classification review. |
| [export-control-overlay](skills/export-control-overlay/SKILL.md) | Applies a classification to a proposed access, handling or hosting arrangement. |
| [vulnerability-scanning](skills/vulnerability-scanning/SKILL.md) | Evaluates existing scanning coverage and manual options for uncovered devices. |
| [poam-closeout](skills/poam-closeout/SKILL.md) | Checks Conditional Level 2 eligibility, deadlines, and retest evidence for POA&M closeout. |
| [mock-assessment](skills/mock-assessment/SKILL.md) | Samples objectives, pairs evidence and retests readiness findings. |
| [enclave-or-enterprise-decision](skills/enclave-or-enterprise-decision/SKILL.md) | Weighs enclave savings against the cost of running two systems based on who needs CUI and how they work. |
| [remote-access-scoping](skills/remote-access-scoping/SKILL.md) | Identifies remote access paths through external networks, including Microsoft 365, VPNs and RMM tools. |
| [esp-and-msp-scoping](skills/esp-and-msp-scoping/SKILL.md) | Places provider services in scope and verifies cloud evidence and shared responsibilities. |
| [fips-crypto-scoping](skills/fips-crypto-scoping/SKILL.md) | Maps CUI encryption paths to validated modules and verifies deployed approved-mode evidence. |
| [cui-collaboration-platform](skills/cui-collaboration-platform/SKILL.md) | Helps choose Microsoft 365 GCC, GCC High or Google Workspace for CUI. |

The [CLI repository's skill directory](https://github.com/poamslayer/poamslayer-cli/tree/main/skills/poamslayer-cli) is the source of truth for `poamslayer-cli`. Make changes alongside the CLI, then refresh SKILL.md here and rerun validation. This repository carries a distribution copy.

## CLI vs. Skills boundary

- **`poamslayer-cli` (TypeScript, Node.js 22.12+)** owns deterministic lookup data (110 controls, 320 objectives, definitions, scenarios and stack profiles), workspace state (`environment.yaml` and `controls/*.yaml`), mechanical checks and calculations (`check`, SPRS and POA&M gates), and document rendering (`render`). Its `SKILL.md` is the CLI operating manual.
- **`poamslayer/skills`** owns judgment calls, decision procedures, consulting playbooks, practitioner disagreements and role-specific guidance. Skills use `poamslayer` commands for lookup data and keep that data in the CLI.

## Roadmap

One standalone skill is planned.

| Area | Planned skill | Question to answer |
| --- | --- | --- |
| CUI | `cui-re-use-triage` | Which downstream documents need an item-by-item review? |

## Repository layout

```text
.claude-plugin/                Local marketplace and plugin manifests
.github/workflows/ci.yml       Push and pull request checks
scripts/                       Validators and regression traces
skills/
  poamslayer/                  Entry point and router
  principle-lowest-friction-compliance/  Open-book, lowest-friction compliance principle
  principle-compliance-vs-security/      Compliance vs. security principle
  principle-scope-before-controls/       Scope-before-controls principle
  principle-research-before-asking/      Research public facts first principle
  principle-discover-existing-processes/ Discover existing processes principle
  setup-poamslayer/            Workspace initialization and repo instruction setup
  poamslayer-cli/              CLI operating manual
  cmmc-boundary-diagram/       Draw.io CMMC assessment boundary and network diagram
  cmmc-diagram-legend/         Five-category CMMC diagram color legend
  cui-marking-check/           CUI marking and correction review
  is-this-cui/                 Decision table, Node.js runner and reference mirrors
  export-classification/       Classification memo workflow
  export-control-overlay/      Access and handling review
  vulnerability-scanning/      Scanning coverage and tool selection
  poam-closeout/               POA&M eligibility and closure verification
  mock-assessment/             Readiness sampling and retest
  remote-access-scoping/       Remote access paths
  esp-and-msp-scoping/         Provider scope and responsibilities
  fips-crypto-scoping/         CUI encryption and module validation
  cui-collaboration-platform/  Email and file sharing for CUI
  enclave-or-enterprise-decision/  CUI boundary comparison
```

## Validate locally

From the repository root with Node.js 22.12 or later, run the same checks as CI.

```sh
node scripts/check-skills.mjs
node scripts/check-is-this-cui.mjs
```

The first check validates skill YAML frontmatter, local Markdown links, and Claude plugin manifests. The second walks every decision path, enforces the guards, compares the printed table with the skill and exercises the script with worked traces. To change the decision logic, edit [transitions.json](skills/is-this-cui/transitions.json), refresh the table using `node skills/is-this-cui/is_this_cui.mjs --table`, and add a [regression trace](scripts/is_this_cui_traces.json).

These checks cover repository integrity and behavior. Verify current regulatory text, applicable contract terms and the authority for each determination separately.
