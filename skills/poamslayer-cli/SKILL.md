---
name: poamslayer-cli
description: Use POAMSlayer CLI for offline CMMC Level 2 work. Discover commands and schemas, inspect requirements, capabilities and objective-level CAM allocations, scope shared services, manage workspace.yaml, trace evidence changes, estimate readiness, draft remediation and use the protected writer.
---

# POAMSlayer CLI (`poamslayer`)

**Start with the installed CLI.** Search for a task, check the command's arguments, then inspect the record schema. Preview writes and verify the saved result. Use the following references for v0.3.0.

| Task | Reference |
| --- | --- |
| Install or upgrade | [Release](https://github.com/poamslayer/poamslayer-cli/releases/tag/v0.3.0) · [Migration and rollback](https://github.com/poamslayer/poamslayer-cli/blob/v0.3.0/docs/migration.md) |
| Check evidence and draft assessments | [CLI guide](https://github.com/poamslayer/poamslayer-cli/blob/v0.3.0/docs/cli-guide.md) |
| Review changed evidence | [Evidence lineage](https://github.com/poamslayer/poamslayer-cli/blob/v0.3.0/docs/cli-guide.md#trace-evidence-behind-an-assessment) |
| Try a synthetic customer | [Acme Precision](https://github.com/poamslayer/poamslayer-cli/tree/v0.3.0/examples/acme-precision) |

## Check installation and access first

```bash
poamslayer --version
poamslayer cli list
poamslayer schema
```

- Use Node.js 22.12 or later. Check for `assessments impact` before relying on evidence lineage. If missing, use `npm install -g poamslayer@0.3.0` and verify the version before editing v0.3.0 workspaces.
- **Protected workspace** — use only the operator's isolated writer with your credential. Inspect `poamslayer schema writer`. Read the revision, propose without a reviewer field and leave approval to an authorized human. Reuse the request ID for identical retries. Refresh the revision before new writes. Stop on denial. The direct workspace commands below are for authorized local access only.
- For an existing workspace, pass `--dir <directory>` to select the customer explicitly. Otherwise the CLI searches upward from the current directory for `workspace.yaml`. Confirm `customer_name` before editing.
- If you find `environment.yaml` and `controls/`, preserve the originals. Follow the migration guide in a separate directory. Renaming files or checking `schema_version` alone cannot convert the workspace.
- For a new customer, preview `poamslayer init 'Example Engineering' --dir ./engineering --dry-run`. Without `--dir`, `init` writes in the current directory.

## Find commands and schemas

```bash
poamslayer cli search evidence
poamslayer evidence put --help
poamslayer schema evidence
poamslayer schema evidence-link
poamslayer search 'session lock'
```

`cli search` matches command names, flags and descriptions. Use a short keyword. Plain `search` looks up requirements and objectives. `schema <name>` returns JSON Schema for a record. Use `--help` for command syntax.

## Read the catalog

Before recommending an implementation, run `poamslayer requirements get <id>`. Requirements and `objectives` are normative; all `guidance` (discussions, examples, assessment considerations) is informative, even when its prose says "must."

```bash
poamslayer requirements get 3.1.1
poamslayer objectives get '3.1.1[a]'
poamslayer objectives list --family 3.1 --pptdf Process
poamslayer objectives list --category idp_directory
poamslayer definitions list --query 'remote access'
poamslayer stack inspect 'Microsoft Entra ID' 'Microsoft Intune'
```

Quote lettered IDs so the shell preserves the brackets. These lookups work without a customer workspace.

The Control Allocation Matrix (CAM) combines the objective catalog with customer allocations. Read `pptdf` for People, Process, Technology, Data or Facility and `component_categories` for relevant capabilities. For example, `3.1.1[a]` is Process and `3.1.1[f]` is Technology. A product match suggests what to investigate. Confirm actual configuration and applicability before recording a customer decision.

## Read customer records

Run these from the CLI checkout to compare the catalog with the synthetic customer.

```bash
poamslayer objectives get '3.1.1[f]' --pretty
poamslayer --dir examples/acme-precision get '3.1.1[f]' --pretty
poamslayer --dir examples/acme-precision evidence get device-register
```

`objectives get` reads the shared objective. `get` reads the customer's implementation. An absent implementation means no decision was recorded. Acme's device register shows approvals, but the sign-in test is still missing.

## Trace decisions from scope to remediation

Run these subcommands after `poamslayer` in the confirmed customer directory. Replace placeholders with IDs from list commands. Use the shortest path that answers the question.

| Question | Commands | Interpretation |
| --- | --- | --- |
| What might implement this objective? | `capabilities list --objective '3.1.1[f]'`, `cam explain '3.1.1[f]'`, `cam gaps` | Separate suggestions from explicit assignments. Preserve unexpected assignments. Gaps are work items. |
| Who operates it and who relies on it? | `stacks list`, `boundaries list`, `boundaries explain <id>`, `cam service-impact <provider-id> <service-id>` | Verify the boundary revision, population, provider duties and remaining local work. Ownership alone grants no inherited credit. |
| What supports the decision? | `assessments list`, `assessments impact <id>`, `artifacts list`, `validations list` | Inspect source IDs, review flags and findings. A linked observation can still have incomplete evidence. |
| Can we estimate readiness? | `assessments methodology`, `assessments report <id>`, `assessments explain <id> <requirement-id>` | Report blockers, pending objectives and review reasons. A null score is incomplete. Keep an unsupplied SSP unknown. |
| What needs remediation? | `remediation review <id>`, `remediation get <id>`, `workspace history` | Separate internal findings from proposed POA&M entries. Check exclusions and missing plans before recommending actions. |

## Review changed evidence

1. Run `check` before relying on saved results. On failure, identify the changed or missing source and stop using the affected conclusion. Preserve the old snapshot.
2. For a file-based observation, capture each reviewed source with `artifacts capture <evidence-id>`. Record its exact `artifact_id` in the observation's `artifact_ids` array. Keep any validator `run_id`. Review `linked: false` rows individually. Never infer a link from a filename or automatically select the latest capture.
3. For automated checks, inspect `validators list` and `schema evidence-requirement`. Run `validators run <request-id>` and inspect the JSON result, reasons and observations even on exit code zero. A rule can fail or be inconclusive. A passing rule alone cannot establish MET.
4. Revisit flagged objectives against the actual population. Preserve contradictions and unresolved evidence. Omit undecided objectives. Never invent a reviewer, applicability decision or evidence. Preview a complete draft through `assessments preview` on stdin. After an authorized save, repeat `check`, `assessments impact <id>` and `assessments report <id>` for the same assessment. Estimates are for readiness only.

## Run commands safely

Read the current record first. Supply YAML or JSON on standard input. Preview the change, inspect the result, then repeat the intended write without `--dry-run`. Read it back and run `poamslayer check`.

| Command | What changes |
| --- | --- |
| `set '<objective-id>'` | Merges an implementation patch. Supplied arrays replace the entire list. Changing applicability clears fields from the previous decision. |
| `components put`, `evidence put`, `poams put` | Inserts or replaces a complete record by component ID, evidence ID or requirement ID respectively. Omitted optional fields are lost on replacement. |
| `topology put` | Replace the full topology. Preserve other stacks and update affected service and boundary revisions together. |
| `assessments put`, `remediation put` | Replace a complete draft by assessment ID. Preserve unrelated decisions, generated links and event history. |
| `workspace put` | Replaces the whole workspace. Start from `workspace get` and edit a separate copy. |

For example, preview a statement change on Acme's existing implementation while preserving component and evidence links.

```bash
poamslayer schema implementation
poamslayer --dir examples/acme-precision set '3.1.1[f]' --dry-run <<'YAML'
conformity_statement: IT plans to require an Intune compliance signal for access through Entra ID.
YAML
poamslayer --dir examples/acme-precision check
```

- Keep unresolved applicability `undetermined`. For `not_applicable`, supply `applicability_rationale`. For `applicable`, record `status` as `not_assessed`, `planned` or `implemented`. Link confirmed implementing components through `component_ids`.
- Store an evidence item once. Each objective's evidence link records its own review. A `missing` link needs `needed` and omits the evidence ID and method. A `verified` link needs an existing `evidence_id` and the actual `assessment_method` of `Examine`, `Interview` or `Test`. Attachments must exist inside the workspace.
- Keep one POA&M per requirement at most. Inspect `schema poam` before writing and use objective IDs from that requirement.

For a recurring failure, use a new finding ID. Retain earlier findings and verify the retest before closing the new occurrence with fresh evidence and the correct occurrence ID. A closed internal finding does not establish formal closeout.

## Read output and export

- Commands normally return JSON on stdout. Add `--pretty` for readability. Errors go to stderr and failures exit nonzero.
- `check` validates records, references and files. A successful check establishes neither compliance nor an SPRS score.
- `export json` and `export yaml` write the full workspace to stdout. Copy attachments separately. `export markdown` and `export csv` summarize implementations. Redirect to a separate file. Redirecting into `workspace.yaml` can erase it before the CLI reads it.
