# Modus Web Components — Playwright Automation: Architecture

| | |
| --- | --- |
| **Status** | For architecture / peer review |
| **Scope** | `playwright_automation/` plus the root scripts, workflows, prompt and graph it depends on |
| **Verified against** | Repository HEAD `7c82097`, plus a local baseline run (60 passed, chromium, serial, about 1.7 min) |
| **Companion** | [`ARCHITECTURE-REVIEW.md`](./ARCHITECTURE-REVIEW.md) (findings and code-level refinements) |

Every statement below was taken from the code or from a command run against it. Where something is **not** verified, it is labelled *unverified*.

---

## 1. Purpose and context

The package is a Playwright test suite for the Stencil-based `modus-wc-*` components in this repository. It does not test components in isolation. It loads each component through its **Storybook story** (`/iframe.html?id=<storyId>`) and asserts on the rendered result.

Two things live in the package:

1. **A test suite** (`tests/`, `pages/`, `fixtures/`, `assertions/`).
2. **A control plane** (`scripts/`, `specs/`, and the `.github` workflows and prompt) that works out which components a pull request touched, writes a test plan for them, asks an LLM agent to write or update tests, and runs the scoped suite.

### Tech stack (from `package.json` and the lockfile)

| Tool | Declared | Locked |
| --- | --- | --- |
| `@playwright/test` | `^1.51.0` | 1.64.1 |
| `@axe-core/playwright` | `^4.10.2` | 4.14.0 |
| `tsx` (runs the scripts) | `^4.19.3` | n/a |
| `typescript` | `^5.8.2` | n/a |
| Storybook (root) | 8.6.19, `@storybook/web-components-vite` | n/a |
| Components | Stencil, tags `modus-wc-*` | n/a |

---

## 2. Repository and folder structure

```
playwright_automation/
├── playwright.config.ts          Runner configuration (projects, reporters, web server)
├── package.json / package-lock   Own dependency set (separate from the root)
├── tsconfig.json
├── README.md                     Human-facing guide
├── SPIKE-REPORT-1449.md          Go / no-go report for the spike (issue #1449)
├── ARCHITECTURE.md               This document
├── ARCHITECTURE-REVIEW.md        Review findings, refinements, and remediation status
├── global-setup.ts               Fails fast when a page object story ID is missing from Storybook's index
│
├── fixtures/                     Helpers, plus one `test.extend` file (test.ts)
│   ├── test.ts                   Exports `test` and `expect`. Page object fixtures, an error guard, an image stand-in
│   ├── storybook.ts              URL builder, story-ready wait, Controls-channel prop setter, reset
│   ├── a11y.ts                   axe-core runner and the `WCAG` tag list
│   ├── showCodeFixture.ts        Storybook docs "Show code" vs canvas parity
│   └── themes.ts                 The six theme IDs and the globals query
│
├── pages/                        Page Objects
│   ├── base.page.ts              Abstract BaseStorybookPage
│   ├── logo.page.ts              + LOGO_STORY_IDS
│   ├── switch.page.ts            + SWITCH_STORY_IDS
│   ├── navbar.page.ts            + NAVBAR_STORY_IDS   (added by the QA bot)
│   └── table.page.ts             + TABLE_STORY_IDS    (added by the QA bot)
│
├── assertions/                   Reusable assertion helpers
│   ├── css-token.ts              CSS custom property / computed-style checks
│   ├── events.ts                 Custom-event arm-then-act assertions
│   ├── performance.ts            Wall-clock budget helpers
│   └── svg-geometry.ts           Logo SVG viewBox constants
│
├── tests/components/<name>/      Specs, one folder per component
│   ├── logo/    stories, props, a11y, css, shadow-dom, show-code, performance   (7 files)
│   ├── switch/  stories, props, a11y, css, shadow-dom, show-code, performance   (7 files)
│   ├── navbar/  stories, props, a11y                                            (3 files)
│   └── table/   stories, props, a11y                                            (3 files)
│
├── specs/                        Generated test plans (Markdown), one per changed component
│   ├── README.md
│   └── switch.md, logo.md, navbar.md, table.md
│
├── scripts/                      Control plane (TypeScript run with tsx, one `.mjs`)
│   ├── resolve-scope.ts          PR diff → changed components → graph parents → runnable folders
│   ├── build-plan.ts             Writes specs/<slug>.md
│   ├── apply-plan.ts             Applies a plan to spec files (removes tests by AST, adds test.fixme stubs)
│   ├── coverage-audit.ts         Checks that plan rows have matching tests
│   ├── run-scoped.ts             Runs Playwright for the scoped folders only
│   ├── agent-qa.ts               scope → plan → run-scoped, in one command
│   ├── report-ci.mjs             Builds the PR comment from JUnit + scope + sync notes
│   └── lib/                      component-graph, git-context, master-sheet, paths, spec-index, remove-tests, playwright-cli
│
└── .agent/                       Generated at run time (scope.json, master-sheet.csv, qa-sync-notes.md, ci-sync/) — gitignored
```

### Files outside the package that it depends on

| Path | Role |
| --- | --- |
| `package.json` (root) | Scripts: `test:playwright`, `test:playwright:scoped`, `test:playwright:browsers`, `agent:scope`, `agent:plan`, `agent:audit`, `agent:apply`, `agent:qa`, `report:html`, `storybook:start`, `build:ci`, `build:graph` |
| `docs/component-graph/component-graph.json` | Component dependency graph. Edge kinds `composes`, `slot`, `hosts`; a `reverseImpact` map (parents of each component) |
| `.github/workflows/playwright.yml` | Runs the suite on PRs, nightly and on demand |
| `.github/workflows/qa-playwright-cursor.yml` | "ready for QA" flow: agent writes tests, then runs them |
| `.github/workflows/qa-approval.yml` | Environment approval gate (`qa-review`) |
| `.github/prompts/qa-playwright-sync.md` | Prompt given to the Cursor CLI agent |
| `.github/CODEOWNERS` | Covers `/playwright_automation/` |
| `.github/workflows/component-graph-check.yml`, `merge-gate.yml`, `a11y-check.yml`, `spellcheck.yml` | Related checks. `merge-gate`, `spellcheck`, `a11y-check` and the `chromium` job are the required checks the QA flow waits for |

### Per-file responsibilities (key files)

| File | Responsibility |
| --- | --- |
| `fixtures/test.ts` | Extends Playwright's `test`. Adds the `switchPage`, `logoPage`, `navbarPage`, and `tablePage` fixtures; an automatic `pageGuard` that fails a test on any uncaught page error or console error (one known 404 for the Storybook stylesheet, `/public/output.css` or `/src/styles/output.css` depending on the hostname, is ignored, matched by URL); and an automatic `hermeticImages` fixture that answers every cross-origin image request with a local stand-in. |
| `fixtures/storybook.ts` | `storyUrl()` builds `/iframe.html?id=…&args=k:v;k:v&globals=theme:<id>`. `waitForStoryReady()` waits for Storybook's `sb-show-main`, checks there is no error display, waits for the element definition, then for `componentOnReady()` on the host and every nested Stencil component, for light-DOM images to decode, and for fonts. `setPropWithFallback()` sends the value through the Storybook Controls channel and polls the host property for a second. It writes the DOM property directly, with a console warning, if the channel did not apply it. `resetInteractionState()` sets the viewport and moves the mouse. `getDocumentTheme()` reads the theme off `<html>`. |
| `fixtures/a11y.ts` | `runAxeOnStory()`: runs axe with the `WCAG` tags `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`, scoped to the host via `include()`, attaches `axe.json`, and asserts no violations. |
| `fixtures/showCodeFixture.ts` | Opens the docs page, clicks "Show code", reads the first visual, and compares docs and canvas size (2 px tolerance). |
| `fixtures/themes.ts` | `MODUS_THEMES` (all six theme IDs), `MODERN_THEMES` (the two Modern ones that axe runs on), and `themeGlobalsQuery()`. |
| `pages/base.page.ts` | `host` locator, `shadowHost` (throws when the page has none), `slot(name)` (`[slot="name"]` anywhere under the host), `gotoStory()`, `gotoDefault()`, `gotoShadowDomParent()`, and `setProp()`. Subclasses add component locators and typed `setX` methods. |
| `global-setup.ts` | Fetches `${baseURL}/index.json` and throws `Story IDs missing from Storybook index: …` if any ID in the four `*_STORY_IDS` maps is absent. |
| `assertions/css-token.ts` | `readCssCustomProperty`, `expectCssToken`, `expectBorderRadiusMatchesHostToken`, `expectColorMatchesTokenOrRgbOklch`. |
| `assertions/events.ts` | `expectHostEvent(host, name, action, timeout)`. Arms a one-shot listener with an `AbortController`, runs the action, then races the captured event against a timeout. Returns the event (`type`, `checked`, `value`) and rejects with `No "<name>" event within <ms> ms`. The same function serves shadow-hosted components, because locators pierce open roots. |
| `assertions/performance.ts` | Budgets from env vars. `measureAndReportUpdate()` times an action to two animation frames, records a `Performance` annotation and a `performance.json` attachment, and checks the budget. |
| `scripts/resolve-scope.ts` | Orchestrates scope resolution and writes `.agent/scope.json` (see §6). |
| `scripts/report-ci.mjs` | Reads `reports/results.xml`, `scope.json` and sync notes; emits the PR comment body. |

---

## 3. Architecture overview

```mermaid
flowchart TB
  subgraph Control["Control plane (scripts/ + workflows)"]
    direction LR
    A[PR diff] --> B[resolve-scope] --> C[build-plan] --> D[Cursor agent edits tests] --> E[run-scoped] --> F[report-ci]
  end

  subgraph Suite["Test suite"]
    direction TB
    G[tests/components/*.spec.ts] --> H[pages/ Page Objects]
    G --> I[assertions/]
    G --> J[fixtures/]
    H --> J
  end

  subgraph Target["System under test"]
    K["Storybook (dev server :6006 locally, static build in CI)"] --> L["/iframe.html?id=story"] --> M["Stencil custom elements (open shadow DOM)"]
  end

  E --> G
  J -->|page.goto| K
  I -->|page.evaluate| M
```

### Layering rules the code follows

1. **Specs** contain the scenarios and the `expect` calls. They talk to the page through Page Objects and helpers.
2. **Page Objects** own locators and story IDs. They extend one abstract base.
3. **Fixtures** are stateless helper functions that take a `Page`, plus one `test.extend` file, `fixtures/test.ts`. Specs import `test` and `expect` from it, so the page objects, the error guard, and the image stand-in come with every test through Playwright's fixture lifecycle.
4. **Assertions** are plain `async` functions that call `expect` internally.
5. **Control-plane scripts** never import test code. `spec-index.ts` asks `playwright test --list --reporter=json` for the test list, and `remove-tests.ts` parses spec files with the TypeScript compiler.

---

## 4. Spec taxonomy and conventions

| Category (file) | What it asserts |
| --- | --- |
| `stories` | Each story renders; the host is attached and visible; basic structure. |
| `props` | Property to DOM effects; state changes; events (`inputChange`, and others per component). |
| `a11y` | axe-core violations (WCAG 2.0, 2.1, and 2.2 A and AA) on `modus-modern-light` and `modus-modern-dark`; ARIA snapshots; Switch keyboard and focus checks. |
| `css` | Design-token resolution across the six themes. |
| `shadow-dom` | Behavior inside a `*-shadow-host` parent story that wraps the component in another shadow root. |
| `show-code` | Docs "Show code" snippet and canvas parity. |
| `performance` | Wall-clock budgets for initial render and for an update. |

Conventions seen in the code:

- There is no tag filter. The config has no `grep`, so every test runs.
- Titles follow `should <do something> when <condition>` and carry no tag or id. A scenario id goes in test metadata: `{ annotation: { type: 'tc', description: 'LOGO-PROPS-8' } }`. The plan scripts read it.
- Specs import `test` and `expect` from `fixtures/test.js` and use the injected page objects (`switchPage`, `logoPage`, `navbarPage`, `tablePage`).
- Locators prefer `getByRole`. Assertions prefer web-first matchers (`toBeChecked`, `toHaveAccessibleName`, `toMatchAriaSnapshot`). A CSS selector is used when the class is itself the behavior under test.
- Story IDs come from the `*_STORY_IDS` constants. `global-setup.ts` checks them against Storybook's index before the first test.
- A test that must fail until a product fix lands uses `test.fail(true, reason)`.
- Theme coverage loops over `MODUS_THEMES`: `modus-modern-light`, `modus-modern-dark`, `modus-classic-light`, `modus-classic-dark`, `connect-light`, `connect-dark`.

---

## 5. Shadow DOM and Web Component handling

| Concern | Mechanism | Where |
| --- | --- | --- |
| Reaching elements inside an **open** shadow root | Playwright CSS locators pierce open shadow roots, so `host.locator('input.modus-wc-toggle')` works without extra code. | Page Objects |
| Slotted content | `BaseStorybookPage.slot(name)` locates `[slot="name"]` anywhere below the host. This is needed because light-DOM hosts such as the navbar re-parent slotted nodes. | `base.page.ts` |
| Component readiness | `waitForStoryReady()`: `whenDefined(tag)`, then `componentOnReady()` on the host and every nested Stencil component, then light-DOM images and fonts. Waiting on the host alone left composites such as the navbar half rendered. | `fixtures/storybook.ts` |
| Nested shadow roots | `ShadowDomParent` stories (`*-shadow-host`) wrap the component in another shadow root. `page.locator('<tag>-shadow-host').locator('<component>')` pierces it. To prove the component is inside the root, a test asserts that a child combinator (`host > component`) matches nothing, because `>` does not cross a shadow boundary. Theme checks use `shadowHost.locator('div[data-theme]')`. | `base.page.ts`, `*/shadow-dom.spec.ts` |
| Props not settable by URL | `setProp()` sends the value through the Storybook Controls channel (`updateStoryArgs`), polls the host property for a second, and falls back to writing the DOM property with a console warning. See §10, item 1. | `fixtures/storybook.ts`, `base.page.ts` |
| Events | `expectHostEvent` arms a listener on the host, runs the action, and returns the captured event or rejects after a timeout. Tests read `checked` from the result. | `assertions/events.ts` |
| CSS tokens | Read via `getComputedStyle`; one helper falls back to inspecting stylesheet source text. | `assertions/css-token.ts` |

Limit: all of this assumes shadow roots are **open** (Stencil's default). A closed root would not be reachable by locators.

---

## 6. End-to-end execution workflow

### 6.1 Configuration (`playwright.config.ts`)

| Setting | Value |
| --- | --- |
| Test dir | `./tests` |
| Selection | None. All tests run |
| Global setup | `./global-setup.ts` (checks story IDs against `index.json`) |
| Parallelism | `fullyParallel: false`, `workers: 1` |
| Retries | `CI ? 1 : 0`; `forbidOnly` in CI |
| Reporters | `list`, `html` (to `reports/`), `junit` (`reports/results.xml`) |
| Artifacts | Trace, screenshot and video retained on failure |
| Viewport | 1280 × 720 |
| Projects | `chromium`, `firefox`, `webkit` |
| Web server | Local: `npm run storybook:start`. CI (`CI` set): `npx --yes http-server@14.1.1 storybook-static -p <port> -s`, which serves the static build that the workflow made with `npx storybook build`. The wait `url` is `<baseURL>/index.json`. Skipped when `PLAYWRIGHT_SKIP_WEBSERVER=1` or `STORYBOOK_URL` is set. |

### 6.2 Environment variables

| Variable | Effect |
| --- | --- |
| `STORYBOOK_URL` | Use this Storybook as `baseURL` (local port or remote host) and do not start a web server |
| `PLAYWRIGHT_SKIP_WEBSERVER` | `1` disables the web server |
| `PLAYWRIGHT_PROJECT` | Project used by `run-scoped` (default `chromium`) |
| `PLAYWRIGHT_STORY_BUDGET_MS` | Initial render budget (default 8000) |
| `PLAYWRIGHT_UPDATE_BUDGET_MS` | Update budget (default 1000) |
| `PLAYWRIGHT_SCOPE_PARENTS` | `1` adds graph parents (capped at 3) to the scope |
| `PR_NUMBER` | Drives `gh pr diff` and issue lookup in the scripts |
| `MASTER_SHEET_CSV` | Path to the master-sheet CSV used by `build-plan` |
| `CI` | Changes retries, `forbidOnly`, web-server command |

### 6.3 Local run

1. `npm run test:playwright` runs the whole suite on Chromium. The config starts Storybook on port 6006 (or reuses one that is already running) and waits for the URL. `npm --prefix playwright_automation run typecheck` checks types without running anything.
2. `npm run test:playwright:scoped` (or `agent:qa`) runs only the components in scope.
3. `npm run report:html` opens the HTML report.

### 6.4 What a single test does

1. Build the URL with `storyUrl(id, args, theme)`; `page.goto`.
2. `waitForStoryReady(page, tag)`.
3. If an enum or select prop is needed, `setProp` sends it through the Controls channel.
4. Interact and assert (web-first `expect`; `expectHostEvent` for events; `expect.poll` for tokens).
5. On failure, Playwright keeps trace, screenshot and video.

### 6.5 Scope resolution (`resolve-scope.ts`)

```mermaid
flowchart LR
  A["git diff (local) or gh pr diff (PR_NUMBER)"] --> B["regex: src/components/(modus-wc-…)/"]
  B --> C["changed tags"]
  C --> D["component-graph.json reverseImpact (parents, max 3, if PLAYWRIGHT_SCOPE_PARENTS=1)"]
  D --> E["map tag → tests/components/<name>/"]
  E --> F[".agent/scope.json: runnableSlugs, missingTestFolders, fallbackAll"]
```

- Tags with no `tests/components/<name>/` folder go to `missingTestFolders`. They are printed but **not** run.
- `fallbackAll` is set when scope cannot be resolved, so the full suite runs.

### 6.6 Plan pipeline

| Step | Output |
| --- | --- |
| `build-plan.ts` | `specs/<slug>.md`. Rows come from the master-sheet CSV, from existing tests (via `spec-index.ts`), or from archetype scenarios. Statuses: `DRAFT`, `READY`, `NEED CLARIFICATION`. |
| `apply-plan.ts` | Removes tests (parsed with the TypeScript compiler, matched on title or options only) and adds `test.fixme` stubs, from plan rows. |
| `coverage-audit.ts` | Compares plan rows with the test index. Skips `manual` rows and rows with automate `no`. |
| `run-scoped.ts` | `playwright test --project=<project> <folders…> <extra args>` |
| `agent-qa.ts` | `scope`, then `plan`, then `run-scoped` |
| `report-ci.mjs` | Markdown comment from JUnit, scope and sync notes |

### 6.7 CI

**`playwright.yml`**

| Trigger | What runs |
| --- | --- |
| Pull request to `main` | Chromium only, scoped tests |
| Nightly 02:30 UTC, manual dispatch | Chromium, Firefox, WebKit; unscoped |
| Artifacts | `playwright-report-<browser>`, kept 7 days |

Latest PR run (run `44533696367`, chromium): job about 4 min. Step times: install 59 s, build components 90 s, install browser 22 s, **tests 58 s**.

**`qa-playwright-cursor.yml` ("ready for QA")**

```mermaid
sequenceDiagram
  participant U as Allow-listed user
  participant W as qa-playwright-cursor
  participant A as Cursor CLI agent
  participant R as Repo / PR
  U->>W: comments "ready for QA"
  W->>W: wait for merge-gate, spellcheck, a11y-check, chromium = green
  W->>W: resolve scope (PLAYWRIGHT_SCOPE_PARENTS=1), build plan
  W->>A: prompt (.github/prompts/qa-playwright-sync.md), model composer-2.5
  A->>W: edits to tests only
  W->>W: diff guard: reject edits outside the Playwright dirs
  W->>R: apply patch, push as bot commit
  W->>W: run scoped suite
  W->>R: PR comment + "qa-playwright" commit status
  Note over W: A newly added test.skip or test.fixme fails the run
```

**`qa-approval.yml`**: the `qa-review` environment needs approval from `jewel-shajan` or `Kavin-Trimble`. CODEOWNERS covers `/playwright_automation/`.

### 6.8 Reporting

- **Console**: `list`.
- **HTML**: `reports/` (also `playwright-report-<browser>` artifact).
- **JUnit**: `reports/results.xml`, consumed by `report-ci.mjs`.
- **PR surface**: a comment with the result and a `qa-playwright` commit status.

---

## 7. Test coverage scope

Chromium baseline, 20 Nov 2026: **68 tests, 68 passed**, about 1.3 min with one worker, against a static Storybook build. One of the 68 is an intentional `test.fail` (Switch shadow-DOM toggle visibility), which Playwright reports as passed because it fails as expected.

Executed tests per file. The `css` files expand over 6 themes and the `a11y` files over the 2 Modern themes at run time:

| Component | stories | props | a11y | css | shadow-dom | show-code | performance | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Logo | 4 | 8 | 5 (2 themes × 2 + 1) | 6 (themes) | 2 | 1 | 3 | 29 |
| Switch | 3 | 6 | 8 (2 themes × 2 + 4) | 6 (themes) + 1 | 4 | 1 | 2 | 31 |
| Navbar | 1 | 1 | 2 (themes) | none | none | none | none | 4 |
| Table | 1 | 1 | 2 (themes) | none | none | none | none | 4 |

Navbar and Table are starter coverage. Each has one stories test, one props test, and an axe test per Modern theme. The stories tests assert that the host and its main parts render (embedded logo and `main-menu` slot for Navbar, table, header cells, and body rows for Table). The props tests check the embedded logo's `logo-name` and `condensed` for Navbar, and the `density` and `hover` classes for Table. Their test IDs live in `tc` annotations (`navbar-stories`, `navbar-a11y`, and so on).

### Behaviors covered (from test titles)

| Area | Covered |
| --- | --- |
| Rendering | Logo: default canvas with role `img`, custom size classes, `ShadowDomParent`, autodocs page. Switch: default canvas with host and input, `ShadowDomParent`, autodocs page. |
| Props and states | Logo: `name`, `emblem`, `alt` as the accessible name, default accessible name from `name`, emblem viewBox `0 0 32 32`, wordmark viewBox `0 0 106 32`, connect emblem, `developer_console` wordmark (annotation `LOGO-PROPS-8`). Switch: `size` (`lg` only), label `for` to input `id` and the accessible name, checked / unchecked / indeterminate through `toBeChecked`, disabled state and opacity. |
| Events | Switch: `inputChange` on click, with the new `checked` value read from the event; no `inputChange` when disabled; `inputChange` on Space; `inputFocus` / `inputBlur` on a Tab and Shift+Tab cycle; toggling by keyboard inside the shadow boundary |
| Accessibility | axe (WCAG 2.0 to 2.2 A and AA) on enabled and disabled Switch, and on full-wordmark and emblem Logo, each on both Modern themes; axe on Navbar and Table on both Modern themes; ARIA snapshot tests for Switch (`switch` role) and Logo (`img` role); focus-visible outline after Tab (Switch) |
| Theming | Six themes. Logo: fill tokens on host. Switch: `--rounded-badge` on host applied to the toggle, and not read from the document root. |
| Shadow DOM | Switch and Logo inside `*-shadow-host`; `data-theme` propagates into the shadow wrapper |
| Docs | "Show code" snippet contains the tag, with canvas parity (Switch, Logo) |
| Performance | Logo: ready budget, `name` change, `emblem` change. Switch: ready budget, `value` change. |

### Browsers

Chromium on every PR. Firefox and WebKit on the nightly and manual runs only.

---

## 8. Quality gates and merge flow

1. PR opens; `playwright.yml` runs scoped chromium tests.
2. A user comments `ready for QA`; the workflow waits for the four required checks.
3. The agent changes tests; the diff guard restricts the paths; the bot pushes a commit.
4. The scoped suite runs; the comment and `qa-playwright` status are posted.
5. `qa-approval` requires a named reviewer in the `qa-review` environment.
6. Per `SPIKE-REPORT-1449.md` §8, the `qa-playwright` status is not yet a required branch-protection check.

---

## 9. Dependencies

| Dependency | Why it matters |
| --- | --- |
| Storybook (dev server locally, static build in CI) | Every test navigates to it; a build that breaks Storybook breaks every test |
| Stencil build (`build:ci`) | Required before Storybook can render the components |
| `gh` CLI and `GH_TOKEN` | Scope resolution for PRs and issue lookup |
| `docs/component-graph/component-graph.json` | Source for parent scope; kept fresh by `build:graph` and `component-graph-check.yml` |
| Master-sheet CSV | Optional plan source; gitignored; provided through `MASTER_SHEET_CSV` |
| `CURSOR_API_KEY`, `QA_GITHUB_LOGINS` | Needed by the QA workflow |

---

## 10. Current limitations and gaps

Each item is tied to code or to a run. Severity and fixes are in the review document. Items fixed in the 20 Nov 2026 remediation are listed in a separate table after the open ones, with the numbers they had before.

### Open

| # | Limitation | Evidence |
| --- | --- | --- |
| 1 | **Enum and select URL args are ignored by the stories.** This is a story limitation and it remains. Tests now set those props with `setProp`, which uses the Storybook Controls channel (the path the Controls panel uses) and only falls back to writing the DOM property, with a console warning, if the channel does not apply the value within a second. The `args` query string still does not drive enum and select props, so only string and boolean args are passed that way. | Probe run; `fixtures/storybook.ts`, `base.page.ts` |
| 2 | **Serial execution.** `workers: 1`, `fullyParallel: false`. Cause: the wall-clock performance tests fail under parallel load (4 workers: only the performance tests failed). Parallel functional run measured 46 s against 102 s serial. | Baseline and 4-worker runs; `config`, `performance.ts` |
| 3 | **Performance tests gate merges.** They use wall-clock budgets (`8000` ms render, `1000` ms update) inside the suite. | `assertions/performance.ts` |
| 4 | **Coverage depth is uneven.** Navbar and Table have one test per category and an axe test per Modern theme. No CSS, shadow-DOM, show-code or performance coverage for them. | §7 |
| 5 | **Components with changes but no test folder are not run.** They are printed in scope output only. A PR touching Badge or Content Tree gets a green check from Logo tests alone. | `scope.json` fields; `SPIKE-REPORT-1449.md` limit 3 |
| 6 | **Scope is detected from paths under `src/components/<tag>/` only.** Shared files (types, utils, styles) are not mapped to components. | `git-context.ts`, `tagsFromDiffPaths` |
| 7 | **PR runs are chromium only.** Firefox and WebKit run nightly. | `playwright.yml` |
| 8 | **axe runs on the Modern themes only** and on the default render (plus the disabled state for Switch, and the emblem for Logo). The four Classic and Connect themes are covered for CSS tokens but not for axe. | `fixtures/themes.ts`, `*/a11y.spec.ts` |
| 13 | **Plan tooling still has gaps.** `build-plan` never writes `remove` rows and its `conflicts` list is always empty, so `NEED CLARIFICATION` cannot occur. `agent:apply` is not used in CI. The master-sheet CSV parser splits on newlines, so a quoted cell with a line break breaks the row. | `build-plan.ts`, `master-sheet.ts` |
| 16 | **LLM-authored code runs in a job that holds write tokens.** The test step clears `GH_TOKEN`, but the job has `contents: write` and `pull-requests: write`. | `qa-playwright-cursor.yml` |
| 17 | **No visual regression, no RTL or reduced-motion checks, no framework-wrapper (React, Angular, Vue) smoke tests, no Figma comparison.** | Absence from `tests/`; README "Out of this package" |
| 18 | **`SPIKE-REPORT-1449.md` limits 1, 2 and 4 are still out of date.** They describe the state of the 10 Nov run (untracked files, no PR or sheet inputs, two components with tests). The report's configuration and script descriptions were updated; the dated measurements were kept as a record. | `SPIKE-REPORT-1449.md` §7 |
| 19 | **Unverified:** whether the bot's push (made with the default `GITHUB_TOKEN`) triggers required checks on the new commit SHA. | Not tested |
| 20 | **The Switch toggle renders at 0 by 0 pixels in the `ShadowDomParent` story**, so a pointer click cannot reach it. The light-DOM story renders it at normal size. Found when the old `el.evaluate(el => el.click())`, which skips visibility checks, was replaced. A `test.fail` test records it. | `switch/shadow-dom.spec.ts`; probe on the dev server |
| 21 | **The Navbar default story renders the user avatar at 500 by 500 pixels** on the dev server and on the static build, because `modus-wc-w-12` computes to `500px`. Axe passes, so no test fails. Not investigated further. It is a story or component CSS issue, and may depend on local build output. | Probe on both servers |
| 22 | **The package has no lint step.** The root eslint and prettier configs ignore `playwright_automation`, and the package has no `lint` script. Types are the only static gate (`npm run typecheck`). | Root `eslint.config`, `.prettierignore`, `package.json` |
| 23 | **Stories load remote images** (the Navbar avatar comes from `i1.sndcdn.com`). The `hermeticImages` fixture replaces them in tests, so tests no longer depend on that host. The stories themselves still do, as does the Storybook preview. | `fixtures/test.ts` |

### Resolved in the 20 Nov 2026 remediation

| Was | Limitation | How it was fixed |
| --- | --- | --- |
| 9 | Switch tests pinned `aria-checked=""` and `aria-disabled=""`, locking in an invalid ARIA rendering. | Tests use `toBeChecked`, `toBeDisabled`, and `toHaveAccessibleName`, which assert the accessible state and not the raw attribute. |
| 10 | The Tab-focus check never asserted focus, and the focus cycle used programmatic `.focus()`. | The cycle presses Tab and Shift+Tab and asserts `toBeFocused` / `not.toBeFocused`, and waits for `inputFocus` / `inputBlur`. |
| 11 | Generated Navbar and Table titles overstated what the tests checked. | Titles say what is asserted. IDs moved to `tc` annotations. Both gained an axe test per Modern theme. They are still starter coverage (item 4). |
| 11a | Event tests did not read the payload. | `expectHostEvent` returns the event, and tests assert `checked`. It also rejects with a clear message on timeout, and a disabled-switch test asserts that no event fires. |
| 12 | `tsc --noEmit` reported 6 errors and CI had no typecheck. | Zero errors. `npm run typecheck` exists and runs in both workflows. The QA workflow runs it after the agent's patch is applied. |
| 13 (part) | `apply-plan` removal split on `test(`; IDs matched by substring; the issue lookup fell back to any `#N`. | `remove-tests.ts` uses the TypeScript parser, matches the title or options only, and respects id boundaries. The issue lookup accepts closing keywords only and skips the PR's own number. Sheet rows match components by exact name. |
| 14 | `run-scoped` could pass `--project` twice. | It skips the default when the command line already has `--project`. |
| 15 | `git-context` built shell commands from `PR_NUMBER`. | `execFileSync` with argument arrays and no shell. `PR_NUMBER` must be digits and `BASE_SHA` is validated. |
| — | A flaky axe `target-size` failure on Navbar (about 1 run in 6). | Cause: the remote avatar image was still loading, which left the button at 12 by 19 pixels. Fixed by the `hermeticImages` fixture and by waiting for images in `waitForStoryReady`. 120 of 120 passed over 30 repeats. |
| — | A skipped test counted as coverage, and `test.fixme` bypassed the QA workflow's skip gate. | The audit ignores skipped tests. The workflow gate flags both `test.skip` and `test.fixme`. |
| 18 (part) | README documentation drift and dead links. | README, the spike report, and the plans were updated. The dead `.cursor/GOOGLE-MCP-SETUP.md` link and the missing skill reference were removed. |

### Facts checked and found *not* to be problems

- Kebab-case URL args such as `input-id` and `logo-name` match the story arg names.
- `playwright.yml` does resolve scope correctly in CI (checked in the run log).
- Generated `.agent/` files are gitignored.
