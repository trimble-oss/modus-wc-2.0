# Migrating to Modus Web Components 2.0

**Target package:** `@trimble-oss/moduswebcomponents@2.0.0`  
**Stack:** Tailwind CSS 4 + DaisyUI 5 (upgrade together; DaisyUI 5 does not run on Tailwind 3).

This guide is the consumer-facing companion to Phases 1–4 of the Tailwind/Daisy migration. **Outline sections marked TODO** will be expanded before the npm publish tag.

---

## Who is affected

| Integration style | Impact |
| ----------------- | ------ |
| Load `modus-wc-styles.css` only, no Tailwind in the app | **Low** — custom element tags and props are unchanged. Re-test theme switch and layout. |
| `customClass` / CSS selectors using `modus-wc-*` **utilities** | **Breaking** — utilities are now `moduswc:*` (Tailwind v4 prefix). |
| Reads `modus-wc-variables.css` Daisy tokens (`--p`, `oklch(var(--p) / …)`) | **Breaking** — tokens are full colors (`--color-primary`, etc.). |
| App compiles Tailwind alongside Modus | **Breaking** — move to **Tailwind 4**; Tailwind 3 is not a supported consumer toolchain for `moduswc:` utilities. |

**Unchanged:** Custom element **tag names** (`modus-wc-button`, …), public **props** and **events**, `data-theme` theme names, and `modus-theme-config` shape.

---

## Rollback (pin last 1.x)

Do not rely on `npm unpublish` or a dual-prefix stylesheet.

| Package | Pin (last 1.x line before 2.0) |
| ------- | ------------------------------ |
| `@trimble-oss/moduswebcomponents` | `1.24.0` |
| `@trimble-oss/moduswebcomponents-react` | `1.24.0-react19` (match your React major) |
| `@trimble-oss/moduswebcomponents-angular` | `1.24.0-ng20` (match your Angular major) |
| `@trimble-oss/moduswebcomponents-vue` | `1.24.0-vue` |

Maintain patches on a `release/1.x` branch at that tag. Reverting **only** the stylesheet while keeping 2.x components (or the reverse) leaves mismatched class strings and tokens.

---

## Utility prefix (`customClass`, CSS, HTML)

Tailwind v4 requires a lowercase ASCII prefix. Hyphenated `modus-wc-` is invalid as a Tailwind prefix.

| Before (1.x) | After (2.0) |
| ------------ | ----------- |
| `modus-wc-flex` | `moduswc:flex` |
| `modus-wc-w-full` | `moduswc:w-full` |
| `modus-wc-hidden` | `moduswc:hidden` |
| `modus-wc-btn-primary` (utility) | `moduswc:btn-primary` |

```tsx
// React — before
<ModusWcCard customClass="modus-wc-w-full modus-wc-shadow-md" />

// React — after
<ModusWcCard customClass="moduswc:w-full moduswc:shadow-md" />
```

### Do not global-replace `modus-wc-`

A blind replace breaks **tags** and **SCSS hooks** that must stay hyphenated:

```html
<!-- unchanged -->
<modus-wc-button color="primary">Save</modus-wc-button>
```

```css
/* unchanged — hooks used in component SCSS / deep styling */
modus-wc-button .modus-wc-btn.modus-wc-btn-filled { }
```

Use the migration script (dry-run by default):

```bash
npm run migrate:utilities:self-test
node scripts/migrate-modus-utilities.mjs --paths 'src/**/*.tsx'
node scripts/migrate-modus-utilities.mjs --write --paths 'src/**/*.tsx'
```

---

## DaisyUI 5 class remaps (in `customClass` / app CSS)

Renames applied inside components; if you duplicated old Daisy class strings, remap them:

| 1.x prefixed class | 2.0 (`moduswc:` utility) |
| ------------------ | ------------------------ |
| `modus-wc-input-bordered`, `select-bordered`, `textarea-bordered` | Default bordered input — use `moduswc:input` / drop bordered helper; borderless → `moduswc:input-ghost` |
| `modus-wc-card-bordered` | `moduswc:card-border` |
| `modus-wc-card-compact` | `moduswc:card-sm` (verify density vs product; may differ from `padding="compact"`) |
| `modus-wc-tabs-bordered` | `moduswc:tabs-border` |
| `modus-wc-tabs-lifted` | `moduswc:tabs-lift` |
| `modus-wc-tabs-boxed` | `moduswc:tabs-box` |
| Menu `disabled` / `active` / `focus` | `moduswc:menu-disabled` / `menu-active` / `menu-focus` |

Names that **survive** but may look different (visual QA): `modus-wc-tab-active`, toggle sizes, `modus-wc-mask-*`, `modus-wc-join-item`, badge sizes.

---

## `modus-wc-variables.css` and theme tokens

See [custom-themes.md](./custom-themes.md) for authoring themes.

| DaisyUI 4 (1.x) | DaisyUI 5 (2.0) |
| --------------- | --------------- |
| `--p` (OKLCH channel) | `--color-primary` (full color, e.g. `#0063a3`) |
| `--rounded-btn` | `--radius-field` |
| `--rounded-box` | `--radius-box` |
| `oklch(var(--p) / 0.2)` | `color-mix(in oklab, var(--color-primary) 20%, transparent)` |

Built-in themes (`modus-modern-*`, `modus-classic-*`, `connect-*`) ship in `modus-wc-styles.css` via generated `daisyui-themes.css`. Theme switching still uses `data-theme` on `<html>` and `ModusWcThemeProvider`.

---

## Browser support

| Band | Browsers | Expectation |
| ---- | -------- | ----------- |
| Full | Chrome / Edge 111+, Safari 16.4+, Firefox 128+ | Intended fidelity (`@property`, `color-mix()`, OKLCH) |
| Degraded | Chrome / Edge 99+, Firefox 97+, Safari 15.4+ | Partial fallbacks; not identical to 1.x |
| Unsupported | Below Tailwind 4 `@layer` floor | Not supported |

Shadow hosts: `modus-wc-theme-provider` still adopts `modus-wc-styles.css` once per root. Re-test elevation, focus rings, and disabled buttons inside shadow roots.

---

## Release verification (maintainers)

Before tagging `2.0.0`:

- [ ] `npm run lint`, `npm test`, `npm run build:ci` green
- [ ] Phase 4 gates: `check:consumer-styles`, `check:shadow-property`, `check:shadow-injection-dedup`, `check:list-cascade`, `check:connect-theme` (see [PHASE4-TOOLING.md](./PHASE4-TOOLING.md))
- [ ] `npm run measure:css-bundle` within §6 ceilings (document in PR)
- [ ] Framework smoke apps build (React / Vue / Angular)
- [ ] This guide + CHANGELOG complete; rollback pin confirmed

**TODO before publish:** Expand variable migration examples, framework-specific `customClass` notes, and link from Storybook/docs site.