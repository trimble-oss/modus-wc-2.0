import type { Locator } from '@playwright/test';
import { BaseStorybookPage } from './base.page.js';

export const SWITCH_STORY_IDS = {
  default: 'components-forms-switch--default',
  shadowDomParent: 'components-forms-switch--shadow-dom-parent',
  docs: 'components-forms-switch--docs',
} as const;

export class SwitchPage extends BaseStorybookPage {
  readonly componentTag = 'modus-wc-switch';
  readonly hostSelector = 'modus-wc-switch';
  readonly shadowHostSelector = 'switch-shadow-host';
  readonly storyIds = SWITCH_STORY_IDS;

  get switchInput(): Locator {
    return this.host.getByRole('switch');
  }

  get label(): Locator {
    return this.host.locator('modus-wc-input-label label');
  }

  async setSize(size: string): Promise<void> {
    await this.setProp('size', size);
  }

  async setValue(value: boolean): Promise<void> {
    await this.setProp('value', value);
  }

  async setDisabled(disabled: boolean): Promise<void> {
    await this.setProp('disabled', disabled);
  }

  async setIndeterminate(indeterminate: boolean): Promise<void> {
    await this.setProp('indeterminate', indeterminate);
  }

  async setInputId(inputId: string): Promise<void> {
    await this.setProp('inputId', inputId);
  }

  async getInputId(): Promise<string | null> {
    return this.switchInput.getAttribute('id');
  }

  async getLabelFor(): Promise<string | null> {
    return this.label.getAttribute('for');
  }

  async focusSwitchViaTab(): Promise<void> {
    await this.page.keyboard.press('Tab');
    await this.switchInput.waitFor({ state: 'visible' });
  }

  async readToggleOpacity(): Promise<string> {
    return this.switchInput.evaluate((el) =>
      getComputedStyle(el).opacity.trim()
    );
  }

  async readToggleOutlineWidth(): Promise<string> {
    return this.switchInput.evaluate((el) =>
      getComputedStyle(el).outlineWidth.trim()
    );
  }

  async readToggleCursor(): Promise<string> {
    return this.switchInput.evaluate((el) =>
      getComputedStyle(el).cursor.trim()
    );
  }
}
