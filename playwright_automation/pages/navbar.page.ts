import type { Locator } from '@playwright/test';
import { BaseStorybookPage } from './base.page.js';

export const NAVBAR_STORY_IDS = {
  default: 'components-navbar--default',
  shadowDomParent: 'components-navbar--shadow-dom-parent',
} as const;

export class NavbarPage extends BaseStorybookPage {
  readonly componentTag = 'modus-wc-navbar';
  readonly hostSelector = 'modus-wc-navbar';
  readonly storyIds = NAVBAR_STORY_IDS;

  get embeddedLogo(): Locator {
    return this.host.locator('modus-wc-logo');
  }

  get mainMenuSlot(): Locator {
    return this.slot('main-menu');
  }

  async setLogoName(name: string): Promise<void> {
    await this.setProp('logoName', name);
  }

  async setCondensed(condensed: boolean): Promise<void> {
    await this.setProp('condensed', condensed);
  }
}
