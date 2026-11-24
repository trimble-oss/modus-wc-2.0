import { expect, test } from '../../../fixtures/test.js';

test.describe('Navbar stories', () => {
  test(
    'should cover default stories for navbar',
    { annotation: { type: 'tc', description: 'navbar-stories' } },
    async ({ navbarPage }) => {
      await navbarPage.gotoDefault({ 'logo-name': 'trimble' });
      await expect(navbarPage.host).toBeAttached();
      await expect(navbarPage.host).toBeVisible();
      await expect(navbarPage.embeddedLogo).toBeAttached();
      await expect(navbarPage.mainMenuSlot).toBeAttached();
    }
  );
});
