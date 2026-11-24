import type { FullConfig } from '@playwright/test';
import { LOGO_STORY_IDS } from './pages/logo.page.js';
import { NAVBAR_STORY_IDS } from './pages/navbar.page.js';
import { SWITCH_STORY_IDS } from './pages/switch.page.js';
import { TABLE_STORY_IDS } from './pages/table.page.js';

/**
 * Every story ID the suite navigates to. Add a new component's `*_STORY_IDS`
 * here so a renamed or removed story fails once, up front, with a clear
 * message instead of as a timeout in every test that uses it.
 */
const ALL_STORY_ID_MAPS: ReadonlyArray<Record<string, string>> = [
  LOGO_STORY_IDS,
  NAVBAR_STORY_IDS,
  SWITCH_STORY_IDS,
  TABLE_STORY_IDS,
];

interface StorybookIndex {
  entries: Record<string, unknown>;
}

export default async function globalSetup(config: FullConfig): Promise<void> {
  const base = (
    config.projects[0].use.baseURL ??
    process.env.STORYBOOK_URL ??
    'http://127.0.0.1:6006'
  ).replace(/\/$/, '');

  const response = await fetch(`${base}/index.json`);
  if (!response.ok) {
    throw new Error(
      `Could not read ${base}/index.json (HTTP ${response.status}). Is Storybook running?`
    );
  }
  const { entries } = (await response.json()) as StorybookIndex;

  const missing = ALL_STORY_ID_MAPS.flatMap((ids) => Object.values(ids)).filter(
    (id) => !(id in entries)
  );
  if (missing.length > 0) {
    throw new Error(
      `Story IDs missing from Storybook index: ${missing.join(', ')}`
    );
  }
}
