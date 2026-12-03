import { expectHostEvent } from '../../../assertions/events.js';
import { expect, tc, test } from '../../../fixtures/test.js';

test.describe('Switch shadow DOM', () => {
  test(
    'should mount modus-wc-switch inside open shadow root',
    tc('switch-shadow-1'),
    async ({ page, switchPage }) => {
    await switchPage.gotoShadowDomParent({ value: true, label: 'Nested' });

    // Locators pierce open shadow roots, so a match proves the root is open.
    await expect(switchPage.shadowHost.locator('modus-wc-switch')).toBeAttached();
    // A child combinator does not cross a shadow boundary. No match here means
    // the switch lives in the shadow tree and not in the host's light DOM.
    await expect(page.locator('switch-shadow-host > modus-wc-switch')).toHaveCount(
      0
    );
  });

  test(
    'should sync data-theme onto shadow wrapper',
    tc('switch-shadow-2'),
    async ({ switchPage }) => {
    await switchPage.gotoShadowDomParent({ value: true }, 'modus-modern-dark');
    await expect(switchPage.shadowHost.locator('div[data-theme]')).toHaveAttribute(
      'data-theme',
      'modus-modern-dark'
    );
  });

  test(
    'should toggle the switch by keyboard inside shadow boundary',
    tc('switch-shadow-3'),
    async ({ page, switchPage }) => {
    await switchPage.gotoShadowDomParent({ value: false, disabled: false });
    const innerSwitch = switchPage.shadowHost.locator('modus-wc-switch');
    const innerInput = innerSwitch.getByRole('switch');
    // Keyboard, not click(): the input is 0x0 in this story (see the next
    // test), which a real pointer click cannot hit.
    await innerInput.focus();

    const evt = await expectHostEvent(innerSwitch, 'inputChange', () =>
      page.keyboard.press('Space')
    );

    expect(evt.checked).toBe(true);
    await expect(innerInput).toBeChecked();
  });

  // Known issue, found while replacing the old `el.evaluate(el => el.click())`
  // (which skips visibility checks). In the ShadowDomParent story the toggle
  // input computes to 0x0, while the light-DOM story renders it at full size.
  // `test.fail` keeps the suite green and turns red once this is fixed, which
  // is the cue to delete the `test.fail` line.
  test(
    'should render a visible toggle inside the shadow root',
    tc('switch-shadow-4'),
    async ({ switchPage }) => {
    test.fail(
      true,
      'ShadowDomParent story renders the toggle input at 0x0 (not visible)'
    );
    await switchPage.gotoShadowDomParent({ value: false });
    await expect(
      switchPage.shadowHost.locator('modus-wc-switch').getByRole('switch')
    ).toBeVisible({ timeout: 2000 });
  });
});
