import type { Locator } from '@playwright/test';
import { BaseStorybookPage } from './base.page.js';

export const LOGO_STORY_IDS = {
  default: 'components-logo--default',
  customSizeWithClass: 'components-logo--custom-size-with-class',
  shadowDomParent: 'components-logo--shadow-dom-parent',
  docs: 'components-logo--docs',
} as const;

export class LogoPage extends BaseStorybookPage {
  readonly componentTag = 'modus-wc-logo';
  readonly hostSelector = 'modus-wc-logo';
  readonly shadowHostSelector = 'logo-shadow-host';
  readonly storyIds = LOGO_STORY_IDS;

  /**
   * The labelled `img` element. The inner `<svg>` also exposes the `img` role
   * but has no accessible name, so requiring a name selects the root only.
   */
  get logoRoot(): Locator {
    return this.host.getByRole('img', { name: /\S/ });
  }

  /** The single SVG a logo renders. Strict mode fails if a variant adds more. */
  get primarySvg(): Locator {
    return this.host.locator('svg');
  }

  async setName(name: string): Promise<void> {
    await this.setProp('name', name);
  }

  async setEmblem(emblem: boolean): Promise<void> {
    await this.setProp('emblem', emblem);
  }

  async setAlt(alt: string): Promise<void> {
    await this.setProp('alt', alt);
  }
}
