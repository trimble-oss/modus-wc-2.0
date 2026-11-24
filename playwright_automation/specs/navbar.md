# modus-wc-navbar

Status: **READY**

## Sources
- PR: https://github.com/jewel-shajan/modus-wc-playwright-spike/pull/11 docs: add Playwright automation architecture document and review
- Issue: n/a
- Master sheet: not loaded (set MASTER_SHEET_CSV or export to .agent/master-sheet.csv)

## Graph scope
- Changed tag: modus-wc-navbar
- reverseImpact parents: none
- compose/slot/hosts children: modus-wc-avatar, modus-wc-button, modus-wc-card, modus-wc-logo, modus-wc-menu, modus-wc-menu-item, modus-wc-text-input, modus-wc-toolbar

## PR context
```
### :page_facing_up: Summary of Changes

Adds two documents under `playwright_automation/`:

- `ARCHITECTURE.md`: architecture document for peer review. Covers folder structure, end-to-end execution workflow (local, PR CI, nightly, "ready for QA" flow), test coverage scope, and current limitations. Each statement comes from the code or from a command run against it; unverified items are labelled.
- `ARCHITECTURE-REVIEW.md`: review findings (6 high, 12 medium, low-severity items) with evidence and code-level refinements, plus a phased work order.

No source, test, config or workflow files are changed.

### :thought_balloon: Type of Change

- [ ] Bug fix (fixes an issue)
- [ ] New feature (adds functionality)
- [ ] Configuration change (modifies scaling or properties of existing infrastructure & services)
- [x] Documentation change
- [ ] Other

### :clipboard: Test Plan

Documentation only, so nothing ships to production.

- Facts were checked against HEAD `7c82097`: a local baseline run (60 tests passed on chromium, serial), a 4-worker run, `tsc --noEmit`, and the latest `playwright.yml` PR run.
- The code snippets in `ARCHITECTURE-REVIEW.md` are proposals and have **not** been run against the repo.
- Reviewers: please check the "Current limitations" table in `ARCHITECTURE.md` and the open questions at the end of `ARCHITECTURE-REVIEW.md`.

### :white_check_mark: Self Code Review Checklist

PR authors and reviewers, please verify that all of these items have been completed.

- [ ] My code is clean and readable
- [ ] I followed standard conventions
- [ ] Component code is WCAG 2.2 compliant (if applicable)
- [ ] I have made theme files changes (if applicable)
- [x] I have made documentation changes (if applicable)
- [ ] I have made Storybook changes including usage documentation (if applicable)
- [ ] I have tested the component thoroughly in Storybook including RTL rendering (if applicable)

(Code, theme, Storybook and RTL items are not applicable: no component or code changes.)

### :link: Work Item

No linked issue.

```

## Issue context
```

```

## Scenarios
| id | action | automate | source | title |
| --- | --- | --- | --- | --- |
| navbar-a11y | keep | yes | existing:a11y.spec.ts | should pass axe on the default render in modus-modern-light |
| navbar-a11y | keep | yes | existing:a11y.spec.ts | should pass axe on the default render in modus-modern-dark |
| navbar-props | keep | yes | existing:props.spec.ts | should apply logoName and condensed to the embedded logo |
| navbar-stories | keep | yes | existing:stories.spec.ts | should cover default stories for navbar |

## Agent gates
- Set `Status: **READY**` after QA edits scenarios.
- Run `npm run agent:apply` to add stubs / apply removals from `remove` rows.
- Implement `add` rows as real tests. `.github/prompts/qa-playwright-sync.md` describes the conventions.
