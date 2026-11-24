import { expect, test } from '../../../fixtures/test.js';

test.describe('Navbar props', () => {
  test(
    'should apply logoName and condensed to the embedded logo',
    { annotation: { type: 'tc', description: 'navbar-props' } },
    async ({ navbarPage }) => {
      await navbarPage.gotoDefault({ condensed: false });
      await navbarPage.setLogoName('developer_console');
      await navbarPage.setCondensed(false);

      // The logo's size class is the behavior under test, so this is a class locator.
      const logoRoot = navbarPage.embeddedLogo.locator('.modus-wc-logo');
      await expect(logoRoot).toHaveClass(/logo-full/);
      await expect(logoRoot).not.toHaveClass(/logo-combined/);
      await expect(navbarPage.embeddedLogo.locator('svg')).toBeAttached();
    }
  );
});
