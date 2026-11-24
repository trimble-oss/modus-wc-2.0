# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: playwright_automation\tests\components\navbar\stories.spec.ts >> Navbar stories @master >> should cover default stories for navbar [navbar-stories] @master
- Location: playwright_automation\tests\components\navbar\stories.spec.ts:5:3

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "/iframe.html?id=components-navbar--default&args=logo-name:trimble", waiting until "load"

```

# Test source

```ts
  1  | import type { Locator, Page } from '@playwright/test';
  2  | import {
  3  |   resetInteractionState,
  4  |   storyUrl,
  5  |   syncHostProperty,
  6  |   waitForCustomElement,
  7  |   type StoryUrlOptions,
  8  | } from '../fixtures/storybook.js';
  9  | 
  10 | export abstract class BaseStorybookPage {
  11 |   readonly page: Page;
  12 |   abstract readonly componentTag: string;
  13 |   abstract readonly hostSelector: string;
  14 | 
  15 |   constructor(page: Page) {
  16 |     this.page = page;
  17 |   }
  18 | 
  19 |   get host(): Locator {
  20 |     return this.page.locator(this.hostSelector).first();
  21 |   }
  22 | 
  23 |   async gotoStory(
  24 |     options: Omit<StoryUrlOptions, 'storyId'> & { storyId: string }
  25 |   ): Promise<void> {
  26 |     const url = storyUrl(options);
> 27 |     await this.page.goto(url);
     |                     ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  28 |     await resetInteractionState(this.page);
  29 |     await waitForCustomElement(this.page, this.componentTag);
  30 |     await this.host.waitFor({ state: 'attached' });
  31 |   }
  32 | 
  33 |   async syncProp<T>(propName: string, expected: T): Promise<T> {
  34 |     return syncHostProperty(this.page, this.hostSelector, propName, expected);
  35 |   }
  36 | 
  37 |   async ensureProp<T>(propName: string, expected: T): Promise<T> {
  38 |     const synced = await this.syncProp(propName, expected);
  39 |     return synced;
  40 |   }
  41 | }
  42 | 
```