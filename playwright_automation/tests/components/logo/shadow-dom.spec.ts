import { expect, tc, test } from '../../../fixtures/test.js';

test.describe('Logo shadow DOM', () => {
  test(
    'should render modus-wc-logo inside logo-shadow-host',
    tc('logo-shadow-1'),
    async ({ logoPage }) => {
    await logoPage.gotoShadowDomParent({ emblem: true });
    const nested = logoPage.shadowHost.locator('modus-wc-logo');
    await expect(nested).toBeAttached();
    await expect(nested.getByRole('img', { name: /\S/ })).toBeVisible();
  });

  test(
    'should propagate data-theme into shadow wrapper',
    tc('logo-shadow-2'),
    async ({ logoPage }) => {
    await logoPage.gotoShadowDomParent({ emblem: false }, 'connect-dark');
    await expect(logoPage.shadowHost.locator('div[data-theme]')).toHaveAttribute(
      'data-theme',
      'connect-dark'
    );
  });
});
