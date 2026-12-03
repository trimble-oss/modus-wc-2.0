# Spike report: local CI-equivalent run and go/no-go ([#1449](https://github.com/trimble-oss/modus-wc-2.0/issues/1449))

Parent: Technical Spike – Automation testing for components.

## 1. Verdict

**Go with limits.**

Playwright against the Storybook iframe passes for the two pilot components. Scope and plan generation run locally. The open limits are in section 7.

## 2. What was run

| Step | Command (repo root) | Result |
| --- | --- | --- |
| Scope | `npm run agent:scope` | Wrote `.agent/scope.json` from the local diff. Changed tags: badge, content-tree, logo, table. Runnable suite: `logo`. Printed no-test-folder lines for badge, content-tree, and table. This command does not run tests. |
| Plan | `npm run agent:plan` | Wrote the same four specs. Logo is `Status: **READY**` with 18 `keep` rows taken from the test titles. Badge, content-tree, and table stay `DRAFT` with the three archetype rows, because those components have no tests. |
| Suite | `npm run test:playwright` | **48 passed, 0 failed, 0 skipped, 124 s.** Chromium, 1 worker. Source: `reports/results.xml`, 10 Nov 2026. This is the full suite as it was then (Switch 25 + Logo 23), not the scoped run. This is the pre-remediation baseline. See the update below for the current run. |
| Audit | `npm run agent:audit -- modus-wc-logo` | **Exit 0.** 18 source titles, 0 missing, 0 orphans. Re-run after the plan change below. |

`PR_NUMBER` was unset, so scope used `git diff` and every plan says `PR: n/a` and `Issue: n/a`. No `master-sheet.csv` was present, so every plan says `Master sheet: not loaded`. `npm run agent:qa` runs scope, then plan, then the scoped Playwright command. It does not write tests. Test writing is the Cursor CLI step in `.github/workflows/qa-playwright-cursor.yml`.

**Update, 20 Nov 2026 (after the remediation in `ARCHITECTURE-REVIEW.md`).** Storybook on the local dev server and again on a static build served by the pinned `http-server`. Chromium, one worker.

| Check | Result |
| --- | --- |
| `npm run typecheck` | Clean. It had 6 errors before. |
| `npx playwright test --list` | 68 tests per browser, 204 across the three projects. It finishes in about 3 s and starts no server. |
| `npx playwright test --project=chromium` | **68 passed, 0 failed, 1.3 min, exit 0.** One of the 68 is the intentional `test.fail` (Switch toggle is 0 by 0 pixels inside the shadow root). It is reported as passed because it fails as expected. |
| Static Storybook build | Same suite, same result. This is the path CI now uses. |
| Flake check | The Navbar axe test failed about 1 run in 6 with `target-size`. The cause was a remote avatar image still downloading, which left the button at 12 by 19 pixels. After the fix, 120 of 120 passed over 30 repeats with zero retries. |
| `npm run agent:audit` | Exit 0 for switch, logo, navbar, and table. Zero missing, zero orphans. |

Two things were found while doing this and are not fixed here, because they are in the component or story and not in the test package: the Switch toggle renders at 0 by 0 pixels in the `ShadowDomParent` story, and the Navbar default story renders its user avatar at 500 by 500 pixels. Axe passes in both states. The old `el.click()` through `evaluate` is why the first one went unnoticed.

The repo-root `npm run lint` does not cover this package, because the root eslint and prettier configs ignore `playwright_automation`. The package has no lint script. Types are the gate here.

## 3. Folder and file structure

Generated output (`reports/`, `test-results/`, `allure-results/`, `node_modules/`) is omitted.

```text
modus-wc-2.0/
├── package.json                         Proxies: test:playwright, test:playwright:scoped,
│                                        test:playwright:browsers, agent:scope|plan|audit|apply|qa
├── docs/component-graph/
│   └── component-graph.json             Edges (composes, slot, hosts) and reverseImpact parents
├── .github/
│   ├── workflows/
│   │   ├── playwright.yml               Runs tests. PR = Chromium. Nightly 02:30 UTC and manual = 3 browsers
│   │   └── qa-playwright-cursor.yml     "ready for QA" → Cursor CLI writes tests → scoped run → comment + status
│   └── prompts/
│       └── qa-playwright-sync.md        Prompt the CLI follows. CI reads it from the default branch
└── playwright_automation/
    ├── package.json                     Scripts. Dev deps: @playwright/test, @axe-core/playwright, tsx, typescript
    ├── playwright.config.ts             See section 4
    ├── tsconfig.json                    Compiles the scripts and tests
    ├── README.md                        Commands, cost table, limits
    ├── .agent/
    │   ├── scope.json                   Written by agent:scope
    │   └── master-sheet.csv             Optional sheet export. Absent in this run
    ├── scripts/
    │   ├── resolve-scope.ts             agent:scope
    │   ├── build-plan.ts                agent:plan
    │   ├── coverage-audit.ts            agent:audit
    │   ├── apply-plan.ts                agent:apply
    │   ├── run-scoped.ts                test:scoped
    │   ├── agent-qa.ts                  scope, then plan, then scoped run
    │   ├── report-ci.mjs                Builds the QA pull-request comment
    │   └── lib/
    │       ├── paths.ts                 Root, tests, specs, .agent paths. tag ↔ slug
    │       ├── component-graph.ts       Load graph. Diff path → tag. Resolve run set
    │       ├── git-context.ts           Changed files, gh pr view, linked issue body
    │       ├── master-sheet.ts          CSV parse. Match rows to a component
    │       ├── spec-index.ts            Ask `playwright test --list` for titles, tags, annotations, skips
    │       ├── remove-tests.ts          Remove tests by scenario id using the TypeScript parser
    │       └── playwright-cli.ts        Path to the Playwright CLI, run without a shell
    ├── specs/
    │   ├── README.md                    DRAFT, READY, NEED CLARIFICATION
    │   └── switch.md, logo.md, navbar.md, table.md
    ├── global-setup.ts                  Fail fast when a story id is not in Storybook's index
    ├── fixtures/
    │   ├── test.ts                      Page object fixtures, error guard, image stand-in
    │   ├── storybook.ts                 iframe URL, story-ready wait, Controls-channel prop setter
    │   ├── themes.ts                    6 theme ids and the globals query
    │   ├── a11y.ts                      Axe on WCAG 2.0, 2.1, and 2.2 A and AA
    │   └── showCodeFixture.ts           Docs view, "Show code", snippet text
    ├── assertions/
    │   ├── css-token.ts                 Read a CSS variable. Compare computed style to the host token
    │   ├── events.ts                    Arm a listener, act, then return the event or time out
    │   ├── performance.ts               Story-ready budget (8s) and prop-update budget (1s)
    │   └── svg-geometry.ts              viewBox checks. Trimble and Connect constants
    ├── pages/
    │   ├── base.page.ts                 gotoStory, setProp, host and slot locators
    │   ├── switch.page.ts               Story ids. size, value, disabled, indeterminate, label/id, focus
    │   ├── logo.page.ts                 Story ids. name, emblem, alt, role
    │   ├── navbar.page.ts               Story ids. logo name, condensed, embedded logo, main-menu slot
    │   └── table.page.ts                Story ids. hover, density, header cells, body rows
    └── tests/components/
        ├── switch/                      7 spec files
        ├── logo/                        7 spec files
        ├── navbar/                      3 spec files (stories, props, a11y)
        └── table/                       3 spec files (stories, props, a11y)
```

## 4. What each file does

### `playwright.config.ts`

- `baseURL`: `STORYBOOK_URL`, otherwise `http://127.0.0.1:6006`.
- `globalSetup`: `global-setup.ts` checks every page object story id against Storybook's `index.json`. There is no `grep`, so every test runs. `fullyParallel: true`. CI uses 4 workers. See `ARCHITECTURE.md` §6.1 for the current project list, including `chromium-perf`.
- `retries`: 1 when `CI` is set, otherwise 0. `forbidOnly` in CI.
- Reporters: list, HTML in `reports/`, JUnit at `reports/results.xml`.
- Trace and video on failure. Screenshot on failure. Viewport 1280×720.
- Web server: in CI, `npx --yes http-server@14.1.1 storybook-static -p <port> -s` from the repo root, which serves the static build that the workflow made with `npx storybook build`. Locally, `npm run storybook:start`. Skipped when `PLAYWRIGHT_SKIP_WEBSERVER=1` or `STORYBOOK_URL` is set. Timeout 480s. Reuses a running server outside CI.
- Projects: chromium, firefox, webkit.

### Scripts

| File | Reads | Does |
| --- | --- | --- |
| `resolve-scope.ts` | With `PR_NUMBER`: `gh pr diff --name-only`. Otherwise `git diff` against `BASE_SHA` (default `origin/main`), plus unstaged and staged files. Plus the graph | Writes `.agent/scope.json`. A path under `src/components/modus-wc-*/` becomes a tag. `compose` / `slot` / `hosts` children are stored in `composeChildTags` and are not added to the run. Parents are added only when `PLAYWRIGHT_SCOPE_PARENTS=1`, capped by `PLAYWRIGHT_PARENT_CAP` (default 3). `runnableSlugs` keeps tags that already have `tests/components/<slug>/`. Tags in the run set with no folder are printed and stored as `missingTestFolders`. `fallbackAll` is true when no component path changed |
| `build-plan.ts` | `scope.json`. With `PR_NUMBER` (digits only): `gh pr view` and the first `Closes` / `Fixes` / `Resolves` issue. A bare `#n` no longer counts, and the PR's own number is skipped. CSV at `MASTER_SHEET_CSV` or `.agent/master-sheet.csv` | One `specs/<slug>.md` per **changed** tag. Sheet rows win, and a sheet row matches a component by exact name only. With no sheet, existing tests become `keep` rows, keyed by their `tc` annotation. A skipped stub becomes an `add` row. The three archetype rows (`STORIES`, `PROPS`, `A11Y`) are written only when the component has no tests and no sheet. A sheet cell of no/manual/skip is action `manual`. An obsolete sheet row, or a test id the sheet no longer lists, is action `remove`. Conflicting rows set status `NEED CLARIFICATION`. The rules are in `ARCHITECTURE.md` §6.6. `npm run test:unit` covers them. |
| `coverage-audit.ts` | `specs/<slug>.md` and the tests Playwright lists | Prints plan rows with no matching test, and tests with no matching plan row. A test matches by `tc` annotation (case-insensitive) or exact title. A skipped test does not count as implemented. Exits 1 when an automated `add` or `keep` row is missing. Rows with action `manual` or automate `no` are not required. Orphans alone do not change the exit code |
| `apply-plan.ts` | A plan whose status is `READY` | Dry run unless `--write`. Parses each spec with the TypeScript compiler and removes a test when the `remove` id appears in its title or options, never in its body. A `test.describe` left empty is removed too. Writes `test.fixme` stubs, each with a `tc` annotation, in `plan-stubs.spec.ts` for every automated `add` row |
| `run-scoped.ts` | `.agent/scope.json` | `playwright test --project=$PLAYWRIGHT_PROJECT` (default chromium), unless the command line already has `--project`. With runnable slugs and `fallbackAll` false, it passes those folders. Otherwise it runs the full suite. It runs the Playwright CLI directly, with no shell |
| `agent-qa.ts` | — | `resolve-scope.ts`, then `build-plan.ts`, then `run-scoped.ts`. Stops at the first non-zero exit |
| `report-ci.mjs` | JUnit XML, scope, notes, skip list, block text, changed files, agent log | Markdown for the `## QA Playwright PASSED` or `## QA Playwright FAILED` comment. CI runs the copy on the default branch |

`spec-index.ts` runs `playwright test --list --reporter=json` once and reads the result, so a template title such as `` test(`... ${theme} ...`) `` is listed once per theme, the same as at run time. It reads real titles, tags, annotations, and skip state. `--list` does not start the web server or run `global-setup.ts`. The old version scraped `test('...')` with a regular expression and counted a template as one title.

### Tests

Behavior specs, six files per component, plus `performance.spec.ts`. Titles carry no tag or id. Scenario ids live in `{ annotation: { type: 'tc', description } }`. Performance is described in the next section.

The two tables below list the Switch and Logo tests as of the 10 Nov 2026 run. Since then, the specs were rewritten with role locators and web-first assertions, `syncX` became `setX`, and Switch gained a keyboard test and a `test.fail` test in `shadow-dom.spec.ts`. The current counts are in the update at the end of section 2. Navbar and Table have one stories test, one props test, and an axe test on each Modern theme.

**Switch — 25 executed on 10 Nov**

| File | Tests |
| --- | --- |
| `stories.spec.ts` (3) | Default canvas and switch input. ShadowDomParent. Autodocs |
| `props.spec.ts` (5) | `size` sync. Label `for` matches input id. `aria-checked` true, false, mixed. `inputChange` on click. `inputFocus` and `inputBlur` |
| `a11y.spec.ts` (6) | Axe enabled. Axe disabled. ARIA snapshot. Space toggles and emits `inputChange`. Focus outline after Tab. Disabled opacity and `aria-disabled` |
| `css.spec.ts` (7) | `--rounded-badge` from the host, once per theme (6), plus one test that it is not read from the document root |
| `shadow-dom.spec.ts` (3) | Mounts in an open shadow root. `data-theme` on the wrapper. Click inside the shadow boundary |
| `show-code.spec.ts` (1) | Docs snippet contains `modus-wc-switch`. The first docs preview matches the canvas story on role, class, checked state, and size (2px) |

**Logo — 23 executed on 10 Nov (CSS is 1 template × 6 themes)**

| File | Tests |
| --- | --- |
| `stories.spec.ts` (4) | Default canvas, role `img`. Custom size classes. ShadowDomParent. Autodocs |
| `props.spec.ts` (7) | `name` sync. Emblem class. `alt` as aria-label. Default aria-label from `name`. Emblem viewBox `0 0 32 32`. Wordmark viewBox `0 0 106 32`. Connect emblem SVG |
| `a11y.spec.ts` (3) | Axe on the wordmark. Axe on the emblem. ARIA snapshot for role `img` |
| `css.spec.ts` (6) | Accent fill equals the primary token, once per theme |
| `shadow-dom.spec.ts` (2) | Renders inside `logo-shadow-host`. `data-theme` on the wrapper |
| `show-code.spec.ts` (1) | Docs snippet contains `modus-wc-logo`. The first docs preview matches the canvas story on role, class, aria-label, viewBox, and size (2px) |

Themes, from `fixtures/themes.ts`: `modus-modern-light`, `modus-modern-dark`, `modus-classic-light`, `modus-classic-dark`, `connect-light`, `connect-dark`.

## 5. Performance

Source: `playwright_automation/assertions/performance.ts`, `tests/components/logo/performance.spec.ts`, `tests/components/switch/performance.spec.ts`.

Local Chromium run on 10 Nov 2026, Storybook already on port 6006: **5 passed, 0 failed, 6.2 s.** Numbers below are the `performance` properties in `playwright_automation/reports/results.xml` from that run.

### What is timed

Both clocks use `performance.now()` in the Playwright process.

| Check | Start | Stop | Pass condition |
| --- | --- | --- | --- |
| Story ready | Before `gotoStory` | After `waitForStoryReady`: the story is mounted, the element is defined, and the host and every nested Stencil component have rendered, light-DOM images have loaded, and fonts are settled | Rounded milliseconds ≤ story budget |
| Property update | Before the property is written on the host | After two animation frames, so the browser has had a chance to apply the update | Rounded milliseconds ≤ update budget |

`measureAndReportUpdate` takes the update measurement. It is not a browser-only paint time: it includes the property write and the two-frame wait. It records the number as a `Performance` annotation and a `performance.json` attachment, and then checks the budget. The test then asserts the rendered value with a web-first assertion, so the proof of the render is a separate step and does not add to the number.

The story-ready number now includes the nested-component and image waits, so it reads higher than the 10 Nov values below, which stopped at the host.

The property is set with `page.evaluate` on the host. The assertion after the measurement proves the render:

| Component | Write | Rendered proof |
| --- | --- | --- |
| Logo | `name` `trimble` → `connect` | `aria-label` matches `/connect/i` |
| Logo | `emblem` `false` → `true` | class contains `logo-emblem` |
| Switch | `value` `true` → `false` | input is unchecked. A `false` boolean removes `aria-checked`, so the test does not look for the string `"false"` |

Stories timed today: Logo Default and Switch Default. These canvas stories are not in the performance file: Logo `CustomSizeWithClass`, Logo `ShadowDomParent`, Switch `ShadowDomParent`. Docs pages and the Switch `Migration` story are not timed. A docs page spends its time in the Storybook docs layout.

### How the budgets were set

One warm local run. They are fixed limits, not a percentage of the last result.

| Budget | Default | Env override | Why this number |
| --- | --- | --- | --- |
| Story ready | 8 000 ms | `PLAYWRIGHT_STORY_BUDGET_MS` | The clock includes opening the Storybook iframe. Warm runs were 364 ms and 386 ms. A first compile of a story can take several seconds. 8 s fails a hang before the 30 s Playwright test timeout |
| Property update | 1 000 ms | `PLAYWRIGHT_UPDATE_BUDGET_MS` | The first limit was 500 ms. The emblem swap measured 523 ms and failed. 1 000 ms is above that swap and still fails a stalled update |

### Measured on that run

| Test | Measured | Budget | Result |
| --- | --- | --- | --- |
| Logo story ready | 364 ms | 8 000 ms | pass |
| Logo name update | 441 ms | 1 000 ms | pass |
| Logo emblem update | 495 ms | 1 000 ms | pass |
| Switch story ready | 386 ms | 8 000 ms | pass |
| Switch value update | 481 ms | 1 000 ms | pass |

A later run that is slower than these values still passes until it crosses the budget. A Logo story ready time of 700 ms passes. A time of 8 001 ms fails.

### Where the numbers go

`notePerformance` adds a Playwright annotation `{ type: 'Performance', description: '<label>: <ms>ms' }`.

| Output | What it holds |
| --- | --- |
| `playwright_automation/reports/results.xml` | `<property name="performance" value="logo story ready: 364ms">` on each test case |
| `playwright_automation/reports/index.html` | The same annotation on the test |

The next Playwright run replaces both files. The repo does not keep a baseline. The GitHub workflow uploads the report as an artifact and keeps it for 7 days. It does not read the previous artifact, so there is no comparison with the previous run.

### How it is run

The config has no tag filter, so these tests run with the rest of the suite.

- `npm run test:playwright` runs Logo and Switch performance tests.
- `npm run agent:qa` runs only the components in scope that have a test folder. On the current diff that is Logo, so the Switch performance tests stay out of that command.
- To run the five performance tests alone, from `playwright_automation`, with Storybook already up:

```powershell
$env:PLAYWRIGHT_SKIP_WEBSERVER = '1'
npx playwright test tests/components/logo/performance.spec.ts tests/components/switch/performance.spec.ts --project=chromium
```

## 6. How it executes

### Local

```text
git diff  (or gh pr diff when PR_NUMBER is set)
        │
        ▼
npm run agent:scope     reads component-graph.json
        │               writes .agent/scope.json
        ▼
npm run agent:plan      writes specs/<slug>.md as DRAFT
        │
        ▼
edit the plan to READY and implement `add` rows     (person or Cursor skill)
        │
        ▼
npm run agent:audit -- modus-wc-<slug>
        │
        ▼
npm run test:playwright:scoped     Storybook on :6006, then the runnable folders
        │
        ▼
reports/  and  test-results/
```

`npm run agent:qa` is the first, second, and fourth commands in one process. `npm run test:playwright` ignores scope and runs every test on Chromium. That is the command behind the full-suite results.

On a pull request, `playwright.yml` calls `agent:scope` with `PLAYWRIGHT_SCOPE_PARENTS=1`. The QA workflow does the same. Compose children are stored and are not added to the run.

### `.github/workflows/playwright.yml` — runs tests, writes none

1. Pull request to `main`: Chromium. Nightly `30 2 * * *` and a manual run: Chromium, Firefox, WebKit. Each browser is its own job. `fail-fast` is false. Timeout 30 minutes.
2. `npm ci`, `npm ci --prefix playwright_automation`, `npm run typecheck` in the Playwright package, `npm run build:ci`, `npx storybook build`, `playwright install --with-deps <browser>`.
3. On a pull request: `agent:scope`, then `test:scoped` for that browser. Otherwise the full project suite.
4. Uploads `playwright-report-<browser>` (reports and test-results). Kept 7 days.

A failed Chromium pull-request run starts `.github/workflows/playwright-heal.yml`. It updates a test only when the pull request made the old assertion wrong, reruns it, and opens a review pull request. It does not change the pull request branch. A correct assertion stays red and the heal status is a failure. See `ARCHITECTURE.md` §6.7.

### `.github/workflows/qa-playwright-cursor.yml` — writes tests, then runs them

1. **Trigger.** A pull-request comment that matches `ready for QA` (any casing). One run per pull request; a new run cancels the previous one.
2. **Gate.**
   - `qa-approval` has already succeeded on that commit, and every review thread is resolved.
   - Commenter is in `QA_REQUEST_LOGINS`, or in `QA_GITHUB_LOGINS` when that list is unset.
   - Head repository is this repo, and the branch name has no `..`, space, or leading `-`.
   - Secret `CURSOR_API_KEY` is set.
   - A commenter outside the list ends the job with no comment and no status.
   - An empty allowlist, an empty API key, a fork, or an unreadable pull request posts `## QA Playwright FAILED` and a failure status `qa-playwright`.
3. **Sync job** (timeout 40 minutes), only when the gate sets `proceed`.
   - `npm ci --prefix playwright_automation`. If secret `MASTER_SHEET_CSV` is set, writes it to `.agent/master-sheet.csv`.
   - Installs Cursor CLI. Its permission file allows writes under `playwright_automation/tests`, `pages`, `specs`, `assertions`, `fixtures`, and `.agent`. It denies push, commit, `gh pr` merge/comment/review/close, `rm`, and writes to `.github/`, `src/`, and the root package files.
   - Loads `.github/prompts/qa-playwright-sync.md` from the **default branch**. Runs `agent -p --force --trust --sandbox disabled --model composer-2.5`. The prompt tells the agent to run `agent:scope` and `agent:plan`, implement `add` / `keep` / `remove` / `manual`, set the plan to `READY`, and write `.agent/qa-sync-notes.md`. It tells the agent not to run Playwright, not to commit, and not to run `agent:apply`.
   - Stages only those five test-package directories. Any other modified or untracked file blocks the run. New `test.skip` and `test.fixme` lines in `*.spec.ts` are saved for the report. `scope.json`, the CSV, and the notes file are removed from the tree before the patch is taken (the notes are copied into the artifact first).
4. **Verify job** (timeout 45 minutes). It applies the patch to the working tree and runs the tests. It does not commit and it does not push.
   - `npm ci`, `npm ci --prefix playwright_automation`, `npm run build:ci`, `npx storybook build`, Chromium with OS deps.
   - `git apply` the patch. No commit.
   - `agent:scope` with `PLAYWRIGHT_SCOPE_PARENTS=1` and `PLAYWRIGHT_REQUIRE_TESTS=1`, then the Playwright package typecheck, then the scoped suite.
5. **Publish job.** Rechecks the patch paths, commits, pushes, posts one comment, and sets status `qa-playwright`. It does not install or run the tests. The current three-job split is `ARCHITECTURE.md` §6.7.

Plans are written for changed tags only. A parent is listed inside that plan and, in the QA workflow, is executed if its test folder exists. It does not get its own `specs/<slug>.md` unless it is also a changed tag.

## 7. Limits

| # | Limit | Evidence |
| --- | --- | --- |
| 1 | `qa-playwright-cursor.yml` has run on GitHub: the Navbar and Table tests in the repository were committed by it. The workflow reads the prompt and `report-ci.mjs` from the default branch. The current `sync`, `verify`, and `publish` split has not run yet, and it is not known whether a push made with the default token starts the required checks on the new commit. `BOT_PAT` is used for the push when it is set. | `tests/components/navbar/`, `tests/components/table/`, `qa-playwright-cursor.yml` |
| 2 | In the workflow, `agent:plan` reads the pull request and linked issue through `PR_NUMBER`, and the master sheet when the `MASTER_SHEET_CSV` secret is set. Without the secret, plans come from the tests already on disk. This checkout does not show whether the secret is set. | `build-plan.ts`, `qa-playwright-cursor.yml` |
| 3 | Badge, content-tree, and table are in the diff and have no Playwright folder. Scope now prints them. A scoped run still executes Logo only. | `agent:scope` log, 10 Nov 2026 |
| 4 | Four components have tests: Switch, Logo, Navbar, and Table. Navbar and Table started as QA-workflow starter coverage and now include prop, slot, and interaction tests. They have no css, shadow-dom, show-code, or performance specs. Other changed components have no folder. | `tests/components/` |
| 5 | Pull requests in `playwright.yml` run Chromium and do not include `reverseImpact` parents. Firefox and WebKit run on the nightly schedule and on a manual run. Workers stay at 1. The README records that the Logo accent-fill check flaked at 2 workers. | `playwright.yml`, `playwright.config.ts`, README |
| 6 | `agent:apply --write` emits `test.fixme` stubs. The QA workflow treats a new `test.skip` or `test.fixme` as a failed run. The CI prompt tells the agent not to call `agent:apply`. | `apply-plan.ts`, `qa-playwright-cursor.yml`, `qa-playwright-sync.md` |
| 7 | Screenshot baselines and Figma comparison are outside this package. | README, "Out of this package" |

Closed on this pass: Logo's plan is built from the 18 source titles (`keep`), and `npm run agent:audit -- modus-wc-logo` exits 0. `agent:scope` prints each run-set tag that has no test folder. The audit skips `manual` rows and rows with automate `no`.

## 8. What is still required for a full Go

These need a GitHub repo admin and a real pull request. They cannot be closed from this checkout alone.

1. Land `.github/workflows/qa-playwright-cursor.yml`, `.github/prompts/qa-playwright-sync.md`, and `playwright_automation/` (including `scripts/report-ci.mjs`) on the default branch.
2. In the repository: Actions variable `QA_GITHUB_LOGINS` (comma-separated GitHub usernames), secret `CURSOR_API_KEY` (QA Cursor account), optional secret `MASTER_SHEET_CSV` (the sheet export).
3. On one pull request, an allowlisted user comments `ready for QA`. Confirm the bot commit, the `## QA Playwright PASSED` comment, and a green `qa-playwright` status.
4. Locally, with that pull request's number and a sheet export:

```powershell
$env:PR_NUMBER = '<number>'
$env:MASTER_SHEET_CSV = 'playwright_automation/.agent/master-sheet.csv'
npm run agent:scope
npm run agent:plan
```

`specs/<slug>.md` should then show the PR URL, the issue number, and `master-sheet` rows.

5. After one green run on `main`, require the `qa-playwright` status in branch protection.
