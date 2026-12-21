import { newSpecPage } from '@stencil/core/testing';
import { IBreadcrumb, ModusWcBreadcrumbs } from './modus-wc-breadcrumbs';
import { ModusWcLink } from '../modus-wc-link/modus-wc-link';

describe('modus-wc-breadcrumbs', () => {
  const items: IBreadcrumb[] = [
    {
      label: 'Root',
      url: '#',
    },
    {
      label: 'Subpage',
      url: '#',
    },
    {
      label: 'Current Page',
      url: '#',
    },
  ];

  it('should render with default props', async () => {
    const page = await newSpecPage({
      components: [ModusWcBreadcrumbs, ModusWcLink],
      html: '<modus-wc-breadcrumbs aria-label="Default breadcrumbs"></modus-wc-breadcrumbs>',
    });

    const component = page.rootInstance as ModusWcBreadcrumbs;
    component.items = items;

    await page.waitForChanges();

    expect(page.root).toMatchSnapshot();
  });

  it('should render with custom props', async () => {
    const page = await newSpecPage({
      components: [ModusWcBreadcrumbs, ModusWcLink],
      html: '<modus-wc-breadcrumbs aria-label="Default breadcrumbs" custom-class="test-class" size="lg"></modus-wc-breadcrumbs>',
    });

    const component = page.rootInstance as ModusWcBreadcrumbs;
    component.items = items;

    await page.waitForChanges();

    expect(page.root).toMatchSnapshot();
  });

  it('should render safe urls with a primary color and hover underline by default', async () => {
    const page = await newSpecPage({
      components: [ModusWcBreadcrumbs, ModusWcLink],
      html: '<modus-wc-breadcrumbs aria-label="Default breadcrumbs"></modus-wc-breadcrumbs>',
    });

    const component = page.rootInstance as ModusWcBreadcrumbs;
    component.items = [
      { label: 'Root', url: 'https://trimble.com/docs' },
      { label: 'Current Page' },
    ];

    await page.waitForChanges();

    const linkHost = page.root?.querySelector('modus-wc-link');
    const link = linkHost?.querySelector('a');
    expect(linkHost?.parentElement?.tagName).toBe('LI');
    expect(link?.getAttribute('href')).toBe('https://trimble.com/docs');
    expect(link?.classList.contains('modus-wc-link-color-primary')).toBe(true);
    expect(link?.classList.contains('modus-wc-link-hover')).toBe(true);
  });

  it('should pass per-item color and underline options to links', async () => {
    const page = await newSpecPage({
      components: [ModusWcBreadcrumbs, ModusWcLink],
      html: '<modus-wc-breadcrumbs aria-label="Custom link styles"></modus-wc-breadcrumbs>',
    });

    const component = page.rootInstance as ModusWcBreadcrumbs;
    component.items = [
      { label: 'Danger', url: '#', color: 'danger', underline: 'none' },
      { label: 'Secondary', url: '#', color: 'secondary', underline: 'always' },
      { label: 'Inherit', url: '#', color: 'inherit' },
      { label: 'Current Page' },
    ];

    await page.waitForChanges();

    const links = page.root?.querySelectorAll('modus-wc-link a');
    expect(links?.[0].classList.contains('modus-wc-link-color-danger')).toBe(
      true
    );
    expect(links?.[0].classList.contains('modus-wc-no-underline')).toBe(true);
    expect(links?.[1].classList.contains('modus-wc-link-color-secondary')).toBe(
      true
    );
    expect(links?.[1].classList.contains('modus-wc-link-hover')).toBe(false);
    expect(links?.[1].classList.contains('modus-wc-no-underline')).toBe(false);
    expect(links?.[2].classList.contains('modus-wc-link-color-inherit')).toBe(
      true
    );
  });

  it('should emit breadcrumbClick event when a breadcrumb link is clicked', async () => {
    const page = await newSpecPage({
      components: [ModusWcBreadcrumbs, ModusWcLink],
      html: '<modus-wc-breadcrumbs aria-label="Default breadcrumbs"></modus-wc-breadcrumbs>',
    });

    const component = page.rootInstance as ModusWcBreadcrumbs;
    component.items = items;

    const eventSpy = jest.fn();
    page.root?.addEventListener('breadcrumbClick', eventSpy);

    await page.waitForChanges();

    const firstLink = page.root?.querySelector('modus-wc-link a');
    const clickEvent = new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
    });
    firstLink?.dispatchEvent(clickEvent);

    expect(eventSpy).toHaveBeenCalled();
    expect(clickEvent.defaultPrevented).toBe(false);

    const customEvent = eventSpy.mock.calls[0][0] as CustomEvent<IBreadcrumb>;

    expect(customEvent.detail).toEqual(items[0]);
  });

  it('should render a button and emit breadcrumbClick when a breadcrumb has no url', async () => {
    const page = await newSpecPage({
      components: [ModusWcBreadcrumbs, ModusWcLink],
      html: '<modus-wc-breadcrumbs aria-label="Default breadcrumbs"></modus-wc-breadcrumbs>',
    });

    const itemsWithoutUrl: IBreadcrumb[] = [
      {
        label: 'Root',
        url: '#',
      },
      {
        label: 'Subpage without URL',
        // url intentionally omitted
      },
      {
        label: 'Current Page',
        url: '#',
      },
    ];

    const component = page.rootInstance as ModusWcBreadcrumbs;
    component.items = itemsWithoutUrl;
    const eventSpy = jest.fn();
    page.root?.addEventListener('breadcrumbClick', eventSpy);

    await page.waitForChanges();

    const fallbackButton = page.root?.querySelector('button');
    expect(fallbackButton?.textContent?.trim()).toBe('Subpage without URL');
    expect(fallbackButton?.parentElement?.tagName).toBe('LI');

    const clickEvent = new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
    });
    fallbackButton?.dispatchEvent(clickEvent);

    expect(clickEvent.defaultPrevented).toBe(true);
    const customEvent = eventSpy.mock.calls[0][0] as CustomEvent<IBreadcrumb>;
    expect(customEvent.detail).toEqual(itemsWithoutUrl[1]);
  });

  it.each(['null', 'undefined', ' null ', ' undefined '])(
    'should render a fallback button and emit breadcrumbClick when the url is "%s"',
    async (url) => {
      const crumb: IBreadcrumb = { label: 'Fallback', url };
      const page = await newSpecPage({
        components: [ModusWcBreadcrumbs, ModusWcLink],
        html: '<modus-wc-breadcrumbs aria-label="Fallback breadcrumbs"></modus-wc-breadcrumbs>',
      });

      const component = page.rootInstance as ModusWcBreadcrumbs;
      component.items = [crumb, { label: 'Current Page' }];
      const eventSpy = jest.fn();
      page.root?.addEventListener('breadcrumbClick', eventSpy);

      await page.waitForChanges();

      expect(page.root?.querySelector('modus-wc-link')).toBeNull();
      expect(page.root?.querySelector('a')).toBeNull();
      const button = page.root?.querySelector('button');
      expect(button?.getAttribute('type')).toBe('button');
      expect(button?.textContent).toBe(crumb.label);
      expect(button?.hasAttribute('tabindex')).toBe(false);

      const clickEvent = new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
      });
      button?.dispatchEvent(clickEvent);

      expect(clickEvent.defaultPrevented).toBe(true);
      expect(eventSpy).toHaveBeenCalledTimes(1);
      const customEvent = eventSpy.mock.calls[0][0] as CustomEvent<IBreadcrumb>;
      expect(customEvent.detail).toBe(crumb);
    }
  );

  it('should prevent navigation for unsafe breadcrumb url protocols', async () => {
    const page = await newSpecPage({
      components: [ModusWcBreadcrumbs, ModusWcLink],
      html: '<modus-wc-breadcrumbs aria-label="Unsafe breadcrumbs"></modus-wc-breadcrumbs>',
    });

    const component = page.rootInstance as ModusWcBreadcrumbs;
    const eventSpy = jest.fn();
    component.items = [
      { label: 'Unsafe', url: 'javascript:alert(1)' },
      { label: 'Current' },
    ];
    page.root?.addEventListener('breadcrumbClick', eventSpy);

    await page.waitForChanges();

    const firstLink = page.root?.querySelector('a');
    const fallbackButton = page.root?.querySelector('button');
    expect(firstLink).toBeNull();
    expect(fallbackButton?.getAttribute('type')).toBe('button');

    fallbackButton?.click();
    expect(eventSpy).toHaveBeenCalled();

    const mockEvent = new MouseEvent('click');
    const preventDefaultSpy = jest.spyOn(mockEvent, 'preventDefault');
    component['handleClick'](mockEvent, component.items[0]);
    expect(preventDefaultSpy).toHaveBeenCalled();
  });
});
