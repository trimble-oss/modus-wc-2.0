import type { Locator, Page } from '@playwright/test';
import {
  resetInteractionState,
  setHostProp,
  setPropViaControls as applyControlsArg,
  storyUrl,
  waitForStoryReady,
  type HostPropValue,
  type StoryArgValue,
  type StoryUrlOptions,
} from '../fixtures/storybook.js';
import type { ModusThemeId } from '../fixtures/themes.js';

/** Story IDs a page object knows about. Extra stories (docs, variants) are allowed. */
export interface StoryIdMap {
  readonly default: string;
  readonly shadowDomParent: string;
  readonly [name: string]: string;
}

export type StoryArgs = Record<string, StoryArgValue>;

export abstract class BaseStorybookPage {
  readonly page: Page;
  abstract readonly componentTag: string;
  abstract readonly hostSelector: string;
  abstract readonly storyIds: StoryIdMap;
  /** Tag of the custom element that wraps the component in the ShadowDomParent story. */
  readonly shadowHostSelector?: string;

  private currentStoryId?: string;

  constructor(page: Page) {
    this.page = page;
  }

  get host(): Locator {
    return this.page.locator(this.hostSelector);
  }

  /** The wrapper element of the ShadowDomParent story. */
  get shadowHost(): Locator {
    if (!this.shadowHostSelector) {
      throw new Error(`${this.componentTag} has no shadow host story`);
    }
    return this.page.locator(this.shadowHostSelector);
  }

  /**
   * Light-DOM hosts (`shadow: false`) move slotted nodes under internal
   * wrappers, so they are not direct children of the custom element.
   * Descendants of the host match both that tree and shadow hosts.
   */
  slot(slotName: string): Locator {
    return this.host.locator(`[slot="${slotName}"]`);
  }

  async gotoStory(options: StoryUrlOptions): Promise<void> {
    this.currentStoryId = options.storyId;
    await this.page.goto(storyUrl(options));
    await resetInteractionState(this.page);
    await waitForStoryReady(this.page, this.componentTag);
  }

  async gotoDefault(args: StoryArgs = {}, theme?: ModusThemeId): Promise<void> {
    await this.gotoStory({ storyId: this.storyIds.default, args, theme });
  }

  async gotoShadowDomParent(
    args: StoryArgs = {},
    theme?: ModusThemeId
  ): Promise<void> {
    if (!this.shadowHostSelector) {
      throw new Error(`${this.componentTag} has no shadow host story`);
    }
    await this.gotoStory({
      storyId: this.storyIds.shadowDomParent,
      args,
      theme,
    });
    await waitForStoryReady(this.page, this.shadowHostSelector);
  }

  /**
   * Writes a component property on the host. Call after a `goto*` method.
   * This does not use Storybook Controls. `setPropViaControls` is the check
   * for that channel.
   */
  async setProp(propName: string, value: HostPropValue): Promise<void> {
    await setHostProp(this.host, propName, value);
  }

  /**
   * Sets a property through the Storybook Controls channel. The value must
   * differ from the current one. Fails when the channel does not apply it.
   */
  async setPropViaControls(
    propName: string,
    value: HostPropValue
  ): Promise<void> {
    if (!this.currentStoryId) {
      throw new Error('Navigate to a story before calling setPropViaControls');
    }
    await applyControlsArg(
      this.page,
      this.host,
      this.currentStoryId,
      propName,
      value
    );
  }
}
