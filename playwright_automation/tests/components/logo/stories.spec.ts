import { openDocsStory } from '../../../fixtures/showCodeFixture.js';
import { expect, tc, test } from '../../../fixtures/test.js';
import { LOGO_STORY_IDS } from '../../../pages/logo.page.js';

test.describe('Logo stories', () => {
  test(
    'should render default canvas with role img',
    tc('logo-stories-1'),
    async ({ logoPage }) => {
    await logoPage.gotoDefault({ emblem: false });
    await logoPage.setName('trimble');
    await logoPage.setEmblem(false);
    // logoRoot is located by the img role, so finding it proves the role.
    await expect(logoPage.logoRoot).toBeVisible();
    await expect(logoPage.primarySvg).toBeAttached();
  });

  test(
    'should apply custom size classes on CustomSizeWithClass',
    tc('logo-stories-2'),
    async ({ logoPage, page }) => {
    await logoPage.gotoStory({ storyId: LOGO_STORY_IDS.customSizeWithClass });
    // The size classes are the behavior under test, so these are class locators.
    await expect(page.locator('.modus-wc-logo.logo-small')).toBeVisible();
    await expect(page.locator('.modus-wc-logo.emblem-lg')).toBeVisible();
  });

  test(
    'should render ShadowDomParent with logo-shadow-host',
    tc('logo-stories-3'),
    async ({ logoPage }) => {
    await logoPage.gotoShadowDomParent({ emblem: true });
    await expect(logoPage.shadowHost).toBeAttached();
    await expect(logoPage.shadowHost.locator('modus-wc-logo')).toBeAttached();
  });

  test(
    'should load autodocs describing Trimble logos',
    tc('logo-stories-4'),
    async ({ page }) => {
    await openDocsStory(page, LOGO_STORY_IDS.docs);
    await expect(
      page.getByRole('heading', { level: 1, name: /logo/i })
    ).toBeVisible();
    await expect(page.getByText('Trimble product logos')).toBeAttached();
  });
});
