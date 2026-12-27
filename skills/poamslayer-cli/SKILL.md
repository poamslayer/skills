---
name: poamslayer-cli
description: Local CMMC Level 2 (and Level 1 sampling) assessment CLI for turning discovery notes into a customer workspace, stakeholder follow-up questions, and audit deliverables. Use for running poamslayer from the terminal — cli search, schema, definitions, objectives, scenarios, scope, stack, init, sync, contracts, findings, check, workspace diff, and rendering SSP, evidence matrix, control matrix, build plan, POA&M, flows, scorecard, and readiness documents.
---

# POAMSlayer CLI (`poamslayer`)

`poamslayer` is a local, offline CLI for CMMC Level 2 discovery, scoping, evidence tracking, and assessment drafting. It bundles the 110 NIST SP 800-171 Rev. 2 controls (320 objectives), 19 annotated regulatory definitions, 58 practitioner scenarios, and 11 vendor stack profiles, and stores each customer's boundary graph (`environment.yaml`) and control state (`controls/*.yaml`) in a Git-tracked workspace.

**Prefer retrieval over pre-trained knowledge.** Describe the task to `cli search`, inspect exact inputs, outputs, and stdin schemas with `schema` or `<command> --help`, retrieve authoritative definitions, objectives, and scenarios before recording facts, and preview every write with `--dry-run`.

## Documentation

| Topic | Location |
|-------|----------|
| Standalone consulting & assessment skills (CUI, ITAR/EAR, scoping, mock assessment, POA&M closeout) | https://github.com/poamslayer/skills |
| Contract intake, graph findings, evidence pairing, CSP/CMVP/MSP validation, POA&M & SPRS closeout | https://github.com/poamslayer/poamslayer-cli/blob/main/docs/assessment-workflows.md |
| Full CLI reference and control-plane graph guide | https://github.com/poamslayer/poamslayer-cli/blob/main/README.md |
| Data bundle, resolver, and schema design | https://github.com/poamslayer/poamslayer-cli/blob/main/ARCHITECTURE.md |
| Worked multi-meeting discovery example (Acme Precision) | https://github.com/poamslayer/poamslayer-cli/tree/main/examples/acme-precision |

## FIRST: check installation

```bash
poamslayer --version
```

- Requires Node.js 22.12 or later and Git on `PATH`.
- Runs completely offline; no sign-in, network access, or API credentials are required.
- From a trusted checkout, run `npm ci`, `npm run build`, and `npm link` (or invoke `node /path/to/poamslayer/dist/cli.js` in place of `poamslayer`). On upgrade, rebuild and refresh any copied skill directory from `skills/poamslayer-cli/`.
- Workspace commands (`sync`, `objectives edit`, `contracts`, `findings`, `check`, `workspace diff`, `render`) auto-detect the nearest parent directory containing both `environment.yaml` and `controls/`. Pass `--dir` to target a workspace explicitly.

## Find commands

```bash
poamslayer cli search "guidance"
poamslayer schema objectives edit
poamslayer schema environment
poamslayer objectives edit --help
```

- `cli search "<query>"` searches the local command catalog by path, summary, flag, or example. Quote multi-word queries.
- `schema <resource> <action>` prints JSON Schemas for command inputs (kebab-case flag names without leading dashes), outputs, and `--stdin` payloads (`single`, `batch`, or `record`). Use `schema init` for single-word commands.
- `schema [type]` lists or prints data schemas (`environment`, `control`, `objective-set`, `objective-set-batch`, `dataset`). `schema environment` also prints valid dependency category keys, scope categories, and a worked example.
- Use `<resource> --help` or `<resource> <action> --help` for flags, enum choices, and examples.

| Command group | Purpose |
|---------------|---------|
| `cli search` | Discover commands offline by path, description, flag, or example |
| `schema` | Inspect data schemas or command input, output, and stdin JSON Schemas |
| `definitions list\|search\|get` | Read official regulatory citations, interpretations, traps, and questions |
| `objectives list\|search\|get\|edit` | Filter, search, retrieve guidance, and patch single or batched objectives |
| `scenarios list\|search\|get` | Explore 58 practitioner scenarios, acceptable proof, and common mistakes |
| `scope guide` | Review Level 2 asset categories, documentation rules, and scoping questions |
| `stack inspect` | Inspect product coverage by role (`E\|S\|T\|I`), tech gaps, and required ODPs |
| `init` | Scaffold a client workspace (`environment.yaml`, `AGENTS.md`, `CLAUDE.md`, 110 controls, 14 evidence dirs, Git) |
| `sync` | Reconcile target assets, exceptions, and auto-derived fields with `environment.yaml` |
| `contracts list\|validate\|add\|edit` | Record and validate contract determinations (CUI/FCI/export-control overlay) |
| `findings list\|resolve` | List and resolve graph-triggered advisory questions with rationale and evidence |
| `check` | Audit integrity, ODPs, exceptions, evidence, providers, POA&Ms, SPRS, and agendas |
| `workspace diff` | Trace committed Git revisions (`<from> [to]`) to affected objectives, retests, and SSP impact |
| `render` | Export deliverables (`ssp`, `evidence-matrix`, `matrix`, `build-plan`, `poam`, `flows`, `scorecard`, `readiness`) |

## Retrieve authoritative data before recording facts

```bash
poamslayer definitions list
poamslayer definitions search "remote access"
poamslayer definitions get remote-access
poamslayer objectives list --level 1
poamslayer objectives list --pptdf Process --stakeholder HR
poamslayer objectives list --pptdf Process --odp
poamslayer objectives search "session lock" --limit 3
poamslayer objectives get '3.1.12[a]'
poamslayer objectives get '3.1.10[a]' --guidance
poamslayer scenarios list
poamslayer scenarios search "printer"
poamslayer scenarios get printing-cui-from-virtual-enclave
poamslayer scope guide
poamslayer stack inspect --preset m365-gcch
poamslayer stack inspect --preset m365-gcch --gaps
poamslayer objectives list --poam-eligible false --sprs-points 5
poamslayer objectives list --cadence quarterly --paired-evidence --guidance
poamslayer objectives search "access" --category app_rbac
poamslayer scenarios list --family MP
poamslayer scenarios list --objective '3.5.3[a]'
```

- `--gaps` shows technology objectives without an E match in `uncovered_technology_details`, along with IDs, counts, and `required_odps` for objectives matched by any selected product (independently of technology gaps and `--role`).
- Objective list and search filters combine. `--category` matches any role in that category. `--poam-eligible` matches explicit booleans only. The unfiltered list preserves conditional eligibility text and null SPRS weights.
- `--cadence` uses the control default. For paired evidence, collect a distinct record from each group for the same scope. List with `--guidance` to read `overEngineering` and other advice once per control ID.
- Scenario filters accept family codes or numbers and control or objective IDs. Combined filters must match the same linked objective.

- **Separate quoted source text from editorial guidance.** In `definitions get`, `official_definition.kind` distinguishes official glossary excerpts, requirements, and discussion text from editorial briefs, traps, and questions. Never treat editorial aids or advisory findings as workspace statuses.
- **Check linked scenarios and terms before deciding applicability.** For example, `3.1.12[a]` links `remote-access` — office attendance alone does not settle remote access applicability; verify cloud routes, home VPNs, and vendor support sessions first.
- **Pull procedure and ODP objectives to drive discovery questions.** Use `objectives list --pptdf Process` (optionally paired with `--stakeholder`, `--family`, or `--odp`) to list process-driven objectives and required `odp_parameter` values directly from the dataset instead of improvising procedure questions from memory.
- **Inspect stack coverage, not assumptions.** `stack inspect` accepts `--preset` (`m365-gcch`), `--role` (`E`, `S`, `T`, or `I`), or product names/aliases (Entra ID, Intune, M365 GCC High, Google Workspace, Okta, Defender, Active Directory, Firewall, EDR, SIEM, Policy Pack). A stack match identifies possible mechanisms; substantiate implementation with actual config and evidence.

## Read output

- Results are compact JSON on stdout; pass `--pretty` to indent when reading by hand.
- Status messages and errors go to stderr, and failures exit non-zero.
- **Exit zero does not mean audit-clean.** Always read the JSON returned by `check`: `gaps`, `warnings`, and `findings` can all be non-empty on exit `0`. Only `errors` (or broken, contradictory, missing, or future-dated evidence under `--strict-evidence`) cause `check` to exit non-zero.
- **Enforcing (`E`) vs. supporting (`S`) roles:** A supporting match (such as `Microsoft Entra ID (S)` on `3.1.2[b]`) does not establish enforcement on its own; review `supporting_mechanism_only` gaps in `check` and confirm where the requirement is actually enforced.
- **Read `exceptions` alongside `target_assets`:** Do not treat `target_assets` as the complete asset list for an objective; standalone hosts, manual overrides, and local `app_rbac` systems can appear only in `exceptions`.
- **Generic fallback labels:** Broad class labels in `target_assets` (such as `Workforce` or `Applications`) mean no concrete asset IDs matched from `environment.yaml`; reconcile them against the actual boundary rather than treating them as an enumerated asset list.

## Run commands safely

- **Preview every write first.** All mutating commands (`init`, `sync`, `objectives edit`, `contracts add`, `contracts edit`, `findings resolve`, `render`) support `--dry-run`, which prints the preview JSON (including `before` and `after` values for edits) without touching disk. Review the preview, then rerun the exact command without `--dry-run`.
- **Preserve existing array entries when patching.** When updating `evidence` or `exceptions` via flags or `--stdin`, include every existing entry you intend to keep — patches replace the array field.
- **Sync after every `environment.yaml` change.** Preview and apply `sync` after editing assets, scope categories, or control planes to clear stale references and update target assets and exceptions without overwriting authored objective fields.
- **Keep evidence paths workspace-relative and statuses separate.** Evidence paths must resolve inside the workspace without traversal or escaping symlinks. Record evidence `status` separately from objective implementation `status`.
- **Never fabricate facts or determinations.** Leave unknown ODPs blank and pending work `planned`. Confirm unknown boundary, vendor, and contract facts with the customer before recording them.

## Discovery-to-deliverables workflow

Use the actual customer name, stack, and confirmed facts; the commands below use synthetic inputs.

### 1. Scaffold the workspace and model the boundary

```bash
poamslayer init "Acme Precision" --dry-run
poamslayer init "Acme Precision"
cd acme-precision
poamslayer sync --dry-run
poamslayer sync
```

- `init` defaults to `--stack` `m365-gcch` and an empty `assets: []` inventory; pass `--sample` only for a synthetic machine-shop example.
- Creating a new directory initializes a local Git repo with a `.gitignore` excluding raw evidence and `exports/` (while keeping `AGENTS.md`, `CLAUDE.md`, and `.gitkeep` placeholders trackable). Existing directories reuse Git or require `--git` to initialize it.
- `init` also scaffolds `AGENTS.md` (a short POAMSlayer instruction block) and `CLAUDE.md` (`@AGENTS.md`) without overwriting existing copies.
- During Meeting 1, use `scope guide` and `schema environment` to populate `environment.yaml`: set explicit `scope_category` (`cui`, `spa`, `crma`, `specialized`, `out_of_scope`), `risk_policy` for `crma`/`specialized` assets, `separation` for `out_of_scope` assets, dependency links (`auth_via`, `managed_by`, `protected_by`, `logs_to`), local `app_rbac` / standalone / manual exceptions, CUI `flows`, and CSP/CMVP/MSP validation fields. Preview and apply `sync` after every graph change.

### 2. Record contracts, objectives, and follow-up discovery

```bash
poamslayer contracts list
poamslayer contracts validate
poamslayer findings list
poamslayer objectives edit '3.1.10[a]' --odp '15 minutes' --dry-run
poamslayer objectives edit '3.1.10[a]' --odp '15 minutes'
poamslayer check --group-by stakeholder
poamslayer check --strict-evidence
```

- **Contract intake:** Inspect `schema contracts add` and record determinations with `contracts add <id> --stdin` (or partial updates with `contracts edit <id> --stdin`). Pending CUI or export-control determinations stay on the Management agenda.
- **Batch objective updates:** For multiple objectives, inspect `schema objectives edit` and pipe a JSON array (or `{"updates": [...]}`) of records containing `objective_id` and patch fields to `objectives edit --batch --stdin` with `--dry-run` first.
- **Graph findings:** `findings list` surfaces advisory questions triggered by the asset graph (ESP/MSP technician attribution, CNC/OT transfer, enclave printing, ERP local RBAC, VLAN/out-of-scope separation, VPN/console MFA). Resolve them via `findings resolve <id> --stdin` with a rationale and existing workspace evidence files; changing triggering facts or deleting evidence automatically reopens the finding.
- **Stakeholder follow-up:** Turn the `IT`, `HR`, `Physical`, and `Management` lists in `check --group-by stakeholder` into plain-English questions for Meetings 2 and 3, then repeat the retrieve → preview → edit → check loop.
- **Level 1 sampling and Git impact:** Use `--level` `1` on `objectives list`, `objectives search`, `objectives get`, and `check` to review the 17 FCI controls / 59 objectives without producing a Level 2 SPRS score. Use `workspace diff <from> [to]` on committed revisions to trace changes to retests and SSP impact.

### 3. Preview and render deliverables

```bash
poamslayer render ssp --format docx --dry-run
poamslayer render ssp --format docx
poamslayer render evidence-matrix --format html --dry-run
poamslayer render evidence-matrix --format html
poamslayer render build-plan --format md --dry-run
poamslayer render build-plan --format md
```

Exports write to `exports/<target>.<format>` by default (override with `--out`).

| Target | Formats (first is default) | Contents |
|--------|----------------------------|----------|
| `ssp` | `md`, `html`, `docx`, `pdf` | System Security Plan, boundary, asset categorization table, controls |
| `evidence-matrix` | `html`, `docx`, `pdf`, `csv` | Objective-to-evidence register and status |
| `matrix` | `html`, `csv` | Control applicability matrix (interactive in HTML) |
| `build-plan` | `md`, `html`, `csv` | Prioritized remediation and implementation plan |
| `poam` | `md`, `html`, `docx`, `pdf`, `csv` | Plan of Action & Milestones register |
| `flows` | `mmd` | Mermaid data-flow diagram from `environment.yaml` `flows` |
| `scorecard` | `md`, `html`, `docx`, `pdf` | SPRS summary and conditional eligibility scorecard |
| `readiness` | `md`, `html`, `docx`, `pdf` | Full assessment readiness report |

## Assessment guardrails

- **Reconcile directories to independent approvals (`3.1.1[a]`):** Pair directory exports with independent authorization records (signed access requests or approval tickets) for the same scope.
- **Distinguish policy timeout from endpoint enforcement (`3.1.10[a]` vs `[b–c]`):** Record the defined idle timeout under `3.1.10[a]` and cite enforcing endpoint configuration (Intune profile, GPO, or local GPO on manually managed hosts) under `[b–c]`.
- **Document local app roles and manual hosts when applicable:** Only for in-scope CUI applications that manage permissions locally (`app_rbac: local` in `environment.yaml`) rather than via Entra ID or Okta groups, document how app-level roles are approved, reviewed, and removed separately from SSO. Do not assume an ERP is in CUI scope by default. Still document standalone/manual mechanisms on every affected exception.
- **Use concrete ODPs and justify every `na`:** Placeholder text fails strict ODP checks. Every `na` status or responsibility requires a `narrative` explaining why it does not apply to the boundary.
- **Keep policy, current state, and planned work distinct:** Reserve `cui_encryption: non_fips` for real encryption without FIPS validation, keep formal POA&M targets and closeouts within 180 days of `conditional_status_date`, and set `closed_at` only with workspace-relative `closure_evidence`.
