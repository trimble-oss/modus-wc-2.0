# modus-wc-logo

Status: **READY**

## Sources
- PR: https://github.com/jewel-shajan/modus-wc-playwright-spike/pull/11 docs: add Playwright automation architecture document and review
- Issue: n/a
- Master sheet: not loaded (set MASTER_SHEET_CSV or export to .agent/master-sheet.csv)

## Graph scope
- Changed tag: modus-wc-logo
- reverseImpact parents: modus-wc-app-menu, modus-wc-navbar
- compose/slot/hosts children: none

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
| LOGO-A11Y-1 | keep | yes | existing:a11y.spec.ts | should pass axe on full wordmark in modus-modern-light |
| LOGO-A11Y-2 | keep | yes | existing:a11y.spec.ts | should pass axe on emblem variant in modus-modern-light |
| LOGO-A11Y-3 | keep | yes | existing:a11y.spec.ts | should pass axe on full wordmark in modus-modern-dark |
| LOGO-A11Y-4 | keep | yes | existing:a11y.spec.ts | should pass axe on emblem variant in modus-modern-dark |
| LOGO-A11Y-5 | keep | yes | existing:a11y.spec.ts | should match ARIA snapshot for img role |
| LOGO-CSS-1 | keep | yes | existing:css.spec.ts | should resolve logo fill tokens on host for modus-modern-light |
| LOGO-CSS-2 | keep | yes | existing:css.spec.ts | should resolve logo fill tokens on host for modus-modern-dark |
| LOGO-CSS-3 | keep | yes | existing:css.spec.ts | should resolve logo fill tokens on host for modus-classic-light |
| LOGO-CSS-4 | keep | yes | existing:css.spec.ts | should resolve logo fill tokens on host for modus-classic-dark |
| LOGO-CSS-5 | keep | yes | existing:css.spec.ts | should resolve logo fill tokens on host for connect-light |
| LOGO-CSS-6 | keep | yes | existing:css.spec.ts | should resolve logo fill tokens on host for connect-dark |
| LOGO-PERFORMANCE-1 | keep | yes | existing:performance.spec.ts | should show the default story within the ready budget |
| LOGO-PERFORMANCE-2 | keep | yes | existing:performance.spec.ts | should apply a name change within the update budget |
| LOGO-PERFORMANCE-3 | keep | yes | existing:performance.spec.ts | should apply an emblem change within the update budget |
| LOGO-PROPS-1 | keep | yes | existing:props.spec.ts | should render the full wordmark for name trimble |
| LOGO-PROPS-2 | keep | yes | existing:props.spec.ts | should switch to emblem class when emblem is true |
| LOGO-PROPS-3 | keep | yes | existing:props.spec.ts | should use alt prop for the accessible name when provided |
| LOGO-PROPS-4 | keep | yes | existing:props.spec.ts | should default the accessible name from name when alt omitted |
| LOGO-PROPS-5 | keep | yes | existing:props.spec.ts | should assert emblem viewBox 0 0 32 32 not wordmark |
| LOGO-PROPS-6 | keep | yes | existing:props.spec.ts | should assert wordmark viewBox 0 0 106 32 on combined logo |
| LOGO-PROPS-7 | keep | yes | existing:props.spec.ts | should load the connect emblem svg and not the wordmark |
| LOGO-PROPS-8 | keep | yes | existing:props.spec.ts | should render developer_console self-contained wordmark without combined split |
| LOGO-SHADOW-DOM-1 | keep | yes | existing:shadow-dom.spec.ts | should render modus-wc-logo inside logo-shadow-host |
| LOGO-SHADOW-DOM-2 | keep | yes | existing:shadow-dom.spec.ts | should propagate data-theme into shadow wrapper |
| LOGO-SHOW-CODE-1 | keep | yes | existing:show-code.spec.ts | should render docs snippet containing modus-wc-logo |
| LOGO-STORIES-1 | keep | yes | existing:stories.spec.ts | should render default canvas with role img |
| LOGO-STORIES-2 | keep | yes | existing:stories.spec.ts | should apply custom size classes on CustomSizeWithClass |
| LOGO-STORIES-3 | keep | yes | existing:stories.spec.ts | should render ShadowDomParent with logo-shadow-host |
| LOGO-STORIES-4 | keep | yes | existing:stories.spec.ts | should load autodocs describing Trimble logos |

## Agent gates
- Set `Status: **READY**` after QA edits scenarios.
- Run `npm run agent:apply` to add stubs / apply removals from `remove` rows.
- Implement `add` rows as real tests. `.github/prompts/qa-playwright-sync.md` describes the conventions.
