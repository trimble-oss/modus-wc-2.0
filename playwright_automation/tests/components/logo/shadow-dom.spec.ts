import { expect, test } from '../../../fixtures/test.js';

test.describe('Logo shadow DOM', () => {
  test('should render modus-wc-logo inside logo-shadow-host', async ({
    logoPage,
  }) => {
    await logoPage.gotoShadowDomParent({ emblem: true });
    const nested = logoPage.shadowHost.locator('modus-wc-logo');
    await expect(nested).toBeAttached();
    await expect(nested.getByRole('img', { name: /\S/ })).toBeVisible();
  });

  test('should propagate data-theme into shadow wrapper', async ({
    logoPage,
  }) => {
    await logoPage.gotoShadowDomParent({ emblem: false }, 'connect-dark');
    await expect(logoPage.shadowHost.locator('div[data-theme]')).toHaveAttribute(
      'data-theme',
      'connect-dark'
    );
  });
});
