---
name: cui-marking-check
description: Review banners, designation indicators, dissemination controls, portion markings, and DoD distribution statements after a CUI determination. Use when checking a drawing, document, attachment, or other item for marking defects.
---

# CUI marking check

Run this review only after [is-this-cui](../is-this-cui/SKILL.md) has recorded the item's status and, for CUI, the applicable Registry category. If either is pending, return the item for determination and follow its recorded interim handling. A missing or incorrect marking leaves CUI status intact. Marking non-CUI as CUI is misuse under 32 CFR § 2002.4(ee).

## Inputs

- Recorded determination, Registry entry, item identifier and revision, and original received copy.
- Applicable agency or contract marking instructions, controlling office, and any authorized dissemination restrictions.
- For DoD technical information, the assigned distribution statement and any export classification or warning provided by the controlling office.

## Compare the required markings

| Check | What to verify |
| --- | --- |
| Banner | For unclassified CUI, check placement and consistency. DoDI 5200.48 calls for a CUI banner and footer. Use `CUI` for Basic when no category code is required or chosen, `CUI//<CATEGORY>` when Basic category marking is authorized and used, and `CUI//SP-<CATEGORY>` where the Registry prescribes a Specified marking. Verify the exact Registry abbreviation, ordering and separators for combined categories. |
| Limited Dissemination Controls (LDCs) | Check that the issuing authority authorized each code and that the banner and block agree where required. Verify codes such as `NOFORN` and `FEDCON` against the Registry and agency rules. For DoD, confirm the specific authority for using `NOFORN`. |
| Designation indicator | Verify the first page or cover. For DoD, check the Controlled by entries for the component and office, CUI Category, applicable LDC or Distribution Statement, and POC. Use the agency's placement and letterhead rules and confirm the contact points to the controlling office. |
| Portions | For unclassified items, check any agency requirement or selected optional portion markings. When used, apply the agency format consistently to controlled and uncontrolled portions, including titles and headings. For DoD unclassified documents using portion markings, check `(CUI)` and `(U)` under DoDI 5200.48. Route documents commingled with classified information through the applicable classified marking procedure. |

For a settled non-CUI determination, record any CUI label as a discrepancy and request correction through the issuing authority. Assess other handling markings under their own rules.

## Check DoD technical information

1. For Controlled Technical Information (CTI) or export-controlled DoD technical information, use DoDI 5230.24 §§ 3–4 and the controlling DoD office's assignment. Verify the applicable statement B–F, the permitted audience, the reason or category where required, the determination date, and the controlling office. For Statement F, verify the further-distribution authority and the instruction's limits on its use.
2. Check that the statement letter appears in the designation indicator in place of the LDC where required. Verify that the full statement appears beneath and separate from the block. Compare the wording with the official statement for that letter. A distribution statement alone cannot settle CUI status or establish export jurisdiction.
3. Verify that the prescribed export-control warning is present where applicable and agrees with the statement and documented export decision. Refer conflicting access, release, or jurisdiction instructions to the controlling office and [export-control-overlay](../export-control-overlay/SKILL.md).

## Correct received marking defects

1. Preserve the received copy, markings, transmittal, revision and provenance in the authorized location. Apply the recorded CUI and other applicable handling restrictions. Pause further dissemination when authorization is unclear.
2. Record each discrepancy with its page or part, expected marking and authority. Ask the originator or controlling office, through the contract or program channel, for a corrected copy or written instructions. Include only identifiers and marking details that the channel is authorized to carry.
3. Preserve the original markings pending direction. Only the authorized party should issue a correction or direct changes. Log the response and its authority, verify the corrected revision, and coordinate replacement or correction of distributed copies through approved channels.
4. If a defect may have caused unauthorized dissemination, preserve the distribution record and invoke the applicable incident and program reporting procedures.

## Output

Record the item and revision, source, determination reference, category, review date, reviewer, and handling decision. Use one row per discrepancy.

| Page or element | Observed and expected marking | Authority | Interim handling | Correction owner, due date and disposition |
| --- | --- | --- | --- | --- |

File the originator's reply and corrected-copy reference with the review record in the authorized workspace.

## Where practitioners disagree

Some teams portion mark all mixed-content documents to support precise reuse. Others use portion marking only where required or where the document is frequently excerpted. Apply the agency rule first and weigh the risk of ambiguous excerpts against the effort of keeping portions accurate.

## Seat notes

- **Consultant.** Cite the exact authority for each expected marking and put conflicts to the controlling office.
- **OSC.** Preserve the original, designate a program contact for corrections, and track copies already sent.

## Sources

- [32 CFR § 2002.20, CUI marking](https://www.ecfr.gov/current/title-32/section-2002.20)
- [32 CFR § 2002.4(ee), misuse](https://www.ecfr.gov/current/title-32/section-2002.4)
- [DoDI 5200.48, DoD CUI marking and dissemination](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/520048p.PDF) ([local mirror](../is-this-cui/reference/dod-issuances/dodi-5200-48.md))
- [DoDI 5230.24, distribution statements and export warnings](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/523024p.pdf) ([local mirror](../is-this-cui/reference/dod-issuances/dodi-5230-24.md))
- [National Archives CUI Registry](https://www.archives.gov/cui/registry/category-list) ([local category index](../is-this-cui/reference/cui-registry/README.md), [local LDC guide](../is-this-cui/reference/cui-registry/Limited-Dissemination-Controls.md))
