import {
  assertStoryShowCode,
  expectDocsMatchCanvas,
  readFirstVisual,
} from '../../../fixtures/showCodeFixture.js';
import { test, tc } from '../../../fixtures/test.js';
import { LOGO_STORY_IDS } from '../../../pages/logo.page.js';

const logoVisual = {
  hostSelector: 'modus-wc-logo',
  visualSelector: '.modus-wc-logo',
  attributes: ['aria-label'],
  svgViewBox: true,
} as const;

test.describe('Logo show code', () => {
  test(
    'should render docs snippet containing modus-wc-logo',
    tc('logo-show-code-1'),
    async ({ logoPage, page }) => {
    await logoPage.gotoDefault({ emblem: false });
    await logoPage.setName('trimble');
    await logoPage.setEmblem(false);
    const canvas = await readFirstVisual(page, logoVisual);

    await assertStoryShowCode(page, {
      storyId: LOGO_STORY_IDS.docs,
      componentTag: 'modus-wc-logo',
      snippetContains: ['modus-wc-logo', 'name', 'trimble'],
    });

    const docs = await readFirstVisual(page, logoVisual);
    expectDocsMatchCanvas(canvas, docs);
  });
});
