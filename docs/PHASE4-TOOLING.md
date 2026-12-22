# Phase 4 — Tooling and consumers

Wireit graph, Storybook, framework smoke checks, and CSS gates after the Tailwind 4 + DaisyUI 5 component migration (Phases 2–3).

## Wireit (v4 CSS graph)

| Task                                | Role                                                              |
| ----------------------------------- | ----------------------------------------------------------------- |
| `generate:daisyui-themes`           | TS themes → `src/styles/generated/daisyui-themes.css`             |
| `tailwind:build` / `tailwind:watch` | `tailwind-v4.css` → `src/styles/output.css`                       |
| `embed:css` / `embed:component-css` | Embed output + SCSS for shadow injection (production)             |
| `embed:watch`                       | Re-embed when `output.css` or `*.scss` changes during `npm start` |
| `stencil:build`                     | Depends on tailwind + both embed steps                            |
| `stencil:watch`                     | Depends on `tailwind:watch` + `embed:watch`                       |

`dist/modus-wc-styles.css` is still a direct copy of `src/styles/output.css` (`stencil.config.ts`).

## Storybook

- **Dev:** `.storybook/preview-head.html` loads `../src/styles/output.css` (same bytes as `modus-wc-styles.css` after build).
- **Deployed:** CI copies `src/styles/output.css` → `storybook-static/public/output.css` (see `.github/workflows/preview-storybook.yml`).

## Optional CSS smoke scripts

After `npm run build:ci` (or `npm run tailwind:build` where noted):

```bash
npm run check:consumer-styles
npm run check:shadow-property
npm run check:shadow-injection-dedup
npm run check:list-cascade
```

Connect theme + migrated surfaces (after `build:ci`, static server on `dist/`):

```bash
npx serve dist -p 6010
MODUS_DIST_URL=http://localhost:6010 npm run check:connect-theme
```

Uses `scripts/connect-smoke-runner.html` (copied into `dist/`). Request
`/connect-smoke-runner?fixture=…` (extensionless path) so `serve` does not strip
the query string on its `.html` → clean-URL redirect.

Scripts:

- `check:consumer-styles` — packaged CSS contains `moduswc` utilities (`.moduswc\\:…` in minified CSS) and matches `output.css`
- `check:shadow-property` — `@property` utilities in adopted shadow sheet (§4.2)
- `check:shadow-injection-dedup` — no duplicate `adoptedStyleSheets` append pattern
- `check:list-cascade` — scoped checklist rows beat unlayered Daisy `ul`/`li` (consumer override pattern)

Unit coverage: `src/providers/theme/inject-daisyui.spec.ts` (no duplicate injection per shadow root).

Phase 5: [PHASE5-RELEASE.md](./PHASE5-RELEASE.md), [MIGRATION-2.0.md](./MIGRATION-2.0.md), [CHANGELOG.md](../CHANGELOG.md). After `build:ci`: `npm run check:release-gates`.

## Framework test apps (manual / CI)

After `npm run build:ci`:

| Stack        | Smoke                                                                |
| ------------ | -------------------------------------------------------------------- |
| React        | `integrations/react/test-react-v19` → `npm ci && npm run build`      |
| Vue          | `integrations/vue/test-app` → `npm run build`                        |
| Angular      | `integrations/angular/test-ng20` → `ng build` (local `@angular/cli`) |
| Blazor Story | `npm run build:blazor` (requires Blazor RCL + .NET SDK)              |
| MAUI         | `npm run build:maui-android` (optional; .NET Android target)         |

Verify: `modus-wc-styles.css` linked, theme switch, `moduswc:` classes in DOM, shadow hosts themed.

## Snapshots

Run `npm run test:update-snapshot` only after **documented visual sign-off** on migrated stories. Then `npm test` must pass at the 100% coverage threshold.

## Constraints

- Do not bump `@stencil/core` past **4.38**.
- Do not publish npm in Phase 4.
