# Modus Web Components — Playwright Automation: Architecture

| | |
| --- | --- |
| **Status** | For architecture / peer review |
| **Scope** | `playwright_automation/` plus the root scripts, workflows, prompt and graph it depends on |
| **Verified against** | The code in this repository. `npm run typecheck` is clean. `npm run test:unit` passed the planner checks and the failure-list parser. `npx playwright test --list` reports 126 tests in each of `chromium`, `firefox`, and `webkit`, plus 5 in `chromium-perf`. The Navbar outside-click test was re-run after the component started emitting `mainMenuOpenChange` and passed. The 5 performance tests passed on one worker. The heal workflow has not run on GitHub until this file is on `main`. |

Every statement below was taken from the code, from a command run against it, or from the `main` branch-protection rule as checked on 1 Dec 2026.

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
├── playwright.config.ts          Runner configuration (projects, workers, reporters, web server)
├── package.json / package-lock   Own dependency set (separate from the root)
├── tsconfig.json
├── README.md                     Human-facing guide
├── SPIKE-REPORT-1449.md          Go / no-go report for the spike (issue #1449)
├── ARCHITECTURE.md               This document
├── ARCHITECTURE-REVIEW.md        Review notes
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
│   ├── navbar.page.ts            + NAVBAR_STORY_IDS, button map, slot locators, visibility setters
│   └── table.page.ts             + TABLE_STORY_IDS, sort / selection / pagination / expand locators
│
├── assertions/                   Reusable assertion helpers
│   ├── css-token.ts              CSS custom property / computed-style checks, declared-token reader
│   ├── events.ts                 Custom-event arm-then-act assertions
│   ├── performance.ts            Story-ready hang check, in-page update clock
│   └── svg-geometry.ts           Logo SVG viewBox constants
│
├── tests/components/<name>/      Specs, one folder per component
│   ├── logo/    stories, props, a11y, css, shadow-dom, show-code, performance   (7 files)
│   ├── switch/  stories, props, a11y, css, shadow-dom, show-code, performance   (7 files)
│   ├── navbar/  stories, props, slots, interactions, a11y                       (5 files)
│   └── table/   stories, props, interactions, a11y                              (4 files)
│
├── specs/                        Generated test plans (Markdown), one per changed component
│   ├── README.md
│   └── switch.md, logo.md, navbar.md, table.md
│
├── scripts/                      Control plane (TypeScript run with tsx, one `.mjs`)
│   ├── resolve-scope.ts          PR diff → changed components → graph parents → runnable folders, shared-file and missing-test checks
│   ├── build-plan.ts             Writes specs/<slug>.md
│   ├── apply-plan.ts             Applies a plan to spec files (removes tests by AST, adds test.fixme stubs)
│   ├── coverage-audit.ts         Checks that plan rows have matching tests
│   ├── run-scoped.ts             Runs Playwright for the scoped folders only
│   ├── agent-qa.ts               scope → plan → run-scoped, in one command
│   ├── report-ci.mjs             Builds the PR comment from JUnit + scope + sync notes
│   ├── list-failed-tests.mjs    Chromium JUnit → the functional failures heal may update
│   └── lib/                      component-graph, git-context, master-sheet, plan, paths, spec-index, remove-tests, playwright-cli, control-plane.test.ts
│
└── .agent/                       Generated at run time (scope.json, master-sheet.csv, qa-sync-notes.md, ci-sync/) — gitignored
```

### Files outside the package that it depends on

| Path | Role |
| --- | --- |
| `package.json` (root) | Scripts: `test:playwright`, `test:playwright:scoped`, `test:playwright:browsers`, `agent:scope`, `agent:plan`, `agent:audit`, `agent:apply`, `agent:qa`, `report:html`, `storybook:start`, `build:ci`, `build:graph` |
| `docs/component-graph/component-graph.json` | Component dependency graph. Edge kinds `composes`, `slot`, `hosts`; a `reverseImpact` map (parents of each component) |
| `.github/workflows/playwright.yml` | Runs the suite on PRs, nightly and on demand |
| `.github/workflows/playwright-heal.yml` | After a pull-request Chromium failure: update stale tests, or leave a real product failure red |
| `.github/workflows/qa-playwright-cursor.yml` | "ready for QA" flow: agent writes tests, they are run, then pushed and reported |
| `.github/workflows/qa-approval.yml` | Environment approval gate (`qa-review`) |
| `.github/prompts/qa-playwright-sync.md` | Prompt for the `ready for QA` agent |
| `.github/prompts/playwright-heal.md` | Prompt for the heal agent after a Chromium failure |
| `.github/CODEOWNERS` | Covers `/playwright_automation/` |
| `.github/workflows/component-graph-check.yml`, `merge-gate.yml`, `a11y-check.yml`, `spellcheck.yml` | Related checks. `merge-gate`, `spellcheck`, `a11y-check` and the `chromium` job are the required checks the QA flow waits for |

### Per-file responsibilities (key files)

| File | Responsibility |
| --- | --- |
| `fixtures/test.ts` | Extends Playwright's `test`. Adds the `switchPage`, `logoPage`, `navbarPage`, and `tablePage` fixtures; `tc(id)` for a unique scenario annotation; an automatic `pageGuard` that fails a test on any uncaught page error or console error (one known 404 for the Storybook stylesheet, `/public/output.css` or `/src/styles/output.css` depending on the hostname, is ignored, matched by URL); and an automatic `hermeticImages` fixture that answers every cross-origin image request with a local stand-in. |
| `fixtures/storybook.ts` | `storyUrl()` builds `/iframe.html?id=…&args=k:v;k:v&globals=theme:<id>`. `waitForStoryReady()` waits for Storybook's `sb-show-main`, checks there is no error display, waits for the element definition, then for `componentOnReady()` on the host and every nested Stencil component, for light-DOM images to decode, and for fonts. `setHostProp()` writes a DOM property on the host. `setPropViaControls()` sends one changed value through the Storybook Controls channel and fails when the host property does not update. `resetInteractionState()` sets the viewport and moves the mouse. `getDocumentTheme()` reads the theme off `<html>`. |
| `fixtures/a11y.ts` | `runAxeOnStory()`: runs axe with the `WCAG` tags `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`, scoped to the host via `include()`, attaches `axe.json`, and asserts no violations. With the `theme` option it first asserts that `html[data-theme]` is that theme, so a theme the Storybook toolbar does not offer fails loudly. |
| `fixtures/showCodeFixture.ts` | Opens the docs page, clicks "Show code", reads the first visual, and compares docs and canvas size (2 px tolerance). |
| `fixtures/themes.ts` | `MODUS_THEMES` (the six theme IDs, matching the theme list in `.storybook/preview.ts`) and `themeGlobalsQuery()`. |
| `pages/base.page.ts` | `host` locator, `shadowHost` (throws when the page has none), `slot(name)` (`[slot="name"]` anywhere under the host), `gotoStory()`, `gotoDefault()`, `gotoShadowDomParent()`, `setProp()` (DOM write), and `setPropViaControls()` (Controls channel, one test per component). Subclasses add component locators and typed `setX` methods. |
| `pages/navbar.page.ts` | A map from each visibility flag to the accessible name of its button, `button(name)` and `buttonFor(flag)`, locators for the embedded logo, the `main-menu`, `notifications` and `apps` slots, the user card (role `article`), the search input and the condensed menu (role `menu`), and `setVisibility()`, `setCondensed()` and `setLogoName()`. |
| `pages/table.page.ts` | Story IDs for default, sorting, pagination, row selection and expandable sub rows. Sortable header locators (they have role `button`), row and select-all checkboxes, pagination, expand buttons, and `setSelectable()`. |
| `global-setup.ts` | Fetches `${baseURL}/index.json` and throws `Story IDs missing from Storybook index: …` if any ID in the four `*_STORY_IDS` maps is absent. |
| `assertions/css-token.ts` | `readCssCustomProperty`, `expectCssToken`, `expectBorderRadiusMatchesHostToken`, `expectColorMatchesTokenOrRgbOklch`, and `readDeclaredCssToken`, which walks the stylesheets for the last rule that matches the host and declares the token, and throws when none does. Tests use it so an expected value comes from the design token and is not typed into the test. |
| `assertions/events.ts` | `expectHostEvent(host, name, action, timeout)`. Arms a one-shot listener with an `AbortController`, runs the action, then races the captured event against a timeout. Returns the event (`type`, `checked`, `value`, and `detail` when it is a primitive, array or plain object) and rejects with `No "<name>" event within <ms> ms`. The same function serves shadow-hosted components, because locators pierce open roots. |
| `assertions/performance.ts` | Budgets from env vars. `timeStoryReady()` times navigation in the test process (a hang check). `measureAndReportUpdate()` times a property write with `performance.now()` inside the page, from the assignment until two animation frames, records a `Performance` annotation and a `performance.json` attachment, and checks the budget. |
| `scripts/resolve-scope.ts` | Orchestrates scope resolution and writes `.agent/scope.json` (see §6.5). |
| `scripts/lib/plan.ts` | Turns master-sheet rows and the tests on disk into plan rows and conflicts (see §6.6). |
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
5. **Control-plane scripts** never import test code. `spec-index.ts` asks `playwright test --list --reporter=json` (for the `chromium` and `chromium-perf` projects) for the test list, and `remove-tests.ts` parses spec files with the TypeScript compiler.

---

## 4. Spec taxonomy and conventions

| Category (file) | What it asserts |
| --- | --- |
| `stories` | Each story renders; the host is attached and visible; basic structure. |
| `props` | Property to DOM effects; state changes; events (`inputChange`, and others per component). |
| `slots` | Named slots render in the right place, open and close, and emit their events (Navbar). |
| `interactions` | A user action changes the state and the test asserts the change, along with the event it emits: menus, search, sorting, selection, pagination, expansion. |
| `a11y` | axe-core violations (WCAG 2.0, 2.1, and 2.2 A and AA) on all six themes; ARIA snapshots; Switch keyboard and focus checks. |
| `css` | Design-token resolution across the six themes. |
| `shadow-dom` | Behavior inside a `*-shadow-host` parent story that wraps the component in another shadow root. |
| `show-code` | Docs "Show code" snippet and canvas parity. |
| `performance` | A story-ready hang check, which includes navigation, and an in-page update clock. Run by the `chromium-perf` project. |

Conventions seen in the code:

- There is no tag filter. The config has no `grep`, so every test in the selected project runs.
- Titles follow `should <do something> when <condition>` and carry no tag or id. A scenario id goes in test metadata through `tc('switch-props-1')`, which is `{ annotation: { type: 'tc', description } }`. Each id is unique. The plan scripts read it.
- Specs import `test` and `expect` from `fixtures/test.js` and use the injected page objects (`switchPage`, `logoPage`, `navbarPage`, `tablePage`).
- Locators prefer `getByRole`. Assertions prefer web-first matchers (`toBeChecked`, `toHaveAccessibleName`, `toBeVisible`, `toMatchAriaSnapshot`). A CSS selector is used when the class is itself the behavior under test.
- A test for an interactive state starts the state (click, key press, prop change) and asserts the change. It does not only check that the control exists.
- Story IDs come from the `*_STORY_IDS` constants. `global-setup.ts` checks them against Storybook's index before the first test.
- A test that must fail until a product fix lands uses `test.fail(true, reason)`.
- Expected values that come from a design token are read from the stylesheet (`readDeclaredCssToken`), not typed into the test.
- Theme coverage loops over `MODUS_THEMES`: `modus-modern-light`, `modus-modern-dark`, `modus-classic-light`, `modus-classic-dark`, `connect-light`, `connect-dark`. This applies to `css` and `a11y` specs.
- Every test is independent. It sets up its own story, so the suite runs in parallel.

A new component is a new folder under `tests/components/<name>/`, a page object, and two registrations. Add the page object fixture in `fixtures/test.ts`, and add its `*_STORY_IDS` map to the list in `global-setup.ts`. A folder alone is not discovered.

---

## 5. Shadow DOM and Web Component handling

| Concern | Mechanism | Where |
| --- | --- | --- |
| Reaching elements inside an **open** shadow root | Playwright CSS locators pierce open shadow roots, so `host.locator('input.modus-wc-toggle')` works without extra code. | Page Objects |
| Slotted content | `BaseStorybookPage.slot(name)` locates `[slot="name"]` anywhere below the host. This is needed because light-DOM hosts such as the navbar re-parent slotted nodes. | `base.page.ts` |
| Component readiness | `waitForStoryReady()`: `whenDefined(tag)`, then `componentOnReady()` on the host and every nested Stencil component, then light-DOM images and fonts. Waiting on the host alone left composites such as the navbar half rendered. | `fixtures/storybook.ts` |
| Nested shadow roots | `ShadowDomParent` stories (`*-shadow-host`) wrap the component in another shadow root. `page.locator('<tag>-shadow-host').locator('<component>')` pierces it. To prove the component is inside the root, a test asserts that a child combinator (`host > component`) matches nothing, because `>` does not cross a shadow boundary. Theme checks use `shadowHost.locator('div[data-theme]')`. | `base.page.ts`, `*/shadow-dom.spec.ts` |
| Props not settable by URL | `setProp()` writes the DOM property. Enum and select URL args are ignored by the stories, so that write is what the prop tests use. One test per component calls `setPropViaControls()`, which emits `updateStoryArgs` and fails if the host property does not change. | `fixtures/storybook.ts`, `base.page.ts` |
| Events | `expectHostEvent` arms a listener on the host, runs the action, and returns the captured event or rejects after a timeout. Tests read `checked` or `detail` from the result. | `assertions/events.ts` |
| CSS tokens | Read via `getComputedStyle`. `readDeclaredCssToken` walks `cssRules` for the last rule that sets the token on the host. The Switch radius check accepts a rule that names the token when the computed radius is `0px`, which is what a native checkbox reports. | `assertions/css-token.ts` |

Limit: all of this assumes shadow roots are **open** (Stencil's default). A closed root would not be reachable by locators.

---

## 6. End-to-end execution workflow

### 6.1 Configuration (`playwright.config.ts`)

| Setting | Value |
| --- | --- |
| Test dir | `./tests` |
| Selection | None. Every test in the selected projects runs |
| Global setup | `./global-setup.ts` (checks story IDs against `index.json`) |
| Parallelism | `fullyParallel: true`. `workers: 4` when `CI` is set, otherwise Playwright's default (half the CPU cores) |
| Retries | `CI ? 1 : 0`; `forbidOnly` in CI |
| Reporters | `list`, `html` (to `reports/`), `junit` (`reports/results.xml`). Folders follow `PLAYWRIGHT_REPORT_DIR` and `PLAYWRIGHT_OUTPUT_DIR` |
| Artifacts | Trace, screenshot and video retained on failure |
| Viewport | 1280 × 720 |
| Projects | `chromium`, `firefox`, `webkit` (all three skip `performance.spec.ts`), and `chromium-perf` |
| `chromium-perf` | Matches only `performance.spec.ts`, uses the Desktop Chrome device, and lists `chromium` as a dependency. Run it alone with `npm run test:perf` (`--project=chromium-perf --no-deps --workers=1`). Without `--no-deps`, Playwright runs the whole `chromium` project first |
| Web server | Local: `npm run storybook:start`. CI (`CI` set): `npx --yes http-server@14.1.1 storybook-static -p <port> -s`, which serves the static build that the workflow made with `npx storybook build`. The wait `url` is `<baseURL>/index.json`. Skipped when `PLAYWRIGHT_SKIP_WEBSERVER=1` or `STORYBOOK_URL` is set. |

The story-ready clock includes navigation in the test process. The update clock starts and stops inside the page, so it does not include a Playwright round-trip. Both live in `chromium-perf`. The project does not force one worker by itself. `npm run test:perf` and the CI step pass `--workers=1`. The functional suite runs in parallel because each test builds its own story and shares no state.

### 6.2 Environment variables

| Variable | Effect |
| --- | --- |
| `STORYBOOK_URL` | Use this Storybook as `baseURL` (local port or remote host) and do not start a web server |
| `PLAYWRIGHT_SKIP_WEBSERVER` | `1` disables the web server |
| `PLAYWRIGHT_PROJECT` | Project used by `run-scoped` (default `chromium`) |
| `PLAYWRIGHT_REPORT_DIR` | HTML and JUnit report folder (default `reports`) |
| `PLAYWRIGHT_OUTPUT_DIR` | Trace, screenshot and video folder (default `test-results`) |
| `PLAYWRIGHT_STORY_BUDGET_MS` | Initial render budget (default 8000) |
| `PLAYWRIGHT_UPDATE_BUDGET_MS` | Update budget (default 1000) |
| `PLAYWRIGHT_SCOPE_PARENTS` | `1` adds graph parents (capped at 3, or `PLAYWRIGHT_PARENT_CAP`) to the scope |
| `PLAYWRIGHT_REQUIRE_TESTS` | `1` makes `resolve-scope` exit with an error when a changed component has no tests (same as `--strict`) |
| `PR_NUMBER` | Drives `gh pr diff` and issue lookup in the scripts |
| `BASE_SHA` | Base ref for the git diff when `PR_NUMBER` is not set (default `origin/main`) |
| `MASTER_SHEET_CSV` | Path to the master-sheet CSV used by `build-plan` |
| `CI` | Changes workers, retries, `forbidOnly`, web-server command |

### 6.3 Local run

1. `npm run test:playwright` runs the `chromium` project. It skips `performance.spec.ts`, Firefox, and WebKit. The config starts Storybook on port 6006 (or reuses one that is already running) and waits for the URL.
2. `npm --prefix playwright_automation run typecheck` checks types. `npm --prefix playwright_automation run test:unit` runs the planner checks in `scripts/lib/control-plane.test.ts`. Neither starts Storybook. `test:unit` is not a root `package.json` script.
3. `npm run test:playwright:scoped` (or `agent:qa`) runs only the components in scope.
4. `npm --prefix playwright_automation run test:perf` runs the performance project alone, with `--workers=1`.
5. `npm run report:html` opens the HTML report.

### 6.4 What a single test does

1. Build the URL with `storyUrl(id, args, theme)`; `page.goto`.
2. `waitForStoryReady(page, tag)`.
3. If a prop is needed, `setProp` writes it on the host. The Controls-channel test calls `setPropViaControls` instead.
4. Interact and assert (web-first `expect`; `expectHostEvent` for events; `expect.poll` for tokens).
5. On failure, Playwright keeps trace, screenshot and video.

### 6.5 Scope resolution (`resolve-scope.ts`)

```mermaid
flowchart LR
  A["git diff (local) or gh pr diff (PR_NUMBER)"] --> B["regex: src/components/(modus-wc-…)/"]
  A --> S["shared paths, or a file tied to no component"]
  B --> C["changed tags"]
  C --> D["parents, max 3, only if PLAYWRIGHT_SCOPE_PARENTS=1"]
  C --> K["compose, slot, and hosts children"]
  D --> E["runTags → tests/components/name/"]
  K --> L["composeChildTags, stored, not run"]
  S --> F["full suite"]
  E --> F2[".agent/scope.json"]
  L --> F2
  F --> F2
```

`scope.json` holds `changedPaths`, `changedTags`, `runTags`, `runnableSlugs`, `missingTestFolders`, `blockingMissingTests`, `warningMissingTests`, `sharedPaths`, `unscopedPaths`, `fullRunReason` and `fallbackAll`.

**Full-run fallback.** `fallbackAll` is set, and the whole suite runs, when:

- the diff touches a shared file (`fullRunReason: 'shared-files'`), or
- the diff has a file that is not a component, not shared, and not an ignored doc or test file (`fullRunReason: 'unscoped-paths'`), or
- the diff contains no component files (`fullRunReason: 'no-component-changes'`).

`compose`, `slot`, and `hosts` targets are stored on `composeChildTags` and are not added to `runTags`. A Logo change can run Navbar, because Navbar is a parent. A Navbar change does not run Logo.

Shared files are the ones that change how any component renders or how any spec behaves: the component-wide modules `src/components/{base-component,constants,svg-id-prefix,types,utils}.ts`, `src/styles/`, `src/providers/`, `src/icons/`, `src/svg-assets/`, `.storybook/`, `stencil.config.ts`, the root and package `package.json` and lockfile, and the shared test code (`fixtures/`, `assertions/`, `pages/base.page.ts`, `playwright.config.ts`, `global-setup.ts`). `src/components.d.ts` is left out on purpose, because it is regenerated whenever any component prop changes. The list is `SHARED_PATH_PATTERNS` in `scripts/lib/git-context.ts`, and `needsFullRun(paths)` reports whether a diff touches it.

**Missing coverage.** A tag in the run set with no `tests/components/<name>/` folder goes to `missingTestFolders` and is not run. Each one is also classified:

- **Blocking**: the component's own `.tsx` (not `.spec.tsx`) or its `.stories.ts` changed.
- **Warning**: the tag is in the run set for another reason (a graph parent, for example), or only styles, docs or unit specs changed.

The script writes a Markdown summary to the GitHub step summary and `::error` / `::warning` / `::notice` annotations. It exits with an error for blocking entries only in strict mode (`PLAYWRIGHT_REQUIRE_TESTS=1` or `--strict`), and it writes `scope.json` first. Pull request CI runs without strict mode, so it warns. The QA `verify` job runs in strict mode, after the sync has written tests.

### 6.6 Plan pipeline

| Step | Output |
| --- | --- |
| `build-plan.ts` | `specs/<slug>.md`. Rows come from the master-sheet CSV (through `lib/plan.ts`), from existing tests (via `spec-index.ts`), or from archetype scenarios. Statuses: `DRAFT`, `READY`, `NEED CLARIFICATION`. |
| `apply-plan.ts` | Removes tests (parsed with the TypeScript compiler, matched on title or options only) and adds `test.fixme` stubs, from plan rows. |
| `coverage-audit.ts` | Compares plan rows with the test index. Skips `manual` rows and rows with automate `no`. |
| `run-scoped.ts` | `playwright test --project=<project> <folders…> <extra args>` |
| `agent-qa.ts` | `scope`, then `plan`, then `run-scoped` |
| `report-ci.mjs` | Markdown comment from JUnit, scope and sync notes |

**Plan rows from the master sheet (`lib/plan.ts`).** `planFromSheet(rows, existing)` returns the rows and a list of conflicts.

| Plan action | When |
| --- | --- |
| `keep` | The sheet row is automated and a test with that id (or title) is implemented |
| `add` | The row is automated and no test exists, or the test is only a skipped stub |
| `remove` | The row is marked obsolete and a test carries its id, or a test carries an id that the sheet no longer lists |
| `manual` | The row is not automated, or it is in conflict |

A row is obsolete when its `status`, `lifecycle` or `state` cell reads obsolete, deprecated, removed, deleted, retired or dropped, or when an `obsolete` or `deprecated` column is set. Tests without an id are never removed.

**Conflicts.** Each of these adds a line under `## Conflicts` in the plan and sets the status to `NEED CLARIFICATION`. The rows involved stay `manual`, so nothing is added or deleted on a guess:

- A row has no id.
- The same id is on several rows with different titles, automate flags, or obsolete flags.
- A row is marked not automated, but a test for it already exists.
- More than half of the tests on disk carry ids that the sheet does not list. The plan refuses to remove that many and asks instead.

The sync prompt tells the agent to leave conflicting rows alone and to record them in its notes.

### 6.7 CI

**`playwright.yml`**

| Trigger | What runs |
| --- | --- |
| Pull request to `main` | Chromium only, scoped tests, in parallel with 4 workers. Scope includes up to three graph parents (`PLAYWRIGHT_SCOPE_PARENTS=1`). Resolves scope without strict mode, so a changed component with no tests produces a warning |
| Nightly 02:30 UTC, manual dispatch | Chromium, Firefox, WebKit; unscoped |
| Chromium leg, after the main run | A non-blocking step runs `chromium-perf` with `--workers=1` and `continue-on-error: true`. It uses `reports-perf` and `test-results-perf`. On pull requests it is scoped to the same folders |
| Artifacts | `playwright-report-<browser>` and `playwright-report-chromium-perf`, kept 7 days |

**`playwright-heal.yml` (after a pull-request Chromium failure)**

This workflow runs from `main` when the Playwright workflow fails on a pull request. Nightly failures do not start it.

| Step | What it does |
| --- | --- |
| Decide | Reads the Chromium JUnit report. A functional failure can be healed once. A commit whose message is `test: heal Playwright failures` is not healed again. A missing report, a fork, or a performance-only failure stops here. |
| Heal | The Cursor agent may edit only the Playwright test folders. It updates a test when this pull request made the old assertion wrong. It leaves the test red when the assertion is still the correct behavior, and it must not add `test.skip`, `test.fixme`, or `test.fail` to hide a failure. |
| Verify | Applies the patch with no secrets, typechecks, and reruns the changed spec files. |
| Publish | Opens a review pull request onto a `playwright-heal/` branch. It does not update the pull request head. `jewel-shajan` or `Kavin-Trimble` reviews that diff. The `playwright-heal` status stays pending until then, and is a failure when the tests were left unchanged. |

**`qa-playwright-cursor.yml` ("ready for QA")**

Three jobs separate what runs LLM-written code from what holds write tokens.

| Job | Permissions | Secrets | What it does |
| --- | --- | --- | --- |
| `sync` | `contents: read`, `pull-requests: read`, `checks: read`, `issues: read`, `actions: write` | `CURSOR_API_KEY`, `MASTER_SHEET_CSV` | Checks the comment author, that `qa-approval` has succeeded, that every review thread is resolved, and that required CI is green. Runs the Cursor CLI. Rejects edits outside the Playwright test folders. Saves the diff as a patch and uploads `qa-sync`: the patch, notes, the list of changed files, newly added skips, and the log |
| `verify` | `contents: read` | None | Checks out the PR head without credentials. Builds, applies the patch to the working tree (no commit), resolves scope in strict mode, typechecks, and runs the scoped suite. Uploads `qa-playwright-report` and `qa-verify` (JUnit, a copy of `scope.json`, any block message) |
| `publish` | `contents: write`, `pull-requests: write`, `statuses: write` | `BOT_PAT` (falls back to the default token) | Checks the patch again, applies it, commits, and pushes it to the PR branch. Posts the comment and sets the `qa-playwright` status. Never installs, builds or runs anything from the pull request |

`publish` rechecks the patch before it pushes. Every path must be under `playwright_automation/{tests,pages,specs,assertions,fixtures}`, with no `..`, and no entry may be a symbolic link or a submodule. The push token is in the environment of the push step only. The step runs with hooks disabled. The report script is read from the default branch.

```mermaid
sequenceDiagram
  participant U as Allow-listed user
  participant S as sync job
  participant V as verify job
  participant P as publish job
  participant R as Repo / PR
  U->>S: comments "ready for QA"
  S->>S: qa-approval succeeded, review threads resolved, other checks green
  S->>S: resolve scope (PLAYWRIGHT_SCOPE_PARENTS=1), build plan
  S->>S: Cursor CLI edits tests (prompt from default branch, composer-2.5)
  S->>S: diff guard: reject edits outside the Playwright dirs
  S->>V: qa-sync artifact (patch, notes)
  V->>V: apply patch (working tree), strict scope, typecheck, scoped suite
  V->>P: qa-verify artifact (JUnit, scope)
  P->>P: re-check patch paths
  P->>R: commit and push the patch
  P->>R: PR comment + "qa-playwright" commit status
  Note over P: A newly added test.skip or test.fixme fails the run
```

Result mapping: a sync block or failure, a build, apply or push failure → `sync-failed`; a skip in the patch, a failed typecheck or test, or a changed component without tests → `failure`; a passing run → `success`. The status is set on the pushed commit when a patch was pushed.

**`qa-approval.yml`**: the `qa-review` environment needs approval from `jewel-shajan` or `Kavin-Trimble`. CODEOWNERS covers `/playwright_automation/`.

### 6.8 Reporting

- **Console**: `list`.
- **HTML**: `reports/` (also the `playwright-report-<browser>` artifact).
- **JUnit**: `reports/results.xml`, consumed by `report-ci.mjs`.
- **PR surface**: a comment with the result (scope, full-run reason, missing-test lists, failures) and a `qa-playwright` commit status.
- **Run page**: a scope summary and annotations from `resolve-scope.ts`.

---

## 7. Test coverage scope

`npx playwright test --list` reports **383 tests in 23 files**: 126 in each of `chromium`, `firefox` and `webkit`, plus 5 in `chromium-perf`. The three browser projects skip `performance.spec.ts`.

The table below lists `chromium` and `chromium-perf` together. Its Total column sums to **131** because the 5 performance tests are included. Subtract those 5 to get the 126 tests each browser project runs. The `css` files expand over 6 themes and the `a11y` files over 6 themes at run time:

| Component | stories | props | slots | interactions | a11y | css | shadow-dom | show-code | performance | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Logo | 4 | 9 | n/a | n/a | 13 (6 themes × 2 + 1) | 6 (themes) | 2 | 1 | 3 | 38 |
| Switch | 3 | 7 | n/a | n/a | 16 (6 themes × 2 + 4) | 7 (themes + 1) | 4 | 1 | 2 | 40 |
| Navbar | 2 | 12 | 6 | 9 | 6 (themes) | none | none | none | none | 35 |
| Table | 1 | 4 | n/a | 6 | 7 (6 themes + 1) | none | none | none | none | 18 |

### Behaviors covered (from test titles)

| Area | Covered |
| --- | --- |
| Rendering | Logo: default canvas with role `img`, custom size classes, `ShadowDomParent`, autodocs page. Switch: default canvas with host and input, `ShadowDomParent`, autodocs page. Navbar: embedded logo, `main-menu` slot, and the profile avatar size (`test.fail` while it renders far above the `sm` token). Table: table, header cells, and body rows. |
| Props and states | Logo: `name`, `emblem`, `alt` as the accessible name, default accessible name from `name`, emblem viewBox `0 0 32 32`, wordmark viewBox `0 0 106 32`, connect emblem, `developer_console` wordmark (`logo-props-8`), and `emblem` through Storybook Controls. Switch: `size` (`lg` only), label `for` to input `id` and the accessible name, checked / unchecked / indeterminate through `toBeChecked`, disabled state and opacity, and `value` through Storybook Controls. Navbar: `logo-name` and `condensed`, the logo's accessible name, each of the seven button visibility flags (`ai`, `apps`, `help`, `mainMenu`, `notifications`, `search`, `user`) and the `logo` flag, condensed mode replacing the buttons with a More options menu, and `condensed` through Storybook Controls. Table: `density`, `hover`, and `selectable` as multi, single, and none, and `hover` through Storybook Controls. |
| Slots | Navbar: the `main-menu` slot is hidden, opens on its button with `mainMenuOpenChange` carrying `true`, toggles closed with `false`, and closes on an outside click with `mainMenuOpenChange` `false`. The `notifications` and `apps` slots open and emit. The main-menu button can be hidden. |
| Events and interactions | Switch: `inputChange` on click, with the new `checked` value read from the event; no `inputChange` when disabled; `inputChange` on Space; `inputFocus` / `inputBlur` on a Tab and Shift+Tab cycle; toggling by keyboard inside the shadow boundary. Navbar: the user card shows the name and email, `signOutClick`, `myTrimbleClick`, the card closes on an outside click with `userMenuOpenChange` false, search reveals its input and emits `searchChange`, `trimbleLogoClick`, `helpClick`, `aiClick`, and the condensed menu items (role `menuitemradio`). Table: sorting ascending, descending and cleared with `sortChange` and `aria-sort`, row selection with an indeterminate select-all and `rowSelectionChange`, select-all, pagination with `paginationChange`, and expanding and collapsing sub rows. |
| Accessibility | axe (WCAG 2.0 to 2.2 A and AA) on all six themes: enabled and disabled Switch, full-wordmark and emblem Logo, the default Navbar and the default Table; ARIA snapshot tests for Switch (`switch` role) and Logo (`img` role); focus-visible outline after Tab (Switch). A `test.fail` test records the axe `aria-allowed-attr` violation on a sorted Table header. |
| Theming | Six themes. Logo: fill tokens on host. Switch: `--rounded-badge` read from the stylesheet that declares it, checked on the host and applied to the toggle, and not read from the document root. |
| Shadow DOM | Switch and Logo inside `*-shadow-host`; `data-theme` propagates into the shadow wrapper |
| Docs | "Show code" snippet contains the tag, with canvas parity (Switch, Logo) |
| Performance | Logo: ready budget, `name` change, `emblem` change. Switch: ready budget, `value` change. |

### Browsers

Chromium on every PR. Firefox and WebKit on the nightly and manual runs only. The performance project runs on Chromium only.

---

## 8. Quality gates and merge flow

Job permissions, secrets, and the patch rules are in §6.7. The sequence is:

1. A pull request opens. `playwright.yml` runs scoped Chromium tests in parallel, then the non-blocking performance step. If those Chromium tests fail, `playwright-heal.yml` reads the failure. It updates a test only when this pull request made the old assertion wrong, reruns that test, and opens a review pull request for `jewel-shajan` or `Kavin-Trimble`. It does not change the pull request branch. A test that still describes the correct behavior is left red, and the heal status is a failure. A heal commit is not healed a second time.
2. `jewel-shajan` or `Kavin-Trimble` approves the `qa-review` deployment. That is the `qa-approval` check. Either person is enough.
3. Every review thread on the pull request is resolved. A normal conversation comment is not a thread.
4. An allow-listed user comments `ready for QA`. `sync` starts only when `qa-approval` has succeeded on that commit, the threads are resolved, and `merge-gate`, `spellcheck`, `a11y-check`, and `chromium` are green.
5. The agent edits tests. The diff guard limits the paths. `verify` runs the patched tests with no secrets. A changed component without tests fails it.
6. `publish` pushes the patch, posts the comment, and sets the `qa-playwright` status. That push is a new commit, so `qa-approval` asks for approval of the new commit again.

`qa-playwright` is not a required check on `main`. A pull request can merge without that status. The workflow comment describes the intended rule: `merge-gate`, `spellcheck`, `a11y-check`, `chromium`, `qa-playwright`, and a successful `qa-review` deployment. `SPIKE-REPORT-1449.md` §8 still lists adding `qa-playwright` to branch protection, after one green run on `main`, as a remaining admin step.

---

## 9. Dependencies

| Dependency | Why it matters |
| --- | --- |
| Storybook (dev server locally, static build in CI) | Every test navigates to it; a build that breaks Storybook breaks every test |
| Stencil build (`build:ci`) | Required before Storybook can render the components |
| `gh` CLI and `GH_TOKEN` | Scope resolution for PRs and issue lookup |
| `docs/component-graph/component-graph.json` | Source for parent scope; kept fresh by `build:graph` and `component-graph-check.yml` |
| Master-sheet CSV | Optional plan source; gitignored; provided through `MASTER_SHEET_CSV` |
| `CURSOR_API_KEY`, `QA_REQUEST_LOGINS` (or `QA_GITHUB_LOGINS`) | The API key is used by `ready for QA` and by heal. The login list decides who may comment `ready for QA` |
| `BOT_PAT` | Optional. Token used to push synced or healed tests. Without it the push uses the default token, which does not start other workflows |

---

## 10. What the suite does not try to prove

These are boundaries of the package. Each one has a place in the design above, so they are not open framework defects.

| Boundary | Where it is handled |
| --- | --- |
| Stories ignore enum and select URL args. String and boolean args still arrive through the URL. | Prop tests call `setProp` (a DOM write). One test per component calls `setPropViaControls` and fails if the Controls channel drops the change. |
| Performance numbers are hang checks (`8000` ms to open a story, `1000` ms to paint an update). The update clock is inside the page. | `chromium-perf`, one worker, `continue-on-error`. `test:browsers` does not run them. |
| A changed component with no test folder does not fail the pull-request check. | The check warns. QA `verify` runs with `PLAYWRIGHT_REQUIRE_TESTS=1` and fails. Failing the pull-request check would block the job that writes the tests. |
| Pull requests run Chromium. Firefox and WebKit run on the nightly and on a manual dispatch. | `playwright.yml` |
| `agent:apply` is a local command. CI does not run it, because it writes `test.fixme` stubs. | The sync prompt. Removals in CI are edits the agent makes, then `verify` runs them. |
| A master sheet drives `remove` only when it has an id column and an obsolete marker. The parser keeps a quoted line break inside one cell. | `plan.ts`, `master-sheet.ts`, `npm run test:unit` |
| A file that is not a component, not shared, and not a doc or a test forces the full suite when it appears in a diff. Markdown, unit specs, snapshots, `src/components.d.ts`, and files under `playwright_automation/{tests,pages,specs}` do not. | `unscopedPaths()` |
| Tests do not download the Navbar avatar. The story file still points at a remote image for people using Storybook. | `hermeticImages` |
| The sync job and the heal job can run shell commands. Each token is read-only and each patch is limited to the test folders. | `verify` has no secrets. `publish` does not run the tests. A push without `BOT_PAT` uses the default token, which does not start other workflows. |
| A failed Chromium run is healed only when this pull request made the old assertion wrong. The update waits on a review pull request. A product failure stays red, and that heal status is a failure. | `playwright-heal.yml`. One attempt per commit. |
| No pixel baselines, RTL, reduced-motion, or React/Angular/Vue smoke tests. | README, "Out of this package" |

### Still open

1. **Four components have Playwright suites.** Logo and Switch have the full file set. Navbar and Table have stories, props, interactions or slots, and axe, and they do not have CSS, shadow-DOM, show-code, or performance specs. The other components get a folder when a pull request changes them. The QA verify job fails until that folder exists.
2. **Three product defects are recorded with `test.fail`**, so a fix in the component turns the test red until the marker is removed:
   - The Switch toggle is 0 by 0 pixels in the `ShadowDomParent` story. (`switch/shadow-dom.spec.ts`)
   - A sorted Table header is `role="button"` and also has `aria-sort`, which axe reports as `aria-allowed-attr`. (`table/a11y.spec.ts`)
   - The Navbar profile avatar (`size="sm"`, class `modus-wc-w-12`) renders larger than 40px. (`navbar/stories.spec.ts`)
3. **This package has no lint script.** Root eslint ignores `playwright_automation` because its parser project is the component `tsconfig.json`. The static gates here are `npm run typecheck` and `npm run test:unit`.

### Facts checked and found not to be problems

- Kebab-case URL args such as `input-id` and `logo-name` match the story arg names.
- `playwright.yml` resolves scope in CI.
- Generated `.agent/` files are gitignored.
- An outside click that closes the Navbar main menu emits `mainMenuOpenChange` with `false`, the same as the other menus.
