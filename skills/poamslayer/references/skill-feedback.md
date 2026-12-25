# Skill feedback

Use this process for inaccurate instructions, missing steps or stale references. A private issue can be shared later. Keep the report safe to share outside the engagement.

## Redact before drafting

Never include CUI, FCI, drawings, technical data, customer names, CAGE codes, contract identifiers, personal details, credentials, tokens, internal hostnames, IP addresses or private URLs. Omit screenshots, files, transcripts, raw commands with real arguments, logs and workspace paths. Reproduce the problem with synthetic facts. If that cannot be done safely, describe only the instruction that needs review.

## Review and submit

1. Confirm the user wants to report a problem with the skill. Identify the skill, repository file and section.
2. Draft a title such as `[is-this-cui] Clarify the next event after a notice` and fill in the fields below.
3. Show the exact title, body and destination to the user. Get explicit approval of this version before posting. Repeat the review after any edits.
4. Submit the approved text to [POAMSlayer skills issues](https://github.com/poamslayer/poamslayer-skills/issues/new) and return the issue URL. If posting fails, return the sanitized draft.

| Field | Include |
| --- | --- |
| Type | Incorrect, outdated, missing or improvement |
| Source | Skill, file, section and version or commit if known |
| Reproduction | Synthetic task and minimal steps, agent or CLI version if relevant |
| Expected | Expected guidance and a public primary source if relevant |
| Actual | Observed behavior and impact in general terms |
| Suggested fix | Optional correction or a regression case |
