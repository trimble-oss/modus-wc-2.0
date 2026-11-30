import type { Locator } from '@playwright/test';
import { BaseStorybookPage } from './base.page.js';

export const TABLE_STORY_IDS = {
  default: 'components-table--default',
  sorting: 'components-table--sorting',
  pagination: 'components-table--pagination',
  rowSelection: 'components-table--check-box-row-selection',
  expandableSubrows: 'components-table--expandable-subrows',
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

  /**
   * A sortable column header. The table gives sortable headers `role="button"`
   * (which replaces their `columnheader` role), so they are found as buttons.
   */
  sortHeader(name: string): Locator {
    return this.host.getByRole('button', { name, exact: true });
  }

  /** The "Select row" checkbox in every body row. */
  get rowCheckboxes(): Locator {
    return this.host.getByRole('checkbox', { name: 'Select row' });
  }

  get selectAllCheckbox(): Locator {
    return this.host.getByRole('checkbox', { name: 'Select all rows' });
  }

  /** Previous, numbered and next page buttons of the pagination footer. */
  get pagination(): Locator {
    return this.page.locator('modus-wc-pagination');
  }

  get expandButtons(): Locator {
    return this.host.getByRole('button', { name: 'Expand row' });
  }

  async setHover(hover: boolean): Promise<void> {
    await this.setProp('hover', hover);
  }

  async setSelectable(selectable: 'none' | 'single' | 'multi'): Promise<void> {
    await this.setProp('selectable', selectable);
  }

  async setDensity(density: string): Promise<void> {
    await this.setProp('density', density);
  }
}
