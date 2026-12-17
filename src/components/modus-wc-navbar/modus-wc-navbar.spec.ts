import { newSpecPage } from '@stencil/core/testing';
import { ModusWcNavbar } from './modus-wc-navbar';
import { ModusWcButton } from '../modus-wc-button/modus-wc-button';
import { ModusWcLogo } from '../modus-wc-logo/modus-wc-logo';
import { ModusWcToolbar } from '../modus-wc-toolbar/modus-wc-toolbar';

describe('modus-wc-navbar', () => {
  beforeAll(() => {
    // Create a mock implementation of MutationObserver
    // eslint-disable-next-line no-undef
    global.MutationObserver = class {
      observe = jest.fn();
      disconnect = jest.fn();
      takeRecords = jest.fn();
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      constructor(_callback) {}
    };
  });

  afterAll(() => {
    // Remove the mock
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    // eslint-disable-next-line no-undef
    delete global.MutationObserver;
  });

  it('should render with no props', async () => {
    const page = await newSpecPage({
      components: [ModusWcNavbar, ModusWcToolbar, ModusWcButton],
      html: '<modus-wc-navbar></modus-wc-navbar>',
    });
    expect(page.root).toMatchSnapshot();
  });

  it('should render with custom props and slots', async () => {
    const page = await newSpecPage({
      components: [ModusWcNavbar, ModusWcToolbar, ModusWcButton],
      html: `<modus-wc-navbar custom-class="test-class">
              <div slot="start">Start</div>
              <div slot="center">Center</div>
              <div slot="end">End</div>
            </modus-wc-navbar>`,
    });
    expect(page.root).toMatchSnapshot();
  });

  it.each([
    { isLight: true, theme: 'light' },
    { isLight: false, theme: 'dark' },
  ])(
    'should render the Trimble AI icon in $theme theme',
    async ({ isLight }) => {
      const page = await newSpecPage({
        components: [ModusWcNavbar, ModusWcToolbar, ModusWcButton],
        html: '<modus-wc-navbar></modus-wc-navbar>',
      });
      page.rootInstance.visibility = {
        ...page.rootInstance.visibility,
        ai: true,
      };
      page.rootInstance.isLight = isLight;
      await page.waitForChanges();

      const icon = page.root?.querySelector('.ai svg');
      expect(icon?.getAttribute('viewBox')).toBe('1.5 2.5 27.5 27.5');
      expect(icon?.querySelector('mask')).not.toBeNull();
      expect(icon?.querySelector('radialGradient')).not.toBeNull();
    }
  );

  it('should not render logo when visibility.logo is false', async () => {
    const page = await newSpecPage({
      components: [ModusWcNavbar, ModusWcToolbar, ModusWcButton],
      html: '<modus-wc-navbar></modus-wc-navbar>',
    });
    page.rootInstance.visibility = {
      ...page.rootInstance.visibility,
      logo: false,
    };
    await page.waitForChanges();
    expect(page.root?.querySelector('modus-wc-logo')).toBeNull();
  });

  it('should hide the logo from assistive technology when the button already names it', async () => {
    const page = await newSpecPage({
      components: [ModusWcNavbar, ModusWcToolbar, ModusWcButton, ModusWcLogo],
      html: '<modus-wc-navbar></modus-wc-navbar>',
    });

    const button = page.root?.querySelector('button.logo');
    const logo = page.root?.querySelector('.modus-wc-logo');

    expect(button?.getAttribute('aria-label')).toBe('Trimble logo');
    expect(logo?.getAttribute('aria-hidden')).toBe('true');
    expect(logo?.getAttribute('role')).toBeNull();
    expect(logo?.getAttribute('aria-label')).toBeNull();
  });

  it('should expose whether the main menu is open and which panel it controls', async () => {
    const page = await newSpecPage({
      components: [ModusWcNavbar, ModusWcToolbar, ModusWcButton],
      html: '<modus-wc-navbar></modus-wc-navbar>',
    });

    page.rootInstance.visibility = {
      ...page.rootInstance.visibility,
      mainMenu: true,
    };
    await page.waitForChanges();

    const button = page.root?.querySelector(
      'modus-wc-button[aria-label="Main menu"] button'
    );
    const panel = page.root?.querySelector('.main-menu');

    expect(panel?.id).toBe('modus-wc-navbar-main-menu-test-random-id');
    expect(button?.getAttribute('aria-expanded')).toBe('false');
    expect(button?.getAttribute('aria-controls')).toBe(panel?.id);

    page.rootInstance.mainMenuOpen = true;
    await page.waitForChanges();

    expect(button?.getAttribute('aria-expanded')).toBe('true');
    expect(button?.getAttribute('aria-controls')).toBe(panel?.id);
  });

  it('should emit mainMenuOpenChange when a click outside closes the main menu', async () => {
    const page = await newSpecPage({
      components: [ModusWcNavbar, ModusWcToolbar, ModusWcButton],
      html: '<modus-wc-navbar></modus-wc-navbar>',
    });

    page.rootInstance.visibility = {
      ...page.rootInstance.visibility,
      mainMenu: true,
    };
    await page.waitForChanges();

    page.rootInstance.mainMenuOpen = true;
    await page.waitForChanges();

    const emitted: boolean[] = [];
    page.root?.addEventListener('mainMenuOpenChange', ((
      event: CustomEvent<boolean>
    ) => {
      emitted.push(event.detail);
    }) as EventListener);

    const outside = document.createElement('div');
    const click = new MouseEvent('click');
    Object.defineProperty(click, 'composedPath', {
      value: () => [outside],
    });

    page.rootInstance.handleClickOutside(click);
    await page.waitForChanges();

    const button = page.root?.querySelector(
      'modus-wc-button[aria-label="Main menu"] button'
    );

    expect(page.rootInstance.mainMenuOpen).toBe(false);
    expect(emitted).toEqual([false]);
    expect(button?.getAttribute('aria-expanded')).toBe('false');
  });

  it('should keep the main menu open when an outside click happens and mainMenuCloseOnClickOutside is false', async () => {
    const page = await newSpecPage({
      components: [ModusWcNavbar, ModusWcToolbar, ModusWcButton],
      html: '<modus-wc-navbar></modus-wc-navbar>',
    });

    page.rootInstance.visibility = {
      ...page.rootInstance.visibility,
      mainMenu: true,
    };
    (
      page.root as HTMLElement & { mainMenuCloseOnClickOutside: boolean }
    ).mainMenuCloseOnClickOutside = false;
    await page.waitForChanges();

    page.rootInstance.mainMenuOpen = true;
    await page.waitForChanges();

    const emitted: boolean[] = [];
    page.root?.addEventListener('mainMenuOpenChange', ((
      event: CustomEvent<boolean>
    ) => {
      emitted.push(event.detail);
    }) as EventListener);

    const outside = document.createElement('div');
    const click = new MouseEvent('click');
    Object.defineProperty(click, 'composedPath', {
      value: () => [outside],
    });

    page.rootInstance.handleClickOutside(click);
    await page.waitForChanges();

    const button = page.root?.querySelector(
      'modus-wc-button[aria-label="Main menu"] button'
    );

    expect(page.rootInstance.mainMenuOpen).toBe(true);
    expect(emitted).toEqual([]);
    expect(button?.getAttribute('aria-expanded')).toBe('true');
  });

  it('should not close the main menu when the click is on its panel or button', async () => {
    const page = await newSpecPage({
      components: [ModusWcNavbar, ModusWcToolbar, ModusWcButton],
      html: '<modus-wc-navbar></modus-wc-navbar>',
    });

    page.rootInstance.visibility = {
      ...page.rootInstance.visibility,
      mainMenu: true,
    };
    await page.waitForChanges();

    page.rootInstance.mainMenuOpen = true;
    await page.waitForChanges();

    const emitted: boolean[] = [];
    page.root?.addEventListener('mainMenuOpenChange', () => {
      emitted.push(true);
    });

    const panel = page.root?.querySelector('.main-menu');
    const menuButton = page.root?.querySelector(
      'modus-wc-button[aria-label="Main menu"]'
    );
    expect(panel).not.toBeNull();
    expect(menuButton).not.toBeNull();

    for (const target of [panel, menuButton]) {
      const click = new MouseEvent('click');
      Object.defineProperty(click, 'composedPath', {
        value: () => [target],
      });
      page.rootInstance.handleClickOutside(click);
    }

    await page.waitForChanges();

    expect(page.rootInstance.mainMenuOpen).toBe(true);
    expect(emitted).toEqual([]);
  });
});
