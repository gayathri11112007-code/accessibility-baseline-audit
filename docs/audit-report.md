# Accessibility Baseline Audit Report

## Audit details
- Target: India Post — Department of Posts, Government of India
- URL: https://www.indiapost.gov.in/
- Scope: public homepage, navigation and visible service entry points
- Prepared: 30 November 2026
- Standard: WCAG 2.1 principles

The publicly indexed homepage includes shipment tracking, mail products, savings schemes, insurance schemes, updates, documents, grievance management and a help-centre contact. This is a suitable public-service page scope.

## Five issues/risks to verify
**Important:** These are audit hypotheses, not confirmed defects. Do not claim a failure until you reproduce it and attach evidence.

| # | Check / potential issue | Evidence to capture | Priority | Remediation if confirmed |
|---|---|---|---|---|
| 1 | Links may not have sufficiently descriptive accessible names | Lighthouse link-name result; inspect accessible names | High | Use unique link text describing destination/action |
| 2 | Informative images may lack useful alternative text | Lighthouse image-alt result; inspect `alt` values | High | Add contextual alt text; use empty alt for decorative images |
| 3 | Text/background combinations may have insufficient contrast | Lighthouse contrast result; record ratio and colors | High | Meet 4.5:1 normal text and 3:1 large text |
| 4 | Keyboard focus order/visibility may be unclear | Tab-only pass; record sequence and focus appearance | High | Ensure logical order and visible focus |
| 5 | Heading hierarchy/landmarks may not clearly expose page structure | Inspect heading outline and accessibility tree | Medium | Use meaningful headings and semantic header/nav/main/footer |

## Evidence status
- Lighthouse audit: **PENDING — run in Chrome and save screenshot/report**.
- Keyboard-only navigation: **PENDING — complete `keyboard-test.md`**.
- Findings: **five verification targets; not yet confirmed**.
- Screenshots: add evidence to `docs/screenshots/` and record filenames here.

## Remediation order
1. Keyboard blockers and inaccessible names/labels.
2. Contrast and image alternatives.
3. Heading hierarchy and landmarks.
4. Re-test after fixes.

## Acceptance criteria
All interactive controls are keyboard-operable; focus is visible and logical; images have appropriate alternative text; contrast meets applicable thresholds; headings/landmarks are meaningful; each Lighthouse finding is reviewed individually.
