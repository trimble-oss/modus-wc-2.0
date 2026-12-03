import { expect, type Locator, type Page } from '@playwright/test';
import type { ModusThemeId } from './themes.js';
import { themeGlobalsQuery } from './themes.js';

export type StoryArgValue = string | number | boolean | undefined;

/**
 * Property values the helpers can write to a component host. Plain objects
 * cover props such as the navbar `visibility` map.
 */
export type HostPropValue =
  | string
  | number
  | boolean
  | Record<string, string | number | boolean | undefined>;

export interface StoryUrlOptions {
  storyId: string;
  args?: Record<string, StoryArgValue>;
  theme?: ModusThemeId;
  viewMode?: 'story' | 'docs';
}

function encodeArgValue(value: StoryArgValue): string {
  if (value === undefined) {
    return '';
  }
  if (typeof value === 'boolean') {
    return value ? 'true' : 'false';
  }
  return encodeURIComponent(String(value));
}

function buildArgsSegment(args: Record<string, StoryArgValue>): string {
  const pairs = Object.entries(args)
    .filter(([, v]) => v !== undefined)
    .map(([key, value]) => `${key}:${encodeArgValue(value)}`);
  if (pairs.length === 0) {
    return '';
  }
  return `args=${pairs.join(';')}`;
}

/**
 * Builds Storybook iframe URLs with unencoded semicolon arg separators.
 * URLSearchParams encodes ";" as %3B and can hang the iframe spinner.
 *
 * Only string and boolean args reach the component through the URL. Enum
 * (select) args are ignored by the stories. Specs set those with `setHostProp`.
 * `setPropViaControls` is the one check that the Controls channel applied a change.
 */
export function storyUrl(options: StoryUrlOptions): string {
  const { storyId, args = {}, theme, viewMode = 'story' } = options;
  const segments: string[] = [`/iframe.html?id=${storyId}`];
  const argsSegment = buildArgsSegment(args);
  if (argsSegment) {
    segments.push(argsSegment);
  }
  if (theme) {
    segments.push(themeGlobalsQuery(theme));
  }
  if (viewMode === 'docs') {
    segments.push('viewMode=docs');
  }
  return segments.join('&');
}

export const DEFAULT_VIEWPORT = { width: 1280, height: 720 } as const;

export async function resetInteractionState(page: Page): Promise<void> {
  await page.setViewportSize(DEFAULT_VIEWPORT);
  await page.mouse.move(0, 0);
}

type ElementWithStencil = HTMLElement & {
  componentOnReady?: () => Promise<unknown>;
};

/**
 * Waits until the story has rendered and the component has finished its first
 * render.
 *
 * 1. Storybook adds `sb-show-main` once the story is mounted and
 *    `sb-show-errordisplay` when it failed to render.
 * 2. The custom element is registered.
 * 3. Stencil's `componentOnReady()` resolves after the first render, for the
 *    host and for every Stencil component nested inside it. A composite such
 *    as the navbar renders buttons, an avatar and icons of its own. Measuring
 *    it before they finish gives wrong sizes, and axe `target-size` then
 *    fails about one run in six.
 * 4. Images in the light DOM have loaded. An image that is still downloading
 *    has no size, so anything sized by it (a navbar avatar button) measures
 *    wrong. Fonts that are already loading are awaited as a precaution.
 *    Images inside shadow roots are not covered.
 *
 * `componentOnReady()` does not resolve again for later re-renders. After the
 * initial load, rely on web-first assertions.
 */
export async function waitForStoryReady(
  page: Page,
  tag: string
): Promise<void> {
  await page.locator('body.sb-show-main').waitFor({ state: 'attached' });
  await expect(page.locator('body.sb-show-errordisplay')).toHaveCount(0);
  await page.evaluate((t) => customElements.whenDefined(t), tag);
  // waitForSelector does not enforce strict mode, so stories with several
  // instances (for example CustomSizeWithClass) are fine. It also pierces open
  // shadow roots, which covers the ShadowDomParent stories.
  const element = await page.waitForSelector(tag, { state: 'attached' });
  await element.evaluate(async (el) => {
    const ready = (node: Element) =>
      (node as ElementWithStencil).componentOnReady?.();
    // A component that finishes rendering can add children that are also
    // Stencil components, so repeat until a pass finds nothing new. Five
    // passes is far more nesting than any Modus component has.
    const seen = new Set<Element>();
    for (let pass = 0; pass < 5; pass++) {
      const pending = [el, ...el.querySelectorAll('*')].filter(
        (node) => !seen.has(node)
      );
      if (pending.length === 0) {
        break;
      }
      pending.forEach((node) => seen.add(node));
      await Promise.all(pending.map(ready));
    }
    // decode() resolves once the image is ready to paint, and rejects when it
    // fails to load. A broken image is a content problem, not a readiness one,
    // so a rejection does not fail the wait.
    await Promise.all(
      [...document.images].map((img) => img.decode().catch(() => undefined))
    );
    await document.fonts.ready;
  });
}

/** Writes a DOM property straight onto the host. */
async function writeHostProperty(
  host: Locator,
  propName: string,
  value: HostPropValue
): Promise<void> {
  await host.evaluate(
    (el, { name, next }) => {
      (el as unknown as Record<string, unknown>)[name] = next;
    },
    { name: propName, next: value }
  );
}

async function readHostProperty(
  host: Locator,
  propName: string
): Promise<unknown> {
  return host.evaluate(
    (el, name) => (el as unknown as Record<string, unknown>)[name],
    propName
  );
}

/** `logoName` becomes `logo-name`, the arg name these stories use. */
function toKebabCase(propName: string): string {
  return propName.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`);
}

/** How long Storybook gets to push a Controls update into the component. */
const CONTROLS_SETTLE_MS = 1_000;

/**
 * Writes a component property on the host. Specs use this for prop setup.
 * It does not go through Storybook, so a broken Controls channel cannot hide
 * behind a passing component test.
 */
export async function setHostProp(
  host: Locator,
  propName: string,
  value: HostPropValue
): Promise<void> {
  await writeHostProperty(host, propName, value);
}

function samePropValue(left: unknown, right: HostPropValue): boolean {
  return JSON.stringify(left) === JSON.stringify(right);
}

/**
 * Sets one story arg the way the Controls panel does.
 *
 * Emits `updateStoryArgs` and waits until the host property equals `propValue`.
 * The value must differ from the current one, so a property that was already
 * set cannot pass the check. There is no DOM-write fallback: a missing channel
 * or a story that ignores the arg fails the test.
 */
export async function setPropViaControls(
  page: Page,
  host: Locator,
  storyId: string,
  propName: string,
  propValue: HostPropValue
): Promise<void> {
  const current = await readHostProperty(host, propName);
  if (samePropValue(current, propValue)) {
    throw new Error(
      `setPropViaControls("${propName}") on ${storyId} was given the current value. ` +
        'Pass a different value so the Controls channel has to apply a change.'
    );
  }

  const argName = toKebabCase(propName);
  await page.evaluate(
    ({ storyId: id, argName: arg, value }) => {
      const channel = (
        window as unknown as {
          __STORYBOOK_ADDONS_CHANNEL__?: {
            emit: (event: string, payload: unknown) => void;
          };
        }
      ).__STORYBOOK_ADDONS_CHANNEL__;
      if (!channel) {
        throw new Error('Storybook channel is not available in this frame');
      }
      channel.emit('updateStoryArgs', {
        storyId: id,
        updatedArgs: { [arg]: value },
      });
    },
    { storyId, argName, value: propValue }
  );

  await expect
    .poll(() => readHostProperty(host, propName), {
      timeout: CONTROLS_SETTLE_MS,
      message: `Storybook Controls should set ${propName} on ${storyId}`,
    })
    .toEqual(propValue);
}

export async function getDocumentTheme(page: Page): Promise<string | null> {
  return page.evaluate(() =>
    document.documentElement.getAttribute('data-theme')
  );
}
