# modus-wc-switch

Status: **READY**

## Sources
- PR: https://github.com/jewel-shajan/modus-wc-playwright-spike/pull/11 docs: add Playwright automation architecture document and review
- Issue: n/a
- Master sheet: not loaded (set MASTER_SHEET_CSV or export to .agent/master-sheet.csv)

## Graph scope
- Changed tag: modus-wc-switch
- reverseImpact parents: none
- compose/slot/hosts children: modus-wc-input-label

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
| SWITCH-A11Y-1 | keep | yes | existing:a11y.spec.ts | should pass axe on default enabled state in modus-modern-light |
| SWITCH-A11Y-2 | keep | yes | existing:a11y.spec.ts | should pass axe when disabled in modus-modern-light |
| SWITCH-A11Y-3 | keep | yes | existing:a11y.spec.ts | should pass axe on default enabled state in modus-modern-dark |
| SWITCH-A11Y-4 | keep | yes | existing:a11y.spec.ts | should pass axe when disabled in modus-modern-dark |
| SWITCH-A11Y-5 | keep | yes | existing:a11y.spec.ts | should match ARIA snapshot for switch role |
| SWITCH-A11Y-6 | keep | yes | existing:a11y.spec.ts | should toggle via Space and emit inputChange with the new checked state |
| SWITCH-A11Y-7 | keep | yes | existing:a11y.spec.ts | should show focus-visible outline after Tab |
| SWITCH-A11Y-8 | keep | yes | existing:a11y.spec.ts | should disable the switch and reduce opacity when disabled |
| SWITCH-CSS-1 | keep | yes | existing:css.spec.ts | should resolve --rounded-badge on host and apply to toggle for modus-modern-light |
| SWITCH-CSS-2 | keep | yes | existing:css.spec.ts | should resolve --rounded-badge on host and apply to toggle for modus-modern-dark |
| SWITCH-CSS-3 | keep | yes | existing:css.spec.ts | should resolve --rounded-badge on host and apply to toggle for modus-classic-light |
| SWITCH-CSS-4 | keep | yes | existing:css.spec.ts | should resolve --rounded-badge on host and apply to toggle for modus-classic-dark |
| SWITCH-CSS-5 | keep | yes | existing:css.spec.ts | should resolve --rounded-badge on host and apply to toggle for connect-light |
| SWITCH-CSS-6 | keep | yes | existing:css.spec.ts | should resolve --rounded-badge on host and apply to toggle for connect-dark |
| SWITCH-CSS-7 | keep | yes | existing:css.spec.ts | should not read --rounded-badge from document root |
| SWITCH-PERFORMANCE-1 | keep | yes | existing:performance.spec.ts | should show the default story within the ready budget |
| SWITCH-PERFORMANCE-2 | keep | yes | existing:performance.spec.ts | should apply a value change within the update budget |
| SWITCH-PROPS-1 | keep | yes | existing:props.spec.ts | should reflect size prop on the toggle |
| SWITCH-PROPS-2 | keep | yes | existing:props.spec.ts | should associate label for attribute with input id |
| SWITCH-PROPS-3 | keep | yes | existing:props.spec.ts | should reflect checked, unchecked and indeterminate state |
| SWITCH-PROPS-4 | keep | yes | existing:props.spec.ts | should emit inputChange with the new checked state on click |
| SWITCH-PROPS-5 | keep | yes | existing:props.spec.ts | should not emit inputChange when disabled |
| SWITCH-PROPS-6 | keep | yes | existing:props.spec.ts | should emit inputFocus and inputBlur on keyboard focus cycle |
| SWITCH-SHADOW-DOM-1 | keep | yes | existing:shadow-dom.spec.ts | should mount modus-wc-switch inside open shadow root |
| SWITCH-SHADOW-DOM-2 | keep | yes | existing:shadow-dom.spec.ts | should sync data-theme onto shadow wrapper |
| SWITCH-SHADOW-DOM-3 | keep | yes | existing:shadow-dom.spec.ts | should toggle the switch by keyboard inside shadow boundary |
| SWITCH-SHADOW-DOM-4 | keep | yes | existing:shadow-dom.spec.ts | should render a visible toggle inside the shadow root |
| SWITCH-SHOW-CODE-1 | keep | yes | existing:show-code.spec.ts | should render story snippet with modus-wc-switch in docs |
| SWITCH-STORIES-1 | keep | yes | existing:stories.spec.ts | should render default canvas story with host and switch input |
| SWITCH-STORIES-2 | keep | yes | existing:stories.spec.ts | should render ShadowDomParent story with nested shadow host |
| SWITCH-STORIES-3 | keep | yes | existing:stories.spec.ts | should load autodocs for Switch component |

## Agent gates
- Set `Status: **READY**` after QA edits scenarios.
- Run `npm run agent:apply` to add stubs / apply removals from `remove` rows.
- Implement `add` rows as real tests. `.github/prompts/qa-playwright-sync.md` describes the conventions.
