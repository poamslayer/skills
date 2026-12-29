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
| [principle-lowest-friction-compliance](skills/principle-lowest-friction-compliance/SKILL.md) | Leads with the lowest-friction defensible CMMC implementation, tool choice, or enclave boundary while respecting non-negotiable technical requirements. |
| [principle-compliance-vs-security](skills/principle-compliance-vs-security/SKILL.md) | Balances compliance obligations against stronger security options and keeps the two distinct. |
| [principle-scope-before-controls](skills/principle-scope-before-controls/SKILL.md) | Establishes level, actual data flow, runtime capability, and 32 CFR § 170.19 category before treating any observation, provider, or tool as a finding. |
| [principle-verify-each-layer](skills/principle-verify-each-layer/SKILL.md) | Keeps cloud/self-hosted authorization and cryptographic/FIPS duties anchored to the exact operator and layer that provide them. |
| [principle-research-before-asking](skills/principle-research-before-asking/SKILL.md) | Checks NIST/32 CFR defined terms, offline CLI records, and public vendor, FedRAMP, ITAR/cloud, and NIST CMVP sources before asking for private facts. |
| [principle-discover-existing-processes](skills/principle-discover-existing-processes/SKILL.md) | Surfaces and formalizes undocumented compliance routines instead of inventing new bureaucracy. |
| [principle-minimize-documents](skills/principle-minimize-documents/SKILL.md) | Keeps CMMC documentation to the fewest living documents possible instead of splitting controls into per-family policies. |
| [setup-poamslayer](skills/setup-poamslayer/SKILL.md) | Verifies the CLI and initializes a dedicated POAMSlayer workspace or wires an existing repo's instructions. |
| [poamslayer-cli](skills/poamslayer-cli/SKILL.md) | Uses the local assessment CLI for discovery, scoping, evidence, findings and deliverables. |
| [cmmc-boundary-diagram](skills/cmmc-boundary-diagram/SKILL.md) | Draws a color-coded CMMC Level 2 assessment boundary and network diagram in draw.io. Includes the five-category asset legend. |
| [cui-marking-check](skills/cui-marking-check/SKILL.md) | Checks CUI markings against the recorded determination and routes corrections. |
| [is-this-cui](skills/is-this-cui/SKILL.md) | Walks one item through a deterministic state table and records the decision or holding status. |
| [export-control](skills/export-control/SKILL.md) | Applies ITAR and EAR judgment across classification ownership, DDTC registration, CUI boundaries, and unauthorized releases. |
| [poam-closeout](skills/poam-closeout/SKILL.md) | Checks Conditional Level 2 eligibility, deadlines, and retest evidence for POA&M closeout. |

The [CLI repository's skill directory](https://github.com/poamslayer/poamslayer-cli/tree/main/skills/poamslayer-cli) is the source of truth for `poamslayer-cli`. Make changes alongside the CLI, then refresh SKILL.md here and rerun validation. This repository carries a distribution copy.

## CLI vs. Skills boundary

- **Normative + mechanical.** `poamslayer-cli` provides NIST SP 800-171 Rev. 2 requirements and SP 800-171A objectives under 32 CFR Part 170, maintains workspace records, runs checks, calculates SPRS scores and POA&M eligibility, and renders deliverables.
- **Informative + consulting.** `poamslayer/skills` applies CMMC Assessment Guide discussion and notes to scoping, implementation and C3PAO prep. Suggested cadences and evidence pairings add no pass/fail criteria.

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
  principle-scope-before-controls/       Scope-before-controls and runtime capability principle
  principle-verify-each-layer/           Operator and cryptographic layer-boundary principle
  principle-research-before-asking/      Definitions and public facts first principle
  principle-discover-existing-processes/ Discover existing processes principle
  principle-minimize-documents/          Fewest living compliance documents principle
  setup-poamslayer/            Workspace initialization and repo instruction setup
  poamslayer-cli/              CLI operating manual
  cmmc-boundary-diagram/       Draw.io CMMC boundary diagram and asset legend
  cui-marking-check/           CUI marking and correction review
  is-this-cui/                 Decision table, Node.js runner and reference mirrors
  export-control/              ITAR and EAR judgment across classification, registration, and access
  poam-closeout/               POA&M eligibility and closure verification
```

## Validate locally

From the repository root with Node.js 22.12 or later, run the same checks as CI.

```sh
node scripts/check-skills.mjs
node scripts/check-is-this-cui.mjs
```

The first check validates skill YAML frontmatter, local Markdown links, and Claude plugin manifests. The second walks every decision path, enforces the guards, compares the printed table with the skill and exercises the script with worked traces. To change the decision logic, edit [transitions.json](skills/is-this-cui/transitions.json), refresh the table using `node skills/is-this-cui/is_this_cui.mjs --table`, and add a [regression trace](scripts/is_this_cui_traces.json).

These checks cover repository integrity and behavior. Verify current regulatory text, applicable contract terms and the authority for each determination separately.
