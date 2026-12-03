import { expectHostEvent } from '../../../assertions/events.js';
import { runAxeOnStory } from '../../../fixtures/a11y.js';
import { resetInteractionState } from '../../../fixtures/storybook.js';
import { expect, tc, test } from '../../../fixtures/test.js';
import { MODUS_THEMES } from '../../../fixtures/themes.js';

test.describe('Switch accessibility', () => {
  for (const theme of MODUS_THEMES) {
    test(
      `should pass axe on default enabled state in ${theme}`,
      tc(`switch-a11y-enabled-${theme}`),
      async ({ page, switchPage }, testInfo) => {
      await switchPage.gotoDefault(
        { value: true, label: 'Notifications' },
        theme
      );
      await runAxeOnStory(page, testInfo, {
        context: switchPage.hostSelector,
        theme,
      });
    });

    test(
      `should pass axe when disabled in ${theme}`,
      tc(`switch-a11y-disabled-${theme}`),
      async ({ page, switchPage }, testInfo) => {
      await switchPage.gotoDefault({ disabled: true, value: false }, theme);
      await switchPage.setDisabled(true);
      await runAxeOnStory(page, testInfo, {
        context: switchPage.hostSelector,
        theme,
      });
    });
  }

  test('should match ARIA snapshot for switch role', tc('switch-a11y-1'), async ({
    switchPage,
  }) => {
    await switchPage.gotoDefault({ value: true, label: 'Alerts' });
    await expect(switchPage.switchInput).toMatchAriaSnapshot(`
      - switch "Alerts" [checked]
    `);
  });

  test(
    'should toggle via Space and emit inputChange with the new checked state',
    tc('switch-a11y-2'),
    async ({ page, switchPage }) => {
    await switchPage.gotoDefault({ value: false, disabled: false });
    await switchPage.setDisabled(false);
    await resetInteractionState(page);

    await switchPage.switchInput.focus();
    const evt = await expectHostEvent(switchPage.host, 'inputChange', () =>
      page.keyboard.press('Space')
    );

    expect(evt.checked).toBe(true);
    await expect(switchPage.switchInput).toBeChecked();
  });

  test(
    'should show focus-visible outline after Tab',
    tc('switch-a11y-3'),
    async ({ page, switchPage }) => {
    await switchPage.gotoDefault({ value: true, disabled: false });
    await switchPage.setDisabled(false);
    await resetInteractionState(page);
    await switchPage.focusSwitchViaTab();
    await expect(switchPage.switchInput).toBeFocused();
    const outlineWidth = await switchPage.readToggleOutlineWidth();
    expect(parseFloat(outlineWidth)).toBeGreaterThan(0);
  });

  test(
    'should disable the switch and reduce opacity when disabled',
    tc('switch-a11y-4'),
    async ({ switchPage }) => {
    await switchPage.gotoDefault(
      { disabled: true, value: false },
      'modus-classic-light'
    );
    await switchPage.setDisabled(true);
    await expect(switchPage.switchInput).toBeDisabled();
    const opacity = parseFloat(await switchPage.readToggleOpacity());
    expect(opacity).toBeLessThanOrEqual(0.5);
  });
});
