import type { Locator } from '@playwright/test';
import { BaseStorybookPage } from './base.page.js';

export const TABLE_STORY_IDS = {
  default: 'components-table--default',
  shadowDomParent: 'components-table--shadow-dom-parent',
} as const;

export class TablePage extends BaseStorybookPage {
  readonly componentTag = 'modus-wc-table';
  readonly hostSelector = 'modus-wc-table';
  readonly storyIds = TABLE_STORY_IDS;

  get tableRoot(): Locator {
    return this.host.getByRole('table');
  }

  get headerCells(): Locator {
    return this.host.getByRole('columnheader');
  }

  /** Rows that hold data cells, which excludes the header row. */
  get bodyRows(): Locator {
    return this.host
      .getByRole('row')
      .filter({ has: this.page.getByRole('cell') });
  }

  async setHover(hover: boolean): Promise<void> {
    await this.setProp('hover', hover);
  }

  async setDensity(density: string): Promise<void> {
    await this.setProp('density', density);
  }
}
