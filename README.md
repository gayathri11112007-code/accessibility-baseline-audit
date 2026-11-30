# Accessibility Baseline & Repository Architecture Audit

**Target:** India Post — https://www.indiapost.gov.in/  
**Prepared:** 30 November 2026

This is a setup-ready monorepo foundation for a one-day accessibility audit.

> Evidence integrity: The live Lighthouse audit and keyboard-only pass have not been run in this workspace. The five items in `docs/audit-report.md` are verification targets, not confirmed defects. Complete the marked PENDING fields and add your own screenshots before submitting as a finished audit.

## Structure
```text
client/   Frontend starter (Vite)
server/  Node.js API starter
docs/    Audit report, architecture, keyboard worksheet, screenshots
tests/   Cross-workspace test area
```

## Setup
Requires Node.js 20+.
```bash
npm install
npm run dev
```
Client: http://localhost:5173  
API health: http://localhost:5000/health

## Run Lighthouse
Open the India Post homepage in Chrome → DevTools (`Ctrl+Shift+I`) → Lighthouse → select Accessibility → Analyze page load. Save the report/screenshot under `docs/screenshots/`.

CLI alternative:
```bash
npx lighthouse https://www.indiapost.gov.in/ --only-categories=accessibility --output=html --output-path=./docs/screenshots/indiapost-lighthouse.html
```

Then complete `docs/keyboard-test.md` using Tab, Shift+Tab, Enter, Space, and arrow keys. Update the audit report with observed evidence.

## References
- Chrome accessibility testing: https://developer.chrome.com/docs/devtools/accessibility/reference
- Lighthouse scoring: https://developer.chrome.com/docs/lighthouse/accessibility/scoring/
- India Post: https://www.indiapost.gov.in/
