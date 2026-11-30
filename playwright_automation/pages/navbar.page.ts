import type { Locator } from '@playwright/test';
import { BaseStorybookPage } from './base.page.js';

export const NAVBAR_STORY_IDS = {
  default: 'components-navbar--default',
  shadowDomParent: 'components-navbar--shadow-dom-parent',
} as const;

/**
 * The `visibility` flags that render a button, with that button's accessible
 * name. `logo` is left out because its name follows the `logoName` prop, and
 * `searchInput` because it is not a button.
 */
export const NAVBAR_BUTTONS = {
  ai: 'AI assistant',
  apps: 'Apps',
  help: 'Help',
  mainMenu: 'Main menu',
  notifications: 'Notifications',
  search: 'Search',
  user: 'User profile',
} as const;

export type NavbarButtonFlag = keyof typeof NAVBAR_BUTTONS;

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

  get notificationsSlot(): Locator {
    return this.slot('notifications');
  }

  get appsSlot(): Locator {
    return this.slot('apps');
  }

  /** A navbar button by its accessible name. */
  button(name: string): Locator {
    return this.host.getByRole('button', { name, exact: true });
  }

  /** The button that a `visibility` flag controls. */
  buttonFor(flag: NavbarButtonFlag): Locator {
    return this.button(NAVBAR_BUTTONS[flag]);
  }

  /** The product logo button. Its name is `<Logo Name> logo`. */
  get logoButton(): Locator {
    return this.host.getByRole('button', { name: / logo$/ });
  }

  /** The user card that the profile button opens. */
  get userCard(): Locator {
    return this.host.getByRole('article');
  }

  get searchInput(): Locator {
    return this.host.getByRole('textbox');
  }

  /** The menu the condensed layout opens from the "More options" button. */
  get condensedMenu(): Locator {
    return this.host.getByRole('menu');
  }

  async setLogoName(name: string): Promise<void> {
    await this.setProp('logoName', name);
  }

  async setCondensed(condensed: boolean): Promise<void> {
    await this.setProp('condensed', condensed);
  }

  /** Replaces the whole `visibility` map. Flags left out are hidden. */
  async setVisibility(
    visibility: Partial<Record<NavbarButtonFlag | 'logo' | 'searchInput', boolean>>
  ): Promise<void> {
    await this.setProp('visibility', visibility);
  }
}
