# Changelog

All notable changes to `@trimble-oss/moduswebcomponents` are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [2.0.0] - Unreleased

### Breaking

- **Tailwind CSS 4 + DaisyUI 5** — upgrade both together; DaisyUI 4 / Tailwind 3 are not supported for this major.
- **Utility prefix:** `modus-wc-*` Tailwind/Daisy utilities → **`moduswc:*`** (e.g. `modus-wc-flex` → `moduswc:flex`). Custom element **tags** stay `modus-wc-*`.
- **DaisyUI 5 class renames** on internal/safelisted utilities (card, tabs, menu, bordered inputs). See [docs/MIGRATION-2.0.md](./docs/MIGRATION-2.0.md).
- **`modus-wc-variables.css`:** Daisy v4 OKLCH **channels** (`--p`, `--b1`, …) replaced by Daisy v5 **full colors** (`--color-primary`, …). `oklch(var(--p) / α)` patterns must move to `color-mix()` or semantic `--modus-wc-color-*` tokens.
- **Browser floor:** full support Chrome / Edge 111+, Safari 16.4+, Firefox 128+ (see migration guide).

### Added

- Generated six-theme DaisyUI 5 CSS (`scripts/generate-daisyui-themes.mjs`).
- Tailwind v4 Wireit pipeline, shadow DOM theme injection checks, consumer CSS smoke scripts ([PHASE4-TOOLING.md](./docs/PHASE4-TOOLING.md)).
- `npm run check:connect-theme` Connect theme smoke harness; `npm run check:release-gates` aggregates CSS + migration self-test (CI: merge gate).
- `migrate-modus-utilities.mjs` consumer class migration CLI (dry-run by default; `migrate:utilities:self-test`).
- [PHASE5-RELEASE.md](./docs/PHASE5-RELEASE.md) release checklist.

### Changed

- Dual-class pattern: `moduswc:*` utilities plus stable `modus-wc-*` SCSS hooks in components.
- `stencil-tailwind-plugin` 2.x; `@stencil/core` remains ≤ 4.38.

### Migration

- Guide: [docs/MIGRATION-2.0.md](./docs/MIGRATION-2.0.md)
- Rollback pin: **`1.24.0`** and matching framework dist-tags.

## [1.24.0] and earlier

See [GitHub releases](https://github.com/trimble-oss/modus-wc-2.0/releases) for the 1.x line.
