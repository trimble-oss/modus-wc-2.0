/**
 * Storybook global theme ids (`data-theme` on `documentElement`). These are
 * the six themes in the `withThemeByDataAttribute` call in
 * `.storybook/preview.ts`, which is what the toolbar offers. The accessibility
 * and CSS specs run in every one of them. An id Storybook does not know
 * silently falls back to the default theme, so `runAxeOnStory` checks that the
 * requested theme was applied.
 */
export const MODUS_THEMES = [
  'modus-modern-light',
  'modus-modern-dark',
  'modus-classic-light',
  'modus-classic-dark',
  'connect-light',
  'connect-dark',
] as const;

export type ModusThemeId = (typeof MODUS_THEMES)[number];

export function themeGlobalsQuery(theme: ModusThemeId): string {
  return `globals=theme:${theme}`;
}
