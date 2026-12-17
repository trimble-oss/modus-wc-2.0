/**
 * WithTreeMenu story behavior split by theme.
 *
 * | Concern | Connect | Modern / Classic |
 * |---------|---------|-------------------|
 * | Navbar ↔ side-nav sync (`handleMenuOpenChange`) | Shared | Shared |
 * | Stale `mainMenuOpenChange` after click-outside collapse (`suppressNextMenuOpen`) | Shared | Shared |
 * | Navbar click-outside while the pointer is inside the rail | Keep rail expanded | Keep rail expanded |
 * | Page click while `collapseOnClickOutside` is false | Keep rail expanded | Keep rail expanded |
 * | Navbar `mainMenuCloseOnClickOutside` is false | Hamburger only | Hamburger only |
 * | `expandedChange` submenu cleanup | Flyout + `blockExpand` | `collapseSubmenu()` only |
 * | Data row start slot | Flyout dropdown | `master_data` icon |
 * | `hideFlyout` / flyout timers | Yes | No |
 * | Collapsed rail CSS (hide labels, end slot, grid) | Yes | No |
 * | `min-width` 5rem collapsed rail | Story arg (Connect layout) | Default 4rem when arg omitted |
 */

import {
  isConnectSideNavTheme,
  SIDE_NAV_DATA_FLYOUT_MENU_GAP,
} from './modus-wc-side-navigation-tree-item-end-action.story-styles';

export { SIDE_NAV_STORY_MAIN_MENU_PANEL_CSS } from './modus-wc-side-navigation-with-tree-menu.story-demo';

/** Side-nav width transition (modus-wc-side-navigation.scss). */
export const WITH_TREE_MENU_SIDE_NAV_COLLAPSE_MS = 220;

type StoryNavbar = HTMLElement & {
  mainMenuOpen?: boolean;
  mainMenuCloseOnClickOutside?: boolean;
};

/** Navbar in the same story shell as a side navigation or navbar event. */
export const findLayoutNavbar = (
  node: EventTarget | null
): StoryNavbar | null => {
  if (!(node instanceof HTMLElement)) return null;
  return (
    (node
      .closest('.layout-with-navbar')
      ?.querySelector('modus-wc-navbar') as StoryNavbar | null) ?? null
  );
};

const writeMainMenuOpen = (navbar: Element | null, expanded: boolean) => {
  if (!navbar || !('mainMenuOpen' in navbar)) return;
  if (navbar.mainMenuOpen === expanded) return;
  navbar.mainMenuOpen = expanded;
};

/**
 * Keep hamburger `aria-expanded` equal to the rail.
 * Writes `mainMenuOpen` and does not emit `mainMenuOpenChange`. Controlled
 * parents should listen to the rail's `expandedChange` instead of treating
 * this write as a navbar event.
 * Runs after the current click so a collapse-on-click-outside from the
 * hamburger does not clear `mainMenuOpen` before that button toggles it.
 */
export const syncNavbarMainMenuOpen = (
  navbar: Element | null,
  expanded: boolean
) => {
  queueMicrotask(() => writeMainMenuOpen(navbar, expanded));
};

/**
 * A navbar close that the rail ignores. Put `mainMenuOpen` back so
 * `aria-expanded` and the next hamburger click follow the open rail.
 * Does not emit `mainMenuOpenChange`.
 */
export const keepNavbarOpenWithRail = (
  detail: boolean,
  sideNav: Element | null,
  navbar: Element | null
) => {
  if (!detail && sideNav && 'expanded' in sideNav && sideNav.expanded) {
    writeMainMenuOpen(navbar, true);
  }
};

/** True when the navbar still dismisses its own main menu on an outside click. */
export const navbarDismissesMainMenuOnClickOutside = (
  navbar: { mainMenuCloseOnClickOutside?: boolean } | null
) => navbar?.mainMenuCloseOnClickOutside !== false;

export type WithTreeMenuFlyoutState = {
  dataIconDropdown: HTMLElement | null;
  flyoutOpenTimer: ReturnType<typeof setTimeout> | null;
  collapseFlyoutTimer: ReturnType<typeof setTimeout> | null;
};

export type WithTreeMenuMenuOpenSuppress = {
  get: () => boolean;
  set: (value: boolean) => void;
};

/** Path of the click currently dispatching. Navbar click-outside emits during that click. */
let documentClickPath: EventTarget[] = [];
let documentClickPathWired = false;

const noteDocumentClickPath = (path: EventTarget[]) => {
  documentClickPath = path;
};

/** True when the in-flight document click is inside the side navigation host. */
const documentClickIsInside = (node: EventTarget | null) =>
  Boolean(node && documentClickPath.includes(node));

const pathIncludesNode = (node: EventTarget | null) =>
  Boolean(
    node instanceof Node &&
    documentClickPath.some(
      (target) =>
        target === node || (target instanceof Node && node.contains(target))
    )
  );

/**
 * Enter/Space on modus-wc-button emits from keydown and cancels the click, so
 * the cached pointer path must not decide that keyboard toggle.
 */
const isExplicitMainMenuToggle = (navbar: EventTarget | null) => {
  if (documentClickPath.length === 0) return true;
  if (!(navbar instanceof Element)) return false;
  return pathIncludesNode(navbar.querySelector('[aria-label="Main menu"]'));
};

const collapseOnClickOutside = (sideNav: EventTarget | null) =>
  !(
    sideNav &&
    'collapseOnClickOutside' in sideNav &&
    (sideNav as { collapseOnClickOutside?: boolean }).collapseOnClickOutside ===
      false
  );

/**
 * Navbar click-outside emits false for every click outside its panel.
 * Keep the rail open for a click inside it, and for a page click when the
 * rail is not set to collapse on click outside. Hamburger pointer and
 * keyboard toggles still apply.
 */
export const shouldApplyMainMenuToSideNav = (
  detail: boolean,
  sideNav: EventTarget | null,
  navbar: EventTarget | null
) => {
  if (detail) return true;
  if (documentClickIsInside(sideNav)) return false;
  if (collapseOnClickOutside(sideNav)) return true;
  return isExplicitMainMenuToggle(navbar);
};

const wireDocumentClickPath = () => {
  if (documentClickPathWired || typeof document === 'undefined') return;
  documentClickPathWired = true;
  document.addEventListener(
    'click',
    (event: MouseEvent) => {
      noteDocumentClickPath(
        typeof event.composedPath === 'function'
          ? event.composedPath()
          : event.target
            ? [event.target]
            : []
      );
    },
    true
  );
  document.addEventListener('keydown', () => noteDocumentClickPath([]), true);
};

wireDocumentClickPath();

const cancelPendingFlyoutOpen = (state: WithTreeMenuFlyoutState) => {
  if (state.flyoutOpenTimer) {
    clearTimeout(state.flyoutOpenTimer);
    state.flyoutOpenTimer = null;
  }
  if (state.collapseFlyoutTimer) {
    clearTimeout(state.collapseFlyoutTimer);
    state.collapseFlyoutTimer = null;
  }
};

export const hideWithTreeMenuFlyout = (state: WithTreeMenuFlyoutState) => {
  cancelPendingFlyoutOpen(state);
  if (state.dataIconDropdown) {
    (
      state.dataIconDropdown as HTMLElement & { menuVisible: boolean }
    ).menuVisible = false;
  }
};

export const setWithTreeMenuDataFlyoutDisabled = (
  state: WithTreeMenuFlyoutState,
  disabled: boolean
) => {
  if (state.dataIconDropdown) {
    (state.dataIconDropdown as HTMLElement & { disabled: boolean }).disabled =
      disabled;
  }
};

const syncDataFlyoutMenuOffset = (state: WithTreeMenuFlyoutState) => {
  if (!state.dataIconDropdown) return;

  const sideNavHost = state.dataIconDropdown.closest(
    'modus-wc-side-navigation'
  );
  const navPanel = sideNavHost?.querySelector(
    '.modus-wc-side-navigation'
  ) as HTMLElement | null;
  const button = state.dataIconDropdown.querySelector('modus-wc-button');

  if (!navPanel || !button) return;

  const navRect = navPanel.getBoundingClientRect();
  const btnRect = button.getBoundingClientRect();
  const triggerRect = state.dataIconDropdown.getBoundingClientRect();
  const anchorRight = Math.max(btnRect.right, triggerRect.right);
  const offset = Math.round(
    navRect.right - anchorRight + SIDE_NAV_DATA_FLYOUT_MENU_GAP
  );

  (state.dataIconDropdown as HTMLElement & { menuOffset: number }).menuOffset =
    offset;
};

export const openWithTreeMenuDataFlyout = (
  state: WithTreeMenuFlyoutState,
  defer = false
) => {
  if (!isConnectSideNavTheme()) return;

  cancelPendingFlyoutOpen(state);

  const open = () => {
    state.flyoutOpenTimer = null;
    if (state.dataIconDropdown) {
      syncDataFlyoutMenuOffset(state);
      (
        state.dataIconDropdown as HTMLElement & {
          menuVisible: boolean;
        }
      ).menuVisible = true;
    }
  };

  if (defer) {
    state.flyoutOpenTimer = setTimeout(open, 0);
  } else {
    open();
  }
};

const collapseSubmenuInline = (treeItem: Element) => {
  const submenu = treeItem.querySelector('.modus-wc-menu-dropdown');
  const liElement = treeItem.querySelector(':scope > li');

  if (!submenu || !liElement) return;

  submenu.classList.remove('modus-wc-menu-dropdown-show');
  liElement.classList.remove('modus-wc-menu-item-expanded');
  liElement.classList.remove('modus-wc-menu-dropdown-show');

  const host = treeItem as unknown as { isExpanded?: boolean };
  if (host && 'isExpanded' in host) {
    host.isExpanded = false;
  }
};

const openDataSubmenuInline = (dataItem: Element) => {
  const submenu = dataItem.querySelector('.modus-wc-menu-dropdown');
  const liElement = dataItem.querySelector(':scope > li');

  if (
    !submenu ||
    !liElement ||
    submenu.classList.contains('modus-wc-menu-dropdown-show')
  ) {
    return;
  }

  submenu.classList.add('modus-wc-menu-dropdown-show');
  liElement.classList.add('modus-wc-menu-item-expanded');
  liElement.classList.add('modus-wc-menu-dropdown-show');

  const host = dataItem as unknown as { isExpanded?: boolean };
  if (host && 'isExpanded' in host) {
    host.isExpanded = true;
  }
};

const getSelectedTreeItem = (root: HTMLElement) => {
  const items = Array.from(root.querySelectorAll('modus-wc-tree-item'));
  for (const item of items) {
    if ((item as HTMLElement & { selected?: boolean }).selected) {
      return item as HTMLElement;
    }
  }
  return null;
};

const selectionInDataSection = (root: HTMLElement) => {
  const selected = getSelectedTreeItem(root);
  if (!selected) return false;
  if (selected.getAttribute('value') === 'data') return true;
  return Boolean(
    selected.closest('modus-wc-tree-item[value="data"] modus-wc-tree-menu')
  );
};

const shouldOpenDataFlyoutOnCollapse = (root: HTMLElement) =>
  getSelectedTreeItem(root)?.getAttribute('value') === 'data';

const collapseTreeSubmenus = (eventSource: HTMLElement) => {
  eventSource.querySelectorAll('modus-wc-tree-item').forEach((treeItem) => {
    const item = treeItem as unknown as {
      hasSubmenu?: boolean;
      collapseSubmenu?: () => Promise<void>;
    };
    if (item.hasSubmenu && typeof item.collapseSubmenu === 'function') {
      void item.collapseSubmenu();
    }
  });
};

/** Modern/Classic: same pattern as WithSubmenu — no flyout or blockExpand. */
export const handleWithTreeMenuExpandedChangeClassicModern = (
  e: CustomEvent<boolean>,
  eventSource: HTMLElement,
  menuOpenSuppress: WithTreeMenuMenuOpenSuppress
) => {
  if (!e.detail) {
    const navbar = findLayoutNavbar(eventSource);
    syncNavbarMainMenuOpen(navbar, false);
    if (navbarDismissesMainMenuOnClickOutside(navbar)) {
      menuOpenSuppress.set(true);
    }
    collapseTreeSubmenus(eventSource);
  }
};

/** Connect: flyout, blockExpand, and inline submenu coordination. */
export const handleWithTreeMenuExpandedChangeConnect = (
  e: CustomEvent<boolean>,
  eventSource: HTMLElement,
  flyoutState: WithTreeMenuFlyoutState,
  menuOpenSuppress: WithTreeMenuMenuOpenSuppress
) => {
  hideWithTreeMenuFlyout(flyoutState);

  const treeItems = eventSource.querySelectorAll('modus-wc-tree-item');

  if (e.detail) {
    setWithTreeMenuDataFlyoutDisabled(flyoutState, true);
    treeItems.forEach((treeItem) => {
      const item = treeItem as unknown as {
        hasSubmenu?: boolean;
        blockExpand?: boolean;
      };
      if (item.hasSubmenu) {
        item.blockExpand = false;
      }
    });

    if (selectionInDataSection(eventSource)) {
      const dataItem = eventSource.querySelector(
        'modus-wc-tree-item[value="data"]'
      );
      if (dataItem) {
        setTimeout(() => openDataSubmenuInline(dataItem), 0);
      }
    }
  } else {
    const navbar = findLayoutNavbar(eventSource);
    syncNavbarMainMenuOpen(navbar, false);
    if (navbarDismissesMainMenuOnClickOutside(navbar)) {
      menuOpenSuppress.set(true);
    }
    setWithTreeMenuDataFlyoutDisabled(flyoutState, false);

    treeItems.forEach((treeItem) => {
      const item = treeItem as unknown as {
        hasSubmenu?: boolean;
        blockExpand?: boolean;
        collapseSubmenu?: () => Promise<void>;
      };
      if (item.hasSubmenu) {
        item.blockExpand = true;
        collapseSubmenuInline(treeItem);

        if (typeof item.collapseSubmenu === 'function') {
          void item.collapseSubmenu();
        }
      }
    });

    if (shouldOpenDataFlyoutOnCollapse(eventSource)) {
      flyoutState.collapseFlyoutTimer = setTimeout(() => {
        flyoutState.collapseFlyoutTimer = null;
        openWithTreeMenuDataFlyout(flyoutState);
      }, WITH_TREE_MENU_SIDE_NAV_COLLAPSE_MS);
    }
  }
};

/** Navbar hamburger ↔ side-nav expanded (all themes). */
export const handleWithTreeMenuMenuOpenChange = (
  e: CustomEvent<boolean>,
  menuOpenSuppress: WithTreeMenuMenuOpenSuppress
) => {
  const eventSource = e.target as HTMLElement;
  const storyContainer = eventSource?.closest('.layout-with-navbar');
  const sideNav = storyContainer
    ? storyContainer.querySelector('modus-wc-side-navigation')
    : document.querySelector('modus-wc-side-navigation');

  if (
    sideNav &&
    !shouldApplyMainMenuToSideNav(e.detail, sideNav, eventSource)
  ) {
    // This close does not change the rail. Clear the one-shot so the
    // next hamburger open can expand it, and keep aria-expanded open.
    if (!e.detail) {
      menuOpenSuppress.set(false);
      keepNavbarOpenWithRail(e.detail, sideNav, eventSource);
    }
    return;
  }

  if (menuOpenSuppress.get() && e.detail) {
    menuOpenSuppress.set(false);
    return;
  }
  menuOpenSuppress.set(false);

  if (sideNav) {
    (sideNav as HTMLElement & { expanded: boolean }).expanded = e.detail;
  }
};

export const resetWithTreeMenuForNonConnectTheme = (
  flyoutState: WithTreeMenuFlyoutState
) => {
  hideWithTreeMenuFlyout(flyoutState);
  setWithTreeMenuDataFlyoutDisabled(flyoutState, true);

  document
    .querySelectorAll(
      'modus-wc-side-navigation.side-navigation modus-wc-tree-item'
    )
    .forEach((treeItem) => {
      const item = treeItem as unknown as {
        hasSubmenu?: boolean;
        blockExpand?: boolean;
      };
      if (item.hasSubmenu) {
        item.blockExpand = false;
      }
    });
};
