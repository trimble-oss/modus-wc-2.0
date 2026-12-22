# Phase 5 — Docs and release

Ship **2.0.0** after Phases 1–4 are merged on the release branch and all gates below pass.

## Consumer docs

- [MIGRATION-2.0.md](./MIGRATION-2.0.md) — breaking changes, rollback pin **1.24.0**, utility prefix, tokens
- [CHANGELOG.md](../CHANGELOG.md) — `[2.0.0]` entry (set release date when tagging)
- [custom-themes.md](./custom-themes.md) — DaisyUI 5 theme authoring

## Tooling

| Command                                                | When                                             |
| ------------------------------------------------------ | ------------------------------------------------ |
| `npm run migrate:utilities:self-test`                  | Any time; CI                                     |
| `node scripts/migrate-modus-utilities.mjs --paths '…'` | Consumer repos (dry-run; add `--write` to apply) |
| `npm run check:release-gates`                          | After `npm run build:ci`                         |
| `npm run measure:css-bundle`                           | After CSS/theme changes                          |

## Release candidate checklist

- [ ] `npm run lint`
- [ ] `npm test` / `npm run test:coverage`
- [ ] `npm run build:ci`
- [ ] `npm run check:release-gates` (includes Connect theme smoke via local `serve`)
- [ ] Bundle §6 PASS (`measure:css-bundle`)
- [ ] Framework integration workflows green on PR (React, Vue, Angular)
- [ ] Design sign-off on Connect / classic density / disabled buttons (Storybook)
- [ ] Publish `@trimble-oss/moduswebcomponents@2.0.0` + framework dist-tags per [publish workflows](../.github/workflows/publish.yml)

## Do not

- Publish from Phase 4-only commits without migration guide and rollback pin
- `npm unpublish` or ship dual-prefix CSS
- Bump `@stencil/core` past **4.38**
