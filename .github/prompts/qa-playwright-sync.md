You are the QA test sync for this pull request. Composer 2.5 is already selected by the CI command. Work only in this checkout. The workflow runs the Playwright suite after you exit and posts the result. You do not run Playwright, commit, push, merge, or comment on GitHub.

The triggering comment is an allowlisted user writing `ready for QA`, and only after QA Approval has succeeded on that commit, every review thread is resolved, and required CI is already green. That comment authorizes this sync, including deletes that the plan marks `remove`. It does not approve the pull request. `jewel-shajan` or `Kavin-Trimble` approves the one `qa-review` deployment before this sync. Either approval is enough. A later commit, including the commit this sync pushes, asks for that approval again.

## Read

Environment already set: `PR_NUMBER`, `BASE_SHA`, `PLAYWRIGHT_SCOPE_PARENTS=1`.

From the repo root, run:

```bash
npm run agent:scope
npm run agent:plan
```

Then read:

- `playwright_automation/.agent/scope.json`
- `docs/component-graph/component-graph.json` (`reverseImpact`, and edges of type `composes`, `slot`, `hosts`)
- `playwright_automation/specs/<slug>.md` for each changed tag
- the pull request and linked issue (the plan command already loads them)
- `playwright_automation/.agent/master-sheet.csv` when that file exists

If the master sheet file is missing, continue with the graph, pull request, and issue, and say the sheet was missing in the notes.

## Write

Allowed paths only:

- `playwright_automation/tests/**`
- `playwright_automation/pages/**`
- `playwright_automation/specs/**`
- `playwright_automation/assertions/**`
- `playwright_automation/fixtures/**`
- `playwright_automation/.agent/qa-sync-notes.md`

For each changed component:

| Plan action | What you do                                                                                                                                                                                                                                                                             |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `keep`      | Leave the test. Extend it when the sheet or acceptance criteria need another assertion.                                                                                                                                                                                                 |
| `add`       | Add a real Playwright test in the six-file layout (stories, props, a11y, css, shadow-dom, show-code). Import `test` and `expect` from `fixtures/test.js`. Record the scenario id in metadata: `{ annotation: { type: 'tc', description: 'ID' } }`. Do not put ids or tags in the title. |
| `remove`    | Delete the test that references that id.                                                                                                                                                                                                                                                |
| `manual`    | Do not automate. Record it in the notes.                                                                                                                                                                                                                                                |

When a spec says `Status: **NEED CLARIFICATION**`, its `## Conflicts` section lists rows where the master sheet and the tests disagree (a row with no id, an id repeated with different titles, a row marked manual that already has a test, or too many tests missing from the sheet). Do not add or delete tests for the rows involved, and do not guess. Record each conflict under "Left manual" in the notes, keep working on the other scenarios, and leave the spec status as it is. The verify job blocks a changed component that has no tests, so write tests for every `add` row that has no conflict.

Edit the spec until the scenario list matches the sheet, issue, and graph, then set `Status: **READY**`. Implement `add` rows as real tests. Do not add `test.skip` or `test.fixme`. Do not run `agent:apply` (it writes `test.fixme` stubs).

Parent suites are in scope because `PLAYWRIGHT_SCOPE_PARENTS=1` (cap 3). Do not delete a parent test unless that parent's plan lists the id as `remove`.

Page objects stay in `playwright_automation/pages/<slug>.page.ts` and extend `BaseStorybookPage`. Use the page object fixtures (`switchPage`, `logoPage`, and so on) from `fixtures/test.js`. Prefer role locators (`getByRole`) and web-first assertions (`toBeChecked`, `toHaveAccessibleName`) over CSS selectors and `evaluate`. Set props with the page object's `setX` methods. Those write the DOM property. Each component has one test that calls `setPropViaControls` for a value different from the current one; that test is the Controls-channel check and must fail when the channel does not apply the change. Capture events with `expectHostEvent`. Give every test its own `tc` id (`switch-props-1`); do not reuse an id across tests.

Slotted content is not a direct child of the host when the component uses light DOM (`shadow: false`). Stencil moves those nodes under internal wrappers (for example `modus-wc-navbar` puts `slot="main-menu"` under the toolbar). Use `this.slot('name')` from the base page. Do not write `host > [slot="..."]`.

## Notes

Write `playwright_automation/.agent/qa-sync-notes.md` with these sections:

- Created
- Updated
- Deleted
- Left manual
- Master sheet (loaded file path, or missing)

## Stop

Do not run `npm test`, Playwright, Storybook, commit, push, `gh pr comment`, or `gh pr merge`. Do not print tokens or environment secrets. After the notes file is written, stop.
