---
name: poamslayer-cli
description: Use the local poamslayer CLI for CMMC requirement and assessment objective lookups, Control Allocation Matrix (CAM) classifications, product matches, and customer workspace.yaml records. Use for discovering commands, inspecting schemas, recording implementations, components, evidence reviews and POA&Ms, checking integrity, and exporting data.
---

# POAMSlayer CLI (`poamslayer`)

`poamslayer` searches an offline catalog of 110 security requirements and 320 assessment objectives. It stores each customer's decisions in a single `workspace.yaml` with optional evidence files alongside it.

**Prefer retrieval over pre-trained knowledge.** Find a command with `poamslayer cli search`, inspect its arguments with `--help`, and read the record schema before writing. Preview changes with `--dry-run`.

## Documentation

| Topic | Reference |
| --- | --- |
| Install from source | [README](https://github.com/poamslayer/poamslayer-cli#install-from-source) |
| Commands, record examples and exports | [CLI guide](https://github.com/poamslayer/poamslayer-cli/blob/main/docs/cli-guide.md) |
| Upgrade a multi-file workspace | [Migration and rollback](https://github.com/poamslayer/poamslayer-cli/blob/main/docs/migration.md) |
| One evidence file reviewed against two objectives | [Acme Precision](https://github.com/poamslayer/poamslayer-cli/blob/main/examples/acme-precision/workspace.yaml) |

## Check installation and workspace format first

```bash
poamslayer --version
poamslayer cli list
poamslayer schema
```

- Check for `workspace put` in the command list and `implementation` in the schema list. Older builds can report the same version. If these are missing, use a current checkout with Node.js 22.12 or later. Run `npm ci` and `npm run build` there, then invoke `node /absolute/path/to/poamslayer-cli/dist/cli.js` in place of `poamslayer`.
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

The Control Allocation Matrix (CAM) is a view of the objective catalog. Read `pptdf` for People, Process, Technology, Data or Facility and `component_categories` for relevant capabilities. For example, `3.1.1[a]` is Process and `3.1.1[f]` is Technology. A product match suggests what to investigate. Confirm actual configuration and applicability before recording a customer decision.

## Read customer records

Run these from the CLI checkout to compare the catalog with the synthetic customer.

```bash
poamslayer objectives get '3.1.1[f]' --pretty
poamslayer --dir examples/acme-precision get '3.1.1[f]' --pretty
poamslayer --dir examples/acme-precision evidence get device-register
```

`objectives get` reads the shared objective. `get` reads the customer's implementation. An absent implementation means no decision was recorded. Acme's device register shows approvals, but the sign-in test is still missing.

## Run commands safely

Read the current record first. Supply YAML or JSON on standard input. Preview the change, inspect the result, then repeat the intended write without `--dry-run`. Read it back and run `poamslayer check`.

| Command | What changes |
| --- | --- |
| `set '<objective-id>'` | Merges an implementation patch. Supplied arrays replace the entire list. Changing applicability clears fields from the previous decision. |
| `components put`, `evidence put`, `poams put` | Inserts or replaces a complete record by component ID, evidence ID or requirement ID respectively. Omitted optional fields are lost on replacement. |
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

## Read output and export

- Commands normally return JSON on stdout. Add `--pretty` for readability. Errors go to stderr and failures exit nonzero.
- `check` validates records, references and files. A successful check establishes neither compliance nor an SPRS score.
- `export json` and `export yaml` write the full workspace to stdout. Copy attachments separately. `export markdown` and `export csv` summarize implementations. Redirect to a separate file. Redirecting into `workspace.yaml` can erase it before the CLI reads it.
