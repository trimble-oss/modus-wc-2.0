import { openDocsStory } from '../../../fixtures/showCodeFixture.js';
import { expect, tc, test } from '../../../fixtures/test.js';
import { SWITCH_STORY_IDS } from '../../../pages/switch.page.js';

test.describe('Switch stories', () => {
  test(
    'should render default canvas story with host and switch input',
    tc('switch-stories-1'),
    async ({ page, switchPage }) => {
    await switchPage.gotoDefault({ value: true, label: 'Label' });
    await expect(switchPage.host).toHaveClass(/modus-wc-switch-host/);
    await expect(switchPage.switchInput).toBeChecked();
    await expect(page.locator('html')).toHaveAttribute('data-theme', /\S/);
  });

  test(
    'should render ShadowDomParent story with nested shadow host',
    tc('switch-stories-2'),
    async ({ switchPage }) => {
    await switchPage.gotoShadowDomParent({ value: false, label: 'Shadow' });
    await expect(switchPage.shadowHost).toBeAttached();
    const innerSwitch = switchPage.shadowHost.locator('modus-wc-switch');
    await expect(innerSwitch).toBeAttached();
    // Attached, not visible: see shadow-dom.spec.ts for the 0x0 rendering note.
    await expect(innerSwitch.getByRole('switch')).toBeAttached();
  });

  test('should load autodocs for Switch component', tc('switch-stories-3'), async ({
    page,
  }) => {
    await openDocsStory(page, SWITCH_STORY_IDS.docs);
    await expect(
      page.getByRole('heading', { level: 1, name: /switch/i })
    ).toBeVisible();
    await expect(page.getByText('customizable switch')).toBeAttached();
  });
});
