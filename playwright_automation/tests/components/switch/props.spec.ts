import { expectHostEvent } from '../../../assertions/events.js';
import { expect, tc, test } from '../../../fixtures/test.js';

test.describe('Switch props and events', () => {
  test(
    'should reflect size prop on the toggle',
    tc('switch-props-1'),
    async ({ switchPage }) => {
      await switchPage.gotoDefault({ value: true });
      await switchPage.setSize('lg');
      await expect(switchPage.switchInput).toHaveClass(/modus-wc-toggle-lg/);
    }
  );

  test(
    'should associate label for attribute with input id',
    tc('switch-props-2'),
    async ({ switchPage }) => {
      await switchPage.gotoDefault({ label: 'Power', value: true });
      await switchPage.setInputId('switch-power');
      await expect(switchPage.switchInput).toHaveAttribute('id', 'switch-power');
      await expect(switchPage.label).toHaveAttribute('for', 'switch-power');
      await expect(switchPage.label).toHaveText('Power');
      await expect(switchPage.switchInput).toHaveAccessibleName('Power');
    }
  );

  test(
    'should reflect checked, unchecked and indeterminate state',
    tc('switch-props-3'),
    async ({ switchPage }) => {
      await switchPage.gotoDefault({ value: true });
      await switchPage.setValue(true);
      await expect(switchPage.switchInput).toBeChecked();

      await switchPage.setValue(false);
      await expect(switchPage.switchInput).not.toBeChecked();

      await switchPage.setIndeterminate(true);
      await expect(switchPage.switchInput).toBeChecked({ indeterminate: true });
    }
  );

  test(
    'should emit inputChange with the new checked state on click',
    tc('switch-props-4'),
    async ({ switchPage }) => {
      await switchPage.gotoDefault({ value: false, disabled: false });
      await switchPage.setDisabled(false);

      const evt = await expectHostEvent(switchPage.host, 'inputChange', () =>
        switchPage.switchInput.click()
      );

      expect(evt.checked).toBe(true);
      await expect(switchPage.switchInput).toBeChecked();
    }
  );

  test(
    'should not emit inputChange when disabled',
    tc('switch-props-5'),
    async ({ switchPage }) => {
      await switchPage.gotoDefault({ value: false, disabled: true });
      await switchPage.setDisabled(true);
      await expect(switchPage.switchInput).toBeDisabled();

      await expect(
        expectHostEvent(
          switchPage.host,
          'inputChange',
          () => switchPage.switchInput.click({ force: true }),
          500
        )
      ).rejects.toThrow(/No "inputChange" event/);
      await expect(switchPage.switchInput).not.toBeChecked();
    }
  );

  test(
    'should emit inputFocus and inputBlur on keyboard focus cycle',
    tc('switch-props-6'),
    async ({ page, switchPage }) => {
      await switchPage.gotoDefault({ value: true, disabled: false });
      await switchPage.setDisabled(false);

      const focus = await expectHostEvent(switchPage.host, 'inputFocus', () =>
        page.keyboard.press('Tab')
      );
      expect(focus.type).toBe('inputFocus');
      await expect(switchPage.switchInput).toBeFocused();

      const blur = await expectHostEvent(switchPage.host, 'inputBlur', () =>
        page.keyboard.press('Shift+Tab')
      );
      expect(blur.type).toBe('inputBlur');
      await expect(switchPage.switchInput).not.toBeFocused();
    }
  );

  test(
    'should apply value through Storybook controls',
    tc('switch-props-7'),
    async ({ switchPage }) => {
      await switchPage.gotoDefault({ value: false });
      await switchPage.setValue(false);
      await switchPage.setPropViaControls('value', true);
      await expect(switchPage.switchInput).toBeChecked();
    }
  );
});
