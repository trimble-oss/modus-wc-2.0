const h=`/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
[data-theme=modus-classic-light] modus-wc-accordion modus-wc-collapse:first-child .modus-wc-collapse,
[data-theme=modus-classic-dark] modus-wc-accordion modus-wc-collapse:first-child .modus-wc-collapse {
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
}
[data-theme=modus-classic-light] modus-wc-accordion modus-wc-collapse:not(:first-child):not(:last-child) .modus-wc-collapse,
[data-theme=modus-classic-dark] modus-wc-accordion modus-wc-collapse:not(:first-child):not(:last-child) .modus-wc-collapse {
  border-radius: 0;
}
[data-theme=modus-classic-light] modus-wc-accordion modus-wc-collapse:last-child .modus-wc-collapse,
[data-theme=modus-classic-dark] modus-wc-accordion modus-wc-collapse:last-child .modus-wc-collapse {
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}

[data-theme=modus-classic-light] modus-wc-accordion .modus-wc-collapse {
  border: var(--modus-wc-border-width-xs) solid var(--modus-wc-color-gray-2);
}

[data-theme=modus-classic-dark] modus-wc-accordion .modus-wc-collapse {
  border: var(--modus-wc-border-width-xs) solid var(--modus-wc-color-gray-8);
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-alert .modus-wc-alert {
  align-content: center;
  align-items: center;
}
modus-wc-alert .modus-wc-alert.modus-wc-alert--expandable {
  align-items: flex-start;
}
modus-wc-alert .modus-wc-alert {
  backdrop-filter: blur(var(--modus-wc-spacing-lg));
  background-color: var(--modus-wc-color-base-page);
  border-color: var(--modus-wc-color-base-200);
  border-radius: var(--alert-border-radius, var(--modus-wc-border-radius-md));
  border-style: solid;
  border-width: var(--alert-border-width, var(--modus-wc-border-width-xs));
  border-left-width: var(--alert-border-left-width, 0.5rem);
  box-shadow: none;
  color: var(--modus-wc-color-base-content);
  display: flex;
  gap: var(--modus-wc-spacing-sm);
  min-height: 3.5rem;
  padding-block: var(--modus-wc-spacing-sm);
  padding-inline: var(--modus-wc-spacing-md);
  text-align: start;
}
modus-wc-alert .modus-wc-alert .modus-wc-alert-icon {
  flex-shrink: 0;
}
modus-wc-alert .modus-wc-alert .modus-wc-alert-content {
  flex: auto;
  min-width: 0;
}
modus-wc-alert .modus-wc-alert .modus-wc-alert-content--expandable {
  display: flex;
  flex-direction: column;
  gap: var(--modus-wc-spacing-2xs);
}
modus-wc-alert .modus-wc-alert .modus-wc-alert-expandable-body {
  display: flex;
  flex-direction: column;
  gap: var(--modus-wc-spacing-2xs);
  max-width: 100%;
  min-width: 0;
  width: 100%;
}
modus-wc-alert .modus-wc-alert .modus-wc-alert-body-text--collapsed {
  -webkit-box-orient: vertical;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  max-width: 100%;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
modus-wc-alert .modus-wc-alert .modus-wc-alert-expand-toggle {
  align-self: flex-start;
  background-color: transparent;
  border: none;
  border-radius: 0;
  box-shadow: none;
  color: var(--modus-wc-color-base-content);
  font-size: var(--modus-wc-font-size-sm);
  font-weight: var(--modus-wc-font-weight-normal);
  gap: var(--modus-wc-spacing-xs);
  line-height: 1.25rem;
  margin-block-start: 0;
  min-block-size: 1.25rem;
  min-inline-size: 0;
  padding-block: 0;
  padding-inline: 0;
}
modus-wc-alert .modus-wc-alert .modus-wc-alert-expand-toggle:active, modus-wc-alert .modus-wc-alert .modus-wc-alert-expand-toggle:hover {
  background-color: transparent;
  border-color: transparent;
  box-shadow: none;
  color: var(--modus-wc-color-base-content);
}
modus-wc-alert .modus-wc-alert .modus-wc-alert-expand-toggle:focus:not(:focus-visible) {
  background-color: transparent;
  border-color: transparent;
  box-shadow: none;
}
modus-wc-alert .modus-wc-alert .modus-wc-alert-expand-toggle:focus-visible {
  background-color: transparent;
  border: var(--modus-wc-border-width-xs) solid var(--modus-wc-color-base-content);
  box-shadow: none;
  color: var(--modus-wc-color-base-content);
  outline: none;
}
modus-wc-alert .modus-wc-alert .modus-wc-alert-expand-toggle-label {
  text-decoration: underline;
  text-underline-offset: 0.125rem;
}
modus-wc-alert .modus-wc-alert .modus-wc-alert-expand-toggle-icon {
  block-size: 0.75rem;
  font-size: var(--modus-wc-font-size-sm);
  inline-size: 0.75rem;
  line-height: 0.75rem;
}
modus-wc-alert .modus-wc-alert .title {
  font-size: var(--modus-wc-font-size-md);
  font-weight: var(--modus-wc-font-weight-bold);
}
modus-wc-alert .modus-wc-alert .description {
  font-size: var(--modus-wc-font-size-md);
}
modus-wc-alert .modus-wc-alert.modus-wc-alert-info {
  background-color: var(--modus-wc-color-blue-pale);
  border-color: var(--modus-wc-color-info-blue);
  color: var(--modus-wc-color-gray-10);
}
modus-wc-alert .modus-wc-alert.modus-wc-alert-error {
  background-color: rgba(251, 212, 215, 0.8);
  border-color: var(--modus-wc-color-red-dark);
  color: var(--modus-wc-color-gray-10);
}
@supports (background-color: color-mix(in sRGB, red 50%, blue)) {
  modus-wc-alert .modus-wc-alert.modus-wc-alert-error {
    background-color: color-mix(in sRGB, var(--modus-wc-color-red-pale) 80%, transparent);
  }
}
modus-wc-alert .modus-wc-alert.modus-wc-alert-success {
  background-color: rgba(224, 236, 207, 0.8);
  border-color: var(--modus-wc-color-green-dark);
  color: var(--modus-wc-color-gray-10);
}
@supports (background-color: color-mix(in sRGB, red 50%, blue)) {
  modus-wc-alert .modus-wc-alert.modus-wc-alert-success {
    background-color: color-mix(in sRGB, var(--modus-wc-color-success-pale) 80%, transparent);
  }
}
modus-wc-alert .modus-wc-alert.modus-wc-alert-warning {
  background-color: rgba(255, 245, 228, 0.6);
  border-color: var(--modus-wc-color-yellow-dark);
  color: var(--modus-wc-color-black);
}
@supports (background-color: color-mix(in sRGB, red 50%, blue)) {
  modus-wc-alert .modus-wc-alert.modus-wc-alert-warning {
    background-color: color-mix(in sRGB, var(--modus-wc-color-yellow-pale) 60%, transparent);
  }
}

[data-theme=modus-classic-light] modus-wc-alert .modus-wc-alert .modus-wc-alert-icon,
[data-theme=modus-modern-light] modus-wc-alert .modus-wc-alert .modus-wc-alert-icon {
  color: var(--modus-wc-color-gray-5);
}
[data-theme=modus-classic-light] modus-wc-alert .modus-wc-alert.modus-wc-alert-info .modus-wc-alert-icon,
[data-theme=modus-modern-light] modus-wc-alert .modus-wc-alert.modus-wc-alert-info .modus-wc-alert-icon {
  color: var(--modus-wc-color-info-blue);
}
[data-theme=modus-classic-light] modus-wc-alert .modus-wc-alert.modus-wc-alert-error .modus-wc-alert-icon,
[data-theme=modus-modern-light] modus-wc-alert .modus-wc-alert.modus-wc-alert-error .modus-wc-alert-icon {
  color: var(--modus-wc-color-red-dark);
}
[data-theme=modus-classic-light] modus-wc-alert .modus-wc-alert.modus-wc-alert-success .modus-wc-alert-icon,
[data-theme=modus-modern-light] modus-wc-alert .modus-wc-alert.modus-wc-alert-success .modus-wc-alert-icon {
  color: var(--modus-wc-color-green-dark);
}
[data-theme=modus-classic-light] modus-wc-alert .modus-wc-alert.modus-wc-alert-warning .modus-wc-alert-icon,
[data-theme=modus-modern-light] modus-wc-alert .modus-wc-alert.modus-wc-alert-warning .modus-wc-alert-icon {
  color: var(--modus-wc-color-yellow-dark);
}

[data-theme=modus-classic-light] modus-wc-alert .modus-wc-alert,
[data-theme=modus-classic-dark] modus-wc-alert .modus-wc-alert {
  border-left-width: 12px;
  border-radius: var(--modus-wc-border-radius-md);
  gap: var(--modus-wc-spacing-sm);
  min-height: 56px;
  padding-bottom: var(--modus-wc-spacing-sm);
  padding-top: var(--modus-wc-spacing-sm);
}

[data-theme=connect-dark] modus-wc-alert .modus-wc-alert,
[data-theme=modus-classic-dark] modus-wc-alert .modus-wc-alert,
[data-theme=modus-modern-dark] modus-wc-alert .modus-wc-alert {
  background-color: var(--modus-wc-color-gray-10);
  border-color: var(--modus-wc-color-gray-9);
  color: var(--modus-wc-color-gray-light);
}
[data-theme=connect-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-info,
[data-theme=modus-classic-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-info,
[data-theme=modus-modern-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-info {
  background-color: rgba(1, 154, 235, 0.3);
  border-color: var(--modus-wc-color-highlight-blue);
}
@supports (background-color: color-mix(in sRGB, red 50%, blue)) {
  [data-theme=connect-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-info,
  [data-theme=modus-classic-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-info,
  [data-theme=modus-modern-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-info {
    background-color: color-mix(in sRGB, var(--modus-wc-color-highlight-blue) 30%, transparent);
  }
}
[data-theme=connect-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-error,
[data-theme=modus-classic-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-error,
[data-theme=modus-modern-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-error {
  background-color: rgba(218, 33, 44, 0.5);
  border-color: var(--modus-wc-color-red-light);
}
@supports (background-color: color-mix(in sRGB, red 50%, blue)) {
  [data-theme=connect-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-error,
  [data-theme=modus-classic-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-error,
  [data-theme=modus-modern-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-error {
    background-color: color-mix(in sRGB, var(--modus-wc-color-red) 50%, transparent);
  }
}
[data-theme=connect-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-success,
[data-theme=modus-classic-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-success,
[data-theme=modus-modern-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-success {
  background-color: rgba(0, 102, 56, 0.5);
  border-color: var(--modus-wc-color-green-light);
}
@supports (background-color: color-mix(in sRGB, red 50%, blue)) {
  [data-theme=connect-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-success,
  [data-theme=modus-classic-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-success,
  [data-theme=modus-modern-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-success {
    background-color: color-mix(in sRGB, var(--modus-wc-color-success) 50%, transparent);
  }
}
[data-theme=connect-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-warning,
[data-theme=modus-classic-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-warning,
[data-theme=modus-modern-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-warning {
  background-color: rgba(251, 173, 38, 0.5);
  border-color: var(--modus-wc-color-yellow-light);
}
@supports (background-color: color-mix(in sRGB, red 50%, blue)) {
  [data-theme=connect-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-warning,
  [data-theme=modus-classic-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-warning,
  [data-theme=modus-modern-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-warning {
    background-color: color-mix(in sRGB, var(--modus-wc-color-yellow) 50%, transparent);
  }
}

[data-theme=connect-light] modus-wc-alert .modus-wc-alert.modus-wc-alert-warning,
[data-theme=connect-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-warning {
  background-color: #fff2cc;
  color: #6a6976;
  padding: var(--modus-wc-spacing-sm) var(--modus-wc-spacing-lg);
}
[data-theme=connect-light] modus-wc-alert .modus-wc-alert.modus-wc-alert-warning .title,
[data-theme=connect-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-warning .title {
  color: var(--modus-wc-color-gray-10);
  font-weight: var(--modus-wc-font-weight-semibold);
}
[data-theme=connect-light] modus-wc-alert .modus-wc-alert.modus-wc-alert-warning .description,
[data-theme=connect-dark] modus-wc-alert .modus-wc-alert.modus-wc-alert-warning .description {
  font-size: var(--modus-wc-font-size-sm);
  font-weight: var(--modus-wc-font-weight-semibold);
}
modus-wc-app-menu.modus-wc-app-menu {
  box-sizing: border-box;
  display: block;
  min-width: 0;
  text-align: start;
  width: fit-content;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel {
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);
  gap: var(--modus-wc-spacing-lg);
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel [slot=body] {
  display: flex;
  flex-direction: column;
  gap: var(--modus-wc-spacing-lg);
  overflow-y: auto;
  padding: var(--modus-wc-spacing-lg);
  padding-inline-end: 0;
  scrollbar-gutter: stable;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-header {
  align-content: center;
  align-items: center;
  align-self: stretch;
  display: flex;
  flex-wrap: wrap;
  gap: var(--modus-wc-spacing-sm);
  min-height: var(--modus-wc-size-sm);
  padding: 0 var(--modus-wc-spacing-lg);
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-header .modus-wc-app-menu-header-title {
  align-content: flex-start;
  align-items: flex-start;
  display: flex;
  flex: 1 0 0;
  flex-wrap: wrap;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-header .modus-wc-app-menu-header-end-content {
  align-items: center;
  display: flex;
  gap: var(--modus-wc-spacing-sm);
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-menu {
  padding: var(--modus-wc-spacing-sm) var(--modus-wc-spacing-lg);
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items {
  padding: 0 var(--modus-wc-spacing-xs);
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items li.modus-wc-menu-item-active,
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-menu-item button:active {
  background-color: transparent;
  color: inherit;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items {
  /* Keyboard focus lives on \`.modus-wc-app-menu-item-row\` (the row owns the tab
     stop and key handling). The inner menu-item paints its hover
     background on top of any outline placed on the row, so we paint
     the focus outline on the inner menu-item element instead. The
     second selector overrides the global menu-item hover rule
     (\`outline: none\`) so the ring stays visible while hovering. */
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-app-menu-item-row:focus-visible {
  outline: none;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-app-menu-item-row:focus-visible modus-wc-menu-item .modus-wc-menu-item,
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-app-menu-item-row:focus-visible modus-wc-menu-item .modus-wc-menu-item:hover {
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: -2px;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-app-menu-item-row {
  align-items: center;
  display: flex;
  margin-inline: calc(-1 * var(--modus-wc-spacing-xs));
  max-width: 256px;
  position: relative;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-app-menu-item-row .modus-wc-app-menu-drag-icon {
  color: var(--modus-wc-color-base-content);
  position: absolute;
  transform: translateX(-10%);
  z-index: 1;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-app-menu-item-row > modus-wc-menu-item {
  flex: 1;
  min-width: 0;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-app-menu-item-row.modus-wc-app-menu-draggable-item {
  cursor: grab;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-app-menu-item-row.modus-wc-app-menu-draggable-item .modus-wc-app-menu-drag-icon {
  cursor: grab;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-app-menu-item-row.modus-wc-app-menu-draggable-item {
  /* Row is draggable; inner menu button would otherwise use pointer/default and shrink the grab hit visually. */
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-app-menu-item-row.modus-wc-app-menu-draggable-item modus-wc-menu-item .modus-wc-menu-item button,
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-app-menu-item-row.modus-wc-app-menu-draggable-item modus-wc-menu-item .modus-wc-menu-item button .modus-wc-menu-item-content,
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-app-menu-item-row.modus-wc-app-menu-draggable-item modus-wc-menu-item .modus-wc-menu-item button .modus-wc-menu-item-content * {
  cursor: grab;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-app-menu-item-row.modus-wc-app-menu-draggable-item modus-wc-menu-item .modus-wc-menu-item button:active,
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-app-menu-item-row.modus-wc-app-menu-draggable-item modus-wc-menu-item .modus-wc-menu-item button:active .modus-wc-menu-item-content,
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-app-menu-item-row.modus-wc-app-menu-draggable-item modus-wc-menu-item .modus-wc-menu-item button:active .modus-wc-menu-item-content * {
  cursor: grabbing;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items {
  /* No explicit width here: the menu item naturally fills its row,
     which is constrained by the surrounding \`modus-wc-panel\` width
     and its body padding. */
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-menu-item button {
  min-width: 0;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-menu-item button .modus-wc-menu-item-content {
  gap: var(--modus-wc-spacing-lg);
  min-width: 0;
  width: 100%;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-menu-item button .modus-wc-menu-item-labels {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  padding-inline-start: 0;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-menu-item button .modus-wc-menu-item-labels > div:not(.modus-wc-menu-item-sublabel) {
  max-width: 100%;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-menu-item button .modus-wc-menu-item-labels > modus-wc-tooltip {
  display: block;
  flex: 1;
  max-width: 100%;
  min-width: 0;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-menu-item button .modus-wc-menu-item-labels > modus-wc-tooltip > div {
  max-width: 100%;
  min-width: 0;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-menu-item button .modus-wc-menu-item-labels > modus-wc-tooltip > div > div:first-child {
  max-width: 100%;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-menu-item button .modus-wc-menu-item-content [slot=start-icon] {
  align-items: center;
  display: inline-flex;
  flex-shrink: 0;
  padding-inline-end: 0;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-items .modus-wc-menu-item button .modus-wc-menu-item-content [slot=start-icon] .modus-wc-app-menu-app-logo {
  height: var(--modus-wc-input-height-sm);
  width: var(--modus-wc-input-height-sm);
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-grid {
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: var(--modus-wc-spacing-sm);
  margin-inline: auto;
  width: fit-content;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-grid-row {
  align-self: stretch;
  display: grid;
  gap: 0 var(--modus-wc-spacing-sm);
  /* minmax(0, 1fr) prevents a long label from making its column wider
     than the others, so all three items share equal space per row. */
  grid-template-columns: repeat(3, minmax(0, 1fr));
  justify-items: stretch;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-grid-item {
  align-items: center;
  border-radius: var(--modus-wc-border-radius-sm);
  display: flex;
  flex-direction: column;
  padding: var(--modus-wc-spacing-lg) var(--modus-wc-spacing-xs);
  position: relative;
  width: var(--modus-wc-spacing-20);
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-grid-item > modus-wc-icon {
  align-items: center;
  display: inline-flex;
  inset-inline-end: 0;
  justify-content: center;
  position: absolute;
  top: 0;
  width: var(--modus-wc-size-xs);
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-grid-item:hover {
  background-color: var(--modus-wc-color-base-100);
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-grid-item {
  /* Focus outline that persists alongside the hover background. */
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-grid-item:focus-visible {
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: -2px;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-grid-emblem {
  aspect-ratio: 1/1;
  flex: 1 0 0;
  min-height: var(--modus-wc-size-xs);
  min-width: var(--modus-wc-size-xs);
  width: var(--modus-wc-line-height-h0);
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-grid-item-label {
  align-self: stretch;
  -webkit-box-orient: vertical;
  color: var(--modus-wc-color-base-content);
  display: -webkit-box;
  -webkit-line-clamp: 1;
  line-height: var(--modus-wc-font-size-2xl);
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-draggable-item {
  cursor: grab;
  transition: box-shadow 0.2s ease;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-draggable-item:active {
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
  cursor: grabbing;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-grabbed-item {
  background-color: var(--modus-wc-color-base-200);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: -2px;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-drag-source {
  opacity: 0.3;
}
modus-wc-app-menu.modus-wc-app-menu .modus-wc-panel .modus-wc-app-menu-drop-target {
  border-radius: var(--modus-wc-border-radius-sm);
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: -2px;
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-autocomplete:has(modus-wc-text-input > label > input[disabled])[disabled], modus-wc-autocomplete:has(modus-wc-text-input > label > input[disabled]):has(input[disabled], textarea[disabled], select[disabled]), modus-wc-autocomplete:has(modus-wc-autocomplete-multi-select--disabled)[disabled], modus-wc-autocomplete:has(modus-wc-autocomplete-multi-select--disabled):has(input[disabled], textarea[disabled], select[disabled]) {
  opacity: var(--modus-wc-opacity-overlay);
}
modus-wc-autocomplete:has(modus-wc-text-input > label > input[disabled])[disabled] input:disabled,
modus-wc-autocomplete:has(modus-wc-text-input > label > input[disabled])[disabled] textarea:disabled,
modus-wc-autocomplete:has(modus-wc-text-input > label > input[disabled])[disabled] select:disabled, modus-wc-autocomplete:has(modus-wc-text-input > label > input[disabled]):has(input[disabled], textarea[disabled], select[disabled]) input:disabled,
modus-wc-autocomplete:has(modus-wc-text-input > label > input[disabled]):has(input[disabled], textarea[disabled], select[disabled]) textarea:disabled,
modus-wc-autocomplete:has(modus-wc-text-input > label > input[disabled]):has(input[disabled], textarea[disabled], select[disabled]) select:disabled, modus-wc-autocomplete:has(modus-wc-autocomplete-multi-select--disabled)[disabled] input:disabled,
modus-wc-autocomplete:has(modus-wc-autocomplete-multi-select--disabled)[disabled] textarea:disabled,
modus-wc-autocomplete:has(modus-wc-autocomplete-multi-select--disabled)[disabled] select:disabled, modus-wc-autocomplete:has(modus-wc-autocomplete-multi-select--disabled):has(input[disabled], textarea[disabled], select[disabled]) input:disabled,
modus-wc-autocomplete:has(modus-wc-autocomplete-multi-select--disabled):has(input[disabled], textarea[disabled], select[disabled]) textarea:disabled,
modus-wc-autocomplete:has(modus-wc-autocomplete-multi-select--disabled):has(input[disabled], textarea[disabled], select[disabled]) select:disabled {
  opacity: 1;
}
modus-wc-autocomplete:has(modus-wc-text-input > label > input[disabled])[disabled] modus-wc-text-input:has(input[disabled]),
modus-wc-autocomplete:has(modus-wc-text-input > label > input[disabled])[disabled] modus-wc-textarea:has(textarea[disabled]),
modus-wc-autocomplete:has(modus-wc-text-input > label > input[disabled])[disabled] modus-wc-select:has(select[disabled]), modus-wc-autocomplete:has(modus-wc-text-input > label > input[disabled]):has(input[disabled], textarea[disabled], select[disabled]) modus-wc-text-input:has(input[disabled]),
modus-wc-autocomplete:has(modus-wc-text-input > label > input[disabled]):has(input[disabled], textarea[disabled], select[disabled]) modus-wc-textarea:has(textarea[disabled]),
modus-wc-autocomplete:has(modus-wc-text-input > label > input[disabled]):has(input[disabled], textarea[disabled], select[disabled]) modus-wc-select:has(select[disabled]), modus-wc-autocomplete:has(modus-wc-autocomplete-multi-select--disabled)[disabled] modus-wc-text-input:has(input[disabled]),
modus-wc-autocomplete:has(modus-wc-autocomplete-multi-select--disabled)[disabled] modus-wc-textarea:has(textarea[disabled]),
modus-wc-autocomplete:has(modus-wc-autocomplete-multi-select--disabled)[disabled] modus-wc-select:has(select[disabled]), modus-wc-autocomplete:has(modus-wc-autocomplete-multi-select--disabled):has(input[disabled], textarea[disabled], select[disabled]) modus-wc-text-input:has(input[disabled]),
modus-wc-autocomplete:has(modus-wc-autocomplete-multi-select--disabled):has(input[disabled], textarea[disabled], select[disabled]) modus-wc-textarea:has(textarea[disabled]),
modus-wc-autocomplete:has(modus-wc-autocomplete-multi-select--disabled):has(input[disabled], textarea[disabled], select[disabled]) modus-wc-select:has(select[disabled]) {
  opacity: 1;
}

.modus-wc-autocomplete {
  display: inline-block;
  position: relative;
  width: 100%;
}
.modus-wc-autocomplete-xs {
  height: var(--modus-wc-size-xs);
  min-height: var(--modus-wc-size-xs);
}
.modus-wc-autocomplete-sm {
  height: var(--modus-wc-size-sm);
  min-height: var(--modus-wc-size-sm);
}
.modus-wc-autocomplete-md {
  height: var(--modus-wc-size-md);
  min-height: var(--modus-wc-size-md);
}
.modus-wc-autocomplete-lg {
  height: var(--modus-wc-size-lg);
  min-height: var(--modus-wc-size-lg);
}
.modus-wc-autocomplete-xl {
  height: var(--modus-wc-size-xl);
  min-height: var(--modus-wc-size-xl);
}
.modus-wc-autocomplete modus-wc-loader {
  display: flex;
  justify-content: center;
}
.modus-wc-autocomplete .modus-wc-autocomplete-multi-select {
  align-items: flex-start;
  background-color: transparent;
  display: flex;
  height: auto;
  min-height: fit-content;
  padding: var(--modus-wc-spacing-xs);
}
.modus-wc-autocomplete .modus-wc-autocomplete-multi-select:disabled, .modus-wc-autocomplete .modus-wc-autocomplete-multi-select:has(> :is(input, select, textarea)[disabled]), .modus-wc-autocomplete .modus-wc-autocomplete-multi-select.modus-wc-input-disabled, .modus-wc-autocomplete .modus-wc-autocomplete-multi-select:has(.modus-wc-autocomplete-multi-select--disabled) {
  background-color: var(--modus-wc-color-base-200);
  border: none;
  color: var(--modus-wc-color-base-inverted);
}
.modus-wc-autocomplete .modus-wc-autocomplete-multi-select--error {
  border-color: var(--modus-wc-color-error) !important;
}
.modus-wc-autocomplete .modus-wc-autocomplete-multi-select--info {
  border-color: var(--modus-wc-color-info) !important;
}
.modus-wc-autocomplete .modus-wc-autocomplete-multi-select--success {
  border-color: var(--modus-wc-color-success) !important;
}
.modus-wc-autocomplete .modus-wc-autocomplete-multi-select--warning {
  border-color: var(--modus-wc-color-warning) !important;
}
.modus-wc-autocomplete .modus-wc-autocomplete-multi-select .modus-wc-autocomplete-search-icon {
  align-self: center;
  flex-shrink: 0;
}
.modus-wc-autocomplete .modus-wc-autocomplete-multi-select.modus-wc-input-sm .modus-wc-autocomplete-search-icon {
  height: var(--modus-wc-line-height-sm);
  width: var(--modus-wc-line-height-sm);
}
.modus-wc-autocomplete .modus-wc-autocomplete-multi-select.modus-wc-input-md .modus-wc-autocomplete-search-icon {
  height: var(--modus-wc-line-height-md);
  width: var(--modus-wc-line-height-md);
}
.modus-wc-autocomplete .modus-wc-autocomplete-multi-select.modus-wc-input-lg .modus-wc-autocomplete-search-icon {
  height: var(--modus-wc-line-height-lg);
  width: var(--modus-wc-line-height-lg);
}
.modus-wc-autocomplete .modus-wc-autocomplete-multi-select:focus, .modus-wc-autocomplete .modus-wc-autocomplete-multi-select:focus-within {
  box-shadow: none !important;
  outline: none !important;
}
.modus-wc-autocomplete .modus-wc-autocomplete-multi-select .modus-wc-autocomplete-content {
  align-content: flex-start;
  align-items: center;
  display: flex;
  flex: 1;
  flex-wrap: wrap;
  gap: 0.25rem;
  min-height: fit-content;
  min-width: 0;
}
.modus-wc-autocomplete .modus-wc-autocomplete-multi-select .modus-wc-autocomplete-content .modus-wc-text-input:focus-within {
  border: none !important;
}
.modus-wc-autocomplete .modus-wc-autocomplete-multi-select .modus-wc-autocomplete-button-container {
  align-items: center;
  align-self: center;
  display: none;
  flex-shrink: 0;
  justify-content: center;
}
.modus-wc-autocomplete .modus-wc-autocomplete-multi-select .modus-wc-autocomplete-button-container:not(:empty) {
  display: flex;
}
.modus-wc-autocomplete .modus-wc-autocomplete-multi-select .modus-wc-autocomplete-button-container modus-wc-button {
  align-self: center;
  display: flex;
  margin: 0;
}
.modus-wc-autocomplete .modus-wc-autocomplete-multi-select .modus-wc-autocomplete-content modus-wc-chip {
  align-self: center;
  flex-shrink: 0;
}
.modus-wc-autocomplete .modus-wc-autocomplete-multi-select .modus-wc-autocomplete-content modus-wc-text-input {
  align-self: center;
  flex: 1 1 var(--modus-autocomplete-min-input-width, 60px);
  max-width: 100%;
  min-width: var(--modus-autocomplete-min-input-width, 60px);
}
.modus-wc-autocomplete .modus-wc-autocomplete-multi-select .modus-wc-autocomplete-content modus-wc-text-input input {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  width: 100%;
}
.modus-wc-autocomplete .modus-wc-autocomplete-multi-select .modus-wc-autocomplete-content modus-wc-text-input:only-child {
  flex: 1 1 100%;
}
.modus-wc-autocomplete .modus-wc-autocomplete-multi-select .modus-wc-autocomplete-content .modus-wc-autocomplete-more-indicator {
  align-items: center;
  align-self: center;
  display: flex;
  flex-shrink: 0;
  height: 32px;
  justify-content: center;
  padding: 0 8px;
}
.modus-wc-autocomplete .modus-wc-autocomplete-multi-select .modus-wc-autocomplete-content .modus-wc-autocomplete-more-indicator .modus-wc-autocomplete-more-text {
  background-color: var(--modus-wc-color-base-100);
  border-radius: var(--modus-wc-border-radius-sm);
  color: var(--modus-wc-color-base-content);
  font-size: var(--modus-wc-font-size-sm);
  font-weight: var(--modus-wc-font-weight-medium);
  padding: 4px 8px;
  text-align: center;
  white-space: nowrap;
}
.modus-wc-autocomplete > modus-wc-menu.menu-hidden {
  display: none;
}
.modus-wc-autocomplete > modus-wc-menu.menu-visible {
  display: contents;
}
.modus-wc-autocomplete ul.modus-wc-menu {
  border-radius: 0 0 var(--modus-wc-border-radius-md) var(--modus-wc-border-radius-md);
  display: block;
  left: 0;
  margin-top: var(--modus-wc-spacing-2xs);
  max-height: 320px;
  overflow: auto;
  position: absolute;
  top: 100%;
  width: 100%;
  z-index: 99;
}
.modus-wc-autocomplete .modus-wc-autocomplete-status {
  block-size: 1px;
  clip-path: inset(50%);
  inline-size: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
}
.modus-wc-autocomplete .modus-wc-autocomplete-no-results {
  padding: var(--modus-wc-spacing-md);
}
.modus-wc-autocomplete .modus-wc-autocomplete-no-results .icon-label {
  align-items: center;
  display: flex;
  justify-content: center;
}
.modus-wc-autocomplete .modus-wc-autocomplete-no-results .icon-label .modus-wc-autocomplete-search-icon {
  color: var(--modus-wc-color-base-content-low-contrast);
  height: 1.5rem;
  width: 1.5rem;
}
.modus-wc-autocomplete .modus-wc-autocomplete-no-results .icon-label .label {
  font-size: var(--modus-wc-font-size-md);
  font-weight: var(--modus-wc-font-weight-bold);
  margin-inline-start: var(--modus-wc-spacing-xs);
}
.modus-wc-autocomplete .modus-wc-autocomplete-no-results .sub-label {
  color: var(--modus-wc-color-base-content-low-contrast);
  font-size: var(--modus-wc-font-size-sm);
  text-align: center;
}

[data-theme=modus-modern-light] modus-wc-autocomplete .modus-wc-input-label,
[data-theme=modus-modern-dark] modus-wc-autocomplete .modus-wc-input-label,
[data-theme=modus-classic-light] modus-wc-autocomplete .modus-wc-input-label,
[data-theme=modus-classic-dark] modus-wc-autocomplete .modus-wc-input-label {
  padding-bottom: var(--modus-wc-spacing-sm);
}

[data-theme=modus-classic-light] modus-wc-autocomplete.modus-wc-autocomplete .modus-wc-autocomplete-multi-select--bordered,
[data-theme=modus-classic-dark] modus-wc-autocomplete.modus-wc-autocomplete .modus-wc-autocomplete-multi-select--bordered {
  border: var(--modus-wc-border-width-xs) solid var(--modus-wc-color-gray-6);
}
[data-theme=modus-classic-light] modus-wc-autocomplete.modus-wc-autocomplete .modus-wc-autocomplete-multi-select--bordered:focus-within,
[data-theme=modus-classic-dark] modus-wc-autocomplete.modus-wc-autocomplete .modus-wc-autocomplete-multi-select--bordered:focus-within {
  border-color: var(--modus-wc-color-highlight-blue);
  border-width: var(--modus-wc-border-width-sm);
}
[data-theme=modus-classic-light] modus-wc-autocomplete.modus-wc-autocomplete ul.modus-wc-menu,
[data-theme=modus-classic-dark] modus-wc-autocomplete.modus-wc-autocomplete ul.modus-wc-menu {
  box-shadow: 0 0 4px 0 rgba(54, 53, 69, 0.3);
}
[data-theme=modus-classic-light] modus-wc-autocomplete.modus-wc-autocomplete .modus-wc-text-input-readonly,
[data-theme=modus-classic-dark] modus-wc-autocomplete.modus-wc-autocomplete .modus-wc-text-input-readonly {
  background-color: var(--modus-wc-color-gray-10);
}
[data-theme=modus-classic-light] modus-wc-autocomplete.modus-wc-autocomplete .modus-wc-autocomplete-multi-select--disabled,
[data-theme=modus-classic-dark] modus-wc-autocomplete.modus-wc-autocomplete .modus-wc-autocomplete-multi-select--disabled {
  cursor: not-allowed;
  user-select: none;
}
[data-theme=modus-classic-light] modus-wc-autocomplete.modus-wc-autocomplete .modus-wc-autocomplete-multi-select--readonly .modus-wc-text-input-readonly,
[data-theme=modus-classic-dark] modus-wc-autocomplete.modus-wc-autocomplete .modus-wc-autocomplete-multi-select--readonly .modus-wc-text-input-readonly {
  border: none;
}

[data-theme=modus-classic-light] modus-wc-autocomplete.modus-wc-autocomplete .modus-wc-autocomplete-multi-select {
  background-color: var(--modus-wc-color-white);
}
[data-theme=modus-classic-light] modus-wc-autocomplete.modus-wc-autocomplete .modus-wc-autocomplete-multi-select--disabled,
[data-theme=modus-classic-light] modus-wc-autocomplete.modus-wc-autocomplete .modus-wc-autocomplete-multi-select--readonly,
[data-theme=modus-classic-light] modus-wc-autocomplete.modus-wc-autocomplete .modus-wc-text-input-readonly {
  background-color: var(--modus-wc-color-gray-0);
  border: none;
}
[data-theme=modus-classic-light] modus-wc-autocomplete.modus-wc-autocomplete .modus-wc-autocomplete-multi-select--readonly:focus-within {
  border: var(--modus-wc-border-width-sm) solid var(--modus-wc-color-highlight-blue);
}
[data-theme=modus-classic-light] modus-wc-autocomplete.modus-wc-autocomplete ul.modus-wc-menu {
  background-color: var(--modus-wc-color-white);
}

[data-theme=modus-classic-dark] modus-wc-autocomplete.modus-wc-autocomplete .modus-wc-autocomplete-multi-select {
  background-color: var(--modus-wc-color-gray-10);
}
[data-theme=modus-classic-dark] modus-wc-autocomplete.modus-wc-autocomplete .modus-wc-autocomplete-no-results .sub-label {
  color: var(--modus-wc-color-white);
}
[data-theme=modus-classic-dark] modus-wc-autocomplete.modus-wc-autocomplete ul.modus-wc-menu {
  background-color: var(--modus-wc-color-gray-10);
}

[data-theme=modus-modern-light] modus-wc-autocomplete.modus-wc-autocomplete ul.modus-wc-menu {
  background-color: var(--modus-wc-color-base-page);
}
[data-theme=modus-modern-light] modus-wc-autocomplete.modus-wc-autocomplete .modus-wc-autocomplete-multi-select .modus-wc-autocomplete-content .modus-wc-text-input:focus-within {
  outline: unset;
}

[data-theme=modus-modern-dark] modus-wc-autocomplete.modus-wc-autocomplete ul.modus-wc-menu {
  background-color: var(--modus-wc-color-base-page);
}
[data-theme=modus-modern-dark] modus-wc-autocomplete.modus-wc-autocomplete .modus-wc-autocomplete-multi-select .modus-wc-autocomplete-content .modus-wc-text-input:focus-within {
  outline: unset;
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-avatar {
  display: inline-flex;
}

modus-wc-avatar .modus-wc-avatar .initials {
  align-items: center;
  background-color: var(--modus-wc-color-neutral);
  color: var(--modus-wc-color-neutral-content);
  display: flex;
  font-weight: 600;
  height: 100%;
  justify-content: center;
  text-transform: uppercase;
  width: 100%;
}
modus-wc-avatar .modus-wc-avatar .no-image {
  align-items: center;
  background-color: var(--modus-wc-color-base-200);
  color: var(--modus-wc-color-base-content);
  display: flex;
  justify-content: center;
}
modus-wc-avatar .modus-wc-avatar .modus-wc-w-8 {
  height: var(--modus-wc-size-xs);
  width: var(--modus-wc-size-xs);
}
modus-wc-avatar .modus-wc-avatar .modus-wc-w-8 .initials {
  font-size: var(--modus-wc-font-size-xs);
  line-height: var(--modus-wc-line-height-sm);
}
modus-wc-avatar .modus-wc-avatar .modus-wc-w-8 .modus-wc-icon {
  font-size: var(--modus-wc-font-size-md);
  line-height: 1;
}
modus-wc-avatar .modus-wc-avatar .modus-wc-w-12 {
  height: var(--modus-wc-size-sm);
  width: var(--modus-wc-size-sm);
}
modus-wc-avatar .modus-wc-avatar .modus-wc-w-12 .initials {
  font-size: var(--modus-wc-font-size-sm);
  line-height: 1.25rem;
}
modus-wc-avatar .modus-wc-avatar .modus-wc-w-12 .modus-wc-icon {
  font-size: var(--modus-wc-font-size-lg);
  line-height: 1;
}
modus-wc-avatar .modus-wc-avatar .modus-wc-w-16 {
  height: var(--modus-wc-size-md);
  width: var(--modus-wc-size-md);
}
modus-wc-avatar .modus-wc-avatar .modus-wc-w-16 .initials {
  font-size: var(--modus-wc-font-size-md);
  line-height: var(--modus-wc-line-height-md);
}
modus-wc-avatar .modus-wc-avatar .modus-wc-w-16 .modus-wc-icon {
  font-size: var(--modus-wc-font-size-xl);
  line-height: 1;
}
modus-wc-avatar .modus-wc-avatar .modus-wc-w-20 {
  height: var(--modus-wc-size-lg);
  width: var(--modus-wc-size-lg);
}
modus-wc-avatar .modus-wc-avatar .modus-wc-w-20 .initials {
  font-size: var(--modus-wc-font-size-lg);
  line-height: var(--modus-wc-line-height-md);
}
modus-wc-avatar .modus-wc-avatar .modus-wc-w-20 .modus-wc-icon {
  font-size: var(--modus-wc-font-size-3xl);
  line-height: 1;
}
modus-wc-avatar .modus-wc-avatar .modus-wc-w-24 {
  height: var(--modus-wc-size-xl);
  width: var(--modus-wc-size-xl);
}
modus-wc-avatar .modus-wc-avatar .modus-wc-w-24 .initials {
  font-size: var(--modus-wc-font-size-xl);
  line-height: var(--modus-wc-line-height-lg);
}
modus-wc-avatar .modus-wc-avatar .modus-wc-w-24 .modus-wc-icon {
  font-size: var(--modus-wc-line-height-h1);
  line-height: 1;
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-badge .modus-wc-badge {
  align-items: center;
  display: flex;
  font-weight: var(--modus-wc-font-weight-semibold);
  gap: var(--modus-wc-spacing-xs);
  height: fit-content;
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-sm {
  font-size: var(--modus-wc-font-size-xs);
  max-height: var(--modus-wc-size-xs);
  padding: var(--modus-wc-spacing-2xs) var(--modus-wc-spacing-xs);
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-md {
  font-size: var(--modus-wc-font-size-sm);
  padding: var(--modus-wc-spacing-xs) var(--modus-wc-spacing-sm);
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-lg {
  font-size: var(--modus-wc-font-size-md);
  padding: var(--modus-wc-spacing-sm) var(--modus-wc-spacing-md);
}
modus-wc-badge .modus-wc-badge:not(.modus-wc-badge-text):not(.modus-wc-badge-outlined) {
  border-radius: var(--modus-wc-border-radius-badge);
}
modus-wc-badge .modus-wc-badge:not(.modus-wc-badge-text):not(.modus-wc-badge-outlined).modus-wc-badge-primary {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
modus-wc-badge .modus-wc-badge:not(.modus-wc-badge-text):not(.modus-wc-badge-outlined).modus-wc-badge-secondary {
  background-color: var(--modus-wc-color-secondary);
  color: var(--modus-wc-color-secondary-content);
}
modus-wc-badge .modus-wc-badge:not(.modus-wc-badge-text):not(.modus-wc-badge-outlined).modus-wc-badge-neutral {
  background-color: var(--modus-wc-color-base-200);
  color: var(--modus-wc-color-base-content);
}
modus-wc-badge .modus-wc-badge:not(.modus-wc-badge-text):not(.modus-wc-badge-outlined).modus-wc-badge-success {
  background-color: var(--modus-wc-color-success);
  color: var(--modus-wc-color-success-content);
}
modus-wc-badge .modus-wc-badge:not(.modus-wc-badge-text):not(.modus-wc-badge-outlined).modus-wc-badge-warning {
  background-color: var(--modus-wc-color-warning);
  color: var(--modus-wc-color-warning-content);
}
modus-wc-badge .modus-wc-badge:not(.modus-wc-badge-text):not(.modus-wc-badge-outlined).modus-wc-badge-error {
  background-color: var(--modus-wc-color-error);
  color: var(--modus-wc-color-error-content);
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-default {
  align-items: center;
  background-color: var(--modus-wc-color-base-page);
  border: 1px solid var(--modus-wc-color-base-200);
  border-radius: var(--modus-wc-border-radius-badge);
  color: var(--modus-wc-color-base-inverted);
  gap: var(--modus-wc-spacing-xs);
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-high-contrast {
  background-color: var(--modus-wc-color-black);
  border-color: var(--modus-wc-color-base-content);
  color: var(--modus-wc-color-white);
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-counter {
  border-radius: 1rem;
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-text {
  background-color: transparent;
  border: none;
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-text.modus-wc-badge-default {
  color: var(--modus-wc-color-base-inverted);
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-text.modus-wc-badge-primary {
  color: var(--modus-wc-color-trimble-blue);
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-text.modus-wc-badge-secondary {
  color: var(--modus-wc-color-secondary);
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-text.modus-wc-badge-neutral {
  color: var(--modus-wc-color-gray-1);
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-text.modus-wc-badge-high-contrast {
  color: var(--modus-wc-color-base-content);
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-text.modus-wc-badge-success {
  color: var(--modus-wc-color-green-dark);
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-text.modus-wc-badge-warning {
  color: var(--modus-wc-color-warning);
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-text.modus-wc-badge-error {
  color: var(--modus-wc-color-error);
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-outlined {
  background-color: transparent;
  border-radius: var(--modus-wc-border-radius-badge);
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-outlined.modus-wc-badge-default {
  border-color: var(--modus-wc-color-base-inverted);
  color: var(--modus-wc-color-base-inverted);
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-outlined.modus-wc-badge-primary {
  border-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary);
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-outlined.modus-wc-badge-secondary {
  border-color: var(--modus-wc-color-secondary);
  color: var(--modus-wc-color-secondary);
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-outlined.modus-wc-badge-neutral {
  border-color: var(--modus-wc-color-base-200);
  color: var(--modus-wc-color-base-content);
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-outlined.modus-wc-badge-high-contrast {
  border-color: var(--modus-wc-color-base-content);
  color: var(--modus-wc-color-base-content);
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-outlined.modus-wc-badge-success {
  border-color: var(--modus-wc-color-success);
  color: var(--modus-wc-color-success);
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-outlined.modus-wc-badge-warning {
  border-color: var(--modus-wc-color-warning);
  color: var(--modus-wc-color-warning);
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-outlined.modus-wc-badge-error {
  border-color: var(--modus-wc-color-error);
  color: var(--modus-wc-color-error);
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-ellipse {
  border-radius: 9999px;
}
modus-wc-badge .modus-wc-badge.modus-wc-badge-rectangle {
  border-radius: var(--modus-wc-border-radius-md);
}

[data-theme=modus-classic-light] modus-wc-badge .modus-wc-badge,
[data-theme=modus-classic-dark] modus-wc-badge .modus-wc-badge {
  border: unset;
  font-weight: var(--modus-wc-font-weight-bold);
}
[data-theme=modus-classic-light] modus-wc-badge .modus-wc-badge.modus-wc-badge-default:not(.modus-wc-badge-text):not(.modus-wc-badge-outlined),
[data-theme=modus-classic-dark] modus-wc-badge .modus-wc-badge.modus-wc-badge-default:not(.modus-wc-badge-text):not(.modus-wc-badge-outlined) {
  background-color: var(--modus-wc-color-base-page);
  border: 1px solid var(--modus-wc-color-base-200);
  border-radius: var(--modus-wc-border-radius-badge);
  color: var(--modus-wc-color-base-inverted);
}
[data-theme=modus-classic-light] modus-wc-badge .modus-wc-badge.modus-wc-badge-secondary,
[data-theme=modus-classic-dark] modus-wc-badge .modus-wc-badge.modus-wc-badge-secondary {
  color: var(--modus-wc-color-gray-6);
}
[data-theme=modus-classic-light] modus-wc-badge .modus-wc-badge.modus-wc-badge-secondary:not(.modus-wc-badge-text):not(.modus-wc-badge-outlined),
[data-theme=modus-classic-dark] modus-wc-badge .modus-wc-badge.modus-wc-badge-secondary:not(.modus-wc-badge-text):not(.modus-wc-badge-outlined) {
  background-color: var(--modus-wc-color-gray-6);
  color: var(--modus-wc-color-white);
}
[data-theme=modus-classic-light] modus-wc-badge .modus-wc-badge:not(.modus-wc-badge-counter),
[data-theme=modus-classic-dark] modus-wc-badge .modus-wc-badge:not(.modus-wc-badge-counter) {
  border-radius: var(--modus-wc-border-radius-md);
}
[data-theme=modus-classic-light] modus-wc-badge .modus-wc-badge.modus-wc-badge-default:not(.modus-wc-badge-counter):not(.modus-wc-badge-outlined),
[data-theme=modus-classic-dark] modus-wc-badge .modus-wc-badge.modus-wc-badge-default:not(.modus-wc-badge-counter):not(.modus-wc-badge-outlined) {
  border-radius: var(--modus-wc-border-radius-badge);
}
[data-theme=modus-classic-light] modus-wc-badge .modus-wc-badge.modus-wc-badge-success:not(.modus-wc-badge-text):not(.modus-wc-badge-outlined),
[data-theme=modus-classic-dark] modus-wc-badge .modus-wc-badge.modus-wc-badge-success:not(.modus-wc-badge-text):not(.modus-wc-badge-outlined) {
  background-color: var(--modus-wc-color-green-dark);
}
[data-theme=modus-classic-light] modus-wc-badge .modus-wc-badge.modus-wc-badge-sm,
[data-theme=modus-classic-dark] modus-wc-badge .modus-wc-badge.modus-wc-badge-sm {
  border-radius: var(--modus-wc-border-radius-sm);
  font-size: var(--modus-wc-font-size-xs);
  height: 14px;
  padding: var(--modus-wc-spacing-2xs) var(--modus-wc-spacing-xs);
}
[data-theme=modus-classic-light] modus-wc-badge .modus-wc-badge.modus-wc-badge-md,
[data-theme=modus-classic-dark] modus-wc-badge .modus-wc-badge.modus-wc-badge-md {
  font-size: var(--modus-wc-font-size-sm);
  height: 20px;
  padding: var(--modus-wc-spacing-xs) var(--modus-wc-spacing-sm);
}
[data-theme=modus-classic-light] modus-wc-badge .modus-wc-badge.modus-wc-badge-lg,
[data-theme=modus-classic-dark] modus-wc-badge .modus-wc-badge.modus-wc-badge-lg {
  font-size: var(--modus-wc-font-size-md);
  height: 28px;
  padding: var(--modus-wc-spacing-sm) var(--modus-wc-spacing-md);
}
[data-theme=modus-classic-light] modus-wc-badge .modus-wc-badge.modus-wc-badge-outlined,
[data-theme=modus-classic-dark] modus-wc-badge .modus-wc-badge.modus-wc-badge-outlined {
  background-color: transparent;
  border: 1px solid;
  border-radius: var(--modus-wc-border-radius-badge);
}
[data-theme=modus-classic-light] modus-wc-badge .modus-wc-badge.modus-wc-badge-outlined.modus-wc-badge-neutral,
[data-theme=modus-classic-dark] modus-wc-badge .modus-wc-badge.modus-wc-badge-outlined.modus-wc-badge-neutral {
  border-color: var(--modus-wc-color-base-200);
}
[data-theme=modus-classic-light] modus-wc-badge .modus-wc-badge.modus-wc-badge-ellipse:not(.modus-wc-badge-text):not(.modus-wc-badge-rectangle),
[data-theme=modus-classic-dark] modus-wc-badge .modus-wc-badge.modus-wc-badge-ellipse:not(.modus-wc-badge-text):not(.modus-wc-badge-rectangle) {
  border-radius: 9999px;
}
[data-theme=modus-classic-light] modus-wc-badge .modus-wc-badge.modus-wc-badge-rectangle:not(.modus-wc-badge-text):not(.modus-wc-badge-ellipse),
[data-theme=modus-classic-dark] modus-wc-badge .modus-wc-badge.modus-wc-badge-rectangle:not(.modus-wc-badge-text):not(.modus-wc-badge-ellipse) {
  border-radius: var(--modus-wc-border-radius-md);
}

[data-theme=modus-classic-dark] modus-wc-badge .modus-wc-badge:not(.modus-wc-badge-text):not(.modus-wc-badge-outlined).modus-wc-badge-primary {
  background-color: var(--modus-wc-color-highlight-blue);
  color: var(--modus-wc-color-gray-10);
}
[data-theme=modus-classic-dark] modus-wc-badge .modus-wc-badge:not(.modus-wc-badge-text):not(.modus-wc-badge-outlined).modus-wc-badge-success {
  background-color: var(--modus-wc-color-success);
}
[data-theme=modus-classic-dark] modus-wc-badge .modus-wc-badge:not(.modus-wc-badge-text):not(.modus-wc-badge-outlined).modus-wc-badge-secondary {
  background-color: var(--modus-wc-color-gray-6);
  color: var(--modus-wc-color-white);
}
[data-theme=modus-classic-dark] modus-wc-badge .modus-wc-badge:not(.modus-wc-badge-text):not(.modus-wc-badge-outlined).modus-wc-badge-neutral {
  background-color: var(--modus-wc-color-gray-1);
  color: var(--modus-wc-color-trimble-gray);
}
[data-theme=modus-classic-dark] modus-wc-badge .modus-wc-badge:not(.modus-wc-badge-text):not(.modus-wc-badge-outlined).modus-wc-badge-high-contrast {
  background-color: var(--modus-wc-color-gray-light);
  color: var(--modus-wc-color-gray-10);
}
[data-theme=modus-classic-dark] modus-wc-badge .modus-wc-badge.modus-wc-badge-text.modus-wc-badge-primary {
  color: var(--modus-wc-color-highlight-blue);
}
[data-theme=modus-classic-dark] modus-wc-badge .modus-wc-badge.modus-wc-badge-text.modus-wc-badge-default {
  color: var(--modus-wc-color-base-content);
}
[data-theme=modus-classic-dark] modus-wc-badge .modus-wc-badge.modus-wc-badge-text.modus-wc-badge-high-contrast {
  color: var(--modus-wc-color-gray-light);
}
[data-theme=modus-classic-dark] modus-wc-badge .modus-wc-badge.modus-wc-badge-text.modus-wc-badge-success {
  color: var(--modus-wc-color-success);
}
modus-wc-bottom-sheet.modus-wc-bottom-sheet {
  border-radius: var(--radius-box) var(--radius-box) 0 0;
  bottom: 0;
  box-shadow: 0 -20px 50px -8px color-mix(in sRGB, var(--modus-wc-color-base-content) 22%, transparent), 0 -6px 16px color-mix(in sRGB, var(--modus-wc-color-base-content) 12%, transparent);
  left: 50%;
  max-width: 100vw;
  min-width: 25vw;
  position: fixed;
  transform: translateX(-50%);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0s linear 0.3s;
  z-index: 999;
}
modus-wc-bottom-sheet.modus-wc-bottom-sheet[aria-hidden=true] {
  box-shadow: none;
}
modus-wc-bottom-sheet.modus-wc-bottom-sheet[aria-hidden=false] {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0s linear 0s;
}
modus-wc-bottom-sheet.modus-wc-bottom-sheet:focus, modus-wc-bottom-sheet.modus-wc-bottom-sheet:focus-visible {
  outline: none;
}
modus-wc-bottom-sheet.modus-wc-bottom-sheet.modus-wc-bottom-sheet-minimized .modus-wc-panel .modus-wc-bottom-sheet-header,
modus-wc-bottom-sheet.modus-wc-bottom-sheet.modus-wc-bottom-sheet-minimized .modus-wc-panel .modus-wc-bottom-sheet-content,
modus-wc-bottom-sheet.modus-wc-bottom-sheet.modus-wc-bottom-sheet-minimized .modus-wc-panel .modus-wc-bottom-sheet-footer {
  display: none;
}
modus-wc-bottom-sheet.modus-wc-bottom-sheet .modus-wc-panel {
  border-radius: var(--radius-box) var(--radius-box) 0 0;
}
modus-wc-bottom-sheet.modus-wc-bottom-sheet .modus-wc-panel .modus-wc-bottom-sheet-handle {
  cursor: grab;
  min-height: var(--modus-wc-font-size-2xl);
  touch-action: none;
}
modus-wc-bottom-sheet.modus-wc-bottom-sheet .modus-wc-panel .modus-wc-bottom-sheet-handle:active {
  cursor: grabbing;
}
modus-wc-bottom-sheet.modus-wc-bottom-sheet .modus-wc-panel .modus-wc-bottom-sheet-header {
  padding: var(--modus-wc-spacing-md);
  width: 100%;
}
modus-wc-bottom-sheet.modus-wc-bottom-sheet .modus-wc-panel .modus-wc-bottom-sheet-header-top {
  align-items: center;
  display: flex;
  gap: var(--modus-wc-spacing-lg);
  justify-content: space-between;
  width: 100%;
}
modus-wc-bottom-sheet.modus-wc-bottom-sheet .modus-wc-panel .modus-wc-bottom-sheet-header-start {
  align-items: center;
  display: flex;
  flex: 1 1 0;
  gap: var(--modus-wc-spacing-xs);
  min-width: 0;
}
modus-wc-bottom-sheet.modus-wc-bottom-sheet .modus-wc-panel .modus-wc-bottom-sheet-header-title {
  line-height: var(--modus-wc-font-size-2xl);
}
modus-wc-bottom-sheet.modus-wc-bottom-sheet .modus-wc-panel .modus-wc-bottom-sheet-content {
  padding: 0 var(--modus-wc-spacing-md) var(--modus-wc-spacing-md) var(--modus-wc-spacing-md);
}
modus-wc-bottom-sheet.modus-wc-bottom-sheet .modus-wc-panel .modus-wc-bottom-sheet-footer {
  padding: var(--modus-wc-spacing-md);
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-breadcrumbs .modus-wc-breadcrumbs ol {
  list-style: none;
}
modus-wc-breadcrumbs .modus-wc-breadcrumbs .modus-wc-breadcrumb-button {
  background: none;
  border: 0;
  color: inherit;
  cursor: pointer;
  font: inherit;
  padding: 0;
}
modus-wc-breadcrumbs .modus-wc-breadcrumbs.modus-wc-text-xs {
  font-size: var(--modus-wc-font-size-xs);
}
modus-wc-breadcrumbs .modus-wc-breadcrumbs.modus-wc-text-sm {
  font-size: var(--modus-wc-font-size-sm);
}
modus-wc-breadcrumbs .modus-wc-breadcrumbs.modus-wc-text-md {
  font-size: var(--modus-wc-font-size-md);
}
modus-wc-breadcrumbs .modus-wc-breadcrumbs.modus-wc-text-lg {
  font-size: var(--modus-wc-font-size-lg);
}
modus-wc-breadcrumbs .modus-wc-breadcrumbs a,
modus-wc-breadcrumbs .modus-wc-breadcrumbs .modus-wc-breadcrumb-button {
  color: var(--modus-wc-color-primary);
  text-decoration: none;
}
modus-wc-breadcrumbs .modus-wc-breadcrumbs a:hover,
modus-wc-breadcrumbs .modus-wc-breadcrumbs .modus-wc-breadcrumb-button:hover {
  text-decoration: underline;
}
modus-wc-breadcrumbs .modus-wc-breadcrumbs span {
  color: var(--modus-wc-color-base-content);
}

[data-theme=modus-classic-light] modus-wc-breadcrumbs .modus-wc-breadcrumbs .modus-wc-breadcrumb-button,
[data-theme=modus-classic-dark] modus-wc-breadcrumbs .modus-wc-breadcrumbs .modus-wc-breadcrumb-button {
  text-decoration: none;
}
[data-theme=modus-classic-light] modus-wc-breadcrumbs .modus-wc-breadcrumbs .modus-wc-breadcrumb-button:hover,
[data-theme=modus-classic-dark] modus-wc-breadcrumbs .modus-wc-breadcrumbs .modus-wc-breadcrumb-button:hover {
  text-decoration: underline;
}

[data-theme=modus-classic-light] modus-wc-breadcrumbs .modus-wc-breadcrumbs .modus-wc-breadcrumb-button {
  color: var(--modus-wc-color-blue-light);
}
[data-theme=modus-classic-light] modus-wc-breadcrumbs .modus-wc-breadcrumbs .modus-wc-breadcrumb-button:active {
  color: var(--modus-wc-color-trimble-gray);
}
[data-theme=modus-classic-light] modus-wc-breadcrumbs .modus-wc-breadcrumbs > ol > li[aria-current=page] > span {
  color: var(--modus-wc-color-trimble-gray);
}

[data-theme=modus-classic-dark] modus-wc-breadcrumbs .modus-wc-breadcrumbs .modus-wc-breadcrumb-button {
  color: var(--modus-wc-color-highlight-blue);
}
[data-theme=modus-classic-dark] modus-wc-breadcrumbs .modus-wc-breadcrumbs .modus-wc-breadcrumb-button:active {
  color: var(--modus-wc-color-white);
}
[data-theme=modus-classic-dark] modus-wc-breadcrumbs .modus-wc-breadcrumbs > ol > li[aria-current=page] > span {
  color: var(--modus-wc-color-white);
}

[data-theme=connect-light] modus-wc-breadcrumbs .modus-wc-breadcrumbs .modus-wc-breadcrumb-button,
[data-theme=connect-dark] modus-wc-breadcrumbs .modus-wc-breadcrumbs .modus-wc-breadcrumb-button {
  color: #8c8b96;
  text-decoration: none;
}
[data-theme=connect-light] modus-wc-breadcrumbs .modus-wc-breadcrumbs .modus-wc-breadcrumb-button:active,
[data-theme=connect-dark] modus-wc-breadcrumbs .modus-wc-breadcrumbs .modus-wc-breadcrumb-button:active {
  color: var(--modus-wc-color-white);
}
[data-theme=connect-light] modus-wc-breadcrumbs .modus-wc-breadcrumbs .modus-wc-breadcrumb-button:hover,
[data-theme=connect-dark] modus-wc-breadcrumbs .modus-wc-breadcrumbs .modus-wc-breadcrumb-button:hover {
  background-color: #e2e2e7;
  color: #116fbf;
  text-decoration: none;
}
@charset "UTF-8";
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*
* Disabled colors use --_btn-bg / --_btn-fg on color classes in
* src/styles/tailwind-v4-button-overrides.css (compiled to output.css); shared
* variant restore + modern/connect opacity live there too. Classic theme
* disabled opacity is still defined in this file.
*/
/* DaisyUI 5 removed --btn-focus-scale. Modern and Classic keep the previous
   0.98 press. Connect themes set the scale to 1 (no shrink). */
modus-wc-button .modus-wc-btn:active:not(:disabled):not(.modus-wc-btn-disabled) {
  scale: 0.98;
}

[data-theme^=connect] modus-wc-button .modus-wc-btn:active {
  scale: 1;
}

/* DaisyUI 5 removed *-focus colors. Theme generation publishes them as
   --color-primary-focus and --color-secondary-focus (full colors). */
[data-theme^=modus-modern] modus-wc-button .modus-wc-btn:focus-visible.modus-wc-btn-primary,
[data-theme^=connect] modus-wc-button .modus-wc-btn:focus-visible.modus-wc-btn-primary {
  outline-color: var(--color-primary-focus, var(--color-primary));
}
[data-theme^=modus-modern] modus-wc-button .modus-wc-btn:focus-visible.modus-wc-btn-secondary,
[data-theme^=connect] modus-wc-button .modus-wc-btn:focus-visible.modus-wc-btn-secondary {
  outline-color: var(--color-secondary-focus, var(--color-secondary));
}

modus-wc-button .modus-wc-btn-xs {
  height: var(--modus-wc-size-xs);
  min-height: var(--modus-wc-size-xs);
}
modus-wc-button .modus-wc-btn-sm {
  height: var(--modus-wc-size-sm);
  min-height: var(--modus-wc-size-sm);
}
modus-wc-button .modus-wc-btn-md {
  height: var(--modus-wc-size-md);
  min-height: var(--modus-wc-size-md);
}
modus-wc-button .modus-wc-btn-lg {
  height: var(--modus-wc-size-lg);
  min-height: var(--modus-wc-size-lg);
}
modus-wc-button .modus-wc-btn-xl {
  height: var(--modus-wc-size-xl);
  min-height: var(--modus-wc-size-xl);
}

[data-theme]:not([data-theme^=connect]) modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-neutral:not(.modus-wc-btn-disabled) {
  background-color: var(--modus-wc-color-base-100);
  border-color: var(--modus-wc-color-base-100);
}
[data-theme]:not([data-theme^=connect]) modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-neutral:not(.modus-wc-btn-disabled):hover, [data-theme]:not([data-theme^=connect]) modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-neutral:not(.modus-wc-btn-disabled).modus-wc-btn-active, [data-theme]:not([data-theme^=connect]) modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-neutral:not(.modus-wc-btn-disabled)[aria-pressed=true] {
  background-color: var(--modus-wc-color-base-200);
  border-color: var(--modus-wc-color-base-200);
}

[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-outline.modus-wc-btn-neutral:not([aria-pressed=true]):not(.modus-wc-btn-disabled):not(:disabled) {
  border-color: var(--modus-wc-color-base-200);
  color: var(--modus-wc-color-base-content);
}
[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-borderless.modus-wc-btn-neutral:not([aria-pressed=true]):not(.modus-wc-btn-disabled):not(:disabled) {
  color: var(--modus-wc-color-base-content);
}

modus-wc-button .modus-wc-btn-outline.modus-wc-btn-primary[aria-pressed=true]:not(:disabled):not(.modus-wc-btn-disabled) {
  background-color: var(--modus-wc-color-primary);
  border: 1px solid transparent;
  color: var(--modus-wc-color-primary-content);
}
modus-wc-button .modus-wc-btn-outline.modus-wc-btn-primary:hover {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-button .modus-wc-btn-outline.modus-wc-btn-secondary[aria-pressed=true]:not(:disabled):not(.modus-wc-btn-disabled) {
  background-color: var(--modus-wc-color-secondary);
  border: 1px solid transparent;
  color: var(--modus-wc-color-secondary-content);
}
modus-wc-button .modus-wc-btn-outline.modus-wc-btn-secondary:hover {
  background-color: var(--modus-wc-color-secondary-pale);
  color: var(--modus-wc-color-secondary);
}
modus-wc-button .modus-wc-btn-outline.modus-wc-btn-accent[aria-pressed=true]:not(:disabled):not(.modus-wc-btn-disabled) {
  background-color: var(--modus-wc-color-accent);
  border: 1px solid transparent;
  color: var(--modus-wc-color-accent-content);
}
modus-wc-button .modus-wc-btn-outline.modus-wc-btn-accent:hover {
  background-color: var(--modus-wc-color-accent-pale);
  color: var(--modus-wc-color-accent);
}
modus-wc-button .modus-wc-btn-outline.modus-wc-btn-neutral[aria-pressed=true]:not(:disabled):not(.modus-wc-btn-disabled) {
  background-color: var(--modus-wc-color-neutral);
  border: 1px solid transparent;
  color: var(--modus-wc-color-base-content);
}
modus-wc-button .modus-wc-btn-outline.modus-wc-btn-neutral:hover {
  background-color: var(--modus-wc-color-neutral-pale);
  color: var(--modus-wc-color-base-content);
}
modus-wc-button .modus-wc-btn-outline.modus-wc-btn-warning[aria-pressed=true]:not(:disabled):not(.modus-wc-btn-disabled) {
  background-color: var(--modus-wc-color-warning);
  border: 1px solid transparent;
  color: var(--modus-wc-color-warning-content);
}
modus-wc-button .modus-wc-btn-outline.modus-wc-btn-warning:hover {
  background-color: var(--modus-wc-color-warning-pale);
  color: var(--modus-wc-color-warning);
}
modus-wc-button .modus-wc-btn-outline.modus-wc-btn-error[aria-pressed=true]:not(:disabled):not(.modus-wc-btn-disabled) {
  background-color: var(--modus-wc-color-error);
  border: 1px solid transparent;
  color: var(--modus-wc-color-error-content);
}
modus-wc-button .modus-wc-btn-outline.modus-wc-btn-error:hover {
  background-color: var(--modus-wc-color-error-pale);
  color: var(--modus-wc-color-error);
}
modus-wc-button .modus-wc-btn-outline.modus-wc-btn-success[aria-pressed=true]:not(:disabled):not(.modus-wc-btn-disabled) {
  background-color: var(--modus-wc-color-success);
  border: 1px solid transparent;
  color: var(--modus-wc-color-success-content);
}
modus-wc-button .modus-wc-btn-outline.modus-wc-btn-success:hover {
  background-color: var(--modus-wc-color-success-pale);
  color: var(--modus-wc-color-success);
}
modus-wc-button .modus-wc-btn-outline.modus-wc-btn-base-inverted[aria-pressed=true]:not(:disabled):not(.modus-wc-btn-disabled) {
  background-color: var(--modus-wc-color-trimble-neutral);
  border: 1px solid transparent;
  color: var(--modus-wc-color-trimble-neutral-content);
}
modus-wc-button .modus-wc-btn-outline.modus-wc-btn-base-inverted:hover {
  background-color: color-mix(in oklab, var(--modus-wc-color-trimble-neutral) 12%, transparent);
  color: var(--modus-wc-color-trimble-neutral);
}

modus-wc-button .modus-wc-btn-xl:not(.modus-wc-btn-circle):not(.modus-wc-btn-square) {
  font-size: var(--modus-wc-font-size-2xl);
  padding-left: var(--modus-wc-spacing-2xl);
  padding-right: var(--modus-wc-spacing-2xl);
}

modus-wc-button .modus-wc-btn-borderless.modus-wc-btn-primary[aria-pressed=true]:not(:disabled):not(.modus-wc-btn-disabled) {
  background-color: var(--modus-wc-color-primary);
  border: 1px solid transparent;
  color: var(--modus-wc-color-primary-content);
}
modus-wc-button .modus-wc-btn-borderless.modus-wc-btn-primary:hover {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-button .modus-wc-btn-borderless.modus-wc-btn-secondary[aria-pressed=true]:not(:disabled):not(.modus-wc-btn-disabled) {
  background-color: var(--modus-wc-color-secondary);
  border: 1px solid transparent;
  color: var(--modus-wc-color-secondary-content);
}
modus-wc-button .modus-wc-btn-borderless.modus-wc-btn-secondary:hover {
  background-color: var(--modus-wc-color-secondary-pale);
  color: var(--modus-wc-color-secondary);
}
modus-wc-button .modus-wc-btn-borderless.modus-wc-btn-accent[aria-pressed=true]:not(:disabled):not(.modus-wc-btn-disabled) {
  background-color: var(--modus-wc-color-accent);
  border: 1px solid transparent;
  color: var(--modus-wc-color-accent-content);
}
modus-wc-button .modus-wc-btn-borderless.modus-wc-btn-accent:hover {
  background-color: var(--modus-wc-color-accent-pale);
  color: var(--modus-wc-color-accent);
}
modus-wc-button .modus-wc-btn-borderless.modus-wc-btn-neutral[aria-pressed=true]:not(:disabled):not(.modus-wc-btn-disabled) {
  background-color: var(--modus-wc-color-neutral);
  border: 1px solid transparent;
  color: var(--modus-wc-color-base-content);
}
modus-wc-button .modus-wc-btn-borderless.modus-wc-btn-neutral:hover {
  background-color: var(--modus-wc-color-neutral-pale);
  color: var(--modus-wc-color-base-content);
}
modus-wc-button .modus-wc-btn-borderless.modus-wc-btn-warning[aria-pressed=true]:not(:disabled):not(.modus-wc-btn-disabled) {
  background-color: var(--modus-wc-color-warning);
  border: 1px solid transparent;
  color: var(--modus-wc-color-warning-content);
}
modus-wc-button .modus-wc-btn-borderless.modus-wc-btn-warning:hover {
  background-color: var(--modus-wc-color-warning-pale);
  color: var(--modus-wc-color-warning);
}
modus-wc-button .modus-wc-btn-borderless.modus-wc-btn-error[aria-pressed=true]:not(:disabled):not(.modus-wc-btn-disabled) {
  background-color: var(--modus-wc-color-error);
  border: 1px solid transparent;
  color: var(--modus-wc-color-error-content);
}
modus-wc-button .modus-wc-btn-borderless.modus-wc-btn-error:hover {
  background-color: var(--modus-wc-color-error-pale);
  color: var(--modus-wc-color-error);
}
modus-wc-button .modus-wc-btn-borderless.modus-wc-btn-success[aria-pressed=true]:not(:disabled):not(.modus-wc-btn-disabled) {
  background-color: var(--modus-wc-color-success);
  border: 1px solid transparent;
  color: var(--modus-wc-color-success-content);
}
modus-wc-button .modus-wc-btn-borderless.modus-wc-btn-success:hover {
  background-color: var(--modus-wc-color-success-pale);
  color: var(--modus-wc-color-success);
}
modus-wc-button .modus-wc-btn-borderless.modus-wc-btn-base-inverted[aria-pressed=true]:not(:disabled):not(.modus-wc-btn-disabled) {
  background-color: var(--modus-wc-color-trimble-neutral);
  border: 1px solid transparent;
  color: var(--modus-wc-color-trimble-neutral-content);
}
modus-wc-button .modus-wc-btn-borderless.modus-wc-btn-base-inverted:hover {
  background-color: color-mix(in oklab, var(--modus-wc-color-trimble-neutral) 12%, transparent);
  color: var(--modus-wc-color-trimble-neutral);
}
modus-wc-button .modus-wc-btn-borderless {
  background-color: transparent;
  border: none;
  box-shadow: none;
}
modus-wc-button .modus-wc-btn-borderless.modus-wc-btn-primary {
  color: var(--modus-wc-color-primary);
}
modus-wc-button .modus-wc-btn-borderless.modus-wc-btn-secondary {
  color: var(--modus-wc-color-secondary);
}
modus-wc-button .modus-wc-btn-borderless.modus-wc-btn-neutral {
  color: var(--modus-wc-color-base-content);
}
modus-wc-button .modus-wc-btn-borderless.modus-wc-btn-warning {
  color: var(--modus-wc-color-warning);
}
modus-wc-button .modus-wc-btn-borderless.modus-wc-btn-error {
  color: var(--modus-wc-color-error);
}
modus-wc-button .modus-wc-btn-borderless.modus-wc-btn-success {
  color: var(--modus-wc-color-success);
}
modus-wc-button .modus-wc-btn-borderless.modus-wc-btn-base-inverted {
  color: var(--modus-wc-color-trimble-neutral);
}

modus-wc-button .modus-wc-btn.modus-wc-btn-ellipse {
  border-radius: var(--modus-wc-border-radius-rounded);
}

modus-wc-button .modus-wc-btn-circle.modus-wc-btn-md,
modus-wc-button .modus-wc-btn-square.modus-wc-btn-md {
  width: var(--modus-wc-size-md);
}

modus-wc-button .modus-wc-btn-circle.modus-wc-btn-lg,
modus-wc-button .modus-wc-btn-square.modus-wc-btn-lg {
  width: var(--modus-wc-size-lg);
}

modus-wc-button .modus-wc-btn-circle.modus-wc-btn-xl,
modus-wc-button .modus-wc-btn-square.modus-wc-btn-xl {
  width: var(--modus-wc-size-xl);
}

modus-wc-button .modus-wc-btn.modus-wc-btn-base-inverted.modus-wc-btn-filled:not(.modus-wc-btn-disabled) {
  background-color: var(--modus-wc-color-trimble-neutral);
  border-color: var(--modus-wc-color-trimble-neutral);
  color: var(--modus-wc-color-base-page);
}
modus-wc-button .modus-wc-btn.modus-wc-btn-base-inverted.modus-wc-btn-filled:not(.modus-wc-btn-disabled):hover {
  background-color: color-mix(in oklab, var(--modus-wc-color-trimble-neutral) 90%, var(--modus-wc-color-black));
  border-color: color-mix(in oklab, var(--modus-wc-color-trimble-neutral) 90%, var(--modus-wc-color-black));
}
modus-wc-button .modus-wc-btn.modus-wc-btn-base-inverted.modus-wc-btn-filled:not(.modus-wc-btn-disabled):active, modus-wc-button .modus-wc-btn.modus-wc-btn-base-inverted.modus-wc-btn-filled:not(.modus-wc-btn-disabled)[aria-pressed=true] {
  background-color: color-mix(in oklab, var(--modus-wc-color-trimble-neutral) 80%, var(--modus-wc-color-black));
  border-color: color-mix(in oklab, var(--modus-wc-color-trimble-neutral) 80%, var(--modus-wc-color-black));
}
modus-wc-button .modus-wc-btn.modus-wc-btn-base-inverted.modus-wc-btn-outline:not(:hover):not(:active):not([aria-pressed=true]):not(.modus-wc-btn-disabled) {
  background-color: transparent;
  border-color: var(--modus-wc-color-trimble-neutral);
  color: var(--modus-wc-color-trimble-neutral);
}

[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted),
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted) {
  --radius-field: var(--modus-wc-border-radius-md);
  border: none;
  outline: none;
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-xs,
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-xs {
  font-size: var(--modus-wc-font-size-xs);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-xs:not(.modus-wc-btn-circle):not(.modus-wc-btn-square),
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-xs:not(.modus-wc-btn-circle):not(.modus-wc-btn-square) {
  padding: var(--modus-wc-spacing-2xs) var(--modus-wc-spacing-sm);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-sm,
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-sm {
  font-size: var(--modus-wc-font-size-sm);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-sm:not(.modus-wc-btn-circle):not(.modus-wc-btn-square),
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-sm:not(.modus-wc-btn-circle):not(.modus-wc-btn-square) {
  padding: var(--modus-wc-spacing-xs) var(--modus-wc-spacing-md);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-md,
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-md {
  font-size: var(--modus-wc-font-size-md);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-md:not(.modus-wc-btn-circle):not(.modus-wc-btn-square),
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-md:not(.modus-wc-btn-circle):not(.modus-wc-btn-square) {
  padding: var(--modus-wc-spacing-sm) var(--modus-wc-spacing-lg);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-lg,
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-lg {
  font-size: var(--modus-wc-font-size-lg);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-lg:not(.modus-wc-btn-circle):not(.modus-wc-btn-square),
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-lg:not(.modus-wc-btn-circle):not(.modus-wc-btn-square) {
  padding: var(--modus-wc-spacing-md) var(--modus-wc-spacing-xl);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-xl,
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-xl {
  font-size: var(--modus-wc-font-size-xl);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-xl:not(.modus-wc-btn-circle):not(.modus-wc-btn-square),
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-xl:not(.modus-wc-btn-circle):not(.modus-wc-btn-square) {
  padding: var(--modus-wc-spacing-lg) var(--modus-wc-spacing-2xl);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-borderless,
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-borderless {
  background-color: transparent;
  box-shadow: none;
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-borderless:active, [data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-borderless[aria-pressed=true],
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-borderless:active,
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-borderless[aria-pressed=true] {
  background-color: transparent;
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-borderless:hover,
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-borderless:hover {
  background-color: transparent;
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline,
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline {
  background-color: transparent;
  border: var(--modus-wc-border-width-xs) solid var(--modus-wc-color-trimble-gray);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline:active, [data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline[aria-pressed=true],
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline:active,
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline[aria-pressed=true] {
  background-color: transparent;
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline:hover,
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline:hover {
  background-color: transparent;
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-primary:focus-visible, [data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-primary:focus-visible,
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-primary:focus-visible,
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-primary:focus-visible {
  box-shadow: 0 0 0 0.25rem rgba(38, 122, 177, 0.5);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-secondary:focus-visible, [data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-secondary:focus-visible,
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-secondary:focus-visible,
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-secondary:focus-visible {
  box-shadow: 0 0 0 0.25rem rgba(98, 102, 108, 0.5);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-neutral:focus-visible, [data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-neutral:focus-visible,
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-neutral:focus-visible,
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-neutral:focus-visible {
  box-shadow: 0 0 0 0.25rem rgba(98, 102, 108, 0.5);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-warning:focus-visible, [data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-warning:focus-visible,
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-warning:focus-visible,
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-warning:focus-visible {
  box-shadow: 0 0 0 0.25rem rgba(194, 125, 31, 0.5);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-error:focus-visible, [data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-error:focus-visible,
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-error:focus-visible,
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-error:focus-visible {
  box-shadow: 0 0 0 0.25rem rgba(224, 66, 76, 0.5);
}

[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-disabled {
  opacity: 0.3;
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-borderless:focus-visible {
  border: var(--modus-wc-border-width-sm) solid var(--modus-wc-color-black);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-borderless.modus-wc-btn-primary {
  color: var(--modus-wc-color-trimble-blue);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-borderless.modus-wc-btn-secondary {
  color: var(--modus-wc-color-gray-6);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-borderless.modus-wc-btn-neutral {
  color: var(--modus-wc-color-gray-6);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-borderless.modus-wc-btn-warning {
  color: var(--modus-wc-color-yellow);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-borderless.modus-wc-btn-error {
  color: var(--modus-wc-color-red);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-primary {
  background-color: var(--modus-wc-color-trimble-blue);
  color: var(--modus-wc-color-white);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-primary:hover {
  background-color: var(--modus-wc-color-blue-light);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-primary:active, [data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-primary[aria-pressed=true] {
  background-color: var(--modus-wc-color-blue-dark);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-secondary {
  background-color: var(--modus-wc-color-gray-6);
  color: var(--modus-wc-color-white);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-secondary:hover {
  background-color: var(--modus-wc-color-gray-5);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-secondary:active, [data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-secondary[aria-pressed=true] {
  background-color: var(--modus-wc-color-gray-7);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-neutral {
  background-color: var(--modus-wc-color-gray-1);
  color: var(--modus-wc-color-trimble-gray);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-neutral:hover {
  background-color: var(--modus-wc-color-gray-0);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-neutral:active, [data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-neutral[aria-pressed=true] {
  background-color: var(--modus-wc-color-gray-2);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-warning {
  background-color: var(--modus-wc-color-yellow);
  border: var(--modus-wc-border-width-xs) solid var(--modus-wc-color-red);
  color: var(--modus-wc-color-trimble-gray);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-warning:hover {
  background-color: var(--modus-wc-color-yellow-light);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-warning:active, [data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-warning[aria-pressed=true] {
  background-color: var(--modus-wc-color-yellow-dark);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-error {
  background-color: var(--modus-wc-color-red);
  color: var(--modus-wc-color-white);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-error:hover {
  background-color: var(--modus-wc-color-red-light);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-error:active, [data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-error[aria-pressed=true] {
  background-color: var(--modus-wc-color-red-dark);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-primary {
  border-color: var(--modus-wc-color-trimble-blue);
  color: var(--modus-wc-color-trimble-blue);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-primary:hover {
  background-color: var(--modus-wc-color-blue-pale);
  border-color: var(--modus-wc-color-blue-light);
  color: var(--modus-wc-color-blue-light);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-primary:active, [data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-primary[aria-pressed=true] {
  background-color: rgba(0, 99, 163, 0.18);
  border-color: var(--modus-wc-color-blue-dark);
  color: var(--modus-wc-color-blue-dark);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-secondary {
  border-color: var(--modus-wc-color-trimble-gray);
  color: var(--modus-wc-color-trimble-gray);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-secondary:hover {
  background-color: var(--modus-wc-color-gray-0);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-secondary:active, [data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-secondary[aria-pressed=true] {
  background-color: var(--modus-wc-color-gray-1);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-neutral {
  border-color: var(--modus-wc-color-trimble-gray);
  color: var(--modus-wc-color-trimble-gray);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-neutral:hover {
  background-color: var(--modus-wc-color-gray-1);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-neutral:active, [data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-neutral[aria-pressed=true] {
  background-color: var(--modus-wc-color-gray-2);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-warning {
  border-color: var(--modus-wc-color-yellow);
  color: var(--modus-wc-color-yellow);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-warning:hover {
  border-color: var(--modus-wc-color-yellow-light);
  color: var(--modus-wc-color-yellow-light);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-warning:active, [data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-warning[aria-pressed=true] {
  border-color: var(--modus-wc-color-yellow-dark);
  color: var(--modus-wc-color-yellow-dark);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-error {
  border-color: var(--modus-wc-color-red);
  color: var(--modus-wc-color-red);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-error:hover {
  border-color: var(--modus-wc-color-red-light);
  color: var(--modus-wc-color-red-light);
}
[data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-error:active, [data-theme=modus-classic-light] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-error[aria-pressed=true] {
  border-color: var(--modus-wc-color-red-dark);
  color: var(--modus-wc-color-red-dark);
}

[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-disabled {
  opacity: 0.4;
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-borderless:focus-visible {
  border: var(--modus-wc-border-width-sm) solid var(--modus-wc-color-white);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-borderless.modus-wc-btn-primary {
  color: var(--modus-wc-color-highlight-blue);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-borderless.modus-wc-btn-secondary {
  color: var(--modus-wc-color-gray-6);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-borderless.modus-wc-btn-neutral {
  color: var(--modus-wc-color-gray-1);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-borderless.modus-wc-btn-warning {
  color: var(--modus-wc-color-yellow);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-borderless.modus-wc-btn-error {
  color: var(--modus-wc-color-red);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-primary {
  background-color: var(--modus-wc-color-highlight-blue);
  color: var(--modus-wc-color-gray-10);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-primary:hover {
  background-color: var(--modus-wc-color-blue-light);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-primary:active, [data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-primary[aria-pressed=true] {
  background-color: var(--modus-wc-color-blue-dark);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-secondary {
  background-color: var(--modus-wc-color-gray-6);
  color: var(--modus-wc-color-white);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-secondary:hover {
  background-color: var(--modus-wc-color-gray-5);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-secondary:active, [data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-secondary[aria-pressed=true] {
  background-color: var(--modus-wc-color-gray-7);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-neutral {
  background-color: var(--modus-wc-color-gray-1);
  color: var(--modus-wc-color-trimble-gray);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-neutral:hover {
  background-color: var(--modus-wc-color-gray-0);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-neutral:active, [data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-neutral[aria-pressed=true] {
  background-color: var(--modus-wc-color-gray-4);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-warning {
  background-color: var(--modus-wc-color-yellow);
  border: var(--modus-wc-border-width-xs) solid var(--modus-wc-color-red);
  color: var(--modus-wc-color-trimble-gray);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-warning:hover {
  background-color: var(--modus-wc-color-yellow-light);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-warning:active, [data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-warning[aria-pressed=true] {
  background-color: var(--modus-wc-color-yellow-dark);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-error {
  background-color: var(--modus-wc-color-red);
  color: var(--modus-wc-color-white);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-error:hover {
  background-color: var(--modus-wc-color-red-light);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-error:active, [data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-filled.modus-wc-btn-error[aria-pressed=true] {
  background-color: var(--modus-wc-color-red-dark);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-primary {
  border-color: var(--modus-wc-color-highlight-blue);
  color: var(--modus-wc-color-highlight-blue);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-primary:hover {
  background-color: rgba(1, 154, 235, 0.12);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-primary:active, [data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-primary[aria-pressed=true] {
  background-color: rgba(1, 154, 235, 0.3);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-secondary {
  border-color: var(--modus-wc-color-gray-1);
  color: var(--modus-wc-color-gray-1);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-secondary:hover {
  background-color: rgba(203, 205, 214, 0.12);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-secondary:active, [data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-secondary[aria-pressed=true] {
  background-color: rgba(203, 205, 214, 0.3);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-neutral {
  border-color: var(--modus-wc-color-gray-2);
  color: var(--modus-wc-color-gray-2);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-neutral:hover {
  background-color: rgba(203, 205, 214, 0.12);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-neutral:active, [data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-neutral[aria-pressed=true] {
  background-color: rgba(203, 205, 214, 0.3);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-warning {
  border-color: var(--modus-wc-color-yellow);
  color: var(--modus-wc-color-yellow);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-warning:hover {
  border-color: var(--modus-wc-color-yellow-light);
  color: var(--modus-wc-color-yellow-light);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-warning:active, [data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-warning[aria-pressed=true] {
  border-color: var(--modus-wc-color-yellow-dark);
  color: var(--modus-wc-color-yellow-dark);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-error {
  border-color: var(--modus-wc-color-red);
  color: var(--modus-wc-color-red);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-error:hover {
  border-color: var(--modus-wc-color-red-light);
  color: var(--modus-wc-color-red-light);
}
[data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-error:active, [data-theme=modus-classic-dark] modus-wc-button .modus-wc-btn:not(.modus-wc-btn-success):not(.modus-wc-btn-base-inverted).modus-wc-btn-outline.modus-wc-btn-error[aria-pressed=true] {
  border-color: var(--modus-wc-color-red-dark);
  color: var(--modus-wc-color-red-dark);
}

/* Connect: filled secondary stays theme gray (--color-secondary).
   Text must stay white in every state — do not use --color-secondary-content
   (Modern yellow secondary content is black).
   Outlined + borderless secondary use yellow via --color-secondary so DaisyUI
   outline/borderless color paths and disabled --_btn-* tokens follow yellow. */
[data-theme=connect-light] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-secondary {
  /* stylelint-disable-next-line custom-property-pattern -- private token from tailwind.css */
  --_btn-fg: var(--modus-wc-color-white);
  color: var(--modus-wc-color-white);
}
[data-theme=connect-light] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-secondary:hover, [data-theme=connect-light] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-secondary:active, [data-theme=connect-light] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-secondary[aria-pressed=true], [data-theme=connect-light] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-secondary:disabled, [data-theme=connect-light] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-secondary.modus-wc-btn-disabled {
  color: var(--modus-wc-color-white);
}

[data-theme=connect-light] modus-wc-button .modus-wc-btn.modus-wc-btn-secondary:is(.modus-wc-btn-outline,
.modus-wc-btn-borderless) {
  --color-secondary: var(--modus-wc-color-yellow);
  --color-secondary-content: var(--modus-wc-color-black);
  --btn-color: var(--modus-wc-color-yellow);
  /* stylelint-disable custom-property-pattern -- private tokens from tailwind.css */
  --_btn-bg: var(--modus-wc-color-yellow);
  --_btn-fg: var(--modus-wc-color-black);
  --_btn-ink: var(--modus-wc-color-yellow);
  /* stylelint-enable custom-property-pattern */
  color: var(--modus-wc-color-yellow);
}
[data-theme=connect-light] modus-wc-button .modus-wc-btn.modus-wc-btn-secondary:is(.modus-wc-btn-outline,
.modus-wc-btn-borderless).modus-wc-btn-outline {
  border-color: var(--modus-wc-color-yellow);
}
[data-theme=connect-light] modus-wc-button .modus-wc-btn.modus-wc-btn-secondary:is(.modus-wc-btn-outline,
.modus-wc-btn-borderless):hover {
  background-color: var(--modus-wc-color-yellow-pale);
  border-color: var(--modus-wc-color-yellow-light);
  color: var(--modus-wc-color-yellow);
}
[data-theme=connect-light] modus-wc-button .modus-wc-btn.modus-wc-btn-secondary:is(.modus-wc-btn-outline,
.modus-wc-btn-borderless):active, [data-theme=connect-light] modus-wc-button .modus-wc-btn.modus-wc-btn-secondary:is(.modus-wc-btn-outline,
.modus-wc-btn-borderless)[aria-pressed=true]:not(:disabled):not(.modus-wc-btn-disabled) {
  background-color: var(--modus-wc-color-yellow);
  border-color: transparent;
  color: var(--modus-wc-color-black);
}

[data-theme=connect-dark] modus-wc-button .modus-wc-btn.modus-wc-btn-secondary:is(.modus-wc-btn-outline,
.modus-wc-btn-borderless) {
  --color-secondary: var(--modus-wc-color-yellow-light);
  --color-secondary-content: var(--modus-wc-color-black);
  --btn-color: var(--modus-wc-color-yellow-light);
  /* stylelint-disable custom-property-pattern -- private tokens from tailwind.css */
  --_btn-bg: var(--modus-wc-color-yellow-light);
  --_btn-fg: var(--modus-wc-color-black);
  --_btn-ink: var(--modus-wc-color-yellow-light);
  /* stylelint-enable custom-property-pattern */
  color: var(--modus-wc-color-yellow-light);
}
[data-theme=connect-dark] modus-wc-button .modus-wc-btn.modus-wc-btn-secondary:is(.modus-wc-btn-outline,
.modus-wc-btn-borderless).modus-wc-btn-outline {
  border-color: var(--modus-wc-color-yellow-light);
}
[data-theme=connect-dark] modus-wc-button .modus-wc-btn.modus-wc-btn-secondary:is(.modus-wc-btn-outline,
.modus-wc-btn-borderless):hover {
  background-color: var(--modus-wc-color-yellow-pale);
  border-color: var(--modus-wc-color-yellow);
  color: var(--modus-wc-color-yellow-light);
}
[data-theme=connect-dark] modus-wc-button .modus-wc-btn.modus-wc-btn-secondary:is(.modus-wc-btn-outline,
.modus-wc-btn-borderless):active, [data-theme=connect-dark] modus-wc-button .modus-wc-btn.modus-wc-btn-secondary:is(.modus-wc-btn-outline,
.modus-wc-btn-borderless)[aria-pressed=true]:not(:disabled):not(.modus-wc-btn-disabled) {
  background-color: var(--modus-wc-color-yellow-light);
  border-color: transparent;
  color: var(--modus-wc-color-black);
}

/* stylelint-disable custom-property-pattern -- private tokens from tailwind.css */
[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-secondary:focus-visible {
  outline: 2px solid var(--_btn-bg);
  outline-offset: 2px;
}
[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-secondary:is(.modus-wc-btn-outline, .modus-wc-btn-borderless) {
  color: var(--_btn-bg);
}
[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-secondary:is(.modus-wc-btn-outline, .modus-wc-btn-borderless).modus-wc-btn-outline {
  border-color: var(--_btn-bg);
}
[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-secondary:is(.modus-wc-btn-outline, .modus-wc-btn-borderless):hover {
  color: var(--_btn-bg);
}
[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-secondary:is(.modus-wc-btn-outline, .modus-wc-btn-borderless):active, [data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-secondary:is(.modus-wc-btn-outline, .modus-wc-btn-borderless)[aria-pressed=true]:not(:disabled):not(.modus-wc-btn-disabled) {
  background-color: var(--_btn-bg);
  border-color: transparent;
  color: var(--_btn-fg);
}

/* stylelint-enable custom-property-pattern */
[data-theme^=modus-modern] modus-wc-button .modus-wc-btn[class*=modus-wc-btn-]:focus-visible {
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: 2px;
}
modus-wc-button-group.modus-wc-button-group {
  align-items: stretch;
  display: inline-flex;
}
modus-wc-button-group.modus-wc-button-group > * {
  border-radius: 0;
}
modus-wc-button-group.modus-wc-button-group > * .modus-wc-btn {
  border-radius: 0;
}
modus-wc-button-group.modus-wc-button-group > *:first-child .modus-wc-btn {
  border-end-start-radius: var(--modus-wc-rounded-btn, 0.5rem);
  border-start-start-radius: var(--modus-wc-rounded-btn, 0.5rem);
}
modus-wc-button-group.modus-wc-button-group > *:last-child .modus-wc-btn {
  border-end-end-radius: var(--modus-wc-rounded-btn, 0.5rem);
  border-start-end-radius: var(--modus-wc-rounded-btn, 0.5rem);
}
modus-wc-button-group.modus-wc-button-group > *:not(:last-child) .modus-wc-btn {
  border-inline-end-width: 0;
}
modus-wc-button-group.modus-wc-button-group.modus-wc-join-vertical {
  align-items: stretch;
  flex-direction: column;
}
modus-wc-button-group.modus-wc-button-group.modus-wc-join-vertical > * .modus-wc-btn {
  border-inline-end-width: 1px;
  border-radius: 0;
}
modus-wc-button-group.modus-wc-button-group.modus-wc-join-vertical > *:first-child .modus-wc-btn {
  border-end-end-radius: 0;
  border-end-start-radius: 0;
  border-start-end-radius: var(--modus-wc-rounded-btn, 0.5rem);
  border-start-start-radius: var(--modus-wc-rounded-btn, 0.5rem);
}
modus-wc-button-group.modus-wc-button-group.modus-wc-join-vertical > *:last-child .modus-wc-btn {
  border-end-end-radius: var(--modus-wc-rounded-btn, 0.5rem);
  border-end-start-radius: var(--modus-wc-rounded-btn, 0.5rem);
  border-start-end-radius: 0;
  border-start-start-radius: 0;
}
modus-wc-button-group.modus-wc-button-group.modus-wc-join-vertical > *:not(:last-child) .modus-wc-btn {
  border-block-end-width: 0;
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-card .modus-wc-card {
  border-radius: var(--radius-box, var(--modus-wc-border-radius-md));
  color: var(--modus-wc-color-base-content);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
modus-wc-card .modus-wc-card:not(.modus-wc-card-bordered) {
  background-color: var(--modus-wc-color-base-100);
}
modus-wc-card .modus-wc-card.modus-wc-card-bordered {
  background-color: var(--modus-wc-color-base-page);
  border: var(--modus-wc-border-width-xs) solid var(--modus-wc-color-base-200);
}
modus-wc-card .modus-wc-card.modus-wc-card-side {
  align-items: stretch;
  flex-direction: row;
}
modus-wc-card .modus-wc-card.modus-wc-card-side :where(figure:first-child) {
  border-end-end-radius: unset;
  border-end-start-radius: inherit;
  border-start-end-radius: unset;
  border-start-start-radius: inherit;
  overflow: hidden;
}
modus-wc-card .modus-wc-card.modus-wc-card-side :where(figure:last-child) {
  border-end-end-radius: inherit;
  border-end-start-radius: unset;
  border-start-end-radius: inherit;
  border-start-start-radius: unset;
  overflow: hidden;
}
modus-wc-card .modus-wc-card.modus-wc-card-side figure > * {
  max-width: unset;
}
modus-wc-card .modus-wc-card.modus-wc-card-side :where(figure > *) {
  height: 100%;
  object-fit: cover;
  width: 100%;
}
modus-wc-card .modus-wc-card.modus-wc-image-full figure img {
  filter: brightness(28%);
  height: 100%;
  object-fit: cover;
}
modus-wc-card .modus-wc-card .modus-wc-card-body {
  display: flex;
  flex-direction: column;
  gap: var(--modus-wc-spacing-sm);
}
modus-wc-card .modus-wc-card.modus-wc-card-compact .modus-wc-card-body {
  padding: var(--modus-wc-spacing-xl);
}
modus-wc-card .modus-wc-card.modus-wc-card-comfortable .modus-wc-card-body {
  padding: var(--modus-wc-spacing-2xl);
}
modus-wc-card .modus-wc-card .modus-wc-card-title {
  color: var(--modus-wc-color-base-content);
  font-size: var(--modus-wc-font-size-lg);
  font-weight: var(--modus-wc-font-weight-bold);
  line-height: var(--modus-wc-line-height-md);
  margin-bottom: 0;
}
modus-wc-card .modus-wc-card .modus-wc-card-subtitle:not(:empty) {
  color: var(--modus-wc-color-base-content-low-contrast);
  font-size: var(--modus-wc-font-size-sm);
  font-weight: var(--modus-wc-font-weight-normal);
  line-height: var(--modus-wc-line-height-sm);
}
modus-wc-card .modus-wc-card .modus-wc-card-title:empty,
modus-wc-card .modus-wc-card .modus-wc-card-subtitle:empty,
modus-wc-card .modus-wc-card .modus-wc-card-actions:empty {
  display: none;
}
modus-wc-card .modus-wc-card figure {
  margin-bottom: unset;
}
modus-wc-card .modus-wc-card .modus-wc-card-actions:not(:empty) {
  margin-bottom: var(--modus-wc-spacing-xs);
}
modus-wc-card .modus-wc-card > modus-wc-collapse .modus-wc-collapse {
  background-color: var(--modus-wc-color-base-page);
}

[data-theme^=modus-modern] modus-wc-card .modus-wc-card:not(.modus-wc-card-bordered) {
  box-shadow: 0 0 2px 0 rgba(54, 53, 69, 0.3);
}

[data-theme=modus-classic-light] modus-wc-card .modus-wc-card,
[data-theme=modus-classic-dark] modus-wc-card .modus-wc-card {
  --radius-box: 0.5rem;
  box-shadow: 0 0 2px 0 rgba(54, 53, 69, 0.3);
}
[data-theme=modus-classic-light] modus-wc-card .modus-wc-card .modus-wc-card-subtitle,
[data-theme=modus-classic-dark] modus-wc-card .modus-wc-card .modus-wc-card-subtitle {
  font-weight: var(--modus-wc-font-weight-bold);
}

[data-theme=modus-classic-light] modus-wc-card .modus-wc-card .modus-wc-card-title {
  color: var(--modus-wc-color-trimble-gray);
}
[data-theme=modus-classic-light] modus-wc-card .modus-wc-card .modus-wc-card-subtitle {
  color: var(--modus-wc-color-gray-8);
}

[data-theme=modus-classic-dark] modus-wc-card .modus-wc-card .modus-wc-card-title {
  color: var(--modus-wc-color-white);
}
[data-theme=modus-classic-dark] modus-wc-card .modus-wc-card .modus-wc-card-subtitle {
  color: var(--modus-wc-color-gray-1);
}

[data-theme=connect-light] modus-wc-card .modus-wc-card,
[data-theme=connect-dark] modus-wc-card .modus-wc-card {
  box-shadow: 0 0 0.25rem var(--modus-wc-color-base-200);
}
[data-theme=connect-light] modus-wc-card .modus-wc-card:hover,
[data-theme=connect-dark] modus-wc-card .modus-wc-card:hover {
  background-color: var(--modus-wc-color-base-100);
  color: var(--modus-wc-color-primary);
}
[data-theme=connect-light] modus-wc-card .modus-wc-card:focus,
[data-theme=connect-dark] modus-wc-card .modus-wc-card:focus {
  background-color: var(--modus-wc-color-base-200);
  color: var(--modus-wc-color-primary);
}
[data-theme=connect-light] modus-wc-card .modus-wc-card:active,
[data-theme=connect-dark] modus-wc-card .modus-wc-card:active {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
[data-theme=connect-light] modus-wc-card .modus-wc-card-selected,
[data-theme=connect-dark] modus-wc-card .modus-wc-card-selected {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
[data-theme=connect-light] modus-wc-card .modus-wc-card-active,
[data-theme=connect-dark] modus-wc-card .modus-wc-card-active {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
[data-theme=connect-light] modus-wc-card .modus-wc-card-open,
[data-theme=connect-dark] modus-wc-card .modus-wc-card-open {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
[data-theme=connect-light] modus-wc-card .modus-wc-card.selected,
[data-theme=connect-dark] modus-wc-card .modus-wc-card.selected {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
[data-theme=connect-light] modus-wc-card .modus-wc-card.active,
[data-theme=connect-dark] modus-wc-card .modus-wc-card.active {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
[data-theme=connect-light] modus-wc-card .modus-wc-card-disabled:hover,
[data-theme=connect-dark] modus-wc-card .modus-wc-card-disabled:hover {
  background-color: inherit;
}
[data-theme=connect-light] modus-wc-card .modus-wc-card--active,
[data-theme=connect-dark] modus-wc-card .modus-wc-card--active {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
[data-theme=connect-light] modus-wc-card .modus-wc-card--selected,
[data-theme=connect-dark] modus-wc-card .modus-wc-card--selected {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
[data-theme=connect-light] modus-wc-card .modus-wc-card:checked,
[data-theme=connect-dark] modus-wc-card .modus-wc-card:checked {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
[data-theme=connect-light] modus-wc-card .modus-wc-card.checked,
[data-theme=connect-dark] modus-wc-card .modus-wc-card.checked {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
[data-theme=connect-light] modus-wc-card .modus-wc-card-checked,
[data-theme=connect-dark] modus-wc-card .modus-wc-card-checked {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
[data-theme=connect-light] modus-wc-card .modus-wc-card.pressed,
[data-theme=connect-dark] modus-wc-card .modus-wc-card.pressed {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
[data-theme=connect-light] modus-wc-card .modus-wc-card-pressed,
[data-theme=connect-dark] modus-wc-card .modus-wc-card-pressed {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
[data-theme=connect-light] modus-wc-card .modus-wc-card[aria-pressed=true],
[data-theme=connect-dark] modus-wc-card .modus-wc-card[aria-pressed=true] {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
[data-theme=connect-light] modus-wc-card .modus-wc-card:hover,
[data-theme=connect-dark] modus-wc-card .modus-wc-card:hover {
  color: var(--modus-wc-color-base-content);
}
[data-theme=connect-light] modus-wc-card .modus-wc-card.modus-wc-card-bordered:hover,
[data-theme=connect-dark] modus-wc-card .modus-wc-card.modus-wc-card-bordered:hover {
  background-color: var(--modus-wc-color-base-page);
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-checkbox .modus-wc-checkbox.modus-wc-checkbox-sm ~ modus-wc-input-label .modus-wc-input-label {
  font-size: var(--modus-wc-font-size-md);
  line-height: var(--modus-wc-line-height-md);
}
modus-wc-checkbox .modus-wc-checkbox.modus-wc-checkbox-md ~ modus-wc-input-label .modus-wc-input-label {
  font-size: var(--modus-wc-font-size-lg);
  line-height: var(--modus-wc-line-height-md);
}
modus-wc-checkbox .modus-wc-checkbox.modus-wc-checkbox-lg ~ modus-wc-input-label .modus-wc-input-label {
  font-size: var(--modus-wc-font-size-xl);
  line-height: var(--modus-wc-line-height-lg);
}

modus-wc-checkbox.modus-wc-checkbox-host {
  align-items: center;
  display: flex;
}
modus-wc-checkbox.modus-wc-checkbox-host .modus-wc-input-label {
  font-weight: var(--modus-wc-font-weight-normal);
  padding-inline-start: var(--modus-wc-spacing-md);
}
modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox {
  appearance: none;
  background-color: var(--modus-wc-color-base-page);
  border: var(--modus-wc-border-width-sm) solid var(--modus-wc-color-base-200);
  border-radius: var(--modus-wc-border-radius-md);
  box-shadow: none;
  cursor: pointer;
  flex-shrink: 0;
  margin: 0;
  padding: 0;
  position: relative;
  vertical-align: middle;
}
modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-sm {
  --modus-wc-checkbox-check-stroke: var(--modus-wc-border-width-sm);
  height: 1.25rem;
  width: 1.25rem;
}
modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-md {
  --modus-wc-checkbox-check-stroke: var(--modus-wc-border-width-md);
  height: 1.5rem;
  width: 1.5rem;
}
modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-lg {
  --modus-wc-checkbox-check-stroke: var(--modus-wc-border-width-md);
  height: 1.75rem;
  width: 1.75rem;
}
modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:checked:not(:indeterminate), modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox[aria-checked=true]:not(:indeterminate) {
  background-color: var(--modus-wc-color-primary);
  border-color: var(--modus-wc-color-primary);
}
modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:checked:not(:indeterminate)::after, modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox[aria-checked=true]:not(:indeterminate)::after {
  border: solid var(--modus-wc-color-primary-content);
  border-width: 0 var(--modus-wc-checkbox-check-stroke, var(--modus-wc-border-width-md)) var(--modus-wc-checkbox-check-stroke, var(--modus-wc-border-width-md)) 0;
  box-sizing: border-box;
  content: "";
  display: block;
  inset-inline-start: 50%;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -58%) rotate(45deg);
}
modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-sm:checked:not(:indeterminate)::after, modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-sm[aria-checked=true]:not(:indeterminate)::after {
  height: 10px;
  width: 5px;
}
modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-md:checked:not(:indeterminate)::after, modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-md[aria-checked=true]:not(:indeterminate)::after {
  height: 13px;
  width: 7px;
}
modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-lg:checked:not(:indeterminate)::after, modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-lg[aria-checked=true]:not(:indeterminate)::after {
  height: 15px;
  width: 8px;
}
modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:indeterminate, modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox[aria-checked=mixed] {
  background-color: var(--modus-wc-color-primary);
  border-color: var(--modus-wc-color-primary);
}
modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:indeterminate::after, modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox[aria-checked=mixed]::after {
  background-color: var(--modus-wc-color-primary-content);
  content: "";
  height: 2px;
  inset-inline: 22%;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
}
modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:focus-visible {
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: 2px;
}
modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:hover:not(:disabled):not(:checked):not(:indeterminate) {
  border-color: var(--modus-wc-color-primary);
}

[data-theme=modus-modern-light] modus-wc-checkbox .modus-wc-checkbox:disabled:not(:checked),
[data-theme=modus-modern-dark] modus-wc-checkbox .modus-wc-checkbox:disabled:not(:checked) {
  background-color: var(--modus-wc-color-base-300);
  opacity: 0.8;
}

[data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-sm,
[data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-sm {
  --modus-wc-checkbox-check-stroke: var(--modus-wc-border-width-xs);
  height: 0.75rem;
  width: 0.75rem;
}
[data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-md,
[data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-md {
  --modus-wc-checkbox-check-stroke: var(--modus-wc-border-width-sm);
  height: 1rem;
  width: 1rem;
}
[data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-lg,
[data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-lg {
  --modus-wc-checkbox-check-stroke: var(--modus-wc-border-width-sm);
  height: 1.25rem;
  width: 1.25rem;
}
[data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-sm:checked:not(:indeterminate)::after, [data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-sm[aria-checked=true]:not(:indeterminate)::after,
[data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-sm:checked:not(:indeterminate)::after,
[data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-sm[aria-checked=true]:not(:indeterminate)::after {
  height: 7px;
  width: 3.5px;
}
[data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-md:checked:not(:indeterminate)::after, [data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-md[aria-checked=true]:not(:indeterminate)::after,
[data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-md:checked:not(:indeterminate)::after,
[data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-md[aria-checked=true]:not(:indeterminate)::after {
  height: 9px;
  width: 5px;
}
[data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-lg:checked:not(:indeterminate)::after, [data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-lg[aria-checked=true]:not(:indeterminate)::after,
[data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-lg:checked:not(:indeterminate)::after,
[data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-lg[aria-checked=true]:not(:indeterminate)::after {
  height: 11px;
  width: 6px;
}
[data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox,
[data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox {
  border-color: var(--modus-wc-color-gray-4);
}
[data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:checked:not(:indeterminate), [data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:indeterminate, [data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox[aria-checked=true]:not(:indeterminate), [data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox[aria-checked=mixed],
[data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:checked:not(:indeterminate),
[data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:indeterminate,
[data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox[aria-checked=true]:not(:indeterminate),
[data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox[aria-checked=mixed] {
  background-color: var(--modus-wc-color-highlight-blue);
  border-color: var(--modus-wc-color-highlight-blue);
}
[data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:checked:not(:indeterminate)::after, [data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox[aria-checked=true]:not(:indeterminate)::after,
[data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:checked:not(:indeterminate)::after,
[data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox[aria-checked=true]:not(:indeterminate)::after {
  border-color: var(--modus-wc-color-white);
}
[data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:indeterminate::after, [data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox[aria-checked=mixed]::after,
[data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:indeterminate::after,
[data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox[aria-checked=mixed]::after {
  background-color: var(--modus-wc-color-white);
}
[data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:checked:hover:not(:disabled),
[data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:checked:hover:not(:disabled) {
  background-color: var(--modus-wc-color-blue-light);
  border-color: var(--modus-wc-color-blue-light);
}
[data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:disabled,
[data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:disabled {
  opacity: 0.3;
}
[data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:disabled:not(:checked):not(:indeterminate),
[data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:disabled:not(:checked):not(:indeterminate) {
  background-color: unset;
  border-color: var(--modus-wc-color-gray-4);
}
[data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:focus-visible,
[data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:focus-visible {
  outline-color: rgba(1, 154, 235, 0.75);
}
@supports (outline-color: color-mix(in sRGB, red 50%, blue)) {
  [data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:focus-visible,
  [data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:focus-visible {
    outline-color: color-mix(in sRGB, var(--modus-wc-color-highlight-blue) 75%, transparent);
  }
}
[data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:hover:not(:disabled):not(:checked):not(:indeterminate),
[data-theme=modus-classic-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:hover:not(:disabled):not(:checked):not(:indeterminate) {
  border-color: var(--modus-wc-color-highlight-blue);
}

[data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:checked:not(:indeterminate), [data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:indeterminate, [data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox[aria-checked=true]:not(:indeterminate), [data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox[aria-checked=mixed] {
  background-color: var(--modus-wc-color-blue-light);
  border-color: var(--modus-wc-color-blue-light);
}
[data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:checked:hover:not(:disabled) {
  background-color: var(--modus-wc-color-trimble-blue);
  border-color: var(--modus-wc-color-trimble-blue);
}
[data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:focus-visible {
  outline-color: var(--modus-wc-color-highlight-blue);
}
[data-theme=modus-classic-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:hover:not(:disabled):not(:checked):not(:indeterminate) {
  border-color: var(--modus-wc-color-blue-light);
}

[data-theme=connect-light] modus-wc-checkbox modus-wc-input-label .modus-wc-input-label,
[data-theme=connect-dark] modus-wc-checkbox modus-wc-input-label .modus-wc-input-label {
  min-height: unset;
}

[data-theme=connect-light] modus-wc-checkbox.modus-wc-checkbox-host,
[data-theme=connect-dark] modus-wc-checkbox.modus-wc-checkbox-host {
  --connect-checkbox-size: 1rem;
  position: relative;
}
[data-theme=connect-light] modus-wc-checkbox.modus-wc-checkbox-host:has(.modus-wc-checkbox-sm),
[data-theme=connect-dark] modus-wc-checkbox.modus-wc-checkbox-host:has(.modus-wc-checkbox-sm) {
  --connect-checkbox-size: 0.75rem;
}
[data-theme=connect-light] modus-wc-checkbox.modus-wc-checkbox-host:has(.modus-wc-checkbox-lg),
[data-theme=connect-dark] modus-wc-checkbox.modus-wc-checkbox-host:has(.modus-wc-checkbox-lg) {
  --connect-checkbox-size: 1.25rem;
}
[data-theme=connect-light] modus-wc-checkbox.modus-wc-checkbox-host::before,
[data-theme=connect-dark] modus-wc-checkbox.modus-wc-checkbox-host::before {
  background-color: transparent;
  border-radius: var(--modus-wc-border-radius-rounded);
  content: "";
  height: calc(var(--connect-checkbox-size) + 2 * var(--modus-wc-spacing-sm));
  inset-inline-start: calc(-1 * var(--modus-wc-spacing-sm));
  pointer-events: none;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: calc(var(--connect-checkbox-size) + 2 * var(--modus-wc-spacing-sm));
  z-index: 0;
}
[data-theme=connect-light] modus-wc-checkbox.modus-wc-checkbox-host:has(.modus-wc-checkbox:hover:not(:disabled))::before,
[data-theme=connect-dark] modus-wc-checkbox.modus-wc-checkbox-host:has(.modus-wc-checkbox:hover:not(:disabled))::before {
  background-color: #cfe1ee;
}
[data-theme=connect-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-sm,
[data-theme=connect-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-sm {
  height: 0.75rem;
  width: 0.75rem;
}
[data-theme=connect-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-md,
[data-theme=connect-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-md {
  height: 1rem;
  width: 1rem;
}
[data-theme=connect-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-lg,
[data-theme=connect-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox.modus-wc-checkbox-lg {
  height: 1.25rem;
  width: 1.25rem;
}
[data-theme=connect-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox,
[data-theme=connect-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox {
  border-color: #aeaeb6;
  z-index: 1;
}
[data-theme=connect-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:checked:not(:indeterminate), [data-theme=connect-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:indeterminate, [data-theme=connect-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox[aria-checked=true]:not(:indeterminate), [data-theme=connect-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox[aria-checked=mixed],
[data-theme=connect-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:checked:not(:indeterminate),
[data-theme=connect-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:indeterminate,
[data-theme=connect-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox[aria-checked=true]:not(:indeterminate),
[data-theme=connect-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox[aria-checked=mixed] {
  background-color: #005f9e;
  border-color: #005f9e;
}
[data-theme=connect-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:checked:not(:indeterminate)::after, [data-theme=connect-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox[aria-checked=true]:not(:indeterminate)::after,
[data-theme=connect-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:checked:not(:indeterminate)::after,
[data-theme=connect-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox[aria-checked=true]:not(:indeterminate)::after {
  border-color: var(--modus-wc-color-white);
}
[data-theme=connect-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:indeterminate::after, [data-theme=connect-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox[aria-checked=mixed]::after,
[data-theme=connect-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:indeterminate::after,
[data-theme=connect-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox[aria-checked=mixed]::after {
  background-color: var(--modus-wc-color-white);
}
[data-theme=connect-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:disabled:not(:checked):not(:indeterminate),
[data-theme=connect-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:disabled:not(:checked):not(:indeterminate) {
  border-color: #aeaeb6;
}
[data-theme=connect-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:focus:not(:focus-visible),
[data-theme=connect-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:focus:not(:focus-visible) {
  outline: none;
}
[data-theme=connect-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:focus-visible,
[data-theme=connect-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:focus-visible {
  outline: var(--modus-wc-border-width-sm) solid var(--modus-wc-color-primary);
  outline-offset: var(--modus-wc-border-width-sm);
}
[data-theme=connect-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:hover:not(:disabled):not(:checked):not(:indeterminate),
[data-theme=connect-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:hover:not(:disabled):not(:checked):not(:indeterminate) {
  border-color: #005f9e;
}
[data-theme=connect-light] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:active:not(:disabled):not(:checked):not(:indeterminate),
[data-theme=connect-dark] modus-wc-checkbox.modus-wc-checkbox-host [type=checkbox].modus-wc-checkbox:active:not(:disabled):not(:checked):not(:indeterminate) {
  border-color: #005f9e;
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-chip .modus-wc-chip.modus-wc-btn {
  background-color: var(--modus-wc-color-base-100);
  border-color: transparent;
  box-sizing: border-box;
  --radius-field: var(--modus-wc-border-radius-chip);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle {
  --radius-field: var(--modus-wc-border-radius-3xl);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn:hover {
  background-color: var(--modus-wc-color-base-100);
  color: var(--modus-wc-color-primary);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn:focus {
  background-color: var(--modus-wc-color-base-200);
  color: var(--modus-wc-color-primary);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn:active {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn-selected {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn-active {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn-open {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn.selected {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn.active {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn-disabled:hover {
  background-color: inherit;
}
modus-wc-chip .modus-wc-chip.modus-wc-btn--active {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn--selected {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn:checked {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn.checked {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn-checked {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn.pressed {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn-pressed {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn[aria-pressed=true] {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn-xs {
  height: var(--modus-wc-size-xs);
  min-height: var(--modus-wc-size-xs);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn-sm {
  height: var(--modus-wc-size-sm);
  min-height: var(--modus-wc-size-sm);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn-md {
  height: var(--modus-wc-size-md);
  min-height: var(--modus-wc-size-md);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn-lg {
  height: var(--modus-wc-size-lg);
  min-height: var(--modus-wc-size-lg);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn-xl {
  height: var(--modus-wc-size-xl);
  min-height: var(--modus-wc-size-xl);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-sm {
  height: var(--modus-wc-spacing-xl);
  min-height: var(--modus-wc-spacing-xl);
  padding: var(--modus-wc-spacing-xs) var(--modus-wc-spacing-sm);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-sm modus-wc-avatar .modus-wc-avatar > div {
  height: 14px;
  width: 14px;
}
modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-sm .modus-wc-chip-remove-icon {
  font-size: var(--modus-wc-font-size-md);
  /* Constrains icon height to its font-size, preventing it from stretching to match the inherited line-height */
  line-height: 1;
}
modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-md {
  height: var(--modus-wc-spacing-2xl);
  min-height: var(--modus-wc-spacing-2xl);
  padding: var(--modus-wc-spacing-sm) var(--modus-wc-spacing-sm);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-md modus-wc-avatar .modus-wc-avatar > div {
  height: var(--modus-wc-spacing-lg);
  width: var(--modus-wc-spacing-lg);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-md .modus-wc-chip-remove-icon {
  font-size: var(--modus-wc-font-size-lg);
  /* Constrains icon height to its font-size, preventing it from stretching to match the inherited line-height */
  line-height: 1;
}
modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-lg {
  height: var(--modus-wc-spacing-3xl);
  min-height: var(--modus-wc-spacing-3xl);
  padding: var(--modus-wc-spacing-md) var(--modus-wc-spacing-md);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-lg modus-wc-avatar .modus-wc-avatar > div {
  height: 18px;
  width: 18px;
}
modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-lg .modus-wc-chip-remove-icon {
  font-size: var(--modus-wc-font-size-xl);
  /* Constrains icon height to its font-size, preventing it from stretching to match the inherited line-height */
  line-height: 1;
}
modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip-multiline {
  height: auto;
  line-height: var(--modus-wc-line-height-md);
  text-align: start;
  white-space: normal;
}
modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--active {
  background-color: var(--modus-wc-color-primary-pale);
  border-color: transparent;
}
modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--active.modus-wc-chip--outline {
  background-color: var(--modus-wc-color-primary-pale);
  border-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--active.modus-wc-chip--outline .modus-wc-chip-label {
  color: var(--modus-wc-color-primary);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--error {
  background-color: var(--modus-wc-color-red-pale);
  border-color: transparent;
  color: var(--modus-wc-color-red-dark);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--error.modus-wc-chip--outline {
  background-color: var(--modus-wc-color-red-pale);
  border-color: var(--modus-wc-color-red-dark);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--outline {
  background-color: var(--modus-wc-color-base-page);
  border-color: var(--modus-wc-color-base-100);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn:hover:not(.modus-wc-chip--active):not(.modus-wc-chip--error) {
  color: var(--modus-wc-color-base-content);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn:hover:not(.modus-wc-chip--active):not(.modus-wc-chip--error).modus-wc-chip--outline {
  border-color: var(--modus-wc-color-base-200);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn:active:not(.modus-wc-chip--error):not(.modus-wc-chip--active) {
  border-color: transparent;
}
modus-wc-chip .modus-wc-chip.modus-wc-btn:active:not(.modus-wc-chip--error):not(.modus-wc-chip--active).modus-wc-chip--outline {
  background-color: transparent;
  border-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn:active:not(.modus-wc-chip--error):not(.modus-wc-chip--active).modus-wc-chip--outline .modus-wc-chip-label {
  color: var(--modus-wc-color-primary);
}
modus-wc-chip .modus-wc-chip.modus-wc-btn:focus {
  outline-offset: 0;
}
modus-wc-chip .modus-wc-chip.modus-wc-chip--disabled {
  opacity: 0.3;
  --tw-text-opacity: 1;
}
modus-wc-chip .modus-wc-chip.modus-wc-chip--disabled .modus-wc-avatar {
  filter: grayscale(100%);
}
modus-wc-chip .modus-wc-chip modus-wc-icon:has(.modus-wc-chip-remove-icon--connect) {
  display: none;
}

[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-btn,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn {
  background-color: var(--modus-wc-color-gray-1);
  border-color: transparent;
  box-sizing: border-box;
  color: var(--modus-wc-color-base-content);
  font-size: var(--modus-wc-font-size-md);
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-sm,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-sm {
  font-size: var(--modus-wc-font-size-md);
  height: var(--modus-wc-spacing-xl);
  min-height: var(--modus-wc-spacing-xl);
  padding: var(--modus-wc-spacing-xs) var(--modus-wc-spacing-sm);
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-sm modus-wc-avatar .modus-wc-avatar > div,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-sm modus-wc-avatar .modus-wc-avatar > div {
  height: var(--modus-wc-spacing-lg);
  width: var(--modus-wc-font-size-lg);
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-sm .modus-wc-chip-remove-icon,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-sm .modus-wc-chip-remove-icon {
  font-size: var(--modus-wc-font-size-md);
  /* Constrains icon height to its font-size, preventing it from stretching to match the inherited line-height */
  line-height: 1;
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-md,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-md {
  font-size: var(--modus-wc-font-size-md);
  height: var(--modus-wc-spacing-2xl);
  min-height: var(--modus-wc-spacing-2xl);
  padding: var(--modus-wc-spacing-sm) var(--modus-wc-spacing-md);
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-md modus-wc-avatar .modus-wc-avatar > div,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-md modus-wc-avatar .modus-wc-avatar > div {
  height: var(--modus-wc-spacing-lg);
  width: var(--modus-wc-spacing-lg);
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-md .modus-wc-chip-remove-icon,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-md .modus-wc-chip-remove-icon {
  font-size: var(--modus-wc-font-size-lg);
  /* Constrains icon height to its font-size, preventing it from stretching to match the inherited line-height */
  line-height: 1;
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-lg,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-lg {
  font-size: var(--modus-wc-font-size-xl);
  height: var(--modus-wc-spacing-3xl);
  min-height: var(--modus-wc-spacing-3xl);
  padding: var(--modus-wc-spacing-md) var(--modus-wc-spacing-lg);
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-lg modus-wc-avatar .modus-wc-avatar > div,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-lg modus-wc-avatar .modus-wc-avatar > div {
  height: 18px;
  width: 18px;
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-lg .modus-wc-chip-remove-icon,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-btn-lg .modus-wc-chip-remove-icon {
  font-size: var(--modus-wc-font-size-xl);
  /* Constrains icon height to its font-size, preventing it from stretching to match the inherited line-height */
  line-height: 1;
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip-multiline,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip-multiline {
  height: auto;
  line-height: var(--modus-wc-line-height-md);
  text-align: start;
  white-space: normal;
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--active,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--active {
  background-color: color-mix(in sRGB, var(--modus-wc-color-highlight-blue) 15%, transparent);
  border-color: transparent;
  color: var(--modus-wc-color-base-content);
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--active.modus-wc-chip--outline,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--active.modus-wc-chip--outline {
  background-color: var(--modus-wc-color-primary);
  border-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary);
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--active.modus-wc-chip--outline .modus-wc-chip-label,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--active.modus-wc-chip--outline .modus-wc-chip-label {
  color: var(--modus-wc-color-base-content);
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--error,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--error {
  background-color: var(--modus-wc-color-red-pale);
  border-color: transparent;
  color: var(--modus-wc-color-red-dark);
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--error.modus-wc-chip--outline,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--error.modus-wc-chip--outline {
  background-color: var(--modus-wc-color-red-pale);
  border-color: var(--modus-wc-color-red-dark);
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--outline,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--outline {
  background-color: transparent;
  border-color: var(--modus-wc-color-base-100);
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-btn:hover:not(.modus-wc-chip--active):not(.modus-wc-chip--error),
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn:hover:not(.modus-wc-chip--active):not(.modus-wc-chip--error) {
  background-color: var(--modus-wc-color-base-100);
  border-color: transparent;
  color: var(--modus-wc-color-base-content);
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-btn:hover:not(.modus-wc-chip--active):not(.modus-wc-chip--error).modus-wc-chip--outline,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn:hover:not(.modus-wc-chip--active):not(.modus-wc-chip--error).modus-wc-chip--outline {
  background-color: var(--modus-wc-color-base-100);
  border-color: var(--modus-wc-color-base-200);
  color: var(--modus-wc-color-base-content);
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-btn:active:not(.modus-wc-chip--error):not(.modus-wc-chip--active),
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn:active:not(.modus-wc-chip--error):not(.modus-wc-chip--active) {
  background-color: color-mix(in sRGB, var(--modus-wc-color-highlight-blue) 15%, transparent);
  border-color: transparent;
  color: var(--modus-wc-color-gray-10);
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-btn:active:not(.modus-wc-chip--error):not(.modus-wc-chip--active).modus-wc-chip--outline,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn:active:not(.modus-wc-chip--error):not(.modus-wc-chip--active).modus-wc-chip--outline {
  background-color: color-mix(in sRGB, var(--modus-wc-color-highlight-blue) 15%, transparent);
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-btn:active:not(.modus-wc-chip--error):not(.modus-wc-chip--active).modus-wc-chip--outline .modus-wc-chip-label,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn:active:not(.modus-wc-chip--error):not(.modus-wc-chip--active).modus-wc-chip--outline .modus-wc-chip-label {
  color: var(--modus-wc-color-primary);
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-btn:focus,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn:focus {
  outline-offset: 0;
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-chip--disabled,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-chip--disabled {
  opacity: 0.3;
  --tw-text-opacity: 1;
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip.modus-wc-chip--disabled .modus-wc-avatar,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-chip--disabled .modus-wc-avatar {
  filter: grayscale(100%);
}
[data-theme=modus-classic-light] modus-wc-chip .modus-wc-chip .modus-wc-avatar,
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip .modus-wc-avatar {
  display: flex;
}

[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn {
  background-color: var(--modus-wc-color-gray-1);
  border-color: var(--modus-wc-color-gray-1);
  color: var(--modus-wc-color-gray-9);
}
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--active {
  background-color: var(--modus-wc-color-highlight-blue);
  border-color: transparent;
  color: var(--modus-wc-color-gray-10);
}
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--active.modus-wc-chip--outline {
  background-color: color-mix(in sRGB, var(--modus-wc-color-blue-dark) 50%, transparent);
  border-color: var(--modus-wc-color-highlight-blue);
  color: var(--modus-wc-color-gray-1);
}
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--active.modus-wc-chip--outline .modus-wc-chip-label {
  color: var(--modus-wc-color-gray-1);
}
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--error {
  background-color: var(--modus-wc-color-red-pale);
  border-color: transparent;
  color: var(--modus-wc-color-red-dark);
}
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--error.modus-wc-chip--outline {
  background-color: var(--modus-wc-color-red-pale);
  border-color: var(--modus-wc-color-red-dark);
  color: var(--modus-wc-color-red-dark);
}
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--outline {
  background-color: transparent;
  border-color: var(--modus-wc-color-base-100);
  color: var(--modus-wc-color-gray-1);
}
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn:hover:not(.modus-wc-chip--active):not(.modus-wc-chip--error) {
  background-color: var(--modus-wc-color-gray-0);
  border-color: transparent;
  color: var(--modus-wc-color-gray-9);
}
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn:hover:not(.modus-wc-chip--active):not(.modus-wc-chip--error).modus-wc-chip--outline {
  background-color: color-mix(in sRGB, var(--modus-wc-color-gray-1) 12%, transparent);
  border-color: var(--modus-wc-color-base-200);
  color: var(--modus-wc-color-gray-1);
}
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn:active:not(.modus-wc-chip--error):not(.modus-wc-chip--active) {
  background-color: var(--modus-wc-color-highlight-blue);
  border-color: transparent;
  color: var(--modus-wc-color-gray-10);
}
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn:active:not(.modus-wc-chip--error):not(.modus-wc-chip--active).modus-wc-chip--outline {
  background-color: color-mix(in sRGB, var(--modus-wc-color-blue-dark) 50%, transparent);
  border-color: var(--modus-wc-color-highlight-blue);
  color: var(--modus-wc-color-gray-1);
}
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn:active:not(.modus-wc-chip--error):not(.modus-wc-chip--active).modus-wc-chip--outline .modus-wc-chip-label {
  color: var(--modus-wc-color-gray-1);
}
[data-theme=modus-classic-dark] modus-wc-chip .modus-wc-chip.modus-wc-chip--disabled {
  opacity: 0.6;
  --tw-text-opacity: 1;
}

[data-theme=connect-light] modus-wc-chip .modus-wc-chip.modus-wc-btn modus-wc-icon:has(.modus-wc-chip-remove-icon):not(:has(.modus-wc-chip-remove-icon--connect)),
[data-theme=connect-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn modus-wc-icon:has(.modus-wc-chip-remove-icon):not(:has(.modus-wc-chip-remove-icon--connect)) {
  display: none;
}
[data-theme=connect-light] modus-wc-chip .modus-wc-chip.modus-wc-btn modus-wc-icon:has(.modus-wc-chip-remove-icon--connect),
[data-theme=connect-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn modus-wc-icon:has(.modus-wc-chip-remove-icon--connect) {
  display: inline-flex;
}
[data-theme=connect-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline),
[data-theme=connect-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline) {
  background-color: #eaeaef;
  color: #6a6976;
  gap: 0;
}
[data-theme=connect-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline):active, [data-theme=connect-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline):hover:not(.modus-wc-chip--active):not(.modus-wc-chip--error), [data-theme=connect-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline):focus,
[data-theme=connect-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline):active,
[data-theme=connect-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline):hover:not(.modus-wc-chip--active):not(.modus-wc-chip--error),
[data-theme=connect-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline):focus {
  background-color: #eaeaef;
  color: #6a6976;
}
[data-theme=connect-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline):active .modus-wc-chip-label, [data-theme=connect-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline):hover:not(.modus-wc-chip--active):not(.modus-wc-chip--error) .modus-wc-chip-label, [data-theme=connect-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline):focus .modus-wc-chip-label,
[data-theme=connect-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline):active .modus-wc-chip-label,
[data-theme=connect-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline):hover:not(.modus-wc-chip--active):not(.modus-wc-chip--error) .modus-wc-chip-label,
[data-theme=connect-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline):focus .modus-wc-chip-label {
  color: #6a6976;
}
[data-theme=connect-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline):has(.modus-wc-chip-remove-icon),
[data-theme=connect-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline):has(.modus-wc-chip-remove-icon) {
  overflow: hidden;
  padding-inline-end: 0;
}
[data-theme=connect-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline):has(.modus-wc-chip-remove-icon):not(.modus-wc-chip-multiline),
[data-theme=connect-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline):has(.modus-wc-chip-remove-icon):not(.modus-wc-chip-multiline) {
  padding-block: 0;
}
[data-theme=connect-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline) modus-wc-icon:has(.modus-wc-chip-remove-icon--connect),
[data-theme=connect-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline) modus-wc-icon:has(.modus-wc-chip-remove-icon--connect) {
  align-items: center;
  align-self: stretch;
  aspect-ratio: 1/1;
  border-radius: 50%;
  display: inline-flex;
  flex-shrink: 0;
  height: 100%;
  justify-content: center;
  line-height: 0;
  width: auto;
}
[data-theme=connect-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline) modus-wc-icon:has(.modus-wc-chip-remove-icon--connect):hover,
[data-theme=connect-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline) modus-wc-icon:has(.modus-wc-chip-remove-icon--connect):hover {
  background-color: #d0d0d7;
}
[data-theme=connect-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline).modus-wc-chip-multiline.modus-wc-btn-sm modus-wc-icon:has(.modus-wc-chip-remove-icon--connect),
[data-theme=connect-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline).modus-wc-chip-multiline.modus-wc-btn-sm modus-wc-icon:has(.modus-wc-chip-remove-icon--connect) {
  height: var(--modus-wc-spacing-xl);
  min-width: var(--modus-wc-spacing-xl);
  width: var(--modus-wc-spacing-xl);
}
[data-theme=connect-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline).modus-wc-chip-multiline.modus-wc-btn-md modus-wc-icon:has(.modus-wc-chip-remove-icon--connect),
[data-theme=connect-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline).modus-wc-chip-multiline.modus-wc-btn-md modus-wc-icon:has(.modus-wc-chip-remove-icon--connect) {
  height: var(--modus-wc-spacing-2xl);
  min-width: var(--modus-wc-spacing-2xl);
  width: var(--modus-wc-spacing-2xl);
}
[data-theme=connect-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline).modus-wc-chip-multiline.modus-wc-btn-lg modus-wc-icon:has(.modus-wc-chip-remove-icon--connect),
[data-theme=connect-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline).modus-wc-chip-multiline.modus-wc-btn-lg modus-wc-icon:has(.modus-wc-chip-remove-icon--connect) {
  height: var(--modus-wc-spacing-3xl);
  min-width: var(--modus-wc-spacing-3xl);
  width: var(--modus-wc-spacing-3xl);
}
[data-theme=connect-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline).modus-wc-chip-multiline modus-wc-icon:has(.modus-wc-chip-remove-icon--connect),
[data-theme=connect-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline).modus-wc-chip-multiline modus-wc-icon:has(.modus-wc-chip-remove-icon--connect) {
  align-self: center;
}
[data-theme=connect-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline) .modus-wc-chip-remove-icon,
[data-theme=connect-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline) .modus-wc-chip-remove-icon {
  border-radius: 50%;
  color: #6a6976;
}
[data-theme=connect-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline).modus-wc-btn-sm .modus-wc-chip-remove-icon,
[data-theme=connect-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline).modus-wc-btn-sm .modus-wc-chip-remove-icon {
  font-size: var(--modus-wc-font-size-sm);
}
[data-theme=connect-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline).modus-wc-btn-md .modus-wc-chip-remove-icon,
[data-theme=connect-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline).modus-wc-btn-md .modus-wc-chip-remove-icon {
  font-size: var(--modus-wc-font-size-lg);
}
[data-theme=connect-light] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline).modus-wc-btn-lg .modus-wc-chip-remove-icon,
[data-theme=connect-dark] modus-wc-chip .modus-wc-chip.modus-wc-btn.modus-wc-chip--circle:not(.modus-wc-chip--outline).modus-wc-btn-lg .modus-wc-chip-remove-icon {
  font-size: var(--modus-wc-font-size-3xl);
}

[data-theme^=modus-modern] modus-wc-chip .modus-wc-chip:focus-visible {
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: 0;
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-collapse details.modus-wc-collapse > summary.modus-wc-collapse-title {
  display: inline-flex;
  width: 100%;
}

modus-wc-collapse .modus-wc-collapse {
  background-color: var(--modus-wc-color-base-100);
  border-radius: 0;
  box-sizing: border-box;
  color: var(--modus-wc-color-base-content);
  margin-bottom: var(--modus-wc-spacing-md);
  transition: none;
}
modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title {
  cursor: pointer;
  font-size: var(--modus-wc-font-size-md);
  font-weight: var(--modus-wc-font-weight-semibold);
  min-height: unset;
  padding: var(--modus-wc-spacing-lg);
  position: relative;
  width: auto;
}
modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title:hover {
  background-color: var(--modus-wc-color-base-100);
  color: var(--modus-wc-color-primary);
}
modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title:focus {
  background-color: var(--modus-wc-color-base-200);
  color: var(--modus-wc-color-primary);
}
modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title:active {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title-selected {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title-active {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title-open {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title.selected {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title.active {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title-disabled:hover {
  background-color: inherit;
}
modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title--active {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title--selected {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title:checked {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title.checked {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title-checked {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title.pressed {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title-pressed {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title[aria-pressed=true] {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title:hover, modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title:active, modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title:focus {
  background-color: transparent;
  color: var(--modus-wc-color-base-content);
}
modus-wc-collapse .modus-wc-collapse .description {
  font-size: var(--modus-wc-font-size-md);
  padding-inline-start: var(--modus-wc-spacing-md);
}
modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-content {
  font-size: var(--modus-wc-font-size-md);
}
modus-wc-collapse .modus-wc-collapse .modus-wc-title-main-content {
  display: inline-flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}
modus-wc-collapse .modus-wc-collapse .modus-wc-summary-main-content {
  align-items: center;
  display: flex;
  justify-content: space-between;
  min-height: 1rem;
  width: 100%;
}
modus-wc-collapse .modus-wc-collapse .modus-wc-title-main-row {
  align-items: center;
  display: inline-flex;
}
modus-wc-collapse .modus-wc-collapse .modus-wc-title-main-row > modus-wc-icon {
  height: 24px;
  margin-inline-end: var(--modus-wc-spacing-sm);
}
modus-wc-collapse .modus-wc-collapse .modus-wc-title-end-content {
  align-items: center;
  display: inline-flex;
}
modus-wc-collapse .modus-wc-collapse .title-end-icon {
  height: 24px;
  margin-inline-start: var(--modus-wc-spacing-xs);
  pointer-events: none;
  position: relative;
  top: 2px;
}
modus-wc-collapse .modus-wc-collapse .title-start-icon {
  align-self: center;
  flex-shrink: 0;
  height: 24px;
  margin-inline-end: var(--modus-wc-spacing-xs);
  pointer-events: none;
}
modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-chevron {
  align-self: center;
  display: inline-flex;
  flex-shrink: 0;
  height: 20px;
  pointer-events: none;
  transform: rotate(0deg);
  transition-duration: 0.2s;
  transition-property: transform;
  transition-timing-function: cubic-bezier(0, 0, 0.2, 1);
}
modus-wc-collapse .modus-wc-collapse.modus-wc-collapse-open .modus-wc-collapse-chevron, modus-wc-collapse .modus-wc-collapse[open] .modus-wc-collapse-chevron {
  transform: rotate(180deg);
}
modus-wc-collapse .modus-wc-collapse.modus-wc-chevron-left .modus-wc-collapse-chevron {
  align-items: center;
  justify-content: center;
  margin-inline-end: var(--modus-wc-spacing-xs);
  transform: translateY(1px);
  width: 24px;
}
modus-wc-collapse .modus-wc-collapse.modus-wc-chevron-left .modus-wc-collapse-chevron i {
  font-size: var(--modus-wc-font-size-3xl);
}
modus-wc-collapse .modus-wc-collapse.modus-wc-chevron-left.modus-wc-collapse-open .modus-wc-collapse-chevron, modus-wc-collapse .modus-wc-collapse.modus-wc-chevron-left[open] .modus-wc-collapse-chevron {
  transform: rotate(180deg);
}
modus-wc-collapse .modus-wc-collapse.modus-wc-chevron-right .modus-wc-collapse-chevron {
  margin-inline-start: var(--modus-wc-spacing-xs);
}
@media (prefers-reduced-motion: reduce) {
  modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-chevron {
    transition: none;
  }
}
modus-wc-collapse .modus-wc-collapse.modus-wc-border {
  background-color: var(--modus-wc-color-base-page);
  border: none;
  border-bottom: var(--modus-wc-border-width-xs) solid var(--modus-wc-color-base-200);
}
modus-wc-collapse .modus-wc-collapse.modus-wc-collapse-open .modus-wc-collapse-content {
  padding: var(--modus-wc-spacing-md);
  padding-top: var(--modus-wc-spacing-sm);
}
modus-wc-collapse .modus-wc-collapse.modus-wc-collapse-open .modus-wc-collapse-title {
  color: var(--modus-wc-color-base-content);
}
modus-wc-collapse .modus-wc-collapse.modus-wc-chevron-left > .modus-wc-collapse-title {
  padding-inline-end: 16px;
}
modus-wc-collapse .modus-wc-collapse.no-leading-icons > .modus-wc-collapse-title {
  padding-inline-start: 16px;
}
modus-wc-collapse .modus-wc-collapse.no-leading-icons > .modus-wc-collapse-description {
  padding-inline-start: var(--modus-wc-spacing-md);
}

[data-theme=modus-classic-light] modus-wc-collapse .modus-wc-collapse,
[data-theme=modus-classic-dark] modus-wc-collapse .modus-wc-collapse {
  border-radius: var(--modus-wc-border-radius-md);
  margin-bottom: 0;
  margin-bottom: -1px;
}
[data-theme=modus-classic-light] modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title,
[data-theme=modus-classic-dark] modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title {
  font-weight: var(--modus-wc-font-weight-normal);
  min-height: unset;
  width: auto;
}

[data-theme=modus-classic-light] modus-wc-collapse .modus-wc-collapse {
  background-color: var(--modus-wc-color-white);
  color: inherit;
}
[data-theme=modus-classic-light] modus-wc-collapse .modus-wc-collapse.modus-wc-border {
  border: var(--modus-wc-border-width-xs) solid var(--modus-wc-color-base-200);
}
[data-theme=modus-classic-light] modus-wc-collapse .modus-wc-collapse .description {
  color: var(--modus-wc-color-gray-6);
}
[data-theme=modus-classic-light] modus-wc-collapse .modus-wc-collapse.modus-wc-collapse-open {
  border-left: var(--modus-wc-spacing-xs) solid var(--modus-wc-color-trimble-blue);
}
[data-theme=modus-classic-light] modus-wc-collapse .modus-wc-collapse.modus-wc-collapse-open .modus-wc-collapse-title {
  background-color: var(--modus-wc-color-blue-pale);
  font-weight: var(--modus-wc-font-weight-normal);
}
[data-theme=modus-classic-light] modus-wc-collapse .modus-wc-collapse.modus-wc-collapse-open.no-leading-icons .modus-wc-collapse-description {
  padding-inline-start: var(--modus-wc-spacing-md);
}

[data-theme=modus-classic-dark] modus-wc-collapse .modus-wc-collapse {
  background-color: var(--modus-wc-color-trimble-gray);
  color: inherit;
}
[data-theme=modus-classic-dark] modus-wc-collapse .modus-wc-collapse.modus-wc-border {
  border: var(--modus-wc-border-width-xs) solid var(--modus-wc-color-base-200);
}
[data-theme=modus-classic-dark] modus-wc-collapse .modus-wc-collapse .description {
  color: var(--modus-wc-color-base-inverted);
}
[data-theme=modus-classic-dark] modus-wc-collapse .modus-wc-collapse.modus-wc-collapse-open {
  border-left: var(--modus-wc-spacing-xs) solid var(--modus-wc-color-highlight-blue);
}
[data-theme=modus-classic-dark] modus-wc-collapse .modus-wc-collapse.modus-wc-collapse-open .modus-wc-collapse-title {
  background-color: color-mix(in sRGB, var(--modus-wc-color-highlight-blue) 30%, transparent);
}
[data-theme=modus-classic-dark] modus-wc-collapse .modus-wc-collapse.modus-wc-collapse-open.no-leading-icons .modus-wc-collapse-title, [data-theme=modus-classic-dark] modus-wc-collapse .modus-wc-collapse.modus-wc-collapse-open.no-leading-icons .modus-wc-collapse-description {
  padding-inline-start: var(--modus-wc-spacing-md);
}

[data-theme=connect-light] modus-wc-collapse .modus-wc-collapse,
[data-theme=connect-dark] modus-wc-collapse .modus-wc-collapse {
  background-color: var(--modus-wc-color-base-page);
  border: 1px solid var(--modus-wc-color-base-200);
  color: var(--modus-wc-color-base-content);
}
[data-theme=connect-light] modus-wc-collapse .modus-wc-collapse.modus-wc-border,
[data-theme=connect-dark] modus-wc-collapse .modus-wc-collapse.modus-wc-border {
  border-radius: var(--modus-wc-border-radius-box);
}

[data-theme=modus-modern-light] modus-wc-collapse .modus-wc-collapse:not(.modus-wc-border) {
  border-radius: var(--modus-wc-border-radius-box);
}

[data-theme=modus-modern-dark] modus-wc-collapse .modus-wc-collapse:not(.modus-wc-border) {
  border-radius: var(--modus-wc-border-radius-box);
}
[data-theme=modus-modern-dark] modus-wc-collapse .modus-wc-collapse {
  color: var(--modus-wc-color-base-inverted);
}
[data-theme=modus-modern-dark] modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-title,
[data-theme=modus-modern-dark] modus-wc-collapse .modus-wc-collapse .description,
[data-theme=modus-modern-dark] modus-wc-collapse .modus-wc-collapse .modus-wc-collapse-content, [data-theme=modus-modern-dark] modus-wc-collapse .modus-wc-collapse.modus-wc-collapse-open .modus-wc-collapse-title {
  color: var(--modus-wc-color-base-inverted);
}

[data-theme^=modus-modern] modus-wc-collapse .modus-wc-collapse-title:focus-visible {
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: -2px;
}

[data-theme^=modus-modern] modus-wc-collapse .modus-wc-collapse:not(.modus-wc-border) > summary.modus-wc-collapse-title:focus-visible {
  border-radius: var(--modus-wc-border-radius-box);
}

[data-theme^=modus-modern] modus-wc-collapse .modus-wc-collapse.modus-wc-collapse:not([open]):has(> summary:focus-visible) {
  outline: none;
}

[data-theme^=modus-modern] modus-wc-collapse .modus-wc-collapse.modus-wc-collapse[open]:has(> summary:focus-visible) {
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: 2px;
}

[data-theme^=modus-modern] modus-wc-collapse .modus-wc-collapse[open] .modus-wc-collapse-title:focus-visible {
  outline: none;
}
@charset "UTF-8";
/**
* Only add styles here that should not be applied by Tailwind or the theme.
*/
modus-wc-content-tree {
  --modus-wc-content-tree-disabled-control-color: color-mix(
    in sRGB,
    var(--modus-wc-color-base-content-high-contrast) 20%,
    transparent
  );
  display: block;
  width: 100%;
  /* Disabled tree buttons: muted icon/text via color only (no extra opacity). */
}
modus-wc-content-tree modus-wc-button .modus-wc-btn.modus-wc-btn-disabled {
  color: var(--modus-wc-content-tree-disabled-control-color);
  opacity: 1;
}
modus-wc-content-tree modus-wc-button .modus-wc-btn.modus-wc-btn-disabled i.modus-wc-icon {
  color: inherit;
}
modus-wc-content-tree {
  /* Tab focus: primary outline flush with the button border box. */
}
modus-wc-content-tree modus-wc-button:not(.modus-wc-content-tree-drag-handle) .modus-wc-btn:focus-visible {
  border: none;
  box-shadow: none;
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: 0;
}
modus-wc-content-tree {
  /* Tree menu/item hosts fill tree width (nested submenu uses display: contents). */
}
modus-wc-content-tree > modus-wc-tree-menu {
  display: block;
  width: 100%;
}
modus-wc-content-tree {
  /* Search and toolbar stack vertically above the tree. */
}
modus-wc-content-tree .modus-wc-content-tree-controls {
  background-color: var(--modus-wc-color-base-page);
  display: flex;
  flex-direction: column;
  gap: var(--modus-wc-spacing-xs);
  padding: var(--modus-wc-spacing-sm);
}
modus-wc-content-tree {
  /* Full-width search/toolbar hosts; toolbar chrome overrides below. */
}
modus-wc-content-tree .modus-wc-content-tree-controls > modus-wc-text-input,
modus-wc-content-tree .modus-wc-content-tree-controls > modus-wc-toolbar {
  display: block;
  width: 100%;
}
modus-wc-content-tree {
  /* Strip navbar chrome; pin toolbar strip to sm height. */
}
modus-wc-content-tree .modus-wc-content-tree-toolbar {
  background: transparent;
  border-radius: 0;
  box-shadow: none;
  min-height: var(--modus-wc-size-sm);
  padding: 0;
}
modus-wc-content-tree .modus-wc-content-tree-toolbar-end {
  align-items: center;
  display: flex;
  gap: var(--modus-wc-spacing-xs);
  height: var(--modus-wc-size-sm);
}
modus-wc-content-tree modus-wc-tree-item {
  --modus-wc-content-tree-row-padding-block: var(--modus-wc-spacing-xs);
  --modus-wc-content-tree-row-padding-inline: var(--modus-wc-spacing-sm);
  --modus-wc-content-tree-row-gap: var(--modus-wc-spacing-md);
  --modus-wc-content-tree-end-gap: var(--modus-wc-spacing-xs);
  display: block;
  width: 100%;
}
modus-wc-content-tree modus-wc-tree-item .modus-wc-menu-item-interactive {
  padding-block: var(--modus-wc-content-tree-row-padding-block);
  padding-inline: var(--modus-wc-content-tree-row-padding-inline);
  position: relative;
  width: 100%;
  /* Chevron/drag/ellipsis triggers: transparent hover/active fills. */
}
modus-wc-content-tree modus-wc-tree-item .modus-wc-menu-item-interactive modus-wc-button .modus-wc-btn.modus-wc-btn-borderless:hover, modus-wc-content-tree modus-wc-tree-item .modus-wc-menu-item-interactive modus-wc-button .modus-wc-btn.modus-wc-btn-borderless:active, modus-wc-content-tree modus-wc-tree-item .modus-wc-menu-item-interactive modus-wc-button .modus-wc-btn.modus-wc-btn-borderless[aria-pressed=true] {
  background-color: transparent;
}
modus-wc-content-tree modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive .modus-wc-menu-item-content {
  /* Zero start-slot trailing padding (beats tree-item default). */
}
modus-wc-content-tree modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive .modus-wc-menu-item-content [slot=start],
modus-wc-content-tree modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive .modus-wc-menu-item-content .modus-wc-content-tree-node-start[slot=start] {
  padding-inline-end: 0;
}
modus-wc-content-tree modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive .modus-wc-menu-item-content modus-wc-button.modus-wc-content-tree-drag-handle[slot=start] {
  flex: 0 0 auto;
  margin: 0;
  min-width: auto;
  overflow: visible;
  padding: 0;
}
modus-wc-content-tree modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive .modus-wc-menu-item-content modus-wc-checkbox {
  padding-inline-end: 0;
}
modus-wc-content-tree modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive .modus-wc-menu-item-content [slot=end] {
  padding-inline-start: 0;
}
modus-wc-content-tree modus-wc-tree-item .modus-wc-menu-item-labels {
  flex: 1 1 auto;
  min-width: 0;
  padding-inline: 0;
}
modus-wc-content-tree modus-wc-tree-item .modus-wc-menu-item.modus-wc-content-tree-parent.modus-wc-menu-item-active > .modus-wc-menu-item-interactive {
  background-color: color-mix(in sRGB, var(--modus-wc-color-primary-pale) 50%, transparent);
  border-radius: inherit;
}
modus-wc-content-tree {
  /* Start slot: chevron → checkbox → icon. */
}
modus-wc-content-tree .modus-wc-content-tree-node-start {
  align-items: center;
  display: flex;
  gap: var(--modus-wc-content-tree-row-gap);
}
modus-wc-content-tree .modus-wc-content-tree-node-start modus-wc-button {
  flex: 0 0 auto;
  margin-inline-end: 0;
}
modus-wc-content-tree {
  /* Invisible chevron spacer so leaf labels align with parents. */
}
modus-wc-content-tree .modus-wc-content-tree-toggle-spacer {
  flex: 0 0 auto;
  margin-inline-start: var(--modus-wc-spacing-md);
  pointer-events: none;
  visibility: hidden;
}
modus-wc-content-tree {
  /* Icon-only row controls: square hit target (chevron, eye, ellipsis). */
}
modus-wc-content-tree modus-wc-button.modus-wc-content-tree-row-control,
modus-wc-content-tree modus-wc-dropdown-menu.modus-wc-content-tree-row-control {
  align-items: center;
  display: inline-flex;
  flex: 0 0 auto;
  justify-content: center;
  line-height: 0;
}
modus-wc-content-tree modus-wc-button.modus-wc-content-tree-row-control .modus-wc-btn,
modus-wc-content-tree modus-wc-dropdown-menu.modus-wc-content-tree-row-control .modus-wc-btn {
  align-items: center;
  border-radius: var(--modus-wc-border-radius-sm);
  box-sizing: border-box;
  display: inline-flex;
  justify-content: center;
  line-height: 0;
  padding: 0 !important;
  padding-inline: 0 !important;
}
modus-wc-content-tree modus-wc-button.modus-wc-content-tree-row-control .modus-wc-btn modus-wc-icon,
modus-wc-content-tree modus-wc-dropdown-menu.modus-wc-content-tree-row-control .modus-wc-btn modus-wc-icon {
  display: inline-flex;
  line-height: 0;
}
modus-wc-content-tree modus-wc-button.modus-wc-content-tree-row-control .modus-wc-btn:focus-visible,
modus-wc-content-tree modus-wc-dropdown-menu.modus-wc-content-tree-row-control .modus-wc-btn:focus-visible {
  border: none;
  outline-offset: 0;
}
modus-wc-content-tree modus-wc-button.modus-wc-content-tree-row-control .modus-wc-btn-square.modus-wc-btn-xs,
modus-wc-content-tree modus-wc-dropdown-menu.modus-wc-content-tree-row-control .modus-wc-btn-square.modus-wc-btn-xs {
  min-width: var(--modus-wc-size-xs);
  width: var(--modus-wc-size-xs);
}
modus-wc-content-tree modus-wc-button.modus-wc-content-tree-row-control .modus-wc-btn-square.modus-wc-btn-sm,
modus-wc-content-tree modus-wc-dropdown-menu.modus-wc-content-tree-row-control .modus-wc-btn-square.modus-wc-btn-sm {
  min-width: var(--modus-wc-size-sm);
  width: var(--modus-wc-size-sm);
}
modus-wc-content-tree {
  /* Chevron column indent (not applied to eye/ellipsis). */
}
modus-wc-content-tree .modus-wc-content-tree-node-start modus-wc-button.modus-wc-content-tree-chevron {
  margin-inline-start: var(--modus-wc-spacing-md);
}
modus-wc-content-tree {
  /* Inline rename/add input fills remaining row width. */
}
modus-wc-content-tree .modus-wc-content-tree-edit-input {
  flex: 1 1 auto;
  min-width: 0;
}
modus-wc-content-tree {
  /* Lazy-load spinner in the toggle column. */
}
modus-wc-content-tree .modus-wc-content-tree-node-start .modus-wc-content-tree-loader {
  flex: 0 0 auto;
  margin-inline-end: 0;
}
modus-wc-content-tree {
  /* Actions menu: hidden until row hover, selection, or actions focus. */
}
modus-wc-content-tree .modus-wc-content-tree-actions {
  align-items: center;
  display: flex;
  gap: var(--modus-wc-content-tree-end-gap);
  margin-inline-start: auto;
  opacity: 0;
  padding-inline-start: var(--modus-wc-content-tree-end-gap);
  pointer-events: none;
  transition: opacity 0.1s ease-in-out;
}
modus-wc-content-tree .modus-wc-content-tree-actions:focus-within {
  opacity: 1;
  pointer-events: auto;
}
modus-wc-content-tree .modus-wc-content-tree-actions modus-wc-dropdown-menu {
  background-color: transparent;
  padding-inline-start: 0;
}
modus-wc-content-tree .modus-wc-menu-item-interactive:hover .modus-wc-content-tree-actions {
  opacity: 1;
  pointer-events: auto;
}
modus-wc-content-tree .modus-wc-menu-item-interactive:hover .modus-wc-content-tree-drag-handle {
  cursor: grab;
  opacity: 1;
  pointer-events: auto;
}
modus-wc-content-tree .modus-wc-menu-item-active > .modus-wc-menu-item-interactive .modus-wc-content-tree-actions {
  opacity: 1;
  pointer-events: auto;
}
modus-wc-content-tree .modus-wc-menu-item-active > .modus-wc-menu-item-interactive .modus-wc-content-tree-drag-handle {
  opacity: 1;
  pointer-events: auto;
}
modus-wc-content-tree {
  /* Locked rows hide ellipsis; eye stays visible. */
}
modus-wc-content-tree .modus-wc-menu-item-disabled .modus-wc-content-tree-actions {
  opacity: 1;
}
modus-wc-content-tree {
  /* Spacer preserves eye position when ellipsis is hidden. */
}
modus-wc-content-tree .modus-wc-content-tree-actions-spacer {
  pointer-events: none;
  visibility: hidden;
}
modus-wc-content-tree {
  /* Only the lock owner can unlock (pointer-events restored). */
}
modus-wc-content-tree .modus-wc-menu-item-disabled .modus-wc-content-tree-actions.modus-wc-content-tree-lock-owner {
  pointer-events: auto;
}
modus-wc-content-tree {
  /* Prevent compounded opacity on nested locked rows. */
}
modus-wc-content-tree .modus-wc-menu-item-disabled .modus-wc-menu-item-disabled {
  opacity: 1;
}
modus-wc-content-tree {
  /* Drag handle: absolute at row start; shown on hover/focus/selection/move. */
}
modus-wc-content-tree modus-wc-button.modus-wc-content-tree-drag-handle {
  align-items: center;
  cursor: grab;
  display: inline-flex;
  flex: 0 0 auto;
  inset-inline-start: 0;
  justify-content: center;
  line-height: 0;
  margin: 0;
  min-height: auto;
  min-width: var(--modus-wc-size-xs);
  opacity: 0;
  pointer-events: none;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  transition: opacity 0.1s ease-in-out;
  width: var(--modus-wc-size-xs);
  z-index: 2;
}
modus-wc-content-tree modus-wc-button.modus-wc-content-tree-drag-handle:has(.modus-wc-btn-sm) {
  min-width: var(--modus-wc-size-sm);
  width: var(--modus-wc-size-sm);
}
modus-wc-content-tree modus-wc-button.modus-wc-content-tree-drag-handle {
  /* Preflight sets button cursor:pointer — use grab on hit target. */
}
modus-wc-content-tree modus-wc-button.modus-wc-content-tree-drag-handle .modus-wc-btn {
  align-items: center;
  border-radius: var(--modus-wc-border-radius-sm);
  box-sizing: border-box;
  cursor: grab;
  display: inline-flex;
  justify-content: center;
  line-height: 0;
  overflow: visible;
  padding: 0 !important;
  padding-inline: 0 !important;
}
modus-wc-content-tree modus-wc-button.modus-wc-content-tree-drag-handle .modus-wc-btn:focus-visible {
  box-shadow: none;
  outline: none;
}
modus-wc-content-tree modus-wc-button.modus-wc-content-tree-drag-handle .modus-wc-btn.modus-wc-btn-square.modus-wc-btn-xs {
  min-width: calc(var(--modus-wc-size-xs) - var(--modus-wc-spacing-sm));
  width: calc(var(--modus-wc-size-xs) - var(--modus-wc-spacing-sm));
}
modus-wc-content-tree modus-wc-button.modus-wc-content-tree-drag-handle .modus-wc-btn.modus-wc-btn-square.modus-wc-btn-sm {
  min-width: calc(var(--modus-wc-size-sm) - var(--modus-wc-spacing-sm));
  width: calc(var(--modus-wc-size-sm) - var(--modus-wc-spacing-sm));
}
modus-wc-content-tree modus-wc-button.modus-wc-content-tree-drag-handle .modus-wc-btn:active {
  cursor: grabbing;
}
modus-wc-content-tree modus-wc-button.modus-wc-content-tree-drag-handle .modus-wc-btn i.modus-wc-icon {
  cursor: grab;
  line-height: 1;
}
modus-wc-content-tree modus-wc-button.modus-wc-content-tree-drag-handle:active, modus-wc-content-tree modus-wc-button.modus-wc-content-tree-drag-handle:active .modus-wc-btn {
  cursor: grabbing;
}
modus-wc-content-tree modus-wc-button.modus-wc-content-tree-drag-handle:focus-within {
  cursor: grab;
  opacity: 1;
  pointer-events: auto;
}
modus-wc-content-tree .modus-wc-content-tree-dragging > .modus-wc-menu-item-interactive .modus-wc-content-tree-drag-handle {
  cursor: grabbing;
  opacity: 1;
  pointer-events: auto;
}
modus-wc-content-tree {
  /* Drop indicators: before/after line, inside fill + outline. */
}
modus-wc-content-tree .modus-wc-content-tree-drop-before > .modus-wc-menu-item-interactive::after,
modus-wc-content-tree .modus-wc-content-tree-drop-after > .modus-wc-menu-item-interactive::after {
  background-color: var(--modus-wc-color-primary);
  content: "";
  height: var(--modus-wc-border-width-md, 0.1875rem);
  inset-inline: 0;
  pointer-events: none;
  position: absolute;
}
modus-wc-content-tree .modus-wc-content-tree-drop-before > .modus-wc-menu-item-interactive::after {
  inset-block-start: 0;
}
modus-wc-content-tree .modus-wc-content-tree-drop-after > .modus-wc-menu-item-interactive::after {
  inset-block-end: 0;
}
modus-wc-content-tree .modus-wc-content-tree-drop-inside > .modus-wc-menu-item-interactive {
  background-color: color-mix(in sRGB, var(--modus-wc-color-primary-pale) 60%, transparent);
  border-radius: inherit;
  outline: var(--modus-wc-border-width-sm, 0.0625rem) solid var(--modus-wc-color-primary);
  outline-offset: calc(-1 * var(--modus-wc-border-width-sm, 0.0625rem));
}
modus-wc-content-tree .modus-wc-content-tree-dragging > .modus-wc-menu-item-interactive {
  opacity: 0.3;
}
modus-wc-content-tree .modus-wc-content-tree-modal .modus-wc-modal-box {
  align-items: center;
  background-color: var(--modus-wc-color-base-page);
  border: var(--modus-wc-border-width-sm, 0.0625rem) solid var(--modus-wc-color-base-200);
  border-radius: var(--modus-wc-border-radius-box);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
  inline-size: fit-content;
  max-inline-size: min(100%, 20rem);
  min-inline-size: 11.25rem;
  padding-block-end: var(--modus-wc-spacing-xl);
  padding-block-start: var(--modus-wc-spacing-2xl);
  padding-inline: var(--modus-wc-spacing-xl);
}
modus-wc-content-tree .modus-wc-content-tree-modal .modus-wc-modal-header {
  display: none;
}
modus-wc-content-tree .modus-wc-content-tree-modal .modus-wc-modal-content {
  height: auto;
  padding-block: 0;
  text-align: center;
  width: 100%;
}
modus-wc-content-tree .modus-wc-content-tree-modal .modus-wc-modal-action {
  justify-content: center;
  margin-block-start: 0;
  padding-block-start: var(--modus-wc-spacing-xl);
  padding-inline: 0;
  width: 100%;
}
modus-wc-content-tree .modus-wc-content-tree-modal .modus-wc-content-tree-modal-message {
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: 0.3125rem;
  width: 100%;
}
modus-wc-content-tree .modus-wc-content-tree-modal .modus-wc-content-tree-modal-message modus-wc-typography:first-child :is(p, h1, h2, h3, h4, h5, h6) {
  line-height: 1.5rem;
}
modus-wc-content-tree .modus-wc-content-tree-modal .modus-wc-content-tree-modal-message modus-wc-typography:last-child :is(p, h1, h2, h3, h4, h5, h6) {
  line-height: 1.25rem;
}
modus-wc-content-tree .modus-wc-content-tree-modal-footer {
  display: flex;
  gap: var(--modus-wc-spacing-lg);
  justify-content: center;
  width: 100%;
}
modus-wc-content-tree {
  /* Family indicator line on the base parent's \`<li>\`. */
}
modus-wc-content-tree .modus-wc-menu-item.modus-wc-content-tree-family-active {
  --modus-wc-content-tree-family-line-width: var(
    --modus-wc-border-width-md,
    0.1875rem
  );
  position: relative;
}
modus-wc-content-tree .modus-wc-menu-item.modus-wc-content-tree-family-active::before {
  background-color: var(--modus-wc-color-primary);
  border-end-start-radius: inherit;
  border-start-start-radius: inherit;
  content: "";
  inset-block: 0;
  inset-inline-start: 0;
  position: absolute;
  width: var(--modus-wc-content-tree-family-line-width);
  z-index: 2;
}
modus-wc-content-tree {
  /* Nested submenu indent: chevron column + row gap per level. */
}
modus-wc-content-tree .modus-wc-tree-menu .modus-wc-menu :where(li ul) {
  margin-inline-start: calc(var(--modus-wc-spacing-lg) + var(--modus-wc-spacing-md));
}
modus-wc-content-tree modus-wc-tree-menu .modus-wc-menu-dropdown {
  margin-inline-start: calc(var(--modus-wc-spacing-lg) + var(--modus-wc-spacing-md));
}
modus-wc-content-tree {
  /* Parent active fill on the row only, not the nested submenu. */
}
modus-wc-content-tree .modus-wc-menu-item.modus-wc-content-tree-parent.modus-wc-menu-item-active {
  background-color: transparent;
}

/* Lifted row clone — layout mirrors live content-tree rows (orphaned on body). */
.modus-wc-content-tree-drag-ghost {
  align-items: center;
  background-color: var(--modus-wc-color-base-100);
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  overflow: visible;
  padding-block: var(--modus-wc-spacing-xs);
  padding-inline: var(--modus-wc-spacing-sm);
  position: relative;
}
.modus-wc-content-tree-drag-ghost .modus-wc-menu-item-content {
  align-items: center;
  display: flex;
  flex: 1 1 auto;
  flex-direction: row;
  gap: var(--modus-wc-spacing-md);
  min-width: 0;
  width: 100%;
}
.modus-wc-content-tree-drag-ghost .modus-wc-content-tree-node-start {
  align-items: center;
  display: flex;
  flex: 0 0 auto;
  flex-direction: row;
  gap: var(--modus-wc-spacing-md);
  padding-inline-end: 0;
}
.modus-wc-content-tree-drag-ghost .modus-wc-content-tree-node-start modus-wc-button.modus-wc-content-tree-chevron {
  margin-inline-start: var(--modus-wc-spacing-md);
}
.modus-wc-content-tree-drag-ghost .modus-wc-menu-item-labels {
  flex: 1 1 auto;
  min-width: 0;
  overflow: visible;
  padding-inline: 0;
  text-overflow: clip;
  white-space: nowrap;
}
.modus-wc-content-tree-drag-ghost .modus-wc-menu-item-labels > div,
.modus-wc-content-tree-drag-ghost .modus-wc-menu-item-labels modus-wc-tooltip > div {
  overflow: visible;
  text-overflow: clip;
  white-space: nowrap;
}
.modus-wc-content-tree-drag-ghost modus-wc-button,
.modus-wc-content-tree-drag-ghost modus-wc-checkbox,
.modus-wc-content-tree-drag-ghost modus-wc-icon {
  flex: 0 0 auto;
}
.modus-wc-content-tree-drag-ghost modus-wc-button {
  display: inline-flex;
}
.modus-wc-content-tree-drag-ghost modus-wc-button.modus-wc-content-tree-drag-handle {
  align-items: center;
  cursor: grabbing;
  display: inline-flex;
  inset-inline-start: 0;
  justify-content: center;
  line-height: 0;
  margin: 0;
  opacity: 1;
  pointer-events: none;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
}
.modus-wc-content-tree-drag-ghost modus-wc-button.modus-wc-content-tree-drag-handle i.modus-wc-icon {
  cursor: grabbing;
}
.modus-wc-content-tree-drag-ghost .modus-wc-content-tree-toggle-spacer {
  flex: 0 0 auto;
  margin-inline-start: var(--modus-wc-spacing-sm);
  visibility: hidden;
}

/* Drag handle: modern/connect use primary outline; classic keeps borderless focus border. */
[data-theme=modus-modern-light] modus-wc-content-tree modus-wc-button.modus-wc-content-tree-drag-handle .modus-wc-btn:focus-visible,
[data-theme=modus-modern-dark] modus-wc-content-tree modus-wc-button.modus-wc-content-tree-drag-handle .modus-wc-btn:focus-visible,
[data-theme=connect-light] modus-wc-content-tree modus-wc-button.modus-wc-content-tree-drag-handle .modus-wc-btn:focus-visible,
[data-theme=connect-dark] modus-wc-content-tree modus-wc-button.modus-wc-content-tree-drag-handle .modus-wc-btn:focus-visible {
  border: none;
  box-shadow: none;
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: 0;
}
modus-wc-date .modus-wc-date-input.modus-wc-input--error {
  border-color: var(--modus-wc-color-error) !important;
}
modus-wc-date .modus-wc-date-input.modus-wc-input--info {
  border-color: var(--modus-wc-color-info) !important;
}
modus-wc-date .modus-wc-date-input.modus-wc-input--success {
  border-color: var(--modus-wc-color-success) !important;
}
modus-wc-date .modus-wc-date-input.modus-wc-input--warning {
  border-color: var(--modus-wc-color-warning) !important;
}
modus-wc-date .modus-wc-date-input.modus-wc-input-xs {
  height: var(--modus-wc-size-xs);
  min-height: var(--modus-wc-size-xs);
}
modus-wc-date .modus-wc-date-input.modus-wc-input-sm {
  height: var(--modus-wc-size-sm);
  min-height: var(--modus-wc-size-sm);
}
modus-wc-date .modus-wc-date-input.modus-wc-input-md {
  height: var(--modus-wc-size-md);
  min-height: var(--modus-wc-size-md);
}
modus-wc-date .modus-wc-date-input.modus-wc-input-lg {
  height: var(--modus-wc-size-lg);
  min-height: var(--modus-wc-size-lg);
}
modus-wc-date .modus-wc-date-input.modus-wc-input-xl {
  height: var(--modus-wc-size-xl);
  min-height: var(--modus-wc-size-xl);
}
modus-wc-date .modus-wc-date-input.modus-wc-input:disabled, modus-wc-date .modus-wc-date-input.modus-wc-input:has(> :is(input, select, textarea)[disabled]), modus-wc-date .modus-wc-date-input.modus-wc-input.modus-wc-input-disabled, modus-wc-date .modus-wc-date-input.modus-wc-input:has(.modus-wc-autocomplete-multi-select--disabled) {
  background-color: var(--modus-wc-color-base-200);
  border: none;
  color: var(--modus-wc-color-base-inverted);
}

modus-wc-date .modus-wc-date-input {
  background-color: var(--modus-wc-color-base-page);
}
modus-wc-date .modus-wc-date-input--readonly {
  background-color: var(--modus-wc-color-base-200);
}

modus-wc-date[disabled], modus-wc-date:has(input[disabled], textarea[disabled], select[disabled]) {
  opacity: var(--modus-wc-opacity-overlay);
}
modus-wc-date[disabled] input:disabled,
modus-wc-date[disabled] textarea:disabled,
modus-wc-date[disabled] select:disabled, modus-wc-date:has(input[disabled], textarea[disabled], select[disabled]) input:disabled,
modus-wc-date:has(input[disabled], textarea[disabled], select[disabled]) textarea:disabled,
modus-wc-date:has(input[disabled], textarea[disabled], select[disabled]) select:disabled {
  opacity: 1;
}
modus-wc-date[disabled] modus-wc-text-input:has(input[disabled]),
modus-wc-date[disabled] modus-wc-textarea:has(textarea[disabled]),
modus-wc-date[disabled] modus-wc-select:has(select[disabled]), modus-wc-date:has(input[disabled], textarea[disabled], select[disabled]) modus-wc-text-input:has(input[disabled]),
modus-wc-date:has(input[disabled], textarea[disabled], select[disabled]) modus-wc-textarea:has(textarea[disabled]),
modus-wc-date:has(input[disabled], textarea[disabled], select[disabled]) modus-wc-select:has(select[disabled]) {
  opacity: 1;
}
modus-wc-date {
  --calendar-grid-columns: repeat(7, 36px);
  --calendar-grid-columns-with-week-numbers: auto repeat(7, 36px);
  position: relative;
}
modus-wc-date .date-input-container {
  align-items: center;
  display: inline-flex;
  position: relative;
  width: 100%;
}
modus-wc-date .date-input-container .calendar-icon-button {
  align-items: center;
  display: flex;
  justify-content: center;
  position: absolute;
  right: var(--modus-wc-spacing-md);
}
modus-wc-date .date-input-container .calendar-icon-button:hover {
  color: var(--modus-wc-color-primary);
}
modus-wc-date .date-input-container .calendar-icon-button:disabled {
  background-color: transparent;
  cursor: not-allowed;
}
modus-wc-date .date-range-inputs {
  display: flex;
  gap: var(--modus-wc-spacing-sm);
  width: 100%;
}
modus-wc-date .date-range-inputs .date-input-container {
  flex: 1 0 0;
  min-width: 0;
}
modus-wc-date .calendar-container {
  background: var(--modus-wc-color-base-page);
  border: 1px solid var(--modus-wc-color-base-200);
  border-radius: var(--radius-box);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  position: fixed;
  width: 300px;
  z-index: 9999;
}
modus-wc-date .calendar-container.has-week-numbers {
  width: 320px;
}
modus-wc-date .calendar-container .calendar-header {
  align-items: center;
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-base-page);
  display: flex;
  gap: var(--modus-wc-spacing-sm);
  justify-content: center;
  padding: var(--modus-wc-spacing-md) var(--modus-wc-spacing-xl);
}
modus-wc-date .calendar-container .calendar-header .nav-btn i {
  color: var(--modus-wc-color-primary-content);
}
modus-wc-date .calendar-container .calendar-header .nav-btn:hover i {
  color: var(--modus-wc-color-primary);
}
modus-wc-date .calendar-container .calendar-header .calendar-selects {
  align-items: center;
  display: flex;
  gap: var(--modus-wc-spacing-xs);
}
modus-wc-date .calendar-container .calendar-header .calendar-selects select {
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  color: var(--modus-wc-color-base-content);
}
modus-wc-date .calendar-container .calendar-header .calendar-selects .month-select,
modus-wc-date .calendar-container .calendar-header .calendar-selects .year-select {
  border-radius: var(--modus-wc-border-radius-input);
}
modus-wc-date .calendar-container .calendar-header .calendar-selects select option {
  background-color: var(--modus-wc-color-base-page);
  color: var(--modus-wc-color-base-content);
}
modus-wc-date .calendar-container .calendar-body {
  background-color: var(--modus-wc-color-base-page);
  font-size: var(--modus-wc-font-size-md);
  padding: var(--modus-wc-spacing-xl);
}
modus-wc-date .calendar-container .calendar-body .calendar-days-week,
modus-wc-date .calendar-container .calendar-body .calendar-dates {
  display: grid;
  grid-template-columns: var(--calendar-grid-columns);
}
modus-wc-date .calendar-container .calendar-body .calendar-days-week.has-week-numbers,
modus-wc-date .calendar-container .calendar-body .calendar-dates.has-week-numbers {
  grid-template-columns: var(--calendar-grid-columns-with-week-numbers);
}
modus-wc-date .calendar-container .calendar-body .calendar-days-week {
  margin-bottom: var(--modus-wc-spacing-sm);
}
modus-wc-date .calendar-container .calendar-body .calendar-days-week .week-number-header {
  margin-inline-end: var(--modus-wc-spacing-md);
  padding: var(--modus-wc-spacing-xs);
}
modus-wc-date .calendar-container .calendar-body .calendar-days-week .day-header {
  color: var(--modus-wc-color-base-content-high-contrast);
  font-weight: var(--modus-wc-font-weight-bold);
  padding: var(--modus-wc-spacing-xs);
  text-align: center;
}
modus-wc-date .calendar-container .calendar-body .calendar-dates {
  column-gap: 0;
  row-gap: var(--modus-wc-spacing-xs);
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-week-row {
  display: contents;
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell:focus {
  outline: none;
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell:focus-visible .calendar-day {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-white);
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .week-number {
  align-items: center;
  border-inline-end: 1px solid color-mix(in sRGB, var(--modus-wc-color-base-inverted) 10%, transparent);
  display: flex;
  font-size: var(--modus-wc-font-size-sm);
  font-weight: var(--modus-wc-font-weight-bold);
  justify-content: center;
  padding-inline-end: var(--modus-wc-spacing-sm);
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell {
  align-items: center;
  box-sizing: border-box;
  display: flex;
  height: 36px;
  justify-content: center;
  position: relative;
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell--empty {
  background: none;
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell.range-fill, modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell.range-anchor-fill {
  background-color: var(--modus-wc-color-base-100);
  margin-inline: -1px;
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell.range-cap-left, modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell.range-start.range-anchor.range-anchor-fill {
  border-bottom-left-radius: 999px;
  border-top-left-radius: 999px;
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell.range-cap-right, modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell.range-end.range-anchor.range-anchor-fill {
  border-bottom-right-radius: 999px;
  border-top-right-radius: 999px;
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell.hover-affordance-left::after, modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell.hover-affordance-right::after {
  border-bottom: 2px dashed var(--modus-wc-color-base-200);
  border-top: 2px dashed var(--modus-wc-color-base-200);
  bottom: 0;
  box-sizing: border-box;
  content: "";
  pointer-events: none;
  position: absolute;
  top: 0;
  width: 50%;
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell.hover-affordance-left::after {
  left: 0;
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell.hover-affordance-right::after {
  right: 0;
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell.range-start:not(.range-anchor) .calendar-day.selected, modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell.range-end:not(.range-anchor) .calendar-day.selected {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-base-content);
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell.hover-fill::before, modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell.hover-cap-left::before, modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell.hover-cap-right::before, modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell.range-anchor.anchor-preview-connector::before {
  box-sizing: border-box;
  content: "";
  inset: 0;
  pointer-events: none;
  position: absolute;
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell.hover-fill::before, modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell.range-anchor.anchor-preview-connector::before {
  border-bottom: 2px dashed var(--modus-wc-color-base-200);
  border-top: 2px dashed var(--modus-wc-color-base-200);
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell.hover-cap-left::before {
  border-bottom-left-radius: 999px;
  border-left: 2px dashed var(--modus-wc-color-base-200);
  border-top-left-radius: 999px;
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell.hover-cap-right::before {
  border-bottom-right-radius: 999px;
  border-right: 2px dashed var(--modus-wc-color-base-200);
  border-top-right-radius: 999px;
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell.range-start .calendar-day.selected:hover:not(.hover-preview-end), modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day-cell.range-end .calendar-day.selected:hover:not(.hover-preview-end) {
  background-color: var(--modus-wc-color-base-200);
  border-color: var(--modus-wc-color-base-200);
  border-radius: 999px;
  border-style: solid;
  color: var(--modus-wc-color-base-content);
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day {
  align-items: center;
  background: none;
  border: 2px solid transparent;
  border-radius: 50%;
  box-sizing: border-box;
  color: var(--modus-wc-color-base-content-high-contrast);
  cursor: pointer;
  display: flex;
  height: 36px;
  justify-content: center;
  position: relative;
  width: 36px;
  z-index: 1;
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day.hover-preview-end {
  background-color: var(--modus-wc-color-base-200);
  color: var(--modus-wc-color-base-content);
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day:hover:not(.hover-preview-end):not(.selected) {
  background-color: var(--modus-wc-color-base-200);
  border-color: var(--modus-wc-color-base-200);
  border-style: dashed;
  color: var(--modus-wc-color-base-content);
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day:focus {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-white);
  outline: none;
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day.current-day {
  border-color: var(--modus-wc-color-primary);
  outline: none;
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day.selected {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
  font-weight: var(--modus-wc-font-weight-bold);
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day.other-month {
  color: var(--modus-wc-color-base-content-high-contrast);
  opacity: 0.5;
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day.other-month:hover {
  background-color: var(--modus-wc-color-base-200);
  color: var(--modus-wc-color-base-content);
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day.disabled {
  color: var(--modus-wc-color-gray-4);
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day.disabled:hover {
  background-color: transparent;
  border-color: transparent;
  color: var(--modus-wc-color-gray-4);
}
modus-wc-date .calendar-container .calendar-body .calendar-dates .calendar-day.disabled:focus {
  border-color: transparent;
}

[data-theme=modus-modern-light] modus-wc-date .modus-wc-input-label,
[data-theme=modus-modern-dark] modus-wc-date .modus-wc-input-label,
[data-theme=modus-classic-light] modus-wc-date .modus-wc-input-label,
[data-theme=modus-classic-dark] modus-wc-date .modus-wc-input-label {
  padding-bottom: var(--modus-wc-spacing-sm);
}

[data-theme=modus-classic-light] modus-wc-date .modus-wc-date-input.modus-wc-input,
[data-theme=modus-classic-dark] modus-wc-date .modus-wc-date-input.modus-wc-input {
  border-radius: var(--modus-wc-border-radius-md);
  color: var(--modus-wc-color-base-content);
}
[data-theme=modus-classic-light] modus-wc-date .modus-wc-date-input.modus-wc-input.modus-wc-input-sm,
[data-theme=modus-classic-dark] modus-wc-date .modus-wc-date-input.modus-wc-input.modus-wc-input-sm {
  font-size: var(--modus-wc-font-size-sm);
  height: var(--modus-wc-input-height-sm);
  padding: var(--modus-wc-spacing-sm) var(--modus-wc-spacing-xs);
}
[data-theme=modus-classic-light] modus-wc-date .modus-wc-date-input.modus-wc-input.modus-wc-input-md,
[data-theme=modus-classic-dark] modus-wc-date .modus-wc-date-input.modus-wc-input.modus-wc-input-md {
  font-size: var(--modus-wc-font-size-md);
  height: var(--modus-wc-input-height-md);
  padding: var(--modus-wc-spacing-sm);
}
[data-theme=modus-classic-light] modus-wc-date .modus-wc-date-input.modus-wc-input.modus-wc-input-lg,
[data-theme=modus-classic-dark] modus-wc-date .modus-wc-date-input.modus-wc-input.modus-wc-input-lg {
  font-size: var(--modus-wc-font-size-lg);
  height: var(--modus-wc-input-height-lg);
  padding: var(--modus-wc-spacing-md) var(--modus-wc-spacing-sm);
}
[data-theme=modus-classic-light] modus-wc-date .modus-wc-date-input.modus-wc-input:focus,
[data-theme=modus-classic-dark] modus-wc-date .modus-wc-date-input.modus-wc-input:focus {
  border-color: var(--modus-wc-color-blue-light);
  border-width: var(--modus-wc-border-width-sm);
}
[data-theme=modus-classic-light] modus-wc-date .modus-wc-date-input.modus-wc-input.modus-wc-date-input--readonly,
[data-theme=modus-classic-dark] modus-wc-date .modus-wc-date-input.modus-wc-input.modus-wc-date-input--readonly {
  background-color: var(--modus-wc-color-base-100);
}

[data-theme=modus-classic-light] modus-wc-date .modus-wc-date-input.modus-wc-input.modus-wc-input-bordered:not(:disabled):not(:focus) {
  border-color: var(--modus-wc-color-gray-6);
}

[data-theme=modus-classic-dark] modus-wc-date .modus-wc-date-input {
  color-scheme: dark;
}
[data-theme=modus-classic-dark] modus-wc-date .modus-wc-date-input.modus-wc-input:focus {
  border-color: var(--modus-wc-color-highlight-blue);
}

[data-theme=connect-light] modus-wc-date .modus-wc-date-input,
[data-theme=connect-dark] modus-wc-date .modus-wc-date-input {
  border-bottom-width: var(--input-bottom-border-width);
  outline-width: 0 !important;
}
[data-theme=connect-light] modus-wc-date .modus-wc-date-input:not(.modus-wc-select, .modus-wc-number-input),
[data-theme=connect-dark] modus-wc-date .modus-wc-date-input:not(.modus-wc-select, .modus-wc-number-input) {
  padding: 0 var(--modus-wc-spacing-sm);
}
[data-theme=connect-light] modus-wc-date .modus-wc-date-input:focus,
[data-theme=connect-dark] modus-wc-date .modus-wc-date-input:focus {
  border-bottom-color: var(--modus-wc-color-primary);
  outline: none;
}
[data-theme=connect-light] modus-wc-date .modus-wc-date-input:focus-within,
[data-theme=connect-dark] modus-wc-date .modus-wc-date-input:focus-within {
  border-bottom-color: var(--modus-wc-color-primary);
  outline: none;
}
[data-theme=connect-light] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--error, .modus-wc-select--error),
[data-theme=connect-dark] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--error, .modus-wc-select--error) {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-error) !important;
}
[data-theme=connect-light] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--error, .modus-wc-select--error):focus, [data-theme=connect-light] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--error, .modus-wc-select--error):focus-within,
[data-theme=connect-dark] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--error, .modus-wc-select--error):focus,
[data-theme=connect-dark] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--error, .modus-wc-select--error):focus-within {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-error) !important;
  box-shadow: none;
  outline: none;
}
[data-theme=connect-light] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--info, .modus-wc-select--info),
[data-theme=connect-dark] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--info, .modus-wc-select--info) {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-info) !important;
}
[data-theme=connect-light] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--info, .modus-wc-select--info):focus, [data-theme=connect-light] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--info, .modus-wc-select--info):focus-within,
[data-theme=connect-dark] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--info, .modus-wc-select--info):focus,
[data-theme=connect-dark] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--info, .modus-wc-select--info):focus-within {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-info) !important;
  box-shadow: none;
  outline: none;
}
[data-theme=connect-light] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--success, .modus-wc-select--success),
[data-theme=connect-dark] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--success, .modus-wc-select--success) {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-success) !important;
}
[data-theme=connect-light] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--success, .modus-wc-select--success):focus, [data-theme=connect-light] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--success, .modus-wc-select--success):focus-within,
[data-theme=connect-dark] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--success, .modus-wc-select--success):focus,
[data-theme=connect-dark] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--success, .modus-wc-select--success):focus-within {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-success) !important;
  box-shadow: none;
  outline: none;
}
[data-theme=connect-light] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--warning, .modus-wc-select--warning),
[data-theme=connect-dark] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--warning, .modus-wc-select--warning) {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-warning) !important;
}
[data-theme=connect-light] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--warning, .modus-wc-select--warning):focus, [data-theme=connect-light] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--warning, .modus-wc-select--warning):focus-within,
[data-theme=connect-dark] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--warning, .modus-wc-select--warning):focus,
[data-theme=connect-dark] modus-wc-date .modus-wc-date-input:is(.modus-wc-input--warning, .modus-wc-select--warning):focus-within {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-warning) !important;
  box-shadow: none;
  outline: none;
}

[data-theme=modus-modern-dark] modus-wc-date .calendar-container .calendar-header .nav-btn {
  align-self: center;
  display: inline-flex;
  flex-shrink: 0;
}
[data-theme=modus-modern-dark] modus-wc-date .calendar-container .calendar-header .nav-btn i {
  color: var(--modus-wc-color-primary-content);
}
[data-theme=modus-modern-dark] modus-wc-date .calendar-container .calendar-header .calendar-selects modus-wc-select select.modus-wc-select {
  background-color: var(--modus-wc-color-gray-10);
  color: var(--modus-wc-color-base-content);
  font-weight: 600;
}
[data-theme=modus-modern-dark] modus-wc-date .calendar-container .calendar-header .calendar-selects select option {
  background-color: var(--modus-wc-color-black);
  color: var(--modus-wc-color-white);
}

[data-theme=modus-classic-dark] modus-wc-date .calendar-container .calendar-header .nav-btn i {
  color: var(--modus-wc-color-primary-content);
}
[data-theme=modus-classic-dark] modus-wc-date .calendar-container .calendar-header .calendar-selects select {
  background-color: unset;
  color: var(--modus-wc-color-base-content);
  font-weight: 600;
}
[data-theme=modus-classic-dark] modus-wc-date .calendar-container .calendar-header .calendar-selects select option {
  background-color: var(--modus-wc-color-black);
  color: var(--modus-wc-color-white);
}

[data-theme^=modus-modern] modus-wc-date .modus-wc-date-input.modus-wc-input:focus {
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: 2px;
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-divider .modus-wc-divider.modus-wc-divider-primary::before, modus-wc-divider .modus-wc-divider.modus-wc-divider-primary::after {
  background-color: var(--modus-wc-color-primary);
}
modus-wc-divider .modus-wc-divider.modus-wc-divider-accent::before, modus-wc-divider .modus-wc-divider.modus-wc-divider-accent::after {
  background-color: var(--modus-wc-color-info-blue);
}

[data-theme=modus-classic-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-neutral::before, [data-theme=modus-classic-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-neutral::after,
[data-theme=modus-modern-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-neutral::before,
[data-theme=modus-modern-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-neutral::after,
[data-theme=connect-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-neutral::before,
[data-theme=connect-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-neutral::after {
  background-color: color-mix(in sRGB, var(--modus-wc-color-gray-10) 10%, transparent);
}
[data-theme=modus-classic-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-success::before, [data-theme=modus-classic-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-success::after,
[data-theme=modus-modern-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-success::before,
[data-theme=modus-modern-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-success::after,
[data-theme=connect-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-success::before,
[data-theme=connect-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-success::after {
  background-color: var(--modus-wc-color-green-dark);
}
[data-theme=modus-classic-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-error::before, [data-theme=modus-classic-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-error::after,
[data-theme=modus-modern-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-error::before,
[data-theme=modus-modern-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-error::after,
[data-theme=connect-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-error::before,
[data-theme=connect-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-error::after {
  background-color: var(--modus-wc-color-red-dark);
}
[data-theme=modus-classic-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-warning::before, [data-theme=modus-classic-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-warning::after,
[data-theme=modus-modern-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-warning::before,
[data-theme=modus-modern-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-warning::after,
[data-theme=connect-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-warning::before,
[data-theme=connect-light] modus-wc-divider .modus-wc-divider.modus-wc-divider-warning::after {
  background-color: var(--modus-wc-color-yellow-dark);
}

[data-theme=modus-classic-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-neutral::before, [data-theme=modus-classic-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-neutral::after,
[data-theme=modus-modern-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-neutral::before,
[data-theme=modus-modern-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-neutral::after,
[data-theme=connect-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-neutral::before,
[data-theme=connect-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-neutral::after {
  background-color: color-mix(in sRGB, var(--modus-wc-color-gray-light) 10%, transparent);
}
[data-theme=modus-classic-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-success::before, [data-theme=modus-classic-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-success::after,
[data-theme=modus-modern-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-success::before,
[data-theme=modus-modern-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-success::after,
[data-theme=connect-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-success::before,
[data-theme=connect-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-success::after {
  background-color: var(--modus-wc-color-green-light);
}
[data-theme=modus-classic-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-error::before, [data-theme=modus-classic-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-error::after,
[data-theme=modus-modern-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-error::before,
[data-theme=modus-modern-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-error::after,
[data-theme=connect-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-error::before,
[data-theme=connect-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-error::after {
  background-color: var(--modus-wc-color-red-light);
}
[data-theme=modus-classic-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-warning::before, [data-theme=modus-classic-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-warning::after,
[data-theme=modus-modern-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-warning::before,
[data-theme=modus-modern-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-warning::after,
[data-theme=connect-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-warning::before,
[data-theme=connect-dark] modus-wc-divider .modus-wc-divider.modus-wc-divider-warning::after {
  background-color: var(--modus-wc-color-yellow-light);
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-dock {
  display: inline-block;
  height: fit-content;
  width: fit-content;
}

modus-wc-dock .modus-wc-dock {
  background-color: var(--modus-wc-color-base-page);
  display: flex;
  height: fit-content;
  width: fit-content;
}
modus-wc-dock .modus-wc-dock.modus-wc-dock-bottom, modus-wc-dock .modus-wc-dock.modus-wc-dock-top {
  align-items: stretch;
  flex-direction: row;
  height: var(--modus-wc-dock-item-height);
}
modus-wc-dock .modus-wc-dock.modus-wc-dock-left, modus-wc-dock .modus-wc-dock.modus-wc-dock-right {
  flex-direction: column;
  width: 6rem;
}
modus-wc-dock .modus-wc-dock.modus-wc-dock-sm {
  --modus-wc-dock-indicator-width: var(--modus-wc-border-width-sm);
  --modus-wc-dock-item-gap: var(--modus-wc-spacing-2xs);
  --modus-wc-dock-item-height: var(--modus-wc-spacing-3xl);
  --modus-wc-dock-label-font-size: var(--modus-wc-font-size-sm);
  --modus-wc-dock-label-line-height: var(--modus-wc-font-size-2xl);
}
modus-wc-dock .modus-wc-dock.modus-wc-dock-md {
  --modus-wc-dock-indicator-width: var(--modus-wc-border-width-lg);
  --modus-wc-dock-item-gap: var(--modus-wc-spacing-xs);
  --modus-wc-dock-item-height: 4rem;
  --modus-wc-dock-label-font-size: var(--modus-wc-font-size-md);
  --modus-wc-dock-label-line-height: var(--modus-wc-line-height-md);
}
modus-wc-dock .modus-wc-dock.modus-wc-dock-lg {
  --modus-wc-dock-indicator-width: var(--modus-wc-border-width-lg);
  --modus-wc-dock-item-gap: var(--modus-wc-spacing-xs);
  --modus-wc-dock-item-height: var(--modus-wc-spacing-20);
  --modus-wc-dock-label-font-size: var(--modus-wc-font-size-lg);
  --modus-wc-dock-label-line-height: var(--modus-wc-line-height-md);
}

modus-wc-dock .modus-wc-dock-item {
  box-sizing: border-box;
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
  position: relative;
}
modus-wc-dock .modus-wc-dock-item::after {
  content: none;
  display: none;
}
modus-wc-dock .modus-wc-dock-item.modus-wc-dock-item-disabled {
  opacity: 0.6;
  pointer-events: none;
}
modus-wc-dock .modus-wc-dock-item:not(.modus-wc-dock-item-disabled):not(.modus-wc-dock-item-active):hover {
  background-color: var(--modus-wc-color-base-100);
}

modus-wc-dock .modus-wc-dock.modus-wc-dock-bottom .modus-wc-dock-item,
modus-wc-dock .modus-wc-dock.modus-wc-dock-top .modus-wc-dock-item {
  height: var(--modus-wc-dock-item-height);
  width: 6rem;
}

modus-wc-dock .modus-wc-dock.modus-wc-dock-left .modus-wc-dock-item,
modus-wc-dock .modus-wc-dock.modus-wc-dock-right .modus-wc-dock-item {
  height: var(--modus-wc-dock-item-height);
  width: 100%;
}

modus-wc-dock .modus-wc-dock.modus-wc-dock-bottom .modus-wc-dock-item-active {
  border-top: var(--modus-wc-dock-indicator-width) solid var(--modus-wc-color-primary);
}

modus-wc-dock .modus-wc-dock.modus-wc-dock-top .modus-wc-dock-item-active {
  border-bottom: var(--modus-wc-dock-indicator-width) solid var(--modus-wc-color-primary);
}

modus-wc-dock .modus-wc-dock.modus-wc-dock-left .modus-wc-dock-item-active {
  border-inline-end: var(--modus-wc-dock-indicator-width) solid var(--modus-wc-color-primary);
}

modus-wc-dock .modus-wc-dock.modus-wc-dock-right .modus-wc-dock-item-active {
  border-inline-start: var(--modus-wc-dock-indicator-width) solid var(--modus-wc-color-primary);
}

modus-wc-dock .modus-wc-dock-item modus-wc-button .modus-wc-dock-item-button {
  align-items: center;
  border-radius: 0;
  box-sizing: border-box;
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: var(--modus-wc-dock-item-gap);
  height: 100%;
  justify-content: center;
  min-height: 0;
  min-width: 0;
  padding-block: 0;
  padding-inline: 0;
  width: 100%;
}

modus-wc-dock .modus-wc-dock-item:not(.modus-wc-dock-item-disabled) modus-wc-button .modus-wc-dock-item-button:hover {
  background-color: var(--modus-wc-color-base-100);
  color: var(--modus-wc-color-base-content);
}

modus-wc-dock .modus-wc-dock-item modus-wc-button {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-height: 0;
  width: 100%;
}

modus-wc-dock .modus-wc-dock-item-label {
  align-self: stretch;
  color: var(--modus-wc-color-base-content);
  font-size: var(--modus-wc-dock-label-font-size);
  font-weight: var(--modus-wc-font-weight-normal);
  hyphens: auto;
  line-height: var(--modus-wc-dock-label-line-height);
  max-width: 100%;
  min-width: 0;
  overflow-wrap: anywhere;
  text-align: center;
  white-space: normal;
  width: 100%;
}

modus-wc-dock .modus-wc-dock-item-active .modus-wc-dock-item-label,
modus-wc-dock .modus-wc-dock-item-active modus-wc-icon i.modus-wc-icon {
  color: var(--modus-wc-color-primary);
}

modus-wc-dock .modus-wc-dock-item modus-wc-icon {
  flex-shrink: 0;
}

modus-wc-dock .modus-wc-dock-icons-only .modus-wc-dock-item modus-wc-button .modus-wc-dock-item-button {
  justify-content: center;
}

modus-wc-dock .modus-wc-dock-item:not(.modus-wc-dock-item-disabled) modus-wc-button button.modus-wc-dock-item-button:focus-visible {
  border: none;
  box-shadow: none;
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: -2px;
}
@charset "UTF-8";
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-dropdown-menu.modus-wc-dropdown-menu .menu-wrapper {
  background-color: var(--modus-wc-color-base-page);
  border-radius: var(--rounded-box);
  left: 0;
  position: absolute;
  top: 0;
  width: max-content;
}
modus-wc-dropdown-menu.modus-wc-dropdown-menu .menu-wrapper .modus-wc-menu {
  border-radius: var(--rounded-box);
}
modus-wc-dropdown-menu.modus-wc-dropdown-menu {
  /* Popover menu — not a nested collapsible submenu. Suppress DaisyUI's
     :where(li ul) indent and ::before indicator when placed inside a menu li. */
}
modus-wc-dropdown-menu.modus-wc-dropdown-menu modus-wc-menu .modus-wc-menu {
  margin-inline-start: 0;
  padding-inline-start: 0;
}
modus-wc-dropdown-menu.modus-wc-dropdown-menu modus-wc-menu .modus-wc-menu::before {
  content: none;
}
modus-wc-dropdown-menu.modus-wc-dropdown-menu {
  /* Help menu paints its own edge rows; other menus match the wrapper corners.
     The button and tree interactive inherit this radius from the li. */
}
modus-wc-dropdown-menu.modus-wc-dropdown-menu .menu-wrapper:not(:has(.modus-wc-help-menu)) .modus-wc-menu:not(.modus-wc-menu-dropdown) :is(modus-wc-menu-item, modus-wc-tree-item) > li {
  border-radius: 0;
}
modus-wc-dropdown-menu.modus-wc-dropdown-menu .menu-wrapper:not(:has(.modus-wc-help-menu)) .modus-wc-menu:not(.modus-wc-menu-dropdown) :is(modus-wc-menu-item, modus-wc-tree-item):first-of-type > li {
  border-start-end-radius: var(--rounded-box);
  border-start-start-radius: var(--rounded-box);
}
modus-wc-dropdown-menu.modus-wc-dropdown-menu .menu-wrapper:not(:has(.modus-wc-help-menu)) .modus-wc-menu:not(.modus-wc-menu-dropdown) :is(modus-wc-menu-item, modus-wc-tree-item):last-of-type > li {
  border-end-end-radius: var(--rounded-box);
  border-end-start-radius: var(--rounded-box);
}

[data-theme=connect-light] modus-wc-dropdown-menu.modus-wc-dropdown-menu .menu-wrapper,
[data-theme=connect-dark] modus-wc-dropdown-menu.modus-wc-dropdown-menu .menu-wrapper {
  box-shadow: 0 0 0.375rem #aeaeb6;
}
[data-theme=connect-light] modus-wc-dropdown-menu.modus-wc-dropdown-menu,
[data-theme=connect-dark] modus-wc-dropdown-menu.modus-wc-dropdown-menu {
  /* Connect: paint hover/active on the inner button, not the li row. */
}
[data-theme=connect-light] modus-wc-dropdown-menu.modus-wc-dropdown-menu modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active,
[data-theme=connect-dark] modus-wc-dropdown-menu.modus-wc-dropdown-menu modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active {
  background-color: transparent;
}
[data-theme=connect-light] modus-wc-dropdown-menu.modus-wc-dropdown-menu modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active > button,
[data-theme=connect-dark] modus-wc-dropdown-menu.modus-wc-dropdown-menu modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active > button {
  background-color: #e5f0f8;
  color: var(--modus-wc-color-primary);
  font-weight: var(--modus-wc-font-weight-semibold);
}
[data-theme=connect-light] modus-wc-dropdown-menu.modus-wc-dropdown-menu modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active > button:hover, [data-theme=connect-light] modus-wc-dropdown-menu.modus-wc-dropdown-menu modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active > button:focus,
[data-theme=connect-dark] modus-wc-dropdown-menu.modus-wc-dropdown-menu modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active > button:hover,
[data-theme=connect-dark] modus-wc-dropdown-menu.modus-wc-dropdown-menu modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active > button:focus {
  background-color: #e5f0f8;
  color: var(--modus-wc-color-primary);
}
[data-theme=connect-light] modus-wc-dropdown-menu.modus-wc-dropdown-menu modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled):not(.modus-wc-menu-item-focused):not(:has(.modus-wc-menu-dropdown)):hover,
[data-theme=connect-dark] modus-wc-dropdown-menu.modus-wc-dropdown-menu modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled):not(.modus-wc-menu-item-focused):not(:has(.modus-wc-menu-dropdown)):hover {
  background-color: transparent;
  outline: none;
}
[data-theme=connect-light] modus-wc-dropdown-menu.modus-wc-dropdown-menu modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-focused:not(.modus-wc-menu-item-disabled):not(.modus-wc-menu-item-active):not(:has(.modus-wc-menu-dropdown)):hover,
[data-theme=connect-dark] modus-wc-dropdown-menu.modus-wc-dropdown-menu modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-focused:not(.modus-wc-menu-item-disabled):not(.modus-wc-menu-item-active):not(:has(.modus-wc-menu-dropdown)):hover {
  background-color: transparent;
}
[data-theme=connect-light] modus-wc-dropdown-menu.modus-wc-dropdown-menu modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled) > button:hover,
[data-theme=connect-light] modus-wc-dropdown-menu.modus-wc-dropdown-menu modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled) > button:focus,
[data-theme=connect-dark] modus-wc-dropdown-menu.modus-wc-dropdown-menu modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled) > button:hover,
[data-theme=connect-dark] modus-wc-dropdown-menu.modus-wc-dropdown-menu modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled) > button:focus {
  background-color: var(--modus-wc-color-base-100);
}
[data-theme=connect-light] modus-wc-dropdown-menu.modus-wc-dropdown-menu modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled):focus:not(:focus-visible), [data-theme=connect-light] modus-wc-dropdown-menu.modus-wc-dropdown-menu modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled).modus-wc-arrow-focused,
[data-theme=connect-dark] modus-wc-dropdown-menu.modus-wc-dropdown-menu modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled):focus:not(:focus-visible),
[data-theme=connect-dark] modus-wc-dropdown-menu.modus-wc-dropdown-menu modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled).modus-wc-arrow-focused {
  background-color: var(--modus-wc-color-base-100);
  outline: none;
}

[data-theme=modus-modern-light] modus-wc-dropdown-menu.modus-wc-dropdown-menu,
[data-theme=modus-modern-dark] modus-wc-dropdown-menu.modus-wc-dropdown-menu {
  /* Inner menu wrappers clip overflow; shadow on the wrapper (same as help menu). */
}
[data-theme=modus-modern-light] modus-wc-dropdown-menu.modus-wc-dropdown-menu .menu-wrapper.menu-wrapper:not(:has(.modus-wc-help-menu)),
[data-theme=modus-modern-dark] modus-wc-dropdown-menu.modus-wc-dropdown-menu .menu-wrapper.menu-wrapper:not(:has(.modus-wc-help-menu)) {
  box-shadow: 0 4px 6px -1px var(--modus-wc-color-base-200), 0 2px 4px -2px var(--modus-wc-color-base-200);
}

/* Kept after the Connect block so equal-specificity radius overrides win. */
modus-wc-dropdown-menu.modus-wc-dropdown-menu .menu-wrapper:has(.modus-wc-help-menu) {
  border-radius: var(--radius-box);
}
modus-wc-dropdown-menu.modus-wc-dropdown-menu .menu-wrapper:has(.modus-wc-help-menu) .modus-wc-menu {
  border-radius: var(--radius-box);
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-empty-state .modus-wc-empty-state {
  align-items: center;
  background-color: var(--modus-wc-color-base-100);
  border-radius: var(--modus-wc-border-radius-box);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  width: 100%;
}
modus-wc-empty-state .modus-wc-empty-state .illustration-primary {
  fill: var(--modus-wc-color-primary);
}
modus-wc-empty-state .modus-wc-empty-state .illustration-stroke-primary {
  stroke: var(--modus-wc-color-primary);
}
modus-wc-empty-state .modus-wc-empty-state .illustration-stroke-surface {
  stroke: var(--modus-wc-color-base-page);
}
modus-wc-empty-state .modus-wc-empty-state .illustration-fill-pale {
  fill: var(--modus-wc-color-blue-pale);
}
modus-wc-empty-state .modus-wc-empty-state .illustration-fill-surface {
  fill: var(--modus-wc-color-base-page);
}
modus-wc-empty-state .modus-wc-empty-state .illustration-muted {
  fill: var(--modus-wc-color-base-content-low-contrast);
}
modus-wc-empty-state .modus-wc-empty-state svg {
  display: block;
  height: auto;
  max-width: 100%;
}
modus-wc-empty-state .modus-wc-empty-state.modus-wc-empty-state--compact {
  gap: var(--modus-wc-spacing-xs);
  min-height: 16rem;
  padding: var(--modus-wc-spacing-xl);
}
modus-wc-empty-state .modus-wc-empty-state.modus-wc-empty-state--illustration, modus-wc-empty-state .modus-wc-empty-state.modus-wc-empty-state--error {
  gap: var(--modus-wc-spacing-xl);
  padding-block: var(--modus-wc-spacing-xl);
  padding-inline: 5rem;
}

modus-wc-empty-state .modus-wc-empty-state-illustration {
  flex-shrink: 0;
  max-width: 100%;
}

modus-wc-empty-state .modus-wc-empty-state-illustration--compact {
  height: 4rem;
  width: 4rem;
}
modus-wc-empty-state .modus-wc-empty-state-illustration--compact > span {
  display: block;
  height: 100%;
  width: 100%;
}
modus-wc-empty-state .modus-wc-empty-state-illustration--compact svg {
  display: block;
  height: 100%;
  max-width: 100%;
  width: 100%;
}

modus-wc-empty-state .modus-wc-empty-state-illustration--selection-plus {
  opacity: var(--modus-wc-opacity-overlay);
}

modus-wc-empty-state .modus-wc-empty-state-illustration--illustration {
  height: 22rem;
  max-width: 46.3125rem;
  width: 100%;
}
modus-wc-empty-state .modus-wc-empty-state-illustration--illustration > span {
  display: block;
  height: 100%;
  width: 100%;
}
modus-wc-empty-state .modus-wc-empty-state-illustration--illustration svg {
  display: block;
  height: 100%;
  max-width: 100%;
  width: 100%;
}

modus-wc-empty-state .modus-wc-empty-state-illustration--error {
  height: 21.375rem;
  max-width: 21.375rem;
  width: 100%;
}
modus-wc-empty-state .modus-wc-empty-state-illustration--error > span {
  display: block;
  height: 100%;
  width: 100%;
}
modus-wc-empty-state .modus-wc-empty-state-illustration--error svg {
  display: block;
  height: 100%;
  max-width: 100%;
  width: 100%;
}

modus-wc-empty-state .modus-wc-empty-state-content {
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: var(--modus-wc-spacing-md);
  max-width: 42rem;
  width: 100%;
}

modus-wc-empty-state .modus-wc-empty-state-title {
  color: var(--modus-wc-color-gray-6);
  line-height: var(--modus-wc-line-height-lg);
  margin: 0;
  text-align: center;
}

modus-wc-empty-state .modus-wc-empty-state-subtitle {
  -webkit-box-orient: vertical;
  color: var(--modus-wc-color-gray-6);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  line-height: var(--modus-wc-line-height-md);
  margin: 0;
  max-width: 100%;
  min-width: 0;
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
}

[data-theme=modus-classic-dark] modus-wc-empty-state .modus-wc-empty-state .illustration-primary,
[data-theme=modus-modern-dark] modus-wc-empty-state .modus-wc-empty-state .illustration-primary,
[data-theme=connect-dark] modus-wc-empty-state .modus-wc-empty-state .illustration-primary {
  fill: var(--modus-wc-color-highlight-blue);
}
[data-theme=modus-classic-dark] modus-wc-empty-state .modus-wc-empty-state .illustration-stroke-primary,
[data-theme=modus-modern-dark] modus-wc-empty-state .modus-wc-empty-state .illustration-stroke-primary,
[data-theme=connect-dark] modus-wc-empty-state .modus-wc-empty-state .illustration-stroke-primary {
  stroke: var(--modus-wc-color-highlight-blue);
}
[data-theme=modus-classic-dark] modus-wc-empty-state .modus-wc-empty-state .illustration-fill-pale,
[data-theme=modus-modern-dark] modus-wc-empty-state .modus-wc-empty-state .illustration-fill-pale,
[data-theme=connect-dark] modus-wc-empty-state .modus-wc-empty-state .illustration-fill-pale {
  fill: color-mix(in sRGB, var(--modus-wc-color-highlight-blue) 30%, transparent);
}
[data-theme=modus-classic-dark] modus-wc-empty-state .modus-wc-empty-state .illustration-fill-surface,
[data-theme=modus-modern-dark] modus-wc-empty-state .modus-wc-empty-state .illustration-fill-surface,
[data-theme=connect-dark] modus-wc-empty-state .modus-wc-empty-state .illustration-fill-surface {
  fill: var(--modus-wc-color-gray-10);
}
[data-theme=modus-classic-dark] modus-wc-empty-state .modus-wc-empty-state .illustration-stroke-surface,
[data-theme=modus-modern-dark] modus-wc-empty-state .modus-wc-empty-state .illustration-stroke-surface,
[data-theme=connect-dark] modus-wc-empty-state .modus-wc-empty-state .illustration-stroke-surface {
  stroke: var(--modus-wc-color-gray-10);
}
[data-theme=modus-classic-dark] modus-wc-empty-state .modus-wc-empty-state-title,
[data-theme=modus-classic-dark] modus-wc-empty-state .modus-wc-empty-state-subtitle,
[data-theme=modus-modern-dark] modus-wc-empty-state .modus-wc-empty-state-title,
[data-theme=modus-modern-dark] modus-wc-empty-state .modus-wc-empty-state-subtitle,
[data-theme=connect-dark] modus-wc-empty-state .modus-wc-empty-state-title,
[data-theme=connect-dark] modus-wc-empty-state .modus-wc-empty-state-subtitle {
  color: var(--modus-wc-color-gray-3);
}
modus-wc-file-dropzone .modus-wc-file-dropzone .modus-wc-file-input {
  display: none;
}
modus-wc-file-dropzone .modus-wc-file-dropzone .dropzone-content {
  align-items: center;
  background-color: var(--modus-wc-color-base-page);
  border: 0.125rem dashed var(--modus-wc-color-base-200);
  color: var(--modus-wc-color-base-content);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  font-weight: 600;
  height: 201px;
  justify-content: center;
  padding: 0.75rem 1rem;
  transition: background-color 0.2s ease;
  width: 431px;
}
modus-wc-file-dropzone .modus-wc-file-dropzone .dropzone-content.dragging-over {
  background-color: var(--modus-wc-color-primary-pale);
  border-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary);
}
modus-wc-file-dropzone .modus-wc-file-dropzone .dropzone-content.invalid-file-type {
  background-color: color-mix(in sRGB, var(--modus-wc-color-error-pale) 80%, transparent);
  border-color: var(--modus-wc-color-error);
  color: var(--modus-wc-color-error);
}
modus-wc-file-dropzone .modus-wc-file-dropzone .dropzone-content.upload-success {
  background-color: color-mix(in sRGB, var(--modus-wc-color-success-pale) 80%, transparent);
  border-color: var(--modus-wc-color-success);
  color: var(--modus-wc-color-success);
}
modus-wc-file-dropzone .modus-wc-file-dropzone .dropzone-content .default-content {
  align-items: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
modus-wc-file-dropzone .modus-wc-file-dropzone .dropzone-content .default-content span {
  text-align: center;
}
modus-wc-file-dropzone .modus-wc-file-dropzone:has(input:disabled) .dropzone-content {
  background-color: var(--modus-wc-color-base-100);
  border-color: var(--modus-wc-color-base-100);
  color: var(--modus-wc-color-base-200);
  cursor: not-allowed;
}

[data-theme=modus-classic-dark] modus-wc-file-dropzone .modus-wc-file-dropzone .dropzone-content,
[data-theme=connect-dark] modus-wc-file-dropzone .modus-wc-file-dropzone .dropzone-content {
  background-color: var(--modus-wc-color-gray-10);
  color: var(--modus-wc-color-gray-3);
}
[data-theme=modus-classic-dark] modus-wc-file-dropzone .modus-wc-file-dropzone .dropzone-content.dragging-over,
[data-theme=connect-dark] modus-wc-file-dropzone .modus-wc-file-dropzone .dropzone-content.dragging-over {
  background-color: color-mix(in sRGB, var(--modus-wc-color-highlight-blue) 30%, transparent);
  border-color: var(--modus-wc-color-highlight-blue);
  color: var(--modus-wc-color-gray-light);
}
[data-theme=modus-classic-dark] modus-wc-file-dropzone .modus-wc-file-dropzone .dropzone-content.invalid-file-type,
[data-theme=connect-dark] modus-wc-file-dropzone .modus-wc-file-dropzone .dropzone-content.invalid-file-type {
  background-color: color-mix(in sRGB, var(--modus-wc-color-red) 50%, transparent);
  border-color: var(--modus-wc-color-red);
  color: var(--modus-wc-color-gray-light);
}
[data-theme=modus-classic-dark] modus-wc-file-dropzone .modus-wc-file-dropzone .dropzone-content.upload-success,
[data-theme=connect-dark] modus-wc-file-dropzone .modus-wc-file-dropzone .dropzone-content.upload-success {
  background-color: color-mix(in sRGB, var(--modus-wc-color-green) 50%, transparent);
  border-color: var(--modus-wc-color-green);
  color: var(--modus-wc-color-gray-light);
}
[data-theme=modus-classic-dark] modus-wc-file-dropzone .modus-wc-file-dropzone:has(input:disabled) .dropzone-content,
[data-theme=connect-dark] modus-wc-file-dropzone .modus-wc-file-dropzone:has(input:disabled) .dropzone-content {
  background-color: var(--modus-wc-color-gray-9);
  border-color: var(--modus-wc-color-gray-3);
  color: var(--modus-wc-color-gray-3);
  cursor: not-allowed;
}

[data-theme^=modus-modern] modus-wc-file-dropzone .modus-wc-file-dropzone .dropzone-content:focus:not(:focus-visible) {
  outline: none;
}

[data-theme^=modus-modern] modus-wc-file-dropzone .modus-wc-file-dropzone .dropzone-content:focus-visible {
  border-color: transparent;
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: 2px;
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
.modus-wc-handle-container {
  align-items: center;
  background-color: transparent;
  display: flex;
  justify-content: center;
  outline: none;
  padding: 0;
  position: relative;
}
.modus-wc-handle-container:focus {
  outline: var(--modus-wc-border-width-sm) solid var(--modus-wc-color-primary);
  outline-offset: var(--modus-wc-border-width-sm);
}
.modus-wc-handle-container:hover {
  cursor: row-resize;
}
.modus-wc-handle-container:hover.modus-wc-handle-vertical {
  cursor: col-resize;
}

.modus-wc-handle-horizontal {
  flex-direction: column;
}
.modus-wc-handle-horizontal.modus-wc-handle-compact {
  height: var(--modus-wc-spacing-sm);
}
.modus-wc-handle-horizontal.modus-wc-handle-comfortable {
  height: var(--modus-wc-spacing-md);
}
.modus-wc-handle-horizontal.modus-wc-handle-relaxed {
  height: var(--modus-wc-spacing-lg);
}
.modus-wc-handle-horizontal.modus-wc-handle-type-button {
  height: var(--modus-wc-spacing-xs);
}

.modus-wc-handle-vertical {
  flex-direction: row;
  height: 100%;
}
.modus-wc-handle-vertical.modus-wc-handle-compact {
  width: var(--modus-wc-spacing-sm);
}
.modus-wc-handle-vertical.modus-wc-handle-comfortable {
  width: var(--modus-wc-spacing-md);
}
.modus-wc-handle-vertical.modus-wc-handle-relaxed {
  width: var(--modus-wc-spacing-lg);
}
.modus-wc-handle-vertical.modus-wc-handle-type-button {
  width: var(--modus-wc-spacing-xs);
}

.modus-wc-handle-bar {
  background-color: var(--modus-wc-color-base-200);
  border-radius: var(--modus-wc-border-radius-md);
  left: 50%;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
}

.modus-wc-handle-horizontal .modus-wc-handle-bar {
  height: var(--modus-wc-spacing-xs);
}

.modus-wc-handle-vertical .modus-wc-handle-bar {
  width: var(--modus-wc-spacing-xs);
}

.modus-wc-handle-horizontal.modus-wc-handle-default .modus-wc-handle-bar {
  width: 44px;
}

.modus-wc-handle-horizontal.modus-wc-handle-lg .modus-wc-handle-bar {
  width: 80px;
}

.modus-wc-handle-horizontal.modus-wc-handle-xl .modus-wc-handle-bar {
  width: 144px;
}

.modus-wc-handle-horizontal.modus-wc-handle-2xl .modus-wc-handle-bar {
  width: 224px;
}

.modus-wc-handle-vertical.modus-wc-handle-default .modus-wc-handle-bar {
  height: 44px;
}

.modus-wc-handle-vertical.modus-wc-handle-lg .modus-wc-handle-bar {
  height: 80px;
}

.modus-wc-handle-vertical.modus-wc-handle-xl .modus-wc-handle-bar {
  height: 144px;
}

.modus-wc-handle-vertical.modus-wc-handle-2xl .modus-wc-handle-bar {
  height: 224px;
}

.modus-wc-handle-type-button .modus-wc-handle-button-wrapper {
  left: 50%;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
}
/**
 * This component uses Tailwind CSS and DaisyUI.
 * Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
 */
/* Inner menu wrappers clip overflow, so the shadow goes on the dropdown surface that holds
   the help menu. The repeated class outranks the Connect theme's own menu shadow. */
modus-wc-dropdown-menu.modus-wc-dropdown-menu .menu-wrapper.menu-wrapper:has(.modus-wc-help-menu) {
  box-shadow: 0 4px 6px -1px var(--modus-wc-color-base-200), 0 2px 4px -2px var(--modus-wc-color-base-200);
}

modus-wc-help-menu {
  background-color: var(--modus-wc-color-base-page);
  border-radius: var(--radius-box);
  display: block;
  min-width: 11.25rem;
  width: 100%;
}
modus-wc-help-menu .modus-wc-help-menu {
  background-color: var(--modus-wc-color-base-page);
  display: flex;
  flex-direction: column;
  width: 100%;
}
modus-wc-help-menu .modus-wc-help-menu-status {
  block-size: 1px;
  clip-path: inset(50%);
  inline-size: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
}
modus-wc-help-menu .modus-wc-help-menu-track {
  background-color: var(--modus-wc-color-base-page);
  min-width: 0;
  position: relative;
  width: 100%;
}
modus-wc-help-menu modus-wc-menu.modus-wc-help-menu-list > .modus-wc-menu {
  background-color: var(--modus-wc-color-base-page);
  border: none;
  border-radius: 0;
  display: flex;
  flex-direction: column;
  margin: 0;
  min-width: 0;
  padding: 0;
  width: 100%;
}
modus-wc-help-menu modus-wc-menu.modus-wc-help-menu-list > .modus-wc-menu > modus-wc-menu-item,
modus-wc-help-menu modus-wc-menu.modus-wc-help-menu-list > .modus-wc-menu > li.modus-wc-help-menu-title-item {
  min-width: 0;
  width: 100%;
}
modus-wc-help-menu modus-wc-menu.modus-wc-help-menu-list li.modus-wc-menu-item:active,
modus-wc-help-menu modus-wc-menu.modus-wc-help-menu-list li.modus-wc-menu-item > button:active {
  background-color: transparent;
  color: inherit;
}
modus-wc-help-menu {
  /* Drill/back moves focus programmatically; only keyboard focus (:focus-visible) is painted.
     Anchored on the inner wrapper to outrank the menu-item and Connect dropdown focus rules. */
}
modus-wc-help-menu .modus-wc-help-menu modus-wc-menu.modus-wc-help-menu-list modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled):focus:not(:focus-visible) {
  background-color: transparent;
  color: var(--modus-wc-color-base-content);
}
modus-wc-help-menu .modus-wc-help-menu modus-wc-menu.modus-wc-help-menu-list modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled):focus:not(:focus-visible):hover {
  background-color: var(--modus-wc-color-base-100);
}
modus-wc-help-menu modus-wc-menu-item .modus-wc-menu-item-labels {
  line-height: var(--modus-wc-line-height-md);
}
modus-wc-help-menu modus-wc-menu-item.modus-wc-help-menu-back .modus-wc-menu-item-labels {
  color: var(--modus-wc-color-primary);
}
modus-wc-help-menu modus-wc-menu-item[hidden] {
  display: none !important;
}
modus-wc-help-menu modus-wc-menu-item.modus-wc-help-menu-stack-parent > li {
  display: none;
}
modus-wc-help-menu li.modus-wc-help-menu-title-item {
  background-color: transparent;
  cursor: default;
  list-style: none;
  margin: 0;
  padding: 0;
  pointer-events: none;
}
modus-wc-help-menu .modus-wc-help-menu-title {
  color: var(--modus-wc-color-base-content);
  cursor: default;
  font-size: var(--modus-wc-font-size-md);
  font-weight: var(--modus-wc-font-weight-semibold);
  line-height: var(--modus-wc-line-height-md);
  min-width: 0;
  padding-block: var(--modus-wc-spacing-sm);
  padding-inline: var(--modus-wc-spacing-lg) var(--modus-wc-spacing-xs);
  text-decoration: none;
}
modus-wc-help-menu.modus-wc-help-menu--drilled {
  /* Flatten open panels into the same list row as Back and title. */
}
modus-wc-help-menu.modus-wc-help-menu--drilled modus-wc-menu-item.modus-wc-help-menu-stack-parent {
  display: contents;
}
modus-wc-help-menu.modus-wc-help-menu--drilled modus-wc-menu[slot=panel]:not([hidden]) {
  display: contents;
}
modus-wc-help-menu.modus-wc-help-menu--drilled modus-wc-menu[slot=panel]:not([hidden]) > .modus-wc-menu {
  background-color: transparent;
  display: contents;
  margin: 0;
  padding: 0;
}
modus-wc-dropdown-menu modus-wc-help-menu.modus-wc-help-menu--drilled .modus-wc-help-menu-back .modus-wc-menu-item > button,
modus-wc-dropdown-menu modus-wc-help-menu.modus-wc-help-menu--drilled .modus-wc-help-menu-track [slot=panel]:not([hidden]) modus-wc-menu-item:not(.modus-wc-help-menu-item-last) .modus-wc-menu-item > button {
  border-radius: 0;
}
modus-wc-help-menu {
  /* Edge rows follow the dropdown's rounded corners so hover and focus outlines fit inside them. */
}
modus-wc-dropdown-menu modus-wc-help-menu .modus-wc-help-menu-track modus-wc-menu-item.modus-wc-help-menu-item-first .modus-wc-menu-item,
modus-wc-dropdown-menu modus-wc-help-menu .modus-wc-help-menu-track modus-wc-menu-item.modus-wc-help-menu-item-first .modus-wc-menu-item > button {
  border-start-end-radius: var(--radius-box);
  border-start-start-radius: var(--radius-box);
}
modus-wc-dropdown-menu modus-wc-help-menu .modus-wc-help-menu-track modus-wc-menu-item.modus-wc-help-menu-item-last .modus-wc-menu-item,
modus-wc-dropdown-menu modus-wc-help-menu .modus-wc-help-menu-track modus-wc-menu-item.modus-wc-help-menu-item-last .modus-wc-menu-item > button {
  border-end-end-radius: var(--radius-box);
  border-end-start-radius: var(--radius-box);
}
modus-wc-help-menu .modus-wc-help-menu-chevron {
  margin-inline-start: auto;
}
modus-wc-icon .modus-icons::before, modus-wc-icon .modus-icons::after,
modus-wc-icon .modus-icons-outlined::before,
modus-wc-icon .modus-icons-outlined::after,
modus-wc-icon .modus-icons-solid::before,
modus-wc-icon .modus-icons-solid::after {
  font-family: inherit !important;
}
modus-wc-icon .modus-icons.modus-wc-icon--xs,
modus-wc-icon .modus-icons-outlined.modus-wc-icon--xs,
modus-wc-icon .modus-icons-solid.modus-wc-icon--xs {
  font-size: 1rem;
}
modus-wc-icon .modus-icons.modus-wc-icon--sm,
modus-wc-icon .modus-icons-outlined.modus-wc-icon--sm,
modus-wc-icon .modus-icons-solid.modus-wc-icon--sm {
  font-size: 1.25rem;
}
modus-wc-icon .modus-icons.modus-wc-icon--md,
modus-wc-icon .modus-icons-outlined.modus-wc-icon--md,
modus-wc-icon .modus-icons-solid.modus-wc-icon--md {
  font-size: 1.5rem;
}
modus-wc-icon .modus-icons.modus-wc-icon--lg,
modus-wc-icon .modus-icons-outlined.modus-wc-icon--lg,
modus-wc-icon .modus-icons-solid.modus-wc-icon--lg {
  font-size: 2rem;
}
modus-wc-icon .modus-icons.modus-wc-icon--xl,
modus-wc-icon .modus-icons-outlined.modus-wc-icon--xl,
modus-wc-icon .modus-icons-solid.modus-wc-icon--xl {
  font-size: 4rem;
}

modus-wc-icon i[class*=modus-icon-].modus-wc-icon--xs {
  font-size: 1rem;
  height: 1rem;
  width: 1rem;
}
modus-wc-icon i[class*=modus-icon-].modus-wc-icon--sm {
  font-size: 1.25rem;
  height: 1.25rem;
  width: 1.25rem;
}
modus-wc-icon i[class*=modus-icon-].modus-wc-icon--md {
  font-size: 1.5rem;
  height: 1.5rem;
  width: 1.5rem;
}
modus-wc-icon i[class*=modus-icon-].modus-wc-icon--lg {
  font-size: 2rem;
  height: 2rem;
  width: 2rem;
}
modus-wc-icon i[class*=modus-icon-].modus-wc-icon--xl {
  font-size: 4rem;
  height: 4rem;
  width: 4rem;
}
/**
 * This component uses Tailwind CSS and DaisyUI.
 * Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
 */
modus-wc-image {
  display: inline-flex;
}
modus-wc-image .modus-wc-image-container {
  overflow: hidden;
  position: relative;
}
modus-wc-image .modus-wc-image-container.modus-wc-image--loading {
  background-color: var(--modus-wc-color-base-200);
}
modus-wc-image .modus-wc-image-container.modus-wc-image--square {
  border-radius: 0;
}
modus-wc-image .modus-wc-image-container.modus-wc-image--rounded {
  border-radius: 16px;
}
modus-wc-image .modus-wc-image-container.modus-wc-image--default.modus-wc-image--sm, modus-wc-image .modus-wc-image-container.modus-wc-image--contain.modus-wc-image--sm, modus-wc-image .modus-wc-image-container.modus-wc-image--none.modus-wc-image--sm {
  height: 128px;
  width: 128px;
}
modus-wc-image .modus-wc-image-container.modus-wc-image--default.modus-wc-image--md, modus-wc-image .modus-wc-image-container.modus-wc-image--contain.modus-wc-image--md, modus-wc-image .modus-wc-image-container.modus-wc-image--none.modus-wc-image--md {
  height: 192px;
  width: 288px;
}
modus-wc-image .modus-wc-image-container.modus-wc-image--default.modus-wc-image--lg, modus-wc-image .modus-wc-image-container.modus-wc-image--contain.modus-wc-image--lg, modus-wc-image .modus-wc-image-container.modus-wc-image--none.modus-wc-image--lg {
  height: 256px;
  width: 384px;
}
modus-wc-image .modus-wc-image-container.modus-wc-image--default.modus-wc-image--xl, modus-wc-image .modus-wc-image-container.modus-wc-image--contain.modus-wc-image--xl, modus-wc-image .modus-wc-image-container.modus-wc-image--none.modus-wc-image--xl {
  height: 384px;
  width: 1486px;
}
modus-wc-image .modus-wc-image-container.modus-wc-image--default .modus-wc-image-img, modus-wc-image .modus-wc-image-container.modus-wc-image--contain .modus-wc-image-img, modus-wc-image .modus-wc-image-container.modus-wc-image--none .modus-wc-image-img {
  height: 100%;
  width: 100%;
}
modus-wc-image .modus-wc-image-container.modus-wc-image--default .modus-wc-image-img {
  object-fit: cover;
}
modus-wc-image .modus-wc-image-container.modus-wc-image--contain .modus-wc-image-img {
  object-fit: contain;
}
modus-wc-image .modus-wc-image-container.modus-wc-image--scale-down.modus-wc-image--sm {
  max-height: 128px;
  max-width: 128px;
}
modus-wc-image .modus-wc-image-container.modus-wc-image--scale-down.modus-wc-image--md {
  max-height: 192px;
  max-width: 288px;
}
modus-wc-image .modus-wc-image-container.modus-wc-image--scale-down.modus-wc-image--lg {
  max-height: 256px;
  max-width: 384px;
}
modus-wc-image .modus-wc-image-container.modus-wc-image--scale-down.modus-wc-image--xl {
  max-height: 384px;
  max-width: 1486px;
}
modus-wc-image .modus-wc-image-container.modus-wc-image--scale-down .modus-wc-image-img {
  display: block;
  height: auto;
  max-height: inherit;
  max-width: inherit;
  object-fit: scale-down;
  width: 100%;
}
modus-wc-image .modus-wc-image-container.modus-wc-image--none .modus-wc-image-img {
  display: block;
  object-fit: none;
}
modus-wc-image .modus-wc-image-container.modus-wc-image--error {
  background-color: var(--modus-wc-color-base-200);
}
modus-wc-image .modus-wc-image-container.modus-wc-image--error.modus-wc-image--sm {
  height: 128px;
  width: 128px;
}
modus-wc-image .modus-wc-image-container.modus-wc-image--error.modus-wc-image--md {
  height: 192px;
  width: 288px;
}
modus-wc-image .modus-wc-image-container.modus-wc-image--error.modus-wc-image--lg {
  height: 256px;
  width: 384px;
}
modus-wc-image .modus-wc-image-container.modus-wc-image--error.modus-wc-image--xl {
  height: 384px;
  width: 1486px;
}
modus-wc-image .modus-wc-image-fallback {
  align-items: center;
  color: var(--modus-wc-color-base-content);
  display: flex;
  height: 100%;
  justify-content: center;
  pointer-events: none;
  width: 100%;
}
modus-wc-image .modus-wc-image-fallback .modus-wc-image-fallback-icon {
  color: var(--modus-wc-color-accent);
  display: flex;
  font-size: 48px;
  pointer-events: none;
}
/**
 * Image grid layout tokens from Figma ImageGrid (border-radius/box, 24px gap, 932px max width).
 */
modus-wc-image-grid {
  --modus-wc-image-grid-max-width: 932px;
  --modus-wc-image-grid-gap: var(--modus-wc-spacing-xl);
  --modus-wc-image-grid-radius: var(--modus-wc-border-radius-box);
  --modus-wc-image-grid-rectangle-aspect-ratio: 454 / 255;
  display: block;
  max-width: var(--modus-wc-image-grid-max-width);
  width: 100%;
}
modus-wc-image-grid .modus-wc-image-grid-container {
  display: grid;
  gap: var(--modus-wc-image-grid-gap);
  width: 100%;
}
modus-wc-image-grid modus-wc-image {
  contain: layout size;
  display: block;
  min-height: 0;
  min-width: 0;
  overflow: hidden;
  position: relative;
  width: 100%;
}
modus-wc-image-grid modus-wc-image .modus-wc-image-container.modus-wc-image-grid-cell {
  border-radius: var(--modus-wc-image-grid-radius);
  height: 100% !important;
  inset: 0;
  max-height: none !important;
  max-width: none !important;
  position: absolute;
  width: 100% !important;
}
modus-wc-image-grid modus-wc-image .modus-wc-image-container.modus-wc-image-grid-cell .modus-wc-image-img {
  display: block;
  height: 100%;
  object-fit: cover;
  object-position: center;
  width: 100%;
}
modus-wc-image-grid.modus-wc-image-grid--rectangle modus-wc-image {
  aspect-ratio: var(--modus-wc-image-grid-rectangle-aspect-ratio);
}
modus-wc-image-grid.modus-wc-image-grid--square modus-wc-image {
  aspect-ratio: 1/1;
}
modus-wc-image-grid.modus-wc-image-grid--count-4 .modus-wc-image-grid-container {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
modus-wc-image-grid.modus-wc-image-grid--count-3 .modus-wc-image-grid-container {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
@media (width <= 768px) {
  modus-wc-image-grid.modus-wc-image-grid--count-3 .modus-wc-image-grid-container {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (width < 480px) {
  modus-wc-image-grid.modus-wc-image-grid--count-3 .modus-wc-image-grid-container {
    grid-template-columns: minmax(0, 1fr);
  }
}
modus-wc-image-grid.modus-wc-image-grid--count-2 .modus-wc-image-grid-container {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
modus-wc-image-grid.modus-wc-image-grid--count-1 .modus-wc-image-grid-container {
  grid-template-columns: minmax(0, 1fr);
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-input-feedback .modus-wc-input-feedback {
  align-items: center;
  border-radius: 0 0 var(--modus-wc-border-radius-sm) var(--modus-wc-border-radius-sm);
  display: flex;
  font-weight: var(--modus-wc-font-weight-semibold);
  gap: var(--modus-wc-spacing-sm);
  margin-top: var(--modus-wc-spacing-sm);
  padding: var(--modus-wc-spacing-xs) 0;
}
modus-wc-input-feedback .modus-wc-input-feedback.modus-wc-input-feedback--sm {
  font-size: var(--modus-wc-font-size-xs);
}
modus-wc-input-feedback .modus-wc-input-feedback.modus-wc-input-feedback--sm .modus-wc-input-feedback-icon {
  height: var(--modus-wc-font-size-lg);
  width: var(--modus-wc-font-size-lg);
}
modus-wc-input-feedback .modus-wc-input-feedback.modus-wc-input-feedback--md {
  font-size: var(--modus-wc-font-size-sm);
}
modus-wc-input-feedback .modus-wc-input-feedback.modus-wc-input-feedback--md .modus-wc-input-feedback-icon {
  height: var(--modus-wc-font-size-xl);
  width: var(--modus-wc-font-size-xl);
}
modus-wc-input-feedback .modus-wc-input-feedback.modus-wc-input-feedback--lg {
  font-size: var(--modus-wc-font-size-md);
}
modus-wc-input-feedback .modus-wc-input-feedback.modus-wc-input-feedback--lg .modus-wc-input-feedback-icon {
  height: var(--modus-wc-font-size-2xl);
  width: var(--modus-wc-font-size-2xl);
}
modus-wc-input-feedback .modus-wc-input-feedback.modus-wc-input-feedback {
  background-color: var(--modus-wc-color-base-100);
  border-radius: var(--modus-wc-border-radius-lg);
  padding: var(--modus-wc-spacing-sm);
}
modus-wc-input-feedback .modus-wc-input-feedback.modus-wc-input-feedback--error {
  color: var(--modus-wc-color-error);
}
modus-wc-input-feedback .modus-wc-input-feedback.modus-wc-input-feedback--info {
  color: var(--modus-wc-color-info);
}
modus-wc-input-feedback .modus-wc-input-feedback.modus-wc-input-feedback--success {
  color: var(--modus-wc-color-success);
}
modus-wc-input-feedback .modus-wc-input-feedback.modus-wc-input-feedback--warning {
  color: var(--modus-wc-color-warning);
}

[data-theme=modus-classic-light] modus-wc-input-feedback .modus-wc-input-feedback {
  border-radius: 0;
  margin-top: 0;
  padding: var(--modus-wc-spacing-xs) 0;
}
[data-theme=modus-classic-light] modus-wc-input-feedback .modus-wc-input-feedback.modus-wc-input-feedback--error {
  background-color: transparent;
  color: var(--modus-wc-color-red);
}
[data-theme=modus-classic-light] modus-wc-input-feedback .modus-wc-input-feedback.modus-wc-input-feedback--info {
  background-color: transparent;
  color: var(--modus-wc-color-trimble-blue);
}
[data-theme=modus-classic-light] modus-wc-input-feedback .modus-wc-input-feedback.modus-wc-input-feedback--success {
  background-color: transparent;
  color: var(--modus-wc-color-green-dark);
}
[data-theme=modus-classic-light] modus-wc-input-feedback .modus-wc-input-feedback.modus-wc-input-feedback--warning {
  background-color: transparent;
  color: var(--modus-wc-color-yellow-dark);
}

[data-theme=modus-classic-dark] modus-wc-input-feedback .modus-wc-input-feedback {
  border-radius: 0;
  color: var(--modus-wc-color-white);
  margin-top: 0;
  padding: var(--modus-wc-spacing-xs) 0;
}
[data-theme=modus-classic-dark] modus-wc-input-feedback .modus-wc-input-feedback.modus-wc-input-feedback--error {
  background-color: var(--modus-wc-color-red);
}
[data-theme=modus-classic-dark] modus-wc-input-feedback .modus-wc-input-feedback.modus-wc-input-feedback--info {
  background-color: var(--modus-wc-color-trimble-blue);
}
[data-theme=modus-classic-dark] modus-wc-input-feedback .modus-wc-input-feedback.modus-wc-input-feedback--success {
  background-color: var(--modus-wc-color-green-dark);
}
[data-theme=modus-classic-dark] modus-wc-input-feedback .modus-wc-input-feedback.modus-wc-input-feedback--warning {
  background-color: var(--modus-wc-color-yellow-dark);
  color: var(--modus-wc-color-black);
}

[data-theme=connect-light] modus-wc-input-feedback .modus-wc-input-feedback,
[data-theme=connect-dark] modus-wc-input-feedback .modus-wc-input-feedback {
  background-color: transparent;
  border-radius: 0;
  font-weight: var(--modus-wc-font-weight-normal);
  margin-top: 0;
  padding: 0;
}
modus-wc-input-label.modus-wc-input-label-host {
  align-items: center;
  display: flex;
}

modus-wc-input-label .modus-wc-input-label {
  font-weight: var(--modus-wc-font-weight-bold);
}
modus-wc-input-label .modus-wc-input-label.modus-wc-input-label-size-sm {
  font-size: var(--modus-wc-font-size-xs);
}
modus-wc-input-label .modus-wc-input-label.modus-wc-input-label-size-sm .modus-wc-input-label-sublabel {
  font-size: var(--modus-wc-font-size-2xs);
}
modus-wc-input-label .modus-wc-input-label.modus-wc-input-label-size-md {
  font-size: var(--modus-wc-font-size-sm);
}
modus-wc-input-label .modus-wc-input-label.modus-wc-input-label-size-md .modus-wc-input-label-sublabel {
  font-size: var(--modus-wc-font-size-xs);
}
modus-wc-input-label .modus-wc-input-label.modus-wc-input-label-size-lg {
  font-size: var(--modus-wc-font-size-md);
}
modus-wc-input-label .modus-wc-input-label.modus-wc-input-label-size-lg .modus-wc-input-label-sublabel {
  font-size: var(--modus-wc-font-size-sm);
}
modus-wc-input-label .modus-wc-input-label .required-indicator {
  color: var(--modus-wc-color-error);
}

[data-theme=modus-classic-light] modus-wc-input-label .modus-wc-input-label {
  color: var(--modus-wc-color-gray-8);
}

[data-theme=modus-classic-dark] modus-wc-input-label .modus-wc-input-label {
  color: var(--modus-wc-color-gray-2);
}

[data-theme=connect-light] modus-wc-input-label .modus-wc-input-label {
  color: var(--color-secondary);
  font-weight: var(--modus-wc-font-weight-normal);
  margin-bottom: 0;
  min-height: var(--modus-wc-line-height-md);
}

[data-theme=connect-dark] modus-wc-input-label .modus-wc-input-label {
  color: var(--modus-wc-color-white);
  font-weight: var(--modus-wc-font-weight-normal);
  margin-bottom: 0;
  min-height: var(--modus-wc-line-height-md);
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-link a.modus-wc-link:has([slot=start-icon]), modus-wc-link a.modus-wc-link:has([slot=end-icon]) {
  align-items: center;
  display: inline-flex;
  gap: var(--modus-wc-spacing-xs);
}
modus-wc-link a.modus-wc-link, modus-wc-link a.modus-wc-link:link, modus-wc-link a.modus-wc-link:visited, modus-wc-link a.modus-wc-link:hover, modus-wc-link a.modus-wc-link:active, modus-wc-link a.modus-wc-link:focus, modus-wc-link a.modus-wc-link:focus-visible {
  text-decoration: none;
}
modus-wc-link a.modus-wc-link .modus-wc-link-label {
  text-decoration: underline;
}
modus-wc-link a.modus-wc-link.modus-wc-link-color-primary {
  color: var(--modus-wc-color-primary);
}
modus-wc-link a.modus-wc-link.modus-wc-link-color-secondary {
  color: var(--modus-wc-color-secondary);
}
modus-wc-link a.modus-wc-link.modus-wc-link-color-tertiary {
  color: var(--modus-wc-color-base-inverted);
}
modus-wc-link a.modus-wc-link.modus-wc-link-color-success {
  color: var(--modus-wc-color-success);
}
modus-wc-link a.modus-wc-link.modus-wc-link-color-info {
  color: var(--modus-wc-color-info);
}
modus-wc-link a.modus-wc-link.modus-wc-link-color-warning {
  color: var(--modus-wc-color-warning);
}
modus-wc-link a.modus-wc-link.modus-wc-link-color-danger {
  color: var(--modus-wc-color-error);
}
modus-wc-link a.modus-wc-link.modus-wc-link-color-inherit {
  color: inherit;
}
modus-wc-link a.modus-wc-link.modus-wc-link-hover .modus-wc-link-label {
  text-decoration: none;
}
modus-wc-link a.modus-wc-link.modus-wc-link-hover:hover .modus-wc-link-label {
  text-decoration: underline;
}
modus-wc-link a.modus-wc-link.modus-wc-no-underline .modus-wc-link-label, modus-wc-link a.modus-wc-link.modus-wc-no-underline:hover .modus-wc-link-label, modus-wc-link a.modus-wc-link.modus-wc-no-underline:focus-visible .modus-wc-link-label {
  text-decoration: none;
}
modus-wc-link a.modus-wc-link [slot=start-icon],
modus-wc-link a.modus-wc-link [slot=end-icon] {
  flex-shrink: 0;
  height: var(--modus-wc-font-size-xl);
  width: var(--modus-wc-font-size-xl);
}
modus-wc-link a.modus-wc-link [slot=start-icon] i.modus-wc-icon,
modus-wc-link a.modus-wc-link [slot=end-icon] i.modus-wc-icon {
  font-size: var(--modus-wc-font-size-xl);
  height: var(--modus-wc-font-size-xl);
  line-height: 1;
  width: var(--modus-wc-font-size-xl);
}

[data-theme=modus-classic-light] modus-wc-link a.modus-wc-link-color-primary {
  color: var(--modus-wc-color-blue-light);
}
[data-theme=modus-classic-light] modus-wc-link a.modus-wc-link-color-primary:active {
  color: var(--modus-wc-color-trimble-gray);
}

[data-theme=modus-classic-dark] modus-wc-link a.modus-wc-link-color-primary {
  color: var(--modus-wc-color-highlight-blue);
}
[data-theme=modus-classic-dark] modus-wc-link a.modus-wc-link-color-primary:active {
  color: var(--modus-wc-color-white);
}

[data-theme^=connect-] modus-wc-link a.modus-wc-link-color-primary {
  color: #8c8b96;
}
[data-theme^=connect-] modus-wc-link a.modus-wc-link-color-primary:active {
  color: var(--modus-wc-color-white);
}
[data-theme^=connect-] modus-wc-link a.modus-wc-link-color-primary:hover {
  background-color: #e2e2e7;
  color: #116fbf;
  text-decoration: none;
}
[data-theme^=connect-] modus-wc-link a.modus-wc-link-color-primary.modus-wc-link-hover:hover .modus-wc-link-label {
  text-decoration: none;
}
/**
* This component uses styles adapted from DaisyUI's loading component.
*   https://github.com/saadeghi/daisyui/blob/master/src/components/styled/loading.css
*
* We found that 'loading' classes from DaisyUI will break styles in the Modus Web Components during
* the build process so we define all styles here for this component.
*
* Note: do not use the 'loading' classes from DaisyUI in this component.
*/
modus-wc-loader .modus-wc-loader {
  aspect-ratio: 1/1;
  background-color: currentColor;
  display: inline-block;
  mask-position: center;
  mask-repeat: no-repeat;
  mask-size: 100%;
  pointer-events: none;
}
modus-wc-loader .modus-wc-loader.modus-wc-loader-xs {
  width: 1rem;
}
modus-wc-loader .modus-wc-loader.modus-wc-loader-sm {
  width: 1.25rem;
}
modus-wc-loader .modus-wc-loader.modus-wc-loader-md {
  width: 1.5rem;
}
modus-wc-loader .modus-wc-loader.modus-wc-loader-lg {
  width: 2.5rem;
}
modus-wc-loader .modus-wc-loader.modus-wc-loader-ball {
  mask-image: url("data:image/svg+xml,%0A%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cstyle%3E.spinner_rXNP%7Banimation:spinner_YeBj .8s infinite%7D@keyframes spinner_YeBj%7B0%25%7Banimation-timing-function:cubic-bezier(0.33,0,.66,.33);cy:5px%7D46.875%25%7Bcy:20px;rx:4px;ry:4px%7D50%25%7Banimation-timing-function:cubic-bezier(0.33,.66,.66,1);cy:20.5px;rx:4.8px;ry:3px%7D53.125%25%7Brx:4px;ry:4px%7D100%25%7Bcy:5px%7D%7D%3C/style%3E%3Cellipse class='spinner_rXNP' cx='12' cy='5' rx='4' ry='4'/%3E%3C/svg%3E");
}
modus-wc-loader .modus-wc-loader.modus-wc-loader-bars {
  mask-image: url("data:image/svg+xml,%0A%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cstyle%3E.spinner_hzlK%7Banimation:spinner_vc4H .8s linear infinite;animation-delay:-.8s%7D.spinner_koGT%7Banimation-delay:-.65s%7D.spinner_YF1u%7Banimation-delay:-.5s%7D@keyframes spinner_vc4H%7B0%25%7By:1px;height:22px%7D93.75%25%7By:5px;height:14px;opacity:.2%7D%7D%3C/style%3E%3Crect class='spinner_hzlK' x='1' y='1' width='6' height='22'/%3E%3Crect class='spinner_hzlK spinner_koGT' x='9' y='1' width='6' height='22'/%3E%3Crect class='spinner_hzlK spinner_YF1u' x='17' y='1' width='6' height='22'/%3E%3C/svg%3E");
}
modus-wc-loader .modus-wc-loader.modus-wc-loader-dots {
  mask-image: url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cstyle%3E.spinner_qM83%7Banimation:spinner_8HQG 1.05s infinite%7D.spinner_oXPr%7Banimation-delay:.1s%7D.spinner_ZTLf%7Banimation-delay:.2s%7D@keyframes spinner_8HQG%7B0%25,57.14%25%7Banimation-timing-function:cubic-bezier(0.33,.66,.66,1);transform:translate(0)%7D28.57%25%7Banimation-timing-function:cubic-bezier(0.33,0,.66,.33);transform:translateY(-6px)%7D100%25%7Btransform:translate(0)%7D%7D%3C/style%3E%3Ccircle class='spinner_qM83' cx='4' cy='12' r='3'/%3E%3Ccircle class='spinner_qM83 spinner_oXPr' cx='12' cy='12' r='3'/%3E%3Ccircle class='spinner_qM83 spinner_ZTLf' cx='20' cy='12' r='3'/%3E%3C/svg%3E");
}
modus-wc-loader .modus-wc-loader.modus-wc-loader-infinity {
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' style='shape-rendering: auto;' width='200px' height='200px' viewBox='0 0 100 100' preserveAspectRatio='xMidYMid'%3E%3Cpath fill='none' stroke='%230a0a0a' stroke-width='10' stroke-dasharray='205.271142578125 51.317785644531256' d='M24.3 30C11.4 30 5 43.3 5 50s6.4 20 19.3 20c19.3 0 32.1-40 51.4-40 C88.6 30 95 43.3 95 50s-6.4 20-19.3 20C56.4 70 43.6 30 24.3 30z' stroke-linecap='round' style='transform:scale(0.8);transform-origin:50px 50px'%3E%3Canimate attributeName='stroke-dashoffset' repeatCount='indefinite' dur='2s' keyTimes='0;1' values='0;256.58892822265625'%3E%3C/animate%3E%3C/path%3E%3C/svg%3E");
}
modus-wc-loader .modus-wc-loader.modus-wc-loader-ring {
  mask-image: url("data:image/svg+xml,%3Csvg width='44' height='44' viewBox='0 0 44 44' xmlns='http://www.w3.org/2000/svg' stroke='%23fff'%3E%3Cg fill='none' fill-rule='evenodd' stroke-width='2'%3E%3Ccircle cx='22' cy='22' r='1'%3E%3Canimate attributeName='r' begin='0s' dur='1.8s' values='1; 20' calcMode='spline' keyTimes='0; 1' keySplines='0.165, 0.84, 0.44, 1' repeatCount='indefinite' /%3E%3Canimate attributeName='stroke-opacity' begin='0s' dur='1.8s' values='1; 0' calcMode='spline' keyTimes='0; 1' keySplines='0.3, 0.61, 0.355, 1' repeatCount='indefinite' /%3E%3C/circle%3E%3Ccircle cx='22' cy='22' r='1'%3E%3Canimate attributeName='r' begin='-0.9s' dur='1.8s' values='1; 20' calcMode='spline' keyTimes='0; 1' keySplines='0.165, 0.84, 0.44, 1' repeatCount='indefinite' /%3E%3Canimate attributeName='stroke-opacity' begin='-0.9s' dur='1.8s' values='1; 0' calcMode='spline' keyTimes='0; 1' keySplines='0.3, 0.61, 0.355, 1' repeatCount='indefinite' /%3E%3C/circle%3E%3C/g%3E%3C/svg%3E");
}
modus-wc-loader .modus-wc-loader.modus-wc-loader-spinner {
  mask-image: url("data:image/svg+xml,%3Csvg width='24' height='24' stroke='%23000' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cstyle%3E.spinner_V8m1%7Btransform-origin:center;animation:spinner_zKoa 2s linear infinite%7D.spinner_V8m1 circle%7Bstroke-linecap:round;animation:spinner_YpZS 1.5s ease-out infinite%7D%40keyframes spinner_zKoa%7B100%25%7Btransform:rotate(360deg)%7D%7D%40keyframes spinner_YpZS%7B0%25%7Bstroke-dasharray:0 150;stroke-dashoffset:0%7D47.5%25%7Bstroke-dasharray:42 150;stroke-dashoffset:-16%7D95%25%2C100%25%7Bstroke-dasharray:42 150;stroke-dashoffset:-59%7D%7D%3C%2Fstyle%3E%3Cg class='spinner_V8m1'%3E%3Ccircle cx='12' cy='12' r='9.5' fill='none' stroke-width='3'%3E%3C%2Fcircle%3E%3C%2Fg%3E%3C%2Fsvg%3E");
}
.modus-wc-logo {
  display: block;
}
.modus-wc-logo svg {
  display: block;
  height: 100%;
  width: 100%;
}
.modus-wc-logo .logo-emblem-trimble {
  fill: var(--modus-wc-color-info-blue-on-dark);
}
.modus-wc-logo .logo-accent {
  fill: var(--modus-wc-color-primary);
}
.modus-wc-logo .logo-text {
  fill: var(--modus-wc-color-neutral-content);
}
.modus-wc-logo {
  /* Label inside a logo-text badge chip; inverts against the chip in both themes. */
}
.modus-wc-logo .logo-badge-label {
  fill: var(--modus-wc-color-neutral);
}
.modus-wc-logo .logo-secondary {
  fill: var(--modus-wc-color-secondary);
}
.modus-wc-logo.logo-combined {
  align-items: center;
  display: flex;
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-menu.modus-wc-menu-submenu {
  display: contents;
}

modus-wc-menu .modus-wc-menu {
  background-color: var(--modus-wc-color-base-page);
  border-radius: var(--modus-wc-border-radius-md);
  /* Enforce Tailwind CSS reset */
  list-style: none;
  margin: 0;
  overflow: hidden;
  padding: 0;
  padding-inline-start: 0;
}
modus-wc-menu .modus-wc-menu.modus-wc-menu--bordered {
  border: var(--modus-wc-border-width-xs) solid var(--modus-wc-color-base-200);
}

modus-wc-menu .modus-wc-menu-dropdown {
  display: none;
  list-style: none;
}
modus-wc-menu .modus-wc-menu-dropdown-show {
  display: block;
}

[data-theme=modus-classic-light] modus-wc-menu .modus-wc-menu {
  background-color: var(--modus-wc-color-white);
  border-color: var(--modus-wc-color-gray-0);
}

[data-theme=modus-classic-dark] modus-wc-menu .modus-wc-menu {
  background-color: var(--modus-wc-color-black);
  border-color: var(--modus-wc-color-gray-8);
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-menu-item .modus-wc-menu-item button,
modus-wc-menu-item .modus-wc-menu-item .modus-wc-menu-item-option {
  align-items: center;
  appearance: none;
  background-color: transparent;
  border: 0;
  border-radius: inherit;
  color: inherit;
  cursor: pointer;
  display: flex;
  font: inherit;
  text-align: start;
  width: 100%;
}
modus-wc-menu-item .modus-wc-menu-item button:hover,
modus-wc-menu-item .modus-wc-menu-item .modus-wc-menu-item-option:hover {
  background-color: transparent;
}
modus-wc-menu-item .modus-wc-menu-item button:focus,
modus-wc-menu-item .modus-wc-menu-item .modus-wc-menu-item-option:focus {
  background-color: transparent;
}
modus-wc-menu-item .modus-wc-menu-item button .modus-wc-menu-submenu-chevron,
modus-wc-menu-item .modus-wc-menu-item .modus-wc-menu-item-option .modus-wc-menu-submenu-chevron {
  align-items: center;
  color: currentColor;
  display: inline-flex;
  flex-shrink: 0;
  height: 20px;
  justify-content: center;
  margin-inline-end: calc(-1 * var(--modus-wc-spacing-sm));
  margin-inline-start: auto;
  pointer-events: none;
  transform: rotate(0deg);
  transition-duration: 0.2s;
  transition-property: transform;
  transition-timing-function: cubic-bezier(0, 0, 0.2, 1);
  width: 20px;
}
modus-wc-menu-item .modus-wc-menu-item button.modus-wc-menu-dropdown-show .modus-wc-menu-submenu-chevron,
modus-wc-menu-item .modus-wc-menu-item .modus-wc-menu-item-option.modus-wc-menu-dropdown-show .modus-wc-menu-submenu-chevron {
  transform: rotate(180deg);
}
modus-wc-menu-item .modus-wc-menu-item button .modus-wc-menu-item-content,
modus-wc-menu-item .modus-wc-menu-item .modus-wc-menu-item-option .modus-wc-menu-item-content {
  align-items: center;
  display: flex;
  flex: 1;
  min-width: 0;
  width: 100%;
}
modus-wc-menu-item .modus-wc-menu-item button .modus-wc-menu-item-content [slot=start-icon],
modus-wc-menu-item .modus-wc-menu-item .modus-wc-menu-item-option .modus-wc-menu-item-content [slot=start-icon] {
  padding-inline-end: var(--modus-wc-spacing-sm);
}
modus-wc-menu-item .modus-wc-menu-item button .modus-wc-menu-item-content modus-wc-checkbox,
modus-wc-menu-item .modus-wc-menu-item .modus-wc-menu-item-option .modus-wc-menu-item-content modus-wc-checkbox {
  padding-inline-end: var(--modus-wc-spacing-sm);
}
modus-wc-menu-item .modus-wc-menu-item button .modus-wc-menu-item-content .modus-wc-menu-item-labels,
modus-wc-menu-item .modus-wc-menu-item .modus-wc-menu-item-option .modus-wc-menu-item-content .modus-wc-menu-item-labels {
  padding-inline-end: var(--modus-wc-spacing-xs);
  padding-inline-start: var(--modus-wc-spacing-md);
  white-space: nowrap;
}
modus-wc-menu-item .modus-wc-menu-item button .modus-wc-menu-item-content .modus-wc-menu-item-sublabel,
modus-wc-menu-item .modus-wc-menu-item .modus-wc-menu-item-option .modus-wc-menu-item-content .modus-wc-menu-item-sublabel {
  font-size: var(--modus-wc-font-size-sm);
  white-space: nowrap;
}
modus-wc-menu-item .modus-wc-menu-item button .modus-wc-menu-item-content .modus-wc-menu-item-selected-icon,
modus-wc-menu-item .modus-wc-menu-item .modus-wc-menu-item-option .modus-wc-menu-item-content .modus-wc-menu-item-selected-icon {
  margin-left: auto;
}
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-sm button,
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-sm .modus-wc-menu-item-option {
  font-size: var(--modus-wc-font-size-sm);
}
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-sm button .modus-wc-menu-item-sublabel,
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-sm .modus-wc-menu-item-option .modus-wc-menu-item-sublabel {
  font-size: var(--modus-wc-font-size-xs);
}
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-md button,
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-md .modus-wc-menu-item-option {
  font-size: var(--modus-wc-font-size-md);
}
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-md button .modus-wc-menu-item-sublabel,
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-md .modus-wc-menu-item-option .modus-wc-menu-item-sublabel {
  font-size: var(--modus-wc-font-size-sm);
}
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-lg button,
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-lg .modus-wc-menu-item-option {
  font-size: var(--modus-wc-font-size-lg);
}
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-lg button .modus-wc-menu-item-sublabel,
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-lg .modus-wc-menu-item-option .modus-wc-menu-item-sublabel {
  font-size: var(--modus-wc-font-size-md);
}
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-bordered {
  border-bottom: var(--modus-wc-border-width-xs) solid var(--modus-wc-color-base-200);
  border-radius: 0;
  border-top: var(--modus-wc-border-width-xs) solid var(--modus-wc-color-base-200);
}
modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-selected) {
  color: var(--modus-wc-color-base-content);
}
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-selected {
  background-color: color-mix(in sRGB, var(--modus-wc-color-primary-pale) 50%, transparent);
  border-radius: inherit;
  color: var(--modus-wc-base-content);
}
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-selected:focus {
  background-color: color-mix(in sRGB, var(--modus-wc-color-primary-pale) 50%, transparent);
}
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-selected button,
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-selected .modus-wc-menu-item-option {
  background-color: transparent;
}
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-selected button:hover, modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-selected button:focus,
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-selected .modus-wc-menu-item-option:hover,
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-selected .modus-wc-menu-item-option:focus {
  background-color: transparent;
  border-radius: inherit;
  box-shadow: none;
  color: inherit;
}
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active {
  background-color: color-mix(in sRGB, var(--modus-wc-color-primary-pale) 50%, transparent);
  border-radius: inherit;
  color: var(--modus-wc-color-base-content);
}
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active:focus {
  background-color: color-mix(in sRGB, var(--modus-wc-color-primary-pale) 50%, transparent);
}
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active button,
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active .modus-wc-menu-item-option {
  background-color: transparent;
}
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active button:hover, modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active button:focus,
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active .modus-wc-menu-item-option:hover,
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active .modus-wc-menu-item-option:focus {
  background-color: transparent;
  border-radius: inherit;
  box-shadow: none;
  color: inherit;
}
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-disabled {
  opacity: 0.4;
}
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-disabled button,
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-disabled .modus-wc-menu-item-option {
  pointer-events: none;
}
modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-disabled):not(.modus-wc-menu-item-focused):not(:has(.modus-wc-menu-dropdown)):hover {
  background-color: var(--modus-wc-color-base-100);
  outline: none;
}
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-focused:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)):hover {
  background-color: var(--modus-wc-color-base-100);
}
modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)):focus:not(:focus-visible), modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)).modus-wc-arrow-focused {
  background-color: var(--modus-wc-color-base-100);
  color: var(--modus-wc-color-primary);
  outline: none;
}
modus-wc-menu-item .modus-wc-menu-item:focus-visible {
  background-color: transparent;
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: -2px;
}
modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-focused {
  border-radius: inherit;
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: -2px;
}
@media (prefers-reduced-motion: reduce) {
  modus-wc-menu-item .modus-wc-menu-item button .modus-wc-menu-submenu-chevron {
    transition: none;
  }
}

[data-theme=modus-classic-dark] modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active),
[data-theme=connect-dark] modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active) {
  color: var(--modus-wc-color-gray-light);
}
[data-theme=modus-classic-dark] modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-disabled):not(.modus-wc-menu-item-focused):not(:has(.modus-wc-menu-dropdown)):hover,
[data-theme=connect-dark] modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-disabled):not(.modus-wc-menu-item-focused):not(:has(.modus-wc-menu-dropdown)):hover {
  background-color: var(--modus-wc-color-gray-9);
  color: inherit;
  outline: none;
}
[data-theme=modus-classic-dark] modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-focused:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)):hover,
[data-theme=connect-dark] modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-focused:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)):hover {
  background-color: var(--modus-wc-color-gray-9);
  color: inherit;
}
[data-theme=modus-classic-dark] modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active, [data-theme=modus-classic-dark] modus-wc-menu-item .modus-wc-menu-item:active:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)),
[data-theme=connect-dark] modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active,
[data-theme=connect-dark] modus-wc-menu-item .modus-wc-menu-item:active:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)) {
  background-color: color-mix(in sRGB, var(--modus-wc-color-primary) 30%, transparent);
}
[data-theme=modus-classic-dark] modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active button,
[data-theme=modus-classic-dark] modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active .modus-wc-menu-item-option, [data-theme=modus-classic-dark] modus-wc-menu-item .modus-wc-menu-item:active:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)) button,
[data-theme=modus-classic-dark] modus-wc-menu-item .modus-wc-menu-item:active:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)) .modus-wc-menu-item-option,
[data-theme=connect-dark] modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active button,
[data-theme=connect-dark] modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active .modus-wc-menu-item-option,
[data-theme=connect-dark] modus-wc-menu-item .modus-wc-menu-item:active:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)) button,
[data-theme=connect-dark] modus-wc-menu-item .modus-wc-menu-item:active:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)) .modus-wc-menu-item-option {
  background-color: transparent;
}
[data-theme=modus-classic-dark] modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active button:hover, [data-theme=modus-classic-dark] modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active button:focus,
[data-theme=modus-classic-dark] modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active .modus-wc-menu-item-option:hover,
[data-theme=modus-classic-dark] modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active .modus-wc-menu-item-option:focus, [data-theme=modus-classic-dark] modus-wc-menu-item .modus-wc-menu-item:active:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)) button:hover, [data-theme=modus-classic-dark] modus-wc-menu-item .modus-wc-menu-item:active:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)) button:focus,
[data-theme=modus-classic-dark] modus-wc-menu-item .modus-wc-menu-item:active:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)) .modus-wc-menu-item-option:hover,
[data-theme=modus-classic-dark] modus-wc-menu-item .modus-wc-menu-item:active:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)) .modus-wc-menu-item-option:focus,
[data-theme=connect-dark] modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active button:hover,
[data-theme=connect-dark] modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active button:focus,
[data-theme=connect-dark] modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active .modus-wc-menu-item-option:hover,
[data-theme=connect-dark] modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active .modus-wc-menu-item-option:focus,
[data-theme=connect-dark] modus-wc-menu-item .modus-wc-menu-item:active:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)) button:hover,
[data-theme=connect-dark] modus-wc-menu-item .modus-wc-menu-item:active:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)) button:focus,
[data-theme=connect-dark] modus-wc-menu-item .modus-wc-menu-item:active:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)) .modus-wc-menu-item-option:hover,
[data-theme=connect-dark] modus-wc-menu-item .modus-wc-menu-item:active:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)) .modus-wc-menu-item-option:focus {
  background-color: transparent;
  box-shadow: none;
  color: inherit;
}
[data-theme=modus-classic-dark] modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)):focus:not(:focus-visible), [data-theme=modus-classic-dark] modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)).modus-wc-arrow-focused,
[data-theme=connect-dark] modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)):focus:not(:focus-visible),
[data-theme=connect-dark] modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)).modus-wc-arrow-focused {
  background-color: var(--modus-wc-color-gray-9);
}

[data-theme=modus-classic-dark] modus-wc-menu-item .modus-wc-menu-item button .modus-wc-menu-submenu-chevron {
  color: var(--modus-wc-color-gray-3);
}

/* Connect side nav: never paint li with base-100 on hover (white flash on blue panel). */
[data-theme=connect-light] modus-wc-side-navigation modus-wc-menu .modus-wc-menu li.modus-wc-menu-item:not(.modus-wc-menu-item-active):hover {
  background-color: transparent;
}
[data-theme=connect-light] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-disabled):not(.modus-wc-menu-item-focused):not(:has(.modus-wc-menu-dropdown)):hover {
  background-color: transparent;
  outline: none;
}
[data-theme=connect-light] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-focused:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)):hover {
  background-color: transparent;
}
[data-theme=connect-light] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)):focus:not(:focus-visible), [data-theme=connect-light] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)).modus-wc-arrow-focused {
  background-color: transparent;
}
[data-theme=connect-light] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active) > button:hover, [data-theme=connect-light] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item:not(.modus-wc-menu-item-active) > .modus-wc-menu-item-option:hover {
  background-color: var(--modus-wc-color-trimble-blue);
  color: var(--modus-wc-color-white);
}
modus-wc-modal dialog.modus-wc-modal:not([open]) {
  display: none;
}

modus-wc-modal dialog.modus-wc-modal[open] {
  display: grid;
}

modus-wc-modal .modus-wc-modal {
  box-sizing: border-box;
  color: var(--modus-wc-color-base-content);
}
modus-wc-modal .modus-wc-modal .modus-wc-modal-box {
  display: flex;
  flex-direction: column;
}
modus-wc-modal .modus-wc-modal .modus-wc-modal-box .modus-wc-modal-header {
  align-items: center;
  display: flex;
}
modus-wc-modal .modus-wc-modal .modus-wc-modal-box .modus-wc-modal-header .modus-wc-modal-header-title {
  min-width: 0;
}
modus-wc-modal .modus-wc-modal .modus-wc-modal-box .modus-wc-modal-header .modus-wc-modal-header-title > span {
  border-radius: var(--radius-box);
  display: block;
}
modus-wc-modal .modus-wc-modal .modus-wc-modal-box .modus-wc-modal-header .modus-wc-modal-top-icon-buttons {
  display: flex;
  margin-inline-start: auto;
}
modus-wc-modal .modus-wc-modal .modus-wc-modal-box .modus-wc-modal-header .modus-wc-modal-top-icon-buttons svg {
  height: 24px;
  width: 24px;
}
modus-wc-modal .modus-wc-modal .modus-wc-modal-box.modus-wc-modal-fullscreen {
  border-radius: 0;
  height: 100dvh;
  max-height: none;
  max-width: none;
  width: 100dvw;
}
modus-wc-modal .modus-wc-modal .modus-wc-modal-box .modus-wc-modal-action {
  margin-top: auto;
}

.modus-wc-modal-content {
  height: 100%;
}
.modus-wc-modal-content > span {
  border-radius: var(--radius-box);
  display: block;
  height: 100%;
}

[data-theme^=modus-modern] .modus-wc-modal-box {
  background-color: var(--modus-wc-color-base-page);
}

[data-theme^=modus-modern] .modus-wc-modal-content > span,
[data-theme^=connect] .modus-wc-modal-content > span {
  display: flex;
  flex-direction: column;
  gap: var(--modus-wc-spacing-sm);
}
[data-theme^=modus-modern] .modus-wc-modal-action,
[data-theme^=connect] .modus-wc-modal-action {
  display: flex;
  gap: var(--modus-wc-spacing-sm);
  justify-content: flex-end;
  padding-inline: 0;
  padding-top: var(--modus-wc-spacing-lg);
}
[data-theme^=modus-modern] .modus-wc-modal-action > :not([hidden]) ~ :not([hidden]),
[data-theme^=connect] .modus-wc-modal-action > :not([hidden]) ~ :not([hidden]) {
  margin: 0;
}

[data-theme=modus-classic-dark] .modus-wc-modal-box,
[data-theme=modus-classic-light] .modus-wc-modal-box {
  --radius-box: var(--modus-wc-border-radius-md);
}
[data-theme=modus-classic-dark] .modus-wc-modal-header span,
[data-theme=modus-classic-light] .modus-wc-modal-header span {
  background: transparent;
  border-radius: 0;
  display: block;
  padding: 0;
}
[data-theme=modus-classic-dark] .modus-wc-modal-content,
[data-theme=modus-classic-light] .modus-wc-modal-content {
  height: 100%;
}
[data-theme=modus-classic-dark] .modus-wc-modal-content > span,
[data-theme=modus-classic-light] .modus-wc-modal-content > span {
  background: transparent;
  border-radius: 0;
  display: block;
  height: 100%;
  padding: 0;
}

[data-theme=modus-classic-light] .modus-wc-modal-box {
  background-color: var(--modus-wc-color-white);
}
[data-theme=modus-classic-light] .modus-wc-modal-box .modus-wc-modal-top-icon-buttons svg {
  fill: var(--modus-wc-color-trimble-gray);
}

[data-theme=modus-classic-dark] modus-wc-modal .modus-wc-modal-box {
  background-color: var(--modus-wc-color-gray-9);
}
[data-theme=modus-classic-dark] modus-wc-modal .modus-wc-modal-box .modus-wc-modal-top-icon-buttons svg {
  fill: var(--modus-wc-color-white);
}
modus-wc-navbar .modus-wc-navbar {
  background-color: var(--modus-wc-color-base-page);
  border-radius: 0;
  box-shadow: none;
  height: 56px;
  min-height: 0;
  padding: 0 var(--modus-wc-spacing-md);
}
modus-wc-navbar .modus-wc-navbar modus-wc-button {
  display: inline-flex;
}
modus-wc-navbar .modus-wc-navbar modus-wc-button svg {
  height: 24px;
}
modus-wc-navbar .modus-wc-navbar:not(.logo) .modus-wc-btn.modus-wc-btn-borderless.modus-wc-btn-primary {
  background: var(--modus-wc-color-base-100);
  border: 0;
  box-shadow: none;
  color: var(--modus-wc-color-base-content);
}
modus-wc-navbar .modus-wc-navbar .modus-wc-btn.modus-wc-btn-borderless.modus-wc-btn-primary.logo {
  background: transparent;
}
modus-wc-navbar .modus-wc-navbar [slot=end] .user, modus-wc-navbar .modus-wc-navbar [slot=end] .apps, modus-wc-navbar .modus-wc-navbar [slot=end] .notifications, modus-wc-navbar .modus-wc-navbar [slot=end] > modus-wc-menu, modus-wc-navbar .modus-wc-navbar [slot=start] .main-menu {
  position: absolute;
  top: 45px;
  z-index: 99;
}
modus-wc-navbar .modus-wc-navbar [slot=end] .hidden.user, modus-wc-navbar .modus-wc-navbar [slot=end] .hidden.apps, modus-wc-navbar .modus-wc-navbar [slot=end] .hidden.notifications, modus-wc-navbar .modus-wc-navbar [slot=end] > modus-wc-menu.hidden, modus-wc-navbar .modus-wc-navbar [slot=start] .hidden.main-menu {
  display: none;
}
modus-wc-navbar .modus-wc-navbar [slot=end] .visible.user, modus-wc-navbar .modus-wc-navbar [slot=end] .visible.apps, modus-wc-navbar .modus-wc-navbar [slot=end] .visible.notifications, modus-wc-navbar .modus-wc-navbar [slot=end] > modus-wc-menu.visible, modus-wc-navbar .modus-wc-navbar [slot=start] .visible.main-menu {
  display: block;
}
modus-wc-navbar .modus-wc-navbar [slot=end], modus-wc-navbar .modus-wc-navbar [slot=center], modus-wc-navbar .modus-wc-navbar [slot=start] {
  align-items: center;
  display: flex;
  position: relative;
}
modus-wc-navbar .modus-wc-navbar [slot=start] modus-wc-button {
  padding-inline-end: var(--modus-wc-spacing-sm);
  padding-inline-start: var(--modus-wc-spacing-xs);
}
modus-wc-navbar .modus-wc-navbar [slot=start] .main-menu {
  height: calc(100dvh - 56px);
  left: calc(-1 * var(--modus-wc-spacing-md));
  min-width: 256px;
}
modus-wc-navbar .modus-wc-navbar [slot=start] .logo.modus-wc-btn.modus-wc-btn-borderless.modus-wc-btn-primary {
  padding: 0;
}
modus-wc-navbar .modus-wc-navbar [slot=start] .logo.modus-wc-btn.modus-wc-btn-borderless.modus-wc-btn-primary .modus-wc-logo svg {
  height: 32px;
  max-width: 260px;
}
modus-wc-navbar .modus-wc-navbar [slot=end] modus-wc-button,
modus-wc-navbar .modus-wc-navbar [slot=end] modus-wc-text-input {
  padding-inline-start: var(--modus-wc-spacing-sm);
}
modus-wc-navbar .modus-wc-navbar [slot=end] > modus-wc-menu {
  right: var(--modus-wc-spacing-2xl);
  z-index: 99;
}
modus-wc-navbar .modus-wc-navbar [slot=end] .notifications {
  right: 100px;
}
modus-wc-navbar .modus-wc-navbar [slot=end] .apps {
  right: var(--modus-wc-spacing-2xl);
}
modus-wc-navbar .modus-wc-navbar [slot=end] .user {
  right: 0;
}
modus-wc-navbar .modus-wc-navbar [slot=end] .user modus-wc-card article.modus-wc-card {
  align-items: center;
  padding: var(--modus-wc-spacing-xl);
  width: max-content;
}
modus-wc-navbar .modus-wc-navbar [slot=end] .user modus-wc-card article.modus-wc-card .initials {
  background-color: var(--modus-wc-color-black);
  border-radius: 50%;
  color: var(--modus-wc-color-white);
  font-weight: var(--modus-wc-font-weight-semibold);
  padding: var(--modus-wc-spacing-sm);
}
modus-wc-navbar .modus-wc-navbar [slot=end] .user modus-wc-card article.modus-wc-card .modus-wc-card-body {
  align-items: center;
}
modus-wc-navbar .modus-wc-navbar [slot=end] .user modus-wc-card article.modus-wc-card modus-wc-button {
  padding: 0;
}
modus-wc-navbar .modus-wc-navbar [slot=end] .user modus-wc-card article.modus-wc-card .sign-out.modus-wc-btn.modus-wc-btn-borderless.modus-wc-btn-primary {
  color: var(--modus-wc-color-primary);
}
modus-wc-navbar .modus-wc-navbar [slot=end] .user-button.modus-wc-btn.modus-wc-btn-borderless.modus-wc-btn-primary {
  background-color: var(--modus-wc-color-black);
  color: var(--modus-wc-color-white);
}

[data-theme=modus-modern-light] modus-wc-navbar .modus-wc-navbar {
  background-size: cover;
}

[data-theme=modus-modern-dark] modus-wc-navbar .modus-wc-navbar {
  background-size: cover;
}

[data-theme=modus-classic-light] modus-wc-navbar .modus-wc-navbar svg,
[data-theme=modus-classic-dark] modus-wc-navbar .modus-wc-navbar svg {
  height: 32px;
}
[data-theme=modus-classic-light] modus-wc-navbar .modus-wc-navbar modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-sm,
[data-theme=modus-classic-dark] modus-wc-navbar .modus-wc-navbar modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-sm {
  font-size: var(--modus-wc-font-size-md);
  height: var(--modus-wc-input-height-md);
  line-height: var(--modus-wc-line-height-md);
  padding: var(--modus-wc-spacing-sm);
}

[data-theme=modus-classic-dark] modus-wc-navbar .modus-wc-navbar {
  background-color: var(--modus-wc-color-gray-10);
}
[data-theme=modus-classic-dark] modus-wc-navbar .modus-wc-navbar:not(.logo) .modus-wc-btn.modus-wc-btn-borderless.modus-wc-btn-primary {
  background: transparent;
  color: var(--modus-wc-color-white);
}
[data-theme=modus-classic-dark] modus-wc-navbar .modus-wc-navbar .user modus-wc-card article.modus-wc-card .sign-out.modus-wc-btn.modus-wc-btn-borderless.modus-wc-btn-primary {
  color: var(--modus-wc-color-white);
}

[data-theme=connect-light] modus-wc-navbar .modus-wc-navbar,
[data-theme=connect-dark] modus-wc-navbar .modus-wc-navbar {
  border-bottom: var(--modus-wc-border-width-xs) solid var(--modus-wc-color-base-200);
}
[data-theme=connect-light] modus-wc-navbar .modus-wc-navbar :not(.logo) .modus-wc-btn.modus-wc-btn-borderless.modus-wc-btn-primary,
[data-theme=connect-dark] modus-wc-navbar .modus-wc-navbar :not(.logo) .modus-wc-btn.modus-wc-btn-borderless.modus-wc-btn-primary {
  background: transparent;
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-number-input .modus-wc-input--error {
  border-color: var(--modus-wc-color-error) !important;
}
modus-wc-number-input .modus-wc-input--info {
  border-color: var(--modus-wc-color-info) !important;
}
modus-wc-number-input .modus-wc-input--success {
  border-color: var(--modus-wc-color-success) !important;
}
modus-wc-number-input .modus-wc-input--warning {
  border-color: var(--modus-wc-color-warning) !important;
}
modus-wc-number-input .modus-wc-input-xs {
  height: var(--modus-wc-size-xs);
  min-height: var(--modus-wc-size-xs);
}
modus-wc-number-input .modus-wc-input-sm {
  height: var(--modus-wc-size-sm);
  min-height: var(--modus-wc-size-sm);
}
modus-wc-number-input .modus-wc-input-md {
  height: var(--modus-wc-size-md);
  min-height: var(--modus-wc-size-md);
}
modus-wc-number-input .modus-wc-input-lg {
  height: var(--modus-wc-size-lg);
  min-height: var(--modus-wc-size-lg);
}
modus-wc-number-input .modus-wc-input-xl {
  height: var(--modus-wc-size-xl);
  min-height: var(--modus-wc-size-xl);
}
modus-wc-number-input .modus-wc-input:disabled, modus-wc-number-input .modus-wc-input:has(> :is(input, select, textarea)[disabled]), modus-wc-number-input .modus-wc-input.modus-wc-input-disabled, modus-wc-number-input .modus-wc-input:has(.modus-wc-autocomplete-multi-select--disabled) {
  background-color: var(--modus-wc-color-base-200);
  border: none;
  color: var(--modus-wc-color-base-inverted);
}

modus-wc-number-input[disabled], modus-wc-number-input:has(input[disabled], textarea[disabled], select[disabled]) {
  opacity: var(--modus-wc-opacity-overlay);
}
modus-wc-number-input[disabled] input:disabled,
modus-wc-number-input[disabled] textarea:disabled,
modus-wc-number-input[disabled] select:disabled, modus-wc-number-input:has(input[disabled], textarea[disabled], select[disabled]) input:disabled,
modus-wc-number-input:has(input[disabled], textarea[disabled], select[disabled]) textarea:disabled,
modus-wc-number-input:has(input[disabled], textarea[disabled], select[disabled]) select:disabled {
  opacity: 1;
}
modus-wc-number-input[disabled] modus-wc-text-input:has(input[disabled]),
modus-wc-number-input[disabled] modus-wc-textarea:has(textarea[disabled]),
modus-wc-number-input[disabled] modus-wc-select:has(select[disabled]), modus-wc-number-input:has(input[disabled], textarea[disabled], select[disabled]) modus-wc-text-input:has(input[disabled]),
modus-wc-number-input:has(input[disabled], textarea[disabled], select[disabled]) modus-wc-textarea:has(textarea[disabled]),
modus-wc-number-input:has(input[disabled], textarea[disabled], select[disabled]) modus-wc-select:has(select[disabled]) {
  opacity: 1;
}
modus-wc-number-input .modus-wc-input-label {
  padding-bottom: var(--modus-wc-spacing-sm);
}
modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency {
  background-color: var(--modus-wc-color-base-page);
  border: var(--modus-wc-border-width-xs) solid transparent;
  color: var(--modus-wc-color-base-content);
  white-space: nowrap;
}
modus-wc-number-input .modus-wc-number-input,
modus-wc-number-input modus-wc-select {
  background-color: var(--modus-wc-color-base-page);
}

[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency {
  background-color: var(--modus-wc-color-base-page);
  border: var(--modus-wc-border-width-xs) solid transparent;
  color: var(--modus-wc-color-base-content);
  white-space: nowrap;
}
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-sm,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-sm {
  padding: 0 var(--modus-wc-spacing-xs);
}
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-md,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-md {
  padding: 0 var(--modus-wc-spacing-sm);
}
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-lg,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-lg {
  padding: 0 var(--modus-wc-spacing-md);
}
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input.modus-wc-input-sm,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input.modus-wc-input-sm {
  padding: var(--modus-wc-spacing-sm) var(--modus-wc-spacing-xs);
  padding-inline-end: 0;
}
@supports (-moz-appearance: none) {
  [data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input.modus-wc-input-sm,
  [data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input.modus-wc-input-sm {
    padding-inline-end: unset;
  }
}
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input.modus-wc-input-md,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input.modus-wc-input-md {
  padding: var(--modus-wc-spacing-sm);
  padding-inline-end: var(--modus-wc-spacing-lg);
}
@supports (-moz-appearance: none) {
  [data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input.modus-wc-input-md,
  [data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input.modus-wc-input-md {
    padding-inline-end: unset;
  }
}
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input.modus-wc-input-lg,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input.modus-wc-input-lg {
  padding: var(--modus-wc-spacing-md) var(--modus-wc-spacing-sm);
  padding-inline-end: var(--modus-wc-spacing-xl);
}
@supports (-moz-appearance: none) {
  [data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input.modus-wc-input-lg,
  [data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input.modus-wc-input-lg {
    padding-inline-end: unset;
  }
}
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input:focus,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input:focus {
  border-color: var(--modus-wc-color-highlight-blue);
  border-width: var(--modus-wc-border-width-sm);
  box-shadow: none;
  outline: none;
}
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input.modus-wc-number-input--readonly,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input.modus-wc-number-input--readonly {
  background-color: var(--modus-wc-color-base-100);
}
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input::-webkit-inner-spin-button, [data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input::-webkit-outer-spin-button,
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency::-webkit-inner-spin-button,
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency::-webkit-outer-spin-button,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input::-webkit-inner-spin-button,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input::-webkit-outer-spin-button,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency::-webkit-inner-spin-button,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency::-webkit-outer-spin-button {
  margin-bottom: auto;
  margin-top: auto;
}
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input-sm,
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-sm,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input-sm,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-sm {
  font-size: var(--modus-wc-font-size-sm);
  height: var(--modus-wc-input-height-sm);
  line-height: var(--modus-wc-line-height-sm);
}
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input-sm::-webkit-inner-spin-button, [data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input-sm::-webkit-outer-spin-button,
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-sm::-webkit-inner-spin-button,
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-sm::-webkit-outer-spin-button,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input-sm::-webkit-inner-spin-button,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input-sm::-webkit-outer-spin-button,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-sm::-webkit-inner-spin-button,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-sm::-webkit-outer-spin-button {
  font-size: var(--modus-wc-font-size-sm);
  height: var(--modus-wc-input-height-sm);
}
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input-md,
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-md,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input-md,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-md {
  font-size: var(--modus-wc-font-size-md);
  height: var(--modus-wc-input-height-md);
  line-height: var(--modus-wc-line-height-md);
}
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input-md::-webkit-inner-spin-button, [data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input-md::-webkit-outer-spin-button,
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-md::-webkit-inner-spin-button,
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-md::-webkit-outer-spin-button,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input-md::-webkit-inner-spin-button,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input-md::-webkit-outer-spin-button,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-md::-webkit-inner-spin-button,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-md::-webkit-outer-spin-button {
  font-size: var(--modus-wc-font-size-md);
  height: var(--modus-wc-input-height-md);
}
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input-lg,
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-lg,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input-lg,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-lg {
  font-size: var(--modus-wc-font-size-lg);
  height: var(--modus-wc-input-height-lg);
  line-height: var(--modus-wc-line-height-xl);
}
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input-lg::-webkit-inner-spin-button, [data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input-lg::-webkit-outer-spin-button,
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-lg::-webkit-inner-spin-button,
[data-theme=modus-classic-light] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-lg::-webkit-outer-spin-button,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input-lg::-webkit-inner-spin-button,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-number-input.modus-wc-input-lg::-webkit-outer-spin-button,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-lg::-webkit-inner-spin-button,
[data-theme=modus-classic-dark] modus-wc-number-input .modus-wc-number-input-container .modus-wc-input-currency.modus-wc-input-lg::-webkit-outer-spin-button {
  font-size: var(--modus-wc-font-size-lg);
  height: 3rem;
}

[data-theme=connect-light] modus-wc-number-input .modus-wc-number-input,
[data-theme=connect-dark] modus-wc-number-input .modus-wc-number-input {
  border-bottom-width: var(--input-bottom-border-width);
  outline-width: 0 !important;
}
[data-theme=connect-light] modus-wc-number-input .modus-wc-number-input:not(.modus-wc-select, .modus-wc-number-input),
[data-theme=connect-dark] modus-wc-number-input .modus-wc-number-input:not(.modus-wc-select, .modus-wc-number-input) {
  padding: 0 var(--modus-wc-spacing-sm);
}
[data-theme=connect-light] modus-wc-number-input .modus-wc-number-input:focus,
[data-theme=connect-dark] modus-wc-number-input .modus-wc-number-input:focus {
  border-bottom-color: var(--modus-wc-color-primary);
  outline: none;
}
[data-theme=connect-light] modus-wc-number-input .modus-wc-number-input:focus-within,
[data-theme=connect-dark] modus-wc-number-input .modus-wc-number-input:focus-within {
  border-bottom-color: var(--modus-wc-color-primary);
  outline: none;
}
[data-theme=connect-light] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--error, .modus-wc-select--error),
[data-theme=connect-dark] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--error, .modus-wc-select--error) {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-error) !important;
}
[data-theme=connect-light] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--error, .modus-wc-select--error):focus, [data-theme=connect-light] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--error, .modus-wc-select--error):focus-within,
[data-theme=connect-dark] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--error, .modus-wc-select--error):focus,
[data-theme=connect-dark] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--error, .modus-wc-select--error):focus-within {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-error) !important;
  box-shadow: none;
  outline: none;
}
[data-theme=connect-light] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--info, .modus-wc-select--info),
[data-theme=connect-dark] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--info, .modus-wc-select--info) {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-info) !important;
}
[data-theme=connect-light] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--info, .modus-wc-select--info):focus, [data-theme=connect-light] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--info, .modus-wc-select--info):focus-within,
[data-theme=connect-dark] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--info, .modus-wc-select--info):focus,
[data-theme=connect-dark] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--info, .modus-wc-select--info):focus-within {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-info) !important;
  box-shadow: none;
  outline: none;
}
[data-theme=connect-light] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--success, .modus-wc-select--success),
[data-theme=connect-dark] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--success, .modus-wc-select--success) {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-success) !important;
}
[data-theme=connect-light] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--success, .modus-wc-select--success):focus, [data-theme=connect-light] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--success, .modus-wc-select--success):focus-within,
[data-theme=connect-dark] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--success, .modus-wc-select--success):focus,
[data-theme=connect-dark] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--success, .modus-wc-select--success):focus-within {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-success) !important;
  box-shadow: none;
  outline: none;
}
[data-theme=connect-light] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--warning, .modus-wc-select--warning),
[data-theme=connect-dark] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--warning, .modus-wc-select--warning) {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-warning) !important;
}
[data-theme=connect-light] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--warning, .modus-wc-select--warning):focus, [data-theme=connect-light] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--warning, .modus-wc-select--warning):focus-within,
[data-theme=connect-dark] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--warning, .modus-wc-select--warning):focus,
[data-theme=connect-dark] modus-wc-number-input .modus-wc-number-input:is(.modus-wc-input--warning, .modus-wc-select--warning):focus-within {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-warning) !important;
  box-shadow: none;
  outline: none;
}

[data-theme^=modus-modern] modus-wc-number-input .modus-wc-number-input:focus-visible {
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: 2px;
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-pagination .modus-wc-pagination {
  align-items: center;
  background-color: var(--modus-wc-color-base-100);
  color: var(--modus-wc-color-base-content);
  display: inline-flex;
  flex-direction: row;
  flex-wrap: nowrap;
  width: max-content;
}
modus-wc-pagination .modus-wc-pagination > modus-wc-button {
  display: inline-flex;
  flex: 0 0 auto;
  padding: 0;
  width: auto;
}
modus-wc-pagination .modus-wc-pagination > modus-wc-button:focus-within {
  position: relative;
  z-index: 1;
}
modus-wc-pagination .modus-wc-pagination .modus-wc-pagination-page-label {
  display: block;
  font-weight: var(--modus-wc-font-weight-semibold);
  white-space: nowrap;
  width: max-content;
}

modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn {
  background-color: var(--modus-wc-color-base-100);
  border: none;
  border-radius: inherit;
  box-shadow: 0 1px 1px color-mix(in sRGB, var(--modus-wc-color-black) 5%, transparent);
  color: var(--modus-wc-color-base-content);
  display: inline-flex;
  flex-wrap: nowrap;
  transition-property: color, background-color, opacity, box-shadow, transform;
}
modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-btn-xs .modus-wc-pagination-icon {
  font-size: var(--modus-wc-font-size-md);
  height: var(--modus-wc-font-size-md);
  line-height: 1;
  width: var(--modus-wc-font-size-md);
}
modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-btn-xs .modus-wc-pagination-icon i {
  font-size: var(--modus-wc-font-size-md);
  height: var(--modus-wc-font-size-md);
  line-height: 1;
  width: var(--modus-wc-font-size-md);
}
modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-btn-xs.modus-wc-pagination-page-btn {
  font-size: var(--modus-wc-font-size-sm);
  padding-inline: calc(var(--modus-wc-spacing-sm) + 2px);
}
modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-btn-sm .modus-wc-pagination-icon {
  font-size: var(--modus-wc-font-size-xl);
  height: var(--modus-wc-font-size-xl);
  line-height: 1;
  width: var(--modus-wc-font-size-xl);
}
modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-btn-sm .modus-wc-pagination-icon i {
  font-size: var(--modus-wc-font-size-xl);
  height: var(--modus-wc-font-size-xl);
  line-height: 1;
  width: var(--modus-wc-font-size-xl);
}
modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-btn-sm.modus-wc-pagination-page-btn {
  font-size: var(--modus-wc-font-size-md);
  padding-inline: calc(var(--modus-wc-spacing-md) + 2px);
}
modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-btn-md .modus-wc-pagination-icon {
  font-size: var(--modus-wc-font-size-3xl);
  height: var(--modus-wc-font-size-3xl);
  line-height: 1;
  width: var(--modus-wc-font-size-3xl);
}
modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-btn-md .modus-wc-pagination-icon i {
  font-size: var(--modus-wc-font-size-3xl);
  height: var(--modus-wc-font-size-3xl);
  line-height: 1;
  width: var(--modus-wc-font-size-3xl);
}
modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-btn-md.modus-wc-pagination-page-btn {
  font-size: var(--modus-wc-font-size-lg);
  padding-inline: calc(var(--modus-wc-spacing-lg) + 2px);
}
modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-btn-lg .modus-wc-pagination-icon {
  font-size: var(--modus-wc-font-size-4xl);
  height: var(--modus-wc-font-size-4xl);
  line-height: 1;
  width: var(--modus-wc-font-size-4xl);
}
modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-btn-lg .modus-wc-pagination-icon i {
  font-size: var(--modus-wc-font-size-4xl);
  height: var(--modus-wc-font-size-4xl);
  line-height: 1;
  width: var(--modus-wc-font-size-4xl);
}
modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-btn-lg.modus-wc-pagination-page-btn {
  font-size: var(--modus-wc-font-size-xl);
  padding-inline: var(--modus-wc-spacing-xl);
}
modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-btn-xl .modus-wc-pagination-icon {
  font-size: var(--modus-wc-size-sm);
  height: var(--modus-wc-size-sm);
  line-height: 1;
  width: var(--modus-wc-size-sm);
}
modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-btn-xl .modus-wc-pagination-icon i {
  font-size: var(--modus-wc-size-sm);
  height: var(--modus-wc-size-sm);
  line-height: 1;
  width: var(--modus-wc-size-sm);
}
modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-btn-xl.modus-wc-pagination-page-btn {
  font-size: var(--modus-wc-font-size-2xl);
  padding-inline: var(--modus-wc-spacing-2xl);
}
modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn:not(:disabled):not(.modus-wc-btn-disabled).modus-wc-btn-active {
  background-color: var(--modus-wc-color-primary-pale);
  box-shadow: 0 1px 2px color-mix(in sRGB, var(--modus-wc-color-black) 5%, transparent);
}
modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn:not(:disabled):not(.modus-wc-btn-disabled):hover:not(.modus-wc-btn-active), modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn:not(:disabled):not(.modus-wc-btn-disabled):active:not(.modus-wc-btn-active) {
  background-color: var(--modus-wc-color-base-200);
}
modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn:disabled, modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-btn-disabled {
  opacity: 1;
}
modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn:disabled > :not(.modus-wc-pagination-icon), modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-btn-disabled > :not(.modus-wc-pagination-icon) {
  opacity: 0.4;
}
modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn:disabled .modus-wc-pagination-icon, modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-btn-disabled .modus-wc-pagination-icon {
  opacity: 1;
}
modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn:disabled .modus-wc-pagination-icon i, modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-btn-disabled .modus-wc-pagination-icon i {
  background-color: currentColor;
  color: color-mix(in sRGB, currentColor 40%, transparent);
  opacity: 1;
}

[data-theme$=-light] modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn:is(:disabled,
.modus-wc-btn-disabled) .modus-wc-pagination-icon i {
  color: color-mix(in sRGB, currentColor 30%, transparent);
}

[data-theme^=modus-classic] modus-wc-pagination .modus-wc-pagination {
  background-color: transparent;
}

[data-theme^=modus-classic] modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn {
  background-color: transparent;
  border-radius: var(--modus-wc-border-radius-md) !important;
}
[data-theme^=modus-classic] modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn, [data-theme^=modus-classic] modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-btn-active:not(:disabled):not(.modus-wc-btn-disabled) {
  box-shadow: none;
}

[data-theme=modus-classic-light] modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn:focus-visible {
  box-shadow: none;
  outline: var(--modus-wc-border-width-sm) solid var(--modus-wc-color-black);
  outline-offset: 0;
}

[data-theme=modus-classic-dark] modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn:focus-visible {
  box-shadow: none;
  outline: var(--modus-wc-border-width-sm) solid var(--modus-wc-color-white);
  outline-offset: 0;
}

[data-theme^=connect] modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn:focus-visible {
  box-shadow: none;
  outline: var(--modus-wc-border-width-sm) solid var(--modus-wc-color-primary);
  outline-offset: 0;
}

[data-theme=modus-classic-light] modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn {
  color: var(--modus-wc-color-trimble-gray);
}
[data-theme=modus-classic-light] modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn:not(:disabled):not(.modus-wc-btn-disabled).modus-wc-btn-active {
  background-color: var(--modus-wc-color-blue-pale);
  color: var(--modus-wc-color-blue-light);
}
[data-theme=modus-classic-light] modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn:not(:disabled):not(.modus-wc-btn-disabled):hover:not(.modus-wc-btn-active), [data-theme=modus-classic-light] modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn:not(:disabled):not(.modus-wc-btn-disabled):active:not(.modus-wc-btn-active) {
  background-color: var(--modus-wc-color-gray-0);
}

[data-theme=modus-classic-dark] modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn {
  color: var(--modus-wc-color-gray-2);
}
[data-theme=modus-classic-dark] modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn:not(:disabled):not(.modus-wc-btn-disabled).modus-wc-btn-active {
  background-color: var(--modus-wc-color-highlight-blue);
  color: var(--modus-wc-color-trimble-gray);
}
[data-theme=modus-classic-dark] modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn:not(:disabled):not(.modus-wc-btn-disabled):hover:not(.modus-wc-btn-active), [data-theme=modus-classic-dark] modus-wc-pagination .modus-wc-pagination.modus-wc-join modus-wc-button .modus-wc-btn.modus-wc-pagination-btn.modus-wc-pagination-btn.modus-wc-pagination-btn:not(:disabled):not(.modus-wc-btn-disabled):active:not(.modus-wc-btn-active) {
  background-color: var(--modus-wc-color-gray-8);
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
.modus-wc-panel {
  background-color: var(--modus-wc-color-base-page);
  border: 1px solid var(--modus-wc-color-base-200);
  border-radius: var(--radius-box);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.modus-wc-panel-floating {
  box-shadow: rgba(36, 35, 45, 0.3) 1px 0 4px;
}

.modus-wc-panel-header,
.modus-wc-panel-body,
.modus-wc-panel-footer {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.modus-wc-panel-header {
  flex-shrink: 0;
}

.modus-wc-panel-header:empty {
  display: none;
}

.modus-wc-panel-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
}

.modus-wc-panel-footer {
  flex-shrink: 0;
}

.modus-wc-panel-footer:empty {
  display: none;
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-profile-menu {
  background-color: var(--modus-wc-color-base-page);
  border-radius: var(--modus-wc-border-radius-box);
}
modus-wc-profile-menu .modus-wc-panel {
  background-color: var(--modus-wc-color-base-page);
  border: 1px solid var(--modus-wc-color-base-200);
  border-radius: var(--radius-box);
  box-shadow: 0 4px 6px -4px var(--modus-wc-color-base-200), 0 10px 15px -3px var(--modus-wc-color-base-200);
  display: block;
  height: auto;
  padding: 0 var(--modus-wc-spacing-sm);
}
modus-wc-profile-menu .profile-menu-header {
  align-items: center;
  align-self: center;
  border-bottom: 1px solid var(--modus-wc-color-base-200);
  display: flex;
  flex-direction: column;
  margin-inline: auto;
  padding: var(--modus-wc-spacing-lg);
  width: 244px;
}
modus-wc-profile-menu .profile-menu-header .header-content {
  align-items: center;
  align-self: stretch;
  display: flex;
  flex-direction: column;
  gap: var(--modus-wc-spacing-md);
}
modus-wc-profile-menu .profile-menu-header .header-content .text-container {
  align-self: stretch;
  display: flex;
  flex-direction: column;
  gap: var(--modus-wc-spacing-2xs);
  justify-content: center;
  text-align: center;
}
modus-wc-profile-menu .profile-menu-header .header-content .text-container .header-text,
modus-wc-profile-menu .profile-menu-header .header-content .text-container .user-name-text,
modus-wc-profile-menu .profile-menu-header .header-content .text-container .email-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
modus-wc-profile-menu .profile-menu-header .header-content .text-container .header-text {
  color: var(--modus-wc-color-base-content);
  line-height: 16px;
  opacity: var(--modus-wc-opacity-overlay);
}
modus-wc-profile-menu .profile-menu-header .header-content .text-container .user-name-text {
  color: var(--modus-wc-color-base-content);
  line-height: 24px;
}
modus-wc-profile-menu .profile-menu-header .header-content .text-container .email-text {
  color: var(--modus-wc-color-base-content);
  line-height: 16px;
  opacity: var(--modus-wc-opacity-overlay);
}
modus-wc-profile-menu .profile-menu-header .header-content .manage-link {
  color: var(--modus-wc-color-primary);
  line-height: 20px;
  text-decoration: underline;
}
modus-wc-profile-menu .profile-menu-footer {
  align-items: center;
  border-top: 1px solid var(--modus-wc-color-base-200);
  display: flex;
  flex-direction: column;
  gap: var(--modus-wc-spacing-2xs);
  padding: var(--modus-wc-spacing-sm) var(--modus-wc-spacing-lg);
}
modus-wc-profile-menu .profile-menu-footer .footer-text {
  color: var(--modus-wc-color-accent);
  line-height: var(--modus-wc-font-size-2xl);
}
modus-wc-profile-menu .submenu-section .submenu-title-container {
  align-items: flex-end;
  border-bottom: 1px solid var(--modus-wc-color-base-200);
  display: flex;
  height: var(--modus-wc-line-height-h0);
  padding: var(--modus-wc-spacing-sm) var(--modus-wc-spacing-lg);
}
modus-wc-profile-menu .submenu-section .submenu-title {
  color: var(--modus-wc-color-base-content-low-contrast);
  line-height: var(--modus-wc-font-size-2xl);
}
modus-wc-profile-menu [slot=body] modus-wc-menu .modus-wc-menu-item {
  color: var(--modus-wc-color-base-content);
  padding: var(--modus-wc-spacing-2xs) var(--modus-wc-spacing-xs);
}
modus-wc-profile-menu [slot=body] modus-wc-menu .modus-wc-menu-item .modus-wc-menu-item-labels {
  color: var(--modus-wc-color-base-content);
}
modus-wc-profile-menu [slot=body] modus-wc-menu li.modus-wc-menu-item-active {
  background-color: transparent;
  color: inherit;
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-progress.modus-wc-progress-container .modus-wc-radial-progress-label {
  font-size: var(--modus-wc-font-size-md);
  margin: 0 var(--modus-wc-spacing-lg);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
modus-wc-progress.modus-wc-progress-container .modus-wc-progress {
  color: var(--modus-wc-color-primary);
}
modus-wc-progress.modus-wc-progress-container .modus-wc-radial-progress {
  color: var(--modus-wc-color-trimble-blue);
}
modus-wc-progress.modus-wc-progress-container .modus-wc-radial-progress.modus-wc-radial-progress--indeterminate {
  /* stylelint-disable-next-line custom-property-pattern */
  --value: var(--_value) !important;
  animation-duration: 5s;
  animation-iteration-count: infinite;
  animation-name: grow;
  animation-timing-function: ease-in-out;
}

[data-theme=modus-classic-light] modus-wc-progress .modus-wc-progress,
[data-theme=modus-classic-dark] modus-wc-progress .modus-wc-progress {
  appearance: none;
  background-color: transparent;
  border: 1px solid var(--modus-wc-color-gray-6);
  border-radius: var(--modus-wc-border-radius-sm);
  height: var(--modus-wc-line-height-sm);
  overflow: hidden;
  /* Override default progress element styling */
  width: 100%;
}
[data-theme=modus-classic-light] modus-wc-progress .modus-wc-progress::-webkit-progress-value,
[data-theme=modus-classic-dark] modus-wc-progress .modus-wc-progress::-webkit-progress-value {
  border-radius: var(--modus-wc-border-radius-sm);
}
[data-theme=modus-classic-light] modus-wc-progress .modus-wc-progress::-moz-progress-bar,
[data-theme=modus-classic-dark] modus-wc-progress .modus-wc-progress::-moz-progress-bar {
  border-radius: var(--modus-wc-border-radius-sm);
}
[data-theme=modus-classic-light] modus-wc-progress .modus-wc-progress .modus-wc-progress-label,
[data-theme=modus-classic-dark] modus-wc-progress .modus-wc-progress .modus-wc-progress-label {
  color: var(--modus-wc-color-white);
}

[data-theme=modus-classic-light] modus-wc-progress .modus-wc-progress::-webkit-progress-value {
  background-color: var(--modus-wc-color-trimble-blue);
}
[data-theme=modus-classic-light] modus-wc-progress .modus-wc-progress::-moz-progress-bar {
  background-color: var(--modus-wc-color-trimble-blue);
}
[data-theme=modus-classic-light] modus-wc-progress .modus-wc-progress:indeterminate {
  background-color: transparent;
  --progress-color: var(--modus-wc-color-trimble-blue);
}

[data-theme=modus-classic-dark] modus-wc-progress .modus-wc-progress::-webkit-progress-value {
  background-color: var(--modus-wc-color-highlight-blue);
}
[data-theme=modus-classic-dark] modus-wc-progress .modus-wc-progress::-moz-progress-bar {
  background-color: var(--modus-wc-color-highlight-blue);
}
[data-theme=modus-classic-dark] modus-wc-progress .modus-wc-progress:indeterminate {
  background-color: transparent;
  --progress-color: var(--modus-wc-color-highlight-blue);
}

.modus-wc-radial-progress.modus-wc-radial-progress--indeterminate {
  /* stylelint-disable-next-line custom-property-pattern */
  --value: var(--_value) !important;
  animation-duration: 5s;
  animation-iteration-count: infinite;
  animation-name: grow;
  animation-timing-function: ease-in-out;
}

[data-theme=modus-classic-light] .modus-wc-radial-progress {
  color: var(--modus-wc-color-primary);
}

[data-theme=modus-classic-dark] .modus-wc-radial-progress {
  color: var(--modus-wc-color-highlight-blue);
}

/* stylelint-disable-next-line custom-property-pattern */
@property --_value {
  inherits: true;
  initial-value: 0;
  syntax: "<number>";
}
@keyframes grow {
  0% {
    /* stylelint-disable-next-line custom-property-pattern */
    --_value: 0;
  }
  50% {
    /* stylelint-disable-next-line custom-property-pattern */
    --_value: 100;
  }
  100% {
    /* stylelint-disable-next-line custom-property-pattern */
    --_value: 0;
  }
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-radio .modus-wc-radio.modus-wc-radio-xs ~ modus-wc-input-label .modus-wc-input-label {
  font-size: var(--modus-wc-font-size-sm);
  line-height: var(--modus-wc-font-size-2xl);
}
modus-wc-radio .modus-wc-radio.modus-wc-radio-sm ~ modus-wc-input-label .modus-wc-input-label {
  font-size: var(--modus-wc-font-size-md);
  line-height: var(--modus-wc-line-height-md);
}
modus-wc-radio .modus-wc-radio.modus-wc-radio-md ~ modus-wc-input-label .modus-wc-input-label {
  font-size: var(--modus-wc-font-size-lg);
  line-height: var(--modus-wc-line-height-md);
}
modus-wc-radio .modus-wc-radio.modus-wc-radio-lg ~ modus-wc-input-label .modus-wc-input-label {
  font-size: var(--modus-wc-font-size-xl);
  line-height: var(--modus-wc-line-height-lg);
}

modus-wc-radio.modus-wc-radio-host {
  align-items: center;
  display: flex;
}
modus-wc-radio.modus-wc-radio-host .modus-wc-input-label {
  font-weight: var(--modus-wc-font-weight-normal);
  padding-inline-start: var(--modus-wc-spacing-md);
}
modus-wc-radio.modus-wc-radio-host [type=radio].modus-wc-radio:checked {
  --input-color: var(--modus-wc-color-primary);
}
modus-wc-radio.modus-wc-radio-host [type=radio].modus-wc-radio:disabled:not(:checked) {
  background-color: var(--modus-wc-color-base-300);
  opacity: 0.5;
}
modus-wc-radio.modus-wc-radio-host [type=radio].modus-wc-radio:focus {
  outline-color: var(--modus-wc-color-primary);
}
modus-wc-radio.modus-wc-radio-host [type=radio].modus-wc-radio:hover {
  --input-color: var(--modus-wc-color-primary);
}

[data-theme=modus-classic-light] modus-wc-radio .modus-wc-radio,
[data-theme=modus-classic-dark] modus-wc-radio .modus-wc-radio {
  --input-color: var(--modus-wc-color-gray-4);
  border-width: var(--modus-wc-border-width-sm);
}
[data-theme=modus-classic-light] modus-wc-radio .modus-wc-radio.modus-wc-radio-xs,
[data-theme=modus-classic-dark] modus-wc-radio .modus-wc-radio.modus-wc-radio-xs {
  height: 0.875rem;
  width: 0.875rem;
}
[data-theme=modus-classic-light] modus-wc-radio .modus-wc-radio.modus-wc-radio-sm,
[data-theme=modus-classic-dark] modus-wc-radio .modus-wc-radio.modus-wc-radio-sm {
  height: 1rem;
  width: 1rem;
}
[data-theme=modus-classic-light] modus-wc-radio .modus-wc-radio.modus-wc-radio-md,
[data-theme=modus-classic-dark] modus-wc-radio .modus-wc-radio.modus-wc-radio-md {
  height: 1.125rem;
  width: 1.125rem;
}
[data-theme=modus-classic-light] modus-wc-radio .modus-wc-radio.modus-wc-radio-lg,
[data-theme=modus-classic-dark] modus-wc-radio .modus-wc-radio.modus-wc-radio-lg {
  height: 1.25rem;
  width: 1.25rem;
}

[data-theme=modus-classic-light] modus-wc-radio .modus-wc-radio:checked {
  --input-color: var(--modus-wc-color-trimble-blue);
}
[data-theme=modus-classic-light] modus-wc-radio .modus-wc-radio:focus {
  outline-color: var(--modus-wc-color-trimble-blue);
}
[data-theme=modus-classic-light] modus-wc-radio .modus-wc-radio:hover {
  --input-color: var(--modus-wc-color-trimble-blue);
}

[data-theme=modus-classic-dark] modus-wc-radio .modus-wc-radio:checked {
  --input-color: var(--modus-wc-color-highlight-blue);
}
[data-theme=modus-classic-dark] modus-wc-radio .modus-wc-radio:focus {
  outline-color: var(--modus-wc-color-highlight-blue);
}
[data-theme=modus-classic-dark] modus-wc-radio .modus-wc-radio:hover {
  --input-color: var(--modus-wc-color-trimble-blue);
}

[data-theme=connect-light] modus-wc-radio.modus-wc-radio-host,
[data-theme=connect-dark] modus-wc-radio.modus-wc-radio-host {
  --connect-radio-hover-halo: #cfe1ee;
  --connect-radio-size: 1.25rem;
  position: relative;
}
[data-theme=connect-light] modus-wc-radio.modus-wc-radio-host:has(.modus-wc-radio-xs),
[data-theme=connect-dark] modus-wc-radio.modus-wc-radio-host:has(.modus-wc-radio-xs) {
  --connect-radio-size: 0.875rem;
}
[data-theme=connect-light] modus-wc-radio.modus-wc-radio-host:has(.modus-wc-radio-sm),
[data-theme=connect-dark] modus-wc-radio.modus-wc-radio-host:has(.modus-wc-radio-sm) {
  --connect-radio-size: 1rem;
}
[data-theme=connect-light] modus-wc-radio.modus-wc-radio-host:has(.modus-wc-radio-md),
[data-theme=connect-dark] modus-wc-radio.modus-wc-radio-host:has(.modus-wc-radio-md) {
  --connect-radio-size: 1.25rem;
}
[data-theme=connect-light] modus-wc-radio.modus-wc-radio-host:has(.modus-wc-radio-lg),
[data-theme=connect-dark] modus-wc-radio.modus-wc-radio-host:has(.modus-wc-radio-lg) {
  --connect-radio-size: 1.75rem;
}
[data-theme=connect-light] modus-wc-radio.modus-wc-radio-host::before,
[data-theme=connect-dark] modus-wc-radio.modus-wc-radio-host::before {
  background-color: transparent;
  border-radius: var(--modus-wc-border-radius-rounded);
  content: "";
  height: calc(var(--connect-radio-size) + 2 * var(--modus-wc-spacing-sm));
  inset-inline-start: calc(-1 * var(--modus-wc-spacing-sm));
  pointer-events: none;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: calc(var(--connect-radio-size) + 2 * var(--modus-wc-spacing-sm));
  z-index: 0;
}
[data-theme=connect-light] modus-wc-radio.modus-wc-radio-host:has(.modus-wc-radio:hover:not(:disabled))::before,
[data-theme=connect-dark] modus-wc-radio.modus-wc-radio-host:has(.modus-wc-radio:hover:not(:disabled))::before {
  background-color: var(--connect-radio-hover-halo);
}
[data-theme=connect-light] modus-wc-radio.modus-wc-radio-host [type=radio].modus-wc-radio,
[data-theme=connect-dark] modus-wc-radio.modus-wc-radio-host [type=radio].modus-wc-radio {
  position: relative;
  z-index: 1;
}
[data-theme=connect-light] modus-wc-radio.modus-wc-radio-host [type=radio].modus-wc-radio:checked:hover,
[data-theme=connect-dark] modus-wc-radio.modus-wc-radio-host [type=radio].modus-wc-radio:checked:hover {
  --fallback-b1: var(--connect-radio-hover-halo);
}
[data-theme=connect-light] modus-wc-radio.modus-wc-radio-host [type=radio].modus-wc-radio:focus, [data-theme=connect-light] modus-wc-radio.modus-wc-radio-host [type=radio].modus-wc-radio:focus-visible,
[data-theme=connect-dark] modus-wc-radio.modus-wc-radio-host [type=radio].modus-wc-radio:focus,
[data-theme=connect-dark] modus-wc-radio.modus-wc-radio-host [type=radio].modus-wc-radio:focus-visible {
  outline: none;
}
[data-theme=connect-light] modus-wc-radio.modus-wc-radio-host [type=radio].modus-wc-radio:focus:not(:checked), [data-theme=connect-light] modus-wc-radio.modus-wc-radio-host [type=radio].modus-wc-radio:focus-visible:not(:checked),
[data-theme=connect-dark] modus-wc-radio.modus-wc-radio-host [type=radio].modus-wc-radio:focus:not(:checked),
[data-theme=connect-dark] modus-wc-radio.modus-wc-radio-host [type=radio].modus-wc-radio:focus-visible:not(:checked) {
  border-color: var(--modus-wc-color-gray-4);
}

[data-theme=connect-light] modus-wc-radio .modus-wc-radio,
[data-theme=connect-dark] modus-wc-radio .modus-wc-radio {
  --input-color: var(--modus-wc-color-gray-4);
  border-width: var(--modus-wc-border-width-sm);
}
[data-theme=connect-light] modus-wc-radio .modus-wc-radio.modus-wc-radio-xs,
[data-theme=connect-dark] modus-wc-radio .modus-wc-radio.modus-wc-radio-xs {
  height: 0.875rem;
  width: 0.875rem;
}
[data-theme=connect-light] modus-wc-radio .modus-wc-radio.modus-wc-radio-sm,
[data-theme=connect-dark] modus-wc-radio .modus-wc-radio.modus-wc-radio-sm {
  height: 1rem;
  width: 1rem;
}
[data-theme=connect-light] modus-wc-radio .modus-wc-radio.modus-wc-radio-md,
[data-theme=connect-dark] modus-wc-radio .modus-wc-radio.modus-wc-radio-md {
  height: 1.25rem;
  width: 1.25rem;
}
[data-theme=connect-light] modus-wc-radio .modus-wc-radio.modus-wc-radio-lg,
[data-theme=connect-dark] modus-wc-radio .modus-wc-radio.modus-wc-radio-lg {
  height: 1.75rem;
  width: 1.75rem;
}

[data-theme=connect-light] modus-wc-radio .modus-wc-radio:checked {
  --input-color: var(--modus-wc-color-trimble-blue);
}
[data-theme=connect-light] modus-wc-radio .modus-wc-radio:hover {
  --input-color: var(--modus-wc-color-trimble-blue);
}

[data-theme=connect-dark] modus-wc-radio .modus-wc-radio:checked {
  --input-color: var(--modus-wc-color-highlight-blue);
}
[data-theme=connect-dark] modus-wc-radio .modus-wc-radio:hover {
  --input-color: var(--modus-wc-color-trimble-blue);
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-rating.modus-wc-rating-container {
  display: flex;
}
modus-wc-rating.modus-wc-rating-container .modus-wc-rating {
  --modus-wc-rating-item-color: ;
  display: inline-flex;
  margin-inline-end: var(--modus-wc-spacing-sm);
  position: relative;
  vertical-align: middle;
}
modus-wc-rating.modus-wc-rating-container .modus-wc-rating.modus-wc-rating-sm {
  --modus-wc-rating-item-size: 1.25rem;
}
modus-wc-rating.modus-wc-rating-container .modus-wc-rating.modus-wc-rating-md {
  --modus-wc-rating-item-size: 1.5rem;
}
modus-wc-rating.modus-wc-rating-container .modus-wc-rating.modus-wc-rating-lg {
  --modus-wc-rating-item-size: 1.75rem;
}
modus-wc-rating.modus-wc-rating-container .modus-wc-rating.modus-wc-rating-half .modus-wc-rating-item:not(.modus-wc-rating-hidden) {
  width: calc(var(--modus-wc-rating-item-size, 1.5rem) * 0.5);
}
modus-wc-rating.modus-wc-rating-container .modus-wc-rating .modus-wc-rating-hidden {
  border: 0;
  clip-path: inset(50%);
  height: 1px;
  margin: -1px;
  opacity: 0;
  overflow: hidden;
  padding: 0;
  pointer-events: none;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}
modus-wc-rating.modus-wc-rating-container .modus-wc-rating .modus-wc-rating-item {
  appearance: none;
  background-color: var(--modus-wc-rating-item-color, currentColor);
  border-radius: 0;
  cursor: pointer;
  flex-shrink: 0;
  height: var(--modus-wc-rating-item-size, 1.5rem);
  width: var(--modus-wc-rating-item-size, 1.5rem);
}
modus-wc-rating.modus-wc-rating-container .modus-wc-rating .modus-wc-rating-item.modus-wc-mask {
  display: inline-block;
  mask-position: center;
  mask-repeat: no-repeat;
  mask-size: contain;
  vertical-align: middle;
}
modus-wc-rating.modus-wc-rating-container .modus-wc-rating .modus-wc-rating-item:not(.modus-wc-mask-smiley):not(.modus-wc-mask-thumb):not(:disabled) {
  opacity: 0.2;
}
modus-wc-rating.modus-wc-rating-container .modus-wc-rating .modus-wc-rating-item:not(.modus-wc-mask-smiley):not(.modus-wc-mask-thumb):not(:disabled):checked, modus-wc-rating.modus-wc-rating-container .modus-wc-rating .modus-wc-rating-item:not(.modus-wc-mask-smiley):not(.modus-wc-mask-thumb):not(:disabled)[aria-checked=true], modus-wc-rating.modus-wc-rating-container .modus-wc-rating .modus-wc-rating-item:not(.modus-wc-mask-smiley):not(.modus-wc-mask-thumb):not(:disabled)[aria-current=true], modus-wc-rating.modus-wc-rating-container .modus-wc-rating .modus-wc-rating-item:not(.modus-wc-mask-smiley):not(.modus-wc-mask-thumb):not(:disabled):has(~ *:checked, ~ *[aria-checked=true], ~ *[aria-current=true]) {
  opacity: 1;
}
modus-wc-rating.modus-wc-rating-container .modus-wc-rating .modus-wc-rating-item:disabled {
  cursor: not-allowed;
}
modus-wc-rating.modus-wc-rating-container .modus-wc-rating .modus-wc-rating-item:disabled.modus-wc-mask-smiley, modus-wc-rating.modus-wc-rating-container .modus-wc-rating .modus-wc-rating-item:disabled.modus-wc-mask-thumb {
  opacity: 0.55;
}
modus-wc-rating.modus-wc-rating-container .modus-wc-rating .modus-wc-rating-item:disabled:not(.modus-wc-mask-smiley):not(.modus-wc-mask-thumb) {
  opacity: 0.35;
}
modus-wc-rating.modus-wc-rating-container .modus-wc-rating .modus-wc-rating-item:disabled:not(.modus-wc-mask-smiley):not(.modus-wc-mask-thumb):checked, modus-wc-rating.modus-wc-rating-container .modus-wc-rating .modus-wc-rating-item:disabled:not(.modus-wc-mask-smiley):not(.modus-wc-mask-thumb)[aria-checked=true], modus-wc-rating.modus-wc-rating-container .modus-wc-rating .modus-wc-rating-item:disabled:not(.modus-wc-mask-smiley):not(.modus-wc-mask-thumb)[aria-current=true], modus-wc-rating.modus-wc-rating-container .modus-wc-rating .modus-wc-rating-item:disabled:not(.modus-wc-mask-smiley):not(.modus-wc-mask-thumb):has(~ *:checked,
~ *[aria-checked=true],
~ *[aria-current=true]) {
  opacity: 0.55;
}
modus-wc-rating.modus-wc-rating-container .modus-wc-rating .modus-wc-rating-hidden:not(.modus-wc-mask-half-1),
modus-wc-rating.modus-wc-rating-container .modus-wc-rating .modus-wc-rating-item:not(.modus-wc-mask-half-1) {
  margin-inline-end: var(--modus-wc-spacing-xs);
}

[data-theme=modus-classic-light] modus-wc-rating .modus-wc-rating-item.modus-wc-mask.modus-wc-mask-smiley, [data-theme=modus-classic-light] modus-wc-rating .modus-wc-rating-item.modus-wc-mask.modus-wc-mask-thumb {
  background-color: var(--modus-wc-rating-item-color, var(--modus-wc-color-trimble-gray));
}
[data-theme=modus-classic-light] modus-wc-rating .modus-wc-rating-item.modus-wc-mask.modus-wc-mask-smiley:hover:not(:disabled), [data-theme=modus-classic-light] modus-wc-rating .modus-wc-rating-item.modus-wc-mask.modus-wc-mask-smiley:checked:not(:disabled), [data-theme=modus-classic-light] modus-wc-rating .modus-wc-rating-item.modus-wc-mask.modus-wc-mask-thumb:hover:not(:disabled), [data-theme=modus-classic-light] modus-wc-rating .modus-wc-rating-item.modus-wc-mask.modus-wc-mask-thumb:checked:not(:disabled) {
  background-color: var(--modus-wc-rating-item-color, var(--modus-wc-color-trimble-blue));
}

[data-theme=modus-classic-dark] modus-wc-rating .modus-wc-rating-item.modus-wc-mask.modus-wc-mask-smiley, [data-theme=modus-classic-dark] modus-wc-rating .modus-wc-rating-item.modus-wc-mask.modus-wc-mask-thumb {
  background-color: var(--modus-wc-rating-item-color, var(--modus-wc-color-gray-4));
}
[data-theme=modus-classic-dark] modus-wc-rating .modus-wc-rating-item.modus-wc-mask.modus-wc-mask-smiley:hover, [data-theme=modus-classic-dark] modus-wc-rating .modus-wc-rating-item.modus-wc-mask.modus-wc-mask-smiley:checked:not(:disabled), [data-theme=modus-classic-dark] modus-wc-rating .modus-wc-rating-item.modus-wc-mask.modus-wc-mask-thumb:hover, [data-theme=modus-classic-dark] modus-wc-rating .modus-wc-rating-item.modus-wc-mask.modus-wc-mask-thumb:checked:not(:disabled) {
  background-color: var(--modus-wc-rating-item-color, var(--modus-wc-color-highlight-blue));
}

modus-wc-rating .modus-wc-mask-smiley-1 {
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M12 22C6.49 22 2 17.51 2 12S6.49 2 12 2s10 4.49 10 10-4.49 10-10 10m0-18c-4.41 0-8 3.59-8 8s3.59 8 8 8 8-3.59 8-8-3.59-8-8-8M8.5 8C7.67 8 7 8.67 7 9.5S7.67 11 8.5 11s1.5-.67 1.5-1.5S9.33 8 8.5 8m7 0c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5S16.33 8 15.5 8m1 8.99c.27-.06.44-.33.38-.6-.52-2.29-2.53-3.89-4.88-3.89s-4.36 1.6-4.88 3.89a.503.503 0 0 0 .98.22c.42-1.83 2.02-3.11 3.9-3.11s3.49 1.28 3.9 3.11c.05.23.26.39.49.39.04 0 .07 0 .11-.01'/%3E%3C/svg%3E");
}
modus-wc-rating .modus-wc-mask-smiley-1:checked {
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2M8.5 8c.83 0 1.5.67 1.5 1.5S9.33 11 8.5 11 7 10.33 7 9.5 7.67 8 8.5 8m8 8.99s-.07.01-.11.01a.51.51 0 0 1-.49-.39c-.42-1.83-2.02-3.11-3.9-3.11s-3.49 1.28-3.9 3.11a.503.503 0 0 1-.98-.22C7.64 14.1 9.65 12.5 12 12.5s4.36 1.6 4.88 3.89c.06.27-.11.54-.38.6m-1-5.99c-.83 0-1.5-.67-1.5-1.5S14.67 8 15.5 8s1.5.67 1.5 1.5-.67 1.5-1.5 1.5'/%3E%3C/svg%3E");
}
modus-wc-rating .modus-wc-mask-smiley-2 {
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M12 22C6.49 22 2 17.51 2 12S6.49 2 12 2s10 4.49 10 10-4.49 10-10 10m0-18c-4.41 0-8 3.59-8 8s3.59 8 8 8 8-3.59 8-8-3.59-8-8-8M8.5 8C7.67 8 7 8.67 7 9.5S7.67 11 8.5 11s1.5-.67 1.5-1.5S9.33 8 8.5 8m7 0c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5S16.33 8 15.5 8m.21 8.88c.21-.18.23-.5.05-.71-.95-1.08-2.32-1.71-3.76-1.71s-2.81.62-3.76 1.71c-.18.21-.16.52.05.71.21.18.52.16.71-.05.76-.87 1.86-1.36 3.01-1.36s2.25.5 3.01 1.36c.1.11.24.17.38.17q.18 0 .33-.12Z'/%3E%3C/svg%3E");
}
modus-wc-rating .modus-wc-mask-smiley-2:checked {
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2M7 9.5C7 8.67 7.67 8 8.5 8s1.5.67 1.5 1.5S9.33 11 8.5 11 7 10.33 7 9.5m8.71 7.38c-.09.08-.21.12-.33.12-.14 0-.28-.06-.38-.17-.76-.87-1.86-1.36-3.01-1.36s-2.25.5-3.01 1.36c-.18.21-.5.23-.71.05a.505.505 0 0 1-.05-.71c.95-1.08 2.32-1.71 3.76-1.71s2.81.62 3.76 1.71c.18.21.16.52-.05.71ZM15.5 11c-.83 0-1.5-.67-1.5-1.5S14.67 8 15.5 8s1.5.67 1.5 1.5-.67 1.5-1.5 1.5'/%3E%3C/svg%3E");
}
modus-wc-rating .modus-wc-mask-smiley-3 {
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M12 22C6.49 22 2 17.51 2 12S6.49 2 12 2s10 4.49 10 10-4.49 10-10 10m0-18c-4.41 0-8 3.59-8 8s3.59 8 8 8 8-3.59 8-8-3.59-8-8-8M8.5 8C7.67 8 7 8.67 7 9.5S7.67 11 8.5 11s1.5-.67 1.5-1.5S9.33 8 8.5 8m7 0c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5S16.33 8 15.5 8m.5 7.5c0-.28-.22-.5-.5-.5h-7c-.28 0-.5.22-.5.5s.22.5.5.5h7c.28 0 .5-.22.5-.5'/%3E%3C/svg%3E");
}
modus-wc-rating .modus-wc-mask-smiley-3:checked {
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2M7 9.5C7 8.67 7.67 8 8.5 8s1.5.67 1.5 1.5S9.33 11 8.5 11 7 10.33 7 9.5m8.5 6.5h-7c-.28 0-.5-.22-.5-.5s.22-.5.5-.5h7c.28 0 .5.22.5.5s-.22.5-.5.5m0-5c-.83 0-1.5-.67-1.5-1.5S14.67 8 15.5 8s1.5.67 1.5 1.5-.67 1.5-1.5 1.5'/%3E%3C/svg%3E");
}
modus-wc-rating .modus-wc-mask-smiley-4 {
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M12 22C6.49 22 2 17.51 2 12S6.49 2 12 2s10 4.49 10 10-4.49 10-10 10m0-18c-4.41 0-8 3.59-8 8s3.59 8 8 8 8-3.59 8-8-3.59-8-8-8M8.5 8C7.67 8 7 8.67 7 9.5S7.67 11 8.5 11s1.5-.67 1.5-1.5S9.33 8 8.5 8m7 0c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5S16.33 8 15.5 8m.26 8.29c.18-.21.16-.52-.05-.71a.506.506 0 0 0-.71.05c-.76.87-1.86 1.36-3.01 1.36s-2.25-.5-3.01-1.36a.505.505 0 0 0-.71-.05c-.21.18-.23.5-.05.71.95 1.08 2.32 1.71 3.76 1.71s2.81-.62 3.76-1.71Z'/%3E%3C/svg%3E");
}
modus-wc-rating .modus-wc-mask-smiley-4:checked {
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2M7 9.5C7 8.67 7.67 8 8.5 8s1.5.67 1.5 1.5S9.33 11 8.5 11 7 10.33 7 9.5m8.76 6.79C14.81 17.37 13.44 18 12 18s-2.81-.62-3.76-1.71a.506.506 0 0 1 .05-.71c.21-.18.52-.16.71.05.76.87 1.86 1.36 3.01 1.36s2.25-.5 3.01-1.36c.18-.21.5-.23.71-.05s.23.5.05.71ZM15.5 11c-.83 0-1.5-.67-1.5-1.5S14.67 8 15.5 8s1.5.67 1.5 1.5-.67 1.5-1.5 1.5'/%3E%3C/svg%3E");
}
modus-wc-rating .modus-wc-mask-smiley-5 {
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M12 22C6.49 22 2 17.51 2 12S6.49 2 12 2s10 4.49 10 10-4.49 10-10 10m0-18c-4.41 0-8 3.59-8 8s3.59 8 8 8 8-3.59 8-8-3.59-8-8-8M8.5 8C7.67 8 7 8.67 7 9.5S7.67 11 8.5 11s1.5-.67 1.5-1.5S9.33 8 8.5 8m7 0c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5S16.33 8 15.5 8m1.38 6.11a.503.503 0 0 0-.98-.22C15.48 15.72 13.88 17 12 17s-3.49-1.28-3.9-3.11a.503.503 0 0 0-.98.22C7.64 16.4 9.65 18 12 18s4.36-1.6 4.88-3.89'/%3E%3C/svg%3E");
}
modus-wc-rating .modus-wc-mask-smiley-5:checked {
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2M8.5 8c.83 0 1.5.67 1.5 1.5S9.33 11 8.5 11 7 10.33 7 9.5 7.67 8 8.5 8m8.38 6.11C16.36 16.4 14.35 18 12 18s-4.36-1.6-4.88-3.89a.503.503 0 0 1 .98-.22C8.52 15.72 10.12 17 12 17s3.49-1.28 3.9-3.11a.503.503 0 0 1 .98.22M15.5 11c-.83 0-1.5-.67-1.5-1.5S14.67 8 15.5 8s1.5.67 1.5 1.5-.67 1.5-1.5 1.5'/%3E%3C/svg%3E");
}
modus-wc-rating .modus-wc-mask-thumb-1 {
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M21.99 12.23c0-1.85-1.5-3.35-3.35-3.35h-3.69c.21-1.88.16-4.52-2.64-5.65-.38-.15-.76-.23-1.13-.23-.76 0-1.44.32-1.93.9-.92 1.1-.73 2.61-.65 3 .09.56-.31 1.06-1.16 2.01-.16.18-.32.35-.47.53a2.48 2.48 0 0 0-1.63-.6h-.83a2.5 2.5 0 0 0-2.5 2.5v7.51a2.5 2.5 0 0 0 2.5 2.5h.83c.76 0 1.45-.34 1.91-.88.6.56 1.4.9 2.28.9h7.06c1.99 0 2.8-1.08 3.49-2.91.6-1.44 1.59-3.81 1.69-4.03s.28-.62.22-2.21ZM6.17 18.86c0 .46-.38.83-.83.83h-.83c-.46 0-.83-.37-.83-.83v-7.51c0-.46.37-.83.83-.83h.83c.46 0 .83.38.83.83zm14.07-5.11c-.12.26-1.71 4.08-1.71 4.08-.63 1.65-1.02 1.88-1.95 1.88H9.52c-.93 0-1.68-.75-1.68-1.68V11.5s-.01-.45.1-.61c.99-1.27 2.59-2.42 2.31-4.23-.18-.99.14-2.38 1.45-1.87 2.29.93 1.64 3.46 1.39 5.35.03.22.32.33.72.38h.04c.18.02.37.03.58.03h4.2c.93 0 1.68.75 1.68 1.68 0 0 .05 1.26-.07 1.52'/%3E%3C/svg%3E");
}
modus-wc-rating .modus-wc-mask-thumb-1:checked {
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M4 9H3c-.55 0-1 .45-1 1v9c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-9c0-.55-.45-1-1-1m17.95 2.06c0-1.11-.9-2.01-2.01-2.01h-5.03c-.25 0-.48 0-.69-.03h-.05c-.48-.06-.82-.19-.87-.46.3-2.27 1.08-5.3-1.67-6.42-1.56-.62-1.95 1.05-1.73 2.24.34 2.17-1.58 3.55-2.77 5.07-.13.2-.12.73-.12.73V18c0 1.11.91 2.01 2.02 2.01h8.46c1.11 0 1.58-.28 2.33-2.25 0 0 1.91-4.57 2.05-4.89s.09-1.82.09-1.82Z'/%3E%3C/svg%3E");
}
modus-wc-rating .modus-wc-mask-thumb-2 {
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M21.99 12.15c0 1.85-1.5 3.35-3.35 3.35h-3.69c.21 1.88.16 4.52-2.64 5.65-.38.15-.76.23-1.13.23-.76 0-1.44-.32-1.93-.9-.92-1.1-.73-2.61-.65-3 .09-.56-.31-1.06-1.16-2.01-.16-.18-.32-.35-.47-.53-.44.38-1.01.6-1.63.6h-.83a2.5 2.5 0 0 1-2.5-2.5V5.53a2.5 2.5 0 0 1 2.5-2.5h.83c.76 0 1.45.34 1.91.88.6-.56 1.4-.9 2.28-.9h7.06c1.99 0 2.8 1.08 3.49 2.91.6 1.44 1.59 3.81 1.69 4.03s.28.62.22 2.21ZM6.17 5.52c0-.46-.38-.83-.83-.83h-.83c-.46 0-.83.37-.83.83v7.51c0 .46.37.83.83.83h.83c.46 0 .83-.38.83-.83zm14.07 5.11c-.12-.26-1.71-4.08-1.71-4.08-.63-1.65-1.02-1.88-1.95-1.88H9.52c-.93 0-1.68.75-1.68 1.68v6.53s-.01.45.1.61c.99 1.27 2.59 2.42 2.31 4.23-.18.99.14 2.38 1.45 1.87 2.29-.93 1.64-3.46 1.39-5.35.03-.22.32-.33.72-.38h.04c.18-.02.37-.03.58-.03h4.2c.93 0 1.68-.75 1.68-1.68 0 0 .05-1.26-.07-1.52'/%3E%3C/svg%3E");
}
modus-wc-rating .modus-wc-mask-thumb-2:checked {
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M4 15.02H3c-.55 0-1-.45-1-1v-9c0-.55.45-1 1-1h1c.55 0 1 .45 1 1v9c0 .55-.45 1-1 1m17.95-2.06c0 1.11-.9 2.01-2.01 2.01h-5.03c-.25 0-.48 0-.69.03h-.05c-.48.06-.82.19-.87.46.3 2.27 1.08 5.3-1.67 6.42-1.56.62-1.95-1.05-1.73-2.24.34-2.17-1.58-3.55-2.77-5.07-.13-.2-.12-.73-.12-.73V6.02c0-1.11.91-2.01 2.02-2.01h8.46c1.11 0 1.58.28 2.33 2.25 0 0 1.91 4.57 2.05 4.89s.09 1.82.09 1.82Z'/%3E%3C/svg%3E");
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-select[disabled], modus-wc-select:has(input[disabled], textarea[disabled], select[disabled]) {
  opacity: var(--modus-wc-opacity-overlay);
}
modus-wc-select[disabled] input:disabled,
modus-wc-select[disabled] textarea:disabled,
modus-wc-select[disabled] select:disabled, modus-wc-select:has(input[disabled], textarea[disabled], select[disabled]) input:disabled,
modus-wc-select:has(input[disabled], textarea[disabled], select[disabled]) textarea:disabled,
modus-wc-select:has(input[disabled], textarea[disabled], select[disabled]) select:disabled {
  opacity: 1;
}
modus-wc-select[disabled] modus-wc-text-input:has(input[disabled]),
modus-wc-select[disabled] modus-wc-textarea:has(textarea[disabled]),
modus-wc-select[disabled] modus-wc-select:has(select[disabled]), modus-wc-select:has(input[disabled], textarea[disabled], select[disabled]) modus-wc-text-input:has(input[disabled]),
modus-wc-select:has(input[disabled], textarea[disabled], select[disabled]) modus-wc-textarea:has(textarea[disabled]),
modus-wc-select:has(input[disabled], textarea[disabled], select[disabled]) modus-wc-select:has(select[disabled]) {
  opacity: 1;
}
modus-wc-select .modus-wc-select {
  background-color: var(--modus-wc-color-base-page);
  color: var(--modus-wc-color-base-inverted);
}
modus-wc-select .modus-wc-select-xs {
  height: var(--modus-wc-size-xs);
  min-height: var(--modus-wc-size-xs);
}
modus-wc-select .modus-wc-select-sm {
  height: var(--modus-wc-size-sm);
  min-height: var(--modus-wc-size-sm);
}
modus-wc-select .modus-wc-select-md {
  height: var(--modus-wc-size-md);
  min-height: var(--modus-wc-size-md);
}
modus-wc-select .modus-wc-select-lg {
  height: var(--modus-wc-size-lg);
  min-height: var(--modus-wc-size-lg);
}
modus-wc-select .modus-wc-select-xl {
  height: var(--modus-wc-size-xl);
  min-height: var(--modus-wc-size-xl);
}
modus-wc-select .modus-wc-select--error {
  border-color: var(--modus-wc-color-error) !important;
}
modus-wc-select .modus-wc-select--info {
  border-color: var(--modus-wc-color-info) !important;
}
modus-wc-select .modus-wc-select--success {
  border-color: var(--modus-wc-color-success) !important;
}
modus-wc-select .modus-wc-select--warning {
  border-color: var(--modus-wc-color-warning) !important;
}
modus-wc-select .modus-wc-select:disabled, modus-wc-select .modus-wc-select:has(> :is(input, select, textarea)[disabled]), modus-wc-select .modus-wc-select.modus-wc-input-disabled, modus-wc-select .modus-wc-select:has(.modus-wc-autocomplete-multi-select--disabled) {
  background-color: var(--modus-wc-color-base-200);
  border: none;
  color: var(--modus-wc-color-base-inverted);
}

[data-theme=modus-modern-light] modus-wc-select .modus-wc-input-label,
[data-theme=modus-modern-dark] modus-wc-select .modus-wc-input-label,
[data-theme=modus-classic-light] modus-wc-select .modus-wc-input-label,
[data-theme=modus-classic-dark] modus-wc-select .modus-wc-input-label {
  padding-bottom: var(--modus-wc-spacing-sm);
}

[data-theme=modus-modern-light] modus-wc-select:has(.modus-wc-select-xs) .modus-wc-input-label,
[data-theme=modus-modern-dark] modus-wc-select:has(.modus-wc-select-xs) .modus-wc-input-label {
  font-size: var(--modus-wc-font-size-sm);
  line-height: 1.25rem;
  padding-bottom: var(--modus-wc-spacing-xs);
}

[data-theme=modus-modern-light] modus-wc-select:has(.modus-wc-select-xl) .modus-wc-input-label,
[data-theme=modus-modern-dark] modus-wc-select:has(.modus-wc-select-xl) .modus-wc-input-label {
  font-size: var(--modus-wc-font-size-xl);
  line-height: var(--modus-wc-line-height-lg);
  padding-bottom: var(--modus-wc-spacing-xs);
}

[data-theme=modus-modern-light] modus-wc-select .modus-wc-select.modus-wc-select-xs,
[data-theme=modus-modern-dark] modus-wc-select .modus-wc-select.modus-wc-select-xs {
  font-size: var(--modus-wc-font-size-sm);
  height: var(--modus-wc-size-xs);
  line-height: 1.25rem;
  min-height: var(--modus-wc-size-xs);
  padding-block: 0;
  padding-inline-end: calc(var(--modus-wc-spacing-lg) + var(--modus-wc-line-height-sm));
  padding-inline-start: var(--modus-wc-spacing-sm);
}
[data-theme=modus-modern-light] modus-wc-select .modus-wc-select.modus-wc-select-xl,
[data-theme=modus-modern-dark] modus-wc-select .modus-wc-select.modus-wc-select-xl {
  font-size: var(--modus-wc-font-size-xl);
  height: var(--modus-wc-size-xl);
  line-height: var(--modus-wc-line-height-lg);
  min-height: var(--modus-wc-size-xl);
  padding-block: 0;
  padding-inline-end: calc(var(--modus-wc-spacing-lg) + var(--modus-wc-size-sm));
  padding-inline-start: var(--modus-wc-spacing-xl);
}

[data-theme=modus-classic-light] modus-wc-select .modus-wc-select.modus-wc-select-xs,
[data-theme=modus-classic-dark] modus-wc-select .modus-wc-select.modus-wc-select-xs {
  font-size: var(--modus-wc-font-size-sm);
  height: var(--modus-wc-size-xs);
  line-height: 1.25rem;
  min-height: var(--modus-wc-size-xs);
}
[data-theme=modus-classic-light] modus-wc-select .modus-wc-select.modus-wc-select-sm,
[data-theme=modus-classic-dark] modus-wc-select .modus-wc-select.modus-wc-select-sm {
  font-size: var(--modus-wc-font-size-sm);
  height: var(--modus-wc-input-height-sm);
  line-height: var(--modus-wc-input-height-sm);
  min-height: var(--modus-wc-input-height-sm);
}
[data-theme=modus-classic-light] modus-wc-select .modus-wc-select.modus-wc-select-md,
[data-theme=modus-classic-dark] modus-wc-select .modus-wc-select.modus-wc-select-md {
  font-size: var(--modus-wc-font-size-md);
  height: var(--modus-wc-input-height-md);
  line-height: var(--modus-wc-input-height-md);
  min-height: var(--modus-wc-input-height-md);
}
[data-theme=modus-classic-light] modus-wc-select .modus-wc-select.modus-wc-select-lg,
[data-theme=modus-classic-dark] modus-wc-select .modus-wc-select.modus-wc-select-lg {
  font-size: var(--modus-wc-font-size-lg);
  height: var(--modus-wc-input-height-lg);
  line-height: var(--modus-wc-font-size-lg);
  min-height: var(--modus-wc-font-size-lg);
}
[data-theme=modus-classic-light] modus-wc-select .modus-wc-select.modus-wc-select-xl,
[data-theme=modus-classic-dark] modus-wc-select .modus-wc-select.modus-wc-select-xl {
  font-size: var(--modus-wc-font-size-xl);
  height: var(--modus-wc-size-xl);
  line-height: var(--modus-wc-line-height-lg);
  min-height: var(--modus-wc-size-xl);
}
[data-theme=modus-classic-light] modus-wc-select .modus-wc-select:focus,
[data-theme=modus-classic-dark] modus-wc-select .modus-wc-select:focus {
  border-color: var(--modus-wc-color-blue-light);
  border-width: var(--modus-wc-border-width-sm);
  box-shadow: none;
  outline: none;
}

[data-theme=modus-classic-light] modus-wc-select .modus-wc-select.modus-wc-select-bordered:not(:disabled):not(:focus) {
  border-color: var(--modus-wc-color-gray-6);
}

[data-theme=modus-classic-dark] modus-wc-select .modus-wc-select:focus {
  border-color: var(--modus-wc-color-highlight-blue);
}

[data-theme=modus-classic-dark] modus-wc-select .modus-wc-select,
[data-theme=connect-dark] modus-wc-select .modus-wc-select {
  background-color: var(--modus-wc-color-gray-10);
}

[data-theme=connect-light] modus-wc-select .modus-wc-select,
[data-theme=connect-dark] modus-wc-select .modus-wc-select {
  border-bottom-width: var(--input-bottom-border-width);
  outline-width: 0 !important;
}
[data-theme=connect-light] modus-wc-select .modus-wc-select:not(.modus-wc-select, .modus-wc-number-input),
[data-theme=connect-dark] modus-wc-select .modus-wc-select:not(.modus-wc-select, .modus-wc-number-input) {
  padding: 0 var(--modus-wc-spacing-sm);
}
[data-theme=connect-light] modus-wc-select .modus-wc-select:focus,
[data-theme=connect-dark] modus-wc-select .modus-wc-select:focus {
  border-bottom-color: var(--modus-wc-color-primary);
  outline: none;
}
[data-theme=connect-light] modus-wc-select .modus-wc-select:focus-within,
[data-theme=connect-dark] modus-wc-select .modus-wc-select:focus-within {
  border-bottom-color: var(--modus-wc-color-primary);
  outline: none;
}
[data-theme=connect-light] modus-wc-select .modus-wc-select:is(.modus-wc-input--error, .modus-wc-select--error),
[data-theme=connect-dark] modus-wc-select .modus-wc-select:is(.modus-wc-input--error, .modus-wc-select--error) {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-error) !important;
}
[data-theme=connect-light] modus-wc-select .modus-wc-select:is(.modus-wc-input--error, .modus-wc-select--error):focus, [data-theme=connect-light] modus-wc-select .modus-wc-select:is(.modus-wc-input--error, .modus-wc-select--error):focus-within,
[data-theme=connect-dark] modus-wc-select .modus-wc-select:is(.modus-wc-input--error, .modus-wc-select--error):focus,
[data-theme=connect-dark] modus-wc-select .modus-wc-select:is(.modus-wc-input--error, .modus-wc-select--error):focus-within {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-error) !important;
  box-shadow: none;
  outline: none;
}
[data-theme=connect-light] modus-wc-select .modus-wc-select:is(.modus-wc-input--info, .modus-wc-select--info),
[data-theme=connect-dark] modus-wc-select .modus-wc-select:is(.modus-wc-input--info, .modus-wc-select--info) {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-info) !important;
}
[data-theme=connect-light] modus-wc-select .modus-wc-select:is(.modus-wc-input--info, .modus-wc-select--info):focus, [data-theme=connect-light] modus-wc-select .modus-wc-select:is(.modus-wc-input--info, .modus-wc-select--info):focus-within,
[data-theme=connect-dark] modus-wc-select .modus-wc-select:is(.modus-wc-input--info, .modus-wc-select--info):focus,
[data-theme=connect-dark] modus-wc-select .modus-wc-select:is(.modus-wc-input--info, .modus-wc-select--info):focus-within {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-info) !important;
  box-shadow: none;
  outline: none;
}
[data-theme=connect-light] modus-wc-select .modus-wc-select:is(.modus-wc-input--success, .modus-wc-select--success),
[data-theme=connect-dark] modus-wc-select .modus-wc-select:is(.modus-wc-input--success, .modus-wc-select--success) {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-success) !important;
}
[data-theme=connect-light] modus-wc-select .modus-wc-select:is(.modus-wc-input--success, .modus-wc-select--success):focus, [data-theme=connect-light] modus-wc-select .modus-wc-select:is(.modus-wc-input--success, .modus-wc-select--success):focus-within,
[data-theme=connect-dark] modus-wc-select .modus-wc-select:is(.modus-wc-input--success, .modus-wc-select--success):focus,
[data-theme=connect-dark] modus-wc-select .modus-wc-select:is(.modus-wc-input--success, .modus-wc-select--success):focus-within {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-success) !important;
  box-shadow: none;
  outline: none;
}
[data-theme=connect-light] modus-wc-select .modus-wc-select:is(.modus-wc-input--warning, .modus-wc-select--warning),
[data-theme=connect-dark] modus-wc-select .modus-wc-select:is(.modus-wc-input--warning, .modus-wc-select--warning) {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-warning) !important;
}
[data-theme=connect-light] modus-wc-select .modus-wc-select:is(.modus-wc-input--warning, .modus-wc-select--warning):focus, [data-theme=connect-light] modus-wc-select .modus-wc-select:is(.modus-wc-input--warning, .modus-wc-select--warning):focus-within,
[data-theme=connect-dark] modus-wc-select .modus-wc-select:is(.modus-wc-input--warning, .modus-wc-select--warning):focus,
[data-theme=connect-dark] modus-wc-select .modus-wc-select:is(.modus-wc-input--warning, .modus-wc-select--warning):focus-within {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-warning) !important;
  box-shadow: none;
  outline: none;
}

[data-theme^=modus-modern] modus-wc-select .modus-wc-select:focus {
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: 2px;
}
@charset "UTF-8";
modus-wc-side-navigation {
  display: block;
  height: 100vh;
  position: relative;
}
modus-wc-side-navigation .modus-wc-side-navigation {
  background: var(--modus-wc-color-base-page);
  color: var(--modus-wc-color-base-content);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  height: 100%;
  max-height: 100vh;
  min-height: 0;
  overflow: hidden;
  overflow-y: auto;
  position: absolute;
  transition: width 0.2s ease-out;
  z-index: 999;
}
modus-wc-side-navigation .side-navigation-content {
  flex: 1 1 auto;
  max-width: 100%;
}
modus-wc-side-navigation modus-wc-menu .modus-wc-menu {
  background-color: transparent;
  border-radius: 0;
}
modus-wc-side-navigation modus-wc-menu .modus-wc-menu > li {
  max-width: 100%;
}
modus-wc-side-navigation modus-wc-menu-item {
  max-width: 100%;
}
modus-wc-side-navigation .modus-wc-side-navigation:not(.modus-wc-side-navigation-expanded) .modus-wc-menu-submenu-chevron {
  display: none;
}
modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item button {
  background-color: transparent;
  padding-inline-end: var(--modus-wc-spacing-xs);
  padding-inline-start: var(--modus-wc-spacing-xs);
}
modus-wc-side-navigation .side-navigation-content > modus-wc-menu modus-wc-menu-item .modus-wc-menu-item button {
  max-height: 32px;
}

[data-theme=modus-modern-light] modus-wc-side-navigation .modus-wc-side-navigation-expanded modus-wc-menu-item .modus-wc-menu-item > button .modus-wc-menu-item-content .modus-wc-menu-item-labels,
[data-theme=modus-modern-dark] modus-wc-side-navigation .modus-wc-side-navigation-expanded modus-wc-menu-item .modus-wc-menu-item > button .modus-wc-menu-item-content .modus-wc-menu-item-labels {
  display: block;
  padding-inline-end: 0;
  padding-inline-start: var(--modus-wc-spacing-md);
}
[data-theme=modus-modern-light] modus-wc-side-navigation .modus-wc-side-navigation,
[data-theme=modus-modern-dark] modus-wc-side-navigation .modus-wc-side-navigation {
  background-size: cover;
  box-shadow: none;
}
[data-theme=modus-modern-light] modus-wc-side-navigation .side-navigation-content,
[data-theme=modus-modern-dark] modus-wc-side-navigation .side-navigation-content {
  color: var(--modus-wc-color-base-page);
  padding: 0 var(--modus-wc-spacing-lg);
}
[data-theme=modus-modern-light] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item,
[data-theme=modus-modern-dark] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item {
  border-radius: var(--modus-wc-border-radius-btn);
  margin-bottom: var(--modus-wc-spacing-xs);
}
[data-theme=modus-modern-light] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item > button,
[data-theme=modus-modern-dark] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item > button {
  padding-inline-end: var(--modus-wc-spacing-md);
}
[data-theme=modus-modern-light] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item > button .modus-wc-menu-item-content .modus-wc-menu-item-labels,
[data-theme=modus-modern-dark] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item > button .modus-wc-menu-item-content .modus-wc-menu-item-labels {
  display: none;
  padding: 0;
  padding-inline-end: var(--modus-wc-spacing-md);
}
[data-theme=modus-modern-light] modus-wc-side-navigation .side-navigation-content:has(modus-wc-tree-menu),
[data-theme=modus-modern-dark] modus-wc-side-navigation .side-navigation-content:has(modus-wc-tree-menu) {
  padding: 0;
}

[data-theme=modus-classic-light] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item button,
[data-theme=modus-classic-dark] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item button {
  background-color: transparent;
  padding: var(--modus-wc-spacing-md) 1.25rem;
  padding-inline-end: var(--modus-wc-spacing-lg);
  padding-inline-start: calc(var(--modus-wc-spacing-lg) + 0.25rem);
}

[data-theme=modus-classic-dark] modus-wc-side-navigation .modus-wc-side-navigation {
  background: var(--modus-wc-color-gray-10);
  background-size: cover;
  box-shadow: none;
}
[data-theme=modus-classic-dark] modus-wc-side-navigation .side-navigation-content {
  color: var(--modus-wc-color-white);
}
[data-theme=modus-classic-dark] modus-wc-side-navigation modus-wc-menu .modus-wc-menu {
  background: transparent;
  color: var(--modus-wc-color-white);
}
[data-theme=modus-classic-dark] modus-wc-side-navigation modus-wc-menu .modus-wc-menu button:hover {
  background: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}

[data-theme=connect-light] modus-wc-side-navigation .modus-wc-side-navigation,
[data-theme=connect-dark] modus-wc-side-navigation .modus-wc-side-navigation {
  background: transparent;
  box-shadow: none;
  color: var(--modus-wc-color-primary-content);
}
[data-theme=connect-light] modus-wc-side-navigation .modus-wc-side-navigation:hover,
[data-theme=connect-dark] modus-wc-side-navigation .modus-wc-side-navigation:hover {
  background: var(--modus-wc-color-primary);
}
[data-theme=connect-light] modus-wc-side-navigation,
[data-theme=connect-dark] modus-wc-side-navigation {
  /* Flat menu only — tree-menu rows use story tree-item styles. */
}
[data-theme=connect-light] modus-wc-side-navigation modus-wc-menu > modus-wc-menu-item .modus-wc-menu-item,
[data-theme=connect-dark] modus-wc-side-navigation modus-wc-menu > modus-wc-menu-item .modus-wc-menu-item {
  background: transparent;
  color: var(--modus-wc-color-primary-content);
}
[data-theme=connect-light] modus-wc-side-navigation,
[data-theme=connect-dark] modus-wc-side-navigation {
  /* Suppress component li:hover base-100 and DaisyUI menu li>*:hover (white flash). */
}
[data-theme=connect-light] modus-wc-side-navigation .modus-wc-menu li.modus-wc-menu-item:hover,
[data-theme=connect-dark] modus-wc-side-navigation .modus-wc-menu li.modus-wc-menu-item:hover {
  background-color: transparent !important;
}
[data-theme=connect-light] modus-wc-side-navigation modus-wc-tree-menu .modus-wc-menu li.modus-wc-menu-item:hover,
[data-theme=connect-dark] modus-wc-side-navigation modus-wc-tree-menu .modus-wc-menu li.modus-wc-menu-item:hover {
  background-color: transparent !important;
}
[data-theme=connect-light] modus-wc-side-navigation modus-wc-menu > modus-wc-menu-item .modus-wc-menu-item:hover,
[data-theme=connect-dark] modus-wc-side-navigation modus-wc-menu > modus-wc-menu-item .modus-wc-menu-item:hover {
  background-color: transparent !important;
  color: var(--modus-wc-color-primary-content);
}
[data-theme=connect-light] modus-wc-side-navigation .side-navigation-content,
[data-theme=connect-dark] modus-wc-side-navigation .side-navigation-content {
  background: var(--modus-wc-color-connect-blue);
  color: var(--modus-wc-color-base-content);
}
[data-theme=connect-light] modus-wc-side-navigation modus-wc-menu .modus-wc-menu,
[data-theme=connect-dark] modus-wc-side-navigation modus-wc-menu .modus-wc-menu {
  background: transparent;
  color: var(--modus-wc-color-white);
}
[data-theme=connect-light] modus-wc-side-navigation modus-wc-menu .modus-wc-menu button:hover,
[data-theme=connect-dark] modus-wc-side-navigation modus-wc-menu .modus-wc-menu button:hover {
  background: var(--modus-wc-color-trimble-blue) !important;
  color: var(--modus-wc-color-white) !important;
}
[data-theme=connect-light] modus-wc-side-navigation modus-wc-tree-item > li.modus-wc-menu-item:not(.modus-wc-menu-item-active) > .modus-wc-menu-item-interactive:hover,
[data-theme=connect-dark] modus-wc-side-navigation modus-wc-tree-item > li.modus-wc-menu-item:not(.modus-wc-menu-item-active) > .modus-wc-menu-item-interactive:hover {
  background: var(--modus-wc-color-trimble-blue) !important;
  color: var(--modus-wc-color-white) !important;
}
[data-theme=connect-light] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item,
[data-theme=connect-dark] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item {
  color: var(--modus-wc-color-white);
}
[data-theme=connect-light] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item > button .modus-wc-menu-submenu-chevron,
[data-theme=connect-dark] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item > button .modus-wc-menu-submenu-chevron {
  color: var(--modus-wc-color-white);
}
[data-theme=connect-light] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item button,
[data-theme=connect-dark] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item button {
  padding: var(--modus-wc-spacing-xs) 1.25rem;
  padding-inline-end: var(--modus-wc-spacing-lg);
  padding-inline-start: calc(var(--modus-wc-spacing-lg) + 0.25rem);
}
[data-theme=connect-light] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item button:hover,
[data-theme=connect-dark] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item button:hover {
  background: var(--modus-wc-color-trimble-blue) !important;
  color: var(--modus-wc-color-white) !important;
}
[data-theme=connect-light] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item button:focus,
[data-theme=connect-dark] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item button:focus {
  color: var(--modus-wc-color-white);
}
[data-theme=connect-light] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active button,
[data-theme=connect-dark] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active button {
  background: var(--modus-wc-color-blue-light);
  color: var(--modus-wc-color-white);
  font-weight: var(--modus-wc-font-weight-semibold);
}
[data-theme=connect-light] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active button:hover,
[data-theme=connect-dark] modus-wc-side-navigation modus-wc-menu-item .modus-wc-menu-item.modus-wc-menu-item-active button:hover {
  background: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-white);
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-slider .modus-wc-range {
  --radius-selector: 200px;
  --range-shadow: var(--modus-wc-color-trimble-blue);
}

[data-theme=modus-modern-light] modus-wc-slider .modus-wc-input-label,
[data-theme=modus-modern-dark] modus-wc-slider .modus-wc-input-label,
[data-theme=modus-classic-light] modus-wc-slider .modus-wc-input-label,
[data-theme=modus-classic-dark] modus-wc-slider .modus-wc-input-label {
  padding-bottom: var(--modus-wc-spacing-sm);
}

[data-theme=modus-classic-light] modus-wc-slider .modus-wc-range,
[data-theme=modus-classic-dark] modus-wc-slider .modus-wc-range {
  --radius-selector: 200px;
  --range-shadow: var(--modus-wc-color-trimble-blue);
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
@keyframes modus-wc-status-alpha-pulse {
  0% {
    opacity: 0.7;
    transform: scale(1);
  }
  50% {
    opacity: 0;
    transform: scale(2.5);
  }
  100% {
    opacity: 0;
    transform: scale(1);
  }
}
modus-wc-status .modus-wc-status {
  align-items: center;
  display: inline-flex;
  gap: var(--modus-wc-spacing-sm);
}
modus-wc-status .modus-wc-status .modus-wc-status-dot-wrapper {
  align-items: center;
  display: flex;
  flex-shrink: 0;
  height: var(--modus-wc-status-dot-size, var(--modus-wc-spacing-sm));
  position: relative;
  width: var(--modus-wc-status-dot-size, var(--modus-wc-spacing-sm));
}
modus-wc-status .modus-wc-status .modus-wc-status-dot {
  border-radius: 50%;
  flex-shrink: 0;
  height: var(--modus-wc-status-dot-size, var(--modus-wc-spacing-sm));
  width: var(--modus-wc-status-dot-size, var(--modus-wc-spacing-sm));
}
modus-wc-status .modus-wc-status .modus-wc-status-pulse {
  animation: modus-wc-status-alpha-pulse 2s ease-out infinite;
  border-radius: 50%;
  height: var(--modus-wc-status-dot-size, var(--modus-wc-spacing-sm));
  inset: 0;
  margin: auto;
  position: absolute;
  width: var(--modus-wc-status-dot-size, var(--modus-wc-spacing-sm));
}
modus-wc-status .modus-wc-status .modus-wc-status-label {
  font-size: var(--modus-wc-font-size-sm);
  font-weight: var(--modus-wc-font-weight-semibold);
  line-height: var(--modus-wc-line-height-md);
  margin: 0;
}
modus-wc-status .modus-wc-status.modus-wc-status--xs {
  --modus-wc-status-dot-size: var(--modus-wc-spacing-sm);
}
modus-wc-status .modus-wc-status.modus-wc-status--sm {
  --modus-wc-status-dot-size: calc(
    var(--modus-wc-spacing-sm) + var(--modus-wc-spacing-2xs)
  );
}
modus-wc-status .modus-wc-status.modus-wc-status--sm .modus-wc-status-label {
  font-size: var(--modus-wc-font-size-md);
  line-height: var(--modus-wc-line-height-h3);
}
modus-wc-status .modus-wc-status.modus-wc-status--md {
  --modus-wc-status-dot-size: var(--modus-wc-spacing-md);
}
modus-wc-status .modus-wc-status.modus-wc-status--md .modus-wc-status-label {
  font-size: var(--modus-wc-font-size-lg);
  line-height: var(--modus-wc-line-height-h2);
}
modus-wc-status .modus-wc-status.modus-wc-status--lg {
  --modus-wc-status-dot-size: calc(
    var(--modus-wc-spacing-md) + var(--modus-wc-spacing-2xs)
  );
}
modus-wc-status .modus-wc-status.modus-wc-status--lg .modus-wc-status-label {
  font-size: var(--modus-wc-font-size-xl);
  line-height: var(--modus-wc-line-height-lg);
}
modus-wc-status .modus-wc-status.modus-wc-status--xl {
  --modus-wc-status-dot-size: var(--modus-wc-spacing-lg);
}
modus-wc-status .modus-wc-status.modus-wc-status--xl .modus-wc-status-label {
  font-size: var(--modus-wc-font-size-2xl);
  line-height: var(--modus-wc-line-height-h1);
}
modus-wc-status .modus-wc-status.modus-wc-status--active .modus-wc-status-dot {
  background-color: var(--modus-wc-color-success);
}
modus-wc-status .modus-wc-status.modus-wc-status--active .modus-wc-status-pulse {
  background-color: color-mix(in sRGB, var(--modus-wc-color-success) 30%, transparent);
}
modus-wc-status .modus-wc-status.modus-wc-status--active .modus-wc-status-label {
  color: var(--modus-wc-color-success);
}
modus-wc-status .modus-wc-status.modus-wc-status--warning .modus-wc-status-dot {
  background-color: var(--modus-wc-color-warning);
}
modus-wc-status .modus-wc-status.modus-wc-status--warning .modus-wc-status-pulse {
  background-color: color-mix(in sRGB, var(--modus-wc-color-warning) 30%, transparent);
}
modus-wc-status .modus-wc-status.modus-wc-status--warning .modus-wc-status-label {
  color: var(--modus-wc-color-warning);
}
modus-wc-status .modus-wc-status.modus-wc-status--danger .modus-wc-status-dot {
  background-color: var(--modus-wc-color-error);
}
modus-wc-status .modus-wc-status.modus-wc-status--danger .modus-wc-status-pulse {
  background-color: color-mix(in sRGB, var(--modus-wc-color-error) 30%, transparent);
}
modus-wc-status .modus-wc-status.modus-wc-status--danger .modus-wc-status-label {
  color: var(--modus-wc-color-error);
}
modus-wc-status .modus-wc-status.modus-wc-status--info .modus-wc-status-dot {
  background-color: var(--modus-wc-color-info);
}
modus-wc-status .modus-wc-status.modus-wc-status--info .modus-wc-status-pulse {
  background-color: color-mix(in sRGB, var(--modus-wc-color-info) 30%, transparent);
}
modus-wc-status .modus-wc-status.modus-wc-status--info .modus-wc-status-label {
  color: var(--modus-wc-color-info);
}
modus-wc-status .modus-wc-status.modus-wc-status--inactive .modus-wc-status-dot {
  background-color: var(--modus-wc-color-base-content-low-contrast);
}
modus-wc-status .modus-wc-status.modus-wc-status--inactive .modus-wc-status-pulse {
  background-color: color-mix(in sRGB, var(--modus-wc-color-base-content-low-contrast) 30%, transparent);
}
modus-wc-status .modus-wc-status.modus-wc-status--inactive .modus-wc-status-label {
  color: var(--modus-wc-color-base-content-low-contrast);
}
modus-wc-status .modus-wc-status.modus-wc-status--no-pulse .modus-wc-status-pulse {
  display: none;
}
@media (prefers-reduced-motion: reduce) {
  modus-wc-status .modus-wc-status .modus-wc-status-pulse {
    animation: none;
    display: none;
  }
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-stepper {
  /* Active ring: primary pale #c5e1f5 at 60% opacity. */
  --modus-wc-stepper-active-ring: color-mix(in srgb, #c5e1f5 60%, transparent);
}

modus-wc-stepper .modus-wc-steps {
  overflow: visible;
}

modus-wc-stepper .modus-wc-steps .modus-wc-step {
  --color-base-300: var(--modus-wc-color-base-200);
  overflow: visible;
}

modus-wc-stepper .modus-wc-steps:not(.modus-wc-steps-vertical) .modus-wc-step {
  /* stylelint-disable scss/operator-no-newline-after */
  grid-template-rows: calc(var(--modus-wc-size-sm) + var(--modus-wc-spacing-lg) + var(--modus-wc-spacing-xs)) 1fr;
  /* stylelint-enable scss/operator-no-newline-after */
}

/* Horizontal connector starts at the indicator and runs toward the next step. */
modus-wc-stepper .modus-wc-steps:not(.modus-wc-steps-vertical) .modus-wc-step::before {
  align-self: center;
  content: "";
  height: var(--modus-wc-border-width-sm);
  inset-inline-start: 50%;
  justify-self: start;
  margin-inline-start: 0;
  position: relative;
  transform: none;
  width: 100%;
}

/* Vertical connector is centered on the indicator and runs downward. */
modus-wc-stepper .modus-wc-steps.modus-wc-steps-vertical {
  padding-block-start: calc(var(--modus-wc-border-width-md) * 2);
}

modus-wc-stepper .modus-wc-steps.modus-wc-steps-vertical .modus-wc-step::before {
  align-self: start;
  content: "";
  height: 100%;
  inset-block-start: calc(var(--modus-wc-size-sm) / 2);
  inset-inline-start: auto;
  justify-self: center;
  margin-inline-start: 0;
  position: relative;
  transform: none;
  width: var(--modus-wc-border-width-sm);
}

/* No connector after the last step, or after a step that opts out. */
modus-wc-stepper .modus-wc-steps .modus-wc-step:last-child::before,
modus-wc-stepper .modus-wc-steps .modus-wc-step.modus-wc-step-no-connector::before {
  content: none;
}

modus-wc-stepper .modus-wc-stepper-interactive .modus-wc-step::before,
modus-wc-stepper .modus-wc-stepper-interactive .modus-wc-step::after {
  pointer-events: none;
}

modus-wc-stepper .modus-wc-stepper-step-button {
  appearance: none;
  background: transparent;
  border: none;
  cursor: pointer;
  grid-column-start: 1;
  grid-row-start: 1;
  height: 44px;
  margin: 0;
  padding: 0;
  place-self: center;
  position: relative;
  width: 44px;
  z-index: 2;
}

modus-wc-stepper .modus-wc-stepper-step-button:focus-visible {
  outline: none;
}

modus-wc-stepper .modus-wc-steps .modus-wc-stepper-step-text {
  color: var(--modus-wc-color-base-inverted);
  display: flex;
  flex-direction: column;
  gap: 3px;
}

modus-wc-stepper .modus-wc-steps .modus-wc-stepper-step-label {
  font-weight: var(--modus-wc-font-weight-bold);
  line-height: var(--modus-wc-line-height-md);
}

modus-wc-stepper .modus-wc-steps .modus-wc-stepper-step-sublabel {
  font-weight: var(--modus-wc-font-weight-normal);
  line-height: var(--modus-wc-line-height-md);
}

/* Color-only steps. These are not the default state styling. */
modus-wc-stepper .modus-wc-steps > .modus-wc-step.modus-wc-step-primary::before {
  background-color: var(--modus-wc-color-primary);
}

modus-wc-stepper .modus-wc-steps > .modus-wc-step.modus-wc-step-secondary::before {
  background-color: var(--modus-wc-color-secondary);
}

modus-wc-stepper .modus-wc-steps > .modus-wc-step.modus-wc-step-accent::before {
  background-color: var(--modus-wc-color-accent);
}

modus-wc-stepper .modus-wc-steps > .modus-wc-step.modus-wc-step-info::before {
  background-color: var(--modus-wc-color-info);
}

modus-wc-stepper .modus-wc-steps > .modus-wc-step.modus-wc-step-success::before {
  background-color: var(--modus-wc-color-success);
}

modus-wc-stepper .modus-wc-steps > .modus-wc-step.modus-wc-step-warning::before {
  background-color: var(--modus-wc-color-warning);
}

modus-wc-stepper .modus-wc-steps > .modus-wc-step.modus-wc-step-error::before {
  background-color: var(--modus-wc-color-error);
}

modus-wc-stepper .modus-wc-steps > .modus-wc-step.modus-wc-step-neutral::before {
  background-color: var(--modus-wc-color-neutral);
}

/* State owns the connector, including when a color class is also present.
   The line after the active step is base 200, same as pending. */
modus-wc-stepper .modus-wc-steps > .modus-wc-step.modus-wc-step-completed::before {
  background-color: var(--modus-wc-color-primary);
}

modus-wc-stepper .modus-wc-steps > .modus-wc-step.modus-wc-step-active::before,
modus-wc-stepper .modus-wc-steps > .modus-wc-step.modus-wc-step-pending::before {
  background-color: var(--modus-wc-color-base-200);
}

/* ::before is the connector. ::after is the step indicator. */
modus-wc-stepper .modus-wc-steps .modus-wc-step-completed::after,
modus-wc-stepper .modus-wc-steps .modus-wc-step-active::after {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}

modus-wc-stepper .modus-wc-steps .modus-wc-step-pending::after {
  background-color: var(--modus-wc-color-base-200);
  color: var(--modus-wc-color-base-content);
}

modus-wc-stepper .modus-wc-steps .modus-wc-step-active::after {
  box-shadow: 0 0 0 calc(var(--modus-wc-border-width-md) * 2) var(--modus-wc-stepper-active-ring);
}

modus-wc-stepper .modus-wc-steps .modus-wc-step-active .modus-wc-stepper-step-text {
  color: var(--modus-wc-color-primary);
}

modus-wc-stepper .modus-wc-steps .modus-wc-stepper-step-icon {
  block-size: var(--modus-wc-size-sm);
  color: var(--modus-wc-color-primary-content);
  grid-column-start: 1;
  grid-row-start: 1;
  place-self: center;
  position: relative;
  z-index: 2;
}

modus-wc-stepper .modus-wc-steps-vertical .modus-wc-step {
  align-items: start;
}

modus-wc-stepper .modus-wc-steps-vertical .modus-wc-step::after,
modus-wc-stepper .modus-wc-steps-vertical .modus-wc-stepper-step-button,
modus-wc-stepper .modus-wc-steps-vertical .modus-wc-stepper-step-icon {
  align-self: start;
  justify-self: center;
}

modus-wc-stepper .modus-wc-steps-vertical .modus-wc-stepper-step-text {
  padding-block-start: 5px;
  text-align: start;
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-switch.modus-wc-switch-host {
  --radius-selector: 32px;
  align-items: center;
  display: flex;
}
modus-wc-switch.modus-wc-switch-host .modus-wc-input-label {
  font-weight: var(--modus-wc-font-weight-normal);
  padding-inline-start: var(--modus-wc-spacing-md);
}

modus-wc-switch .modus-wc-toggle {
  --handleoffset: 1.25rem;
  --handleoffsetcalculator: 0;
  --modus-wc-toggle-padding: 2px;
  --modus-wc-toggle-thumb: var(--modus-wc-color-gray-0);
  appearance: none;
  border-radius: var(--radius-selector);
  cursor: pointer;
  display: inline-block;
  flex-shrink: 0;
  position: relative;
  vertical-align: middle;
}
modus-wc-switch .modus-wc-toggle::before {
  background-color: var(--modus-wc-toggle-thumb);
  border-radius: var(--radius-selector);
  content: "";
  height: calc(100% - var(--modus-wc-toggle-padding) * 2);
  inset-inline-start: var(--modus-wc-toggle-padding);
  pointer-events: none;
  position: absolute;
  top: var(--modus-wc-toggle-padding);
  transition: translate 0.2s ease, background-color 0.15s ease;
  translate: var(--handleoffsetcalculator) 0;
  width: calc(100% - var(--handleoffset) - var(--modus-wc-toggle-padding) * 2);
}
modus-wc-switch .modus-wc-toggle:checked:not(:indeterminate), modus-wc-switch .modus-wc-toggle[aria-checked=true]:not([aria-checked=mixed]) {
  --handleoffsetcalculator: var(--handleoffset);
}
modus-wc-switch .modus-wc-toggle:disabled {
  cursor: not-allowed;
}
modus-wc-switch .modus-wc-toggle:focus {
  border-color: var(--modus-wc-color-base-200);
}

[data-theme=modus-classic-light] modus-wc-switch .modus-wc-toggle,
[data-theme=modus-classic-dark] modus-wc-switch .modus-wc-toggle {
  background-color: var(--modus-wc-color-white);
  border: none;
  color: var(--modus-wc-color-gray-4);
  outline-color: var(--modus-wc-color-highlight-blue);
  --input-color: var(--modus-wc-color-gray-4);
  --modus-wc-toggle-thumb: var(--input-color);
}
[data-theme=modus-classic-light] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-xs,
[data-theme=modus-classic-dark] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-xs {
  --handleoffset: var(--modus-wc-spacing-sm);
  height: var(--modus-wc-spacing-lg);
  width: var(--modus-wc-spacing-xl);
}
[data-theme=modus-classic-light] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-xs ~ modus-wc-input-label .modus-wc-input-label,
[data-theme=modus-classic-dark] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-xs ~ modus-wc-input-label .modus-wc-input-label {
  font-size: var(--modus-wc-font-size-sm);
  line-height: var(--modus-wc-font-size-2xl);
}
[data-theme=modus-classic-light] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-sm,
[data-theme=modus-classic-dark] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-sm {
  --handleoffset: 1rem;
  height: 1rem;
  width: 2rem;
}
[data-theme=modus-classic-light] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-md,
[data-theme=modus-classic-dark] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-md {
  --handleoffset: 1.25rem;
  height: 1.25rem;
  width: 2.5rem;
}
[data-theme=modus-classic-light] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-lg,
[data-theme=modus-classic-dark] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-lg {
  --handleoffset: 1.5rem;
  height: 1.5rem;
  width: 3rem;
}
[data-theme=modus-classic-light] modus-wc-switch .modus-wc-toggle:checked,
[data-theme=modus-classic-dark] modus-wc-switch .modus-wc-toggle:checked {
  --input-color: var(--modus-wc-color-blue-light);
  --modus-wc-toggle-thumb: var(--input-color);
  color: var(--modus-wc-color-blue-light);
}
[data-theme=modus-classic-light] modus-wc-switch .modus-wc-toggle:not(:disabled):hover:not(:checked),
[data-theme=modus-classic-dark] modus-wc-switch .modus-wc-toggle:not(:disabled):hover:not(:checked) {
  background-color: var(--modus-wc-color-white);
  outline: 2px solid var(--modus-wc-color-blue-light);
  outline-offset: -2px;
}
[data-theme=modus-classic-light] modus-wc-switch .modus-wc-toggle:not(:disabled):hover:checked,
[data-theme=modus-classic-dark] modus-wc-switch .modus-wc-toggle:not(:disabled):hover:checked {
  background-color: var(--modus-wc-color-white);
  --input-color: var(--modus-wc-color-trimble-blue);
  --modus-wc-toggle-thumb: var(--input-color);
}
[data-theme=modus-classic-light] modus-wc-switch .modus-wc-toggle:not(:disabled):focus-visible,
[data-theme=modus-classic-dark] modus-wc-switch .modus-wc-toggle:not(:disabled):focus-visible {
  outline: 2px solid var(--modus-wc-color-highlight-blue);
  outline-offset: 2px;
}
[data-theme=modus-classic-light] modus-wc-switch .modus-wc-toggle:disabled,
[data-theme=modus-classic-dark] modus-wc-switch .modus-wc-toggle:disabled {
  background-color: var(--modus-wc-color-white);
}
[data-theme=modus-classic-light] modus-wc-switch .modus-wc-toggle:disabled:not(:checked),
[data-theme=modus-classic-dark] modus-wc-switch .modus-wc-toggle:disabled:not(:checked) {
  --input-color: var(--modus-wc-color-base-300);
  --modus-wc-toggle-thumb: var(--input-color);
  opacity: 0.5;
}

[data-theme=modus-classic-dark] modus-wc-switch .modus-wc-toggle:checked {
  --input-color: var(--modus-wc-color-highlight-blue);
  --modus-wc-toggle-thumb: var(--input-color);
  color: var(--modus-wc-color-highlight-blue);
}
[data-theme=modus-classic-dark] modus-wc-switch .modus-wc-toggle:not(:disabled):hover:not(:checked) {
  background-color: var(--modus-wc-color-white);
  outline: 2px solid var(--modus-wc-color-highlight-blue);
  outline-offset: -2px;
}
[data-theme=modus-classic-dark] modus-wc-switch .modus-wc-toggle:not(:disabled):hover:checked {
  background-color: var(--modus-wc-color-white);
  --input-color: var(--modus-wc-color-blue-light);
  --modus-wc-toggle-thumb: var(--input-color);
}

[data-theme=connect-light] modus-wc-switch .modus-wc-toggle,
[data-theme=connect-dark] modus-wc-switch .modus-wc-toggle {
  background-color: var(--modus-wc-color-white);
  border: none;
  color: var(--modus-wc-color-gray-4);
  outline-color: var(--modus-wc-color-highlight-blue);
  --input-color: var(--modus-wc-color-gray-4);
  --modus-wc-toggle-thumb: var(--input-color);
}
[data-theme=connect-light] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-xs,
[data-theme=connect-dark] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-xs {
  --handleoffset: var(--modus-wc-spacing-sm);
  height: var(--modus-wc-spacing-lg);
  width: var(--modus-wc-spacing-xl);
}
[data-theme=connect-light] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-xs ~ modus-wc-input-label .modus-wc-input-label,
[data-theme=connect-dark] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-xs ~ modus-wc-input-label .modus-wc-input-label {
  font-size: var(--modus-wc-font-size-sm);
  line-height: var(--modus-wc-font-size-2xl);
}
[data-theme=connect-light] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-sm,
[data-theme=connect-dark] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-sm {
  --handleoffset: 1rem;
  height: 1rem;
  width: 2rem;
}
[data-theme=connect-light] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-md,
[data-theme=connect-dark] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-md {
  --handleoffset: 1.25rem;
  height: 1.25rem;
  width: 2.5rem;
}
[data-theme=connect-light] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-lg,
[data-theme=connect-dark] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-lg {
  --handleoffset: 1.5rem;
  height: 1.5rem;
  width: 3rem;
}
[data-theme=connect-light] modus-wc-switch .modus-wc-toggle:checked,
[data-theme=connect-dark] modus-wc-switch .modus-wc-toggle:checked {
  --input-color: var(--modus-wc-color-blue-light);
  --modus-wc-toggle-thumb: var(--input-color);
  color: var(--modus-wc-color-blue-light);
}
[data-theme=connect-light] modus-wc-switch .modus-wc-toggle:not(:disabled):hover:not(:checked),
[data-theme=connect-dark] modus-wc-switch .modus-wc-toggle:not(:disabled):hover:not(:checked) {
  background-color: var(--modus-wc-color-white);
  outline: 2px solid var(--modus-wc-color-blue-light);
  outline-offset: -2px;
}
[data-theme=connect-light] modus-wc-switch .modus-wc-toggle:not(:disabled):hover:checked,
[data-theme=connect-dark] modus-wc-switch .modus-wc-toggle:not(:disabled):hover:checked {
  background-color: var(--modus-wc-color-white);
  --input-color: var(--modus-wc-color-trimble-blue);
  --modus-wc-toggle-thumb: var(--input-color);
}
[data-theme=connect-light] modus-wc-switch .modus-wc-toggle:not(:disabled):focus-visible,
[data-theme=connect-dark] modus-wc-switch .modus-wc-toggle:not(:disabled):focus-visible {
  outline: 2px solid var(--modus-wc-color-highlight-blue);
  outline-offset: 2px;
}
[data-theme=connect-light] modus-wc-switch .modus-wc-toggle:disabled,
[data-theme=connect-dark] modus-wc-switch .modus-wc-toggle:disabled {
  background-color: var(--modus-wc-color-white);
}
[data-theme=connect-light] modus-wc-switch .modus-wc-toggle:disabled:not(:checked),
[data-theme=connect-dark] modus-wc-switch .modus-wc-toggle:disabled:not(:checked) {
  --input-color: var(--modus-wc-color-base-300);
  --modus-wc-toggle-thumb: var(--input-color);
  opacity: 0.5;
}

[data-theme=connect-dark] modus-wc-switch .modus-wc-toggle:checked {
  --input-color: var(--modus-wc-color-highlight-blue);
  --modus-wc-toggle-thumb: var(--input-color);
  color: var(--modus-wc-color-highlight-blue);
}
[data-theme=connect-dark] modus-wc-switch .modus-wc-toggle:not(:disabled):hover:not(:checked) {
  background-color: var(--modus-wc-color-white);
  outline: 2px solid var(--modus-wc-color-highlight-blue);
  outline-offset: -2px;
}
[data-theme=connect-dark] modus-wc-switch .modus-wc-toggle:not(:disabled):hover:checked {
  background-color: var(--modus-wc-color-white);
  --input-color: var(--modus-wc-color-blue-light);
  --modus-wc-toggle-thumb: var(--input-color);
}

[data-theme=modus-modern-light] modus-wc-switch modus-wc-input-label .modus-wc-input-label,
[data-theme=modus-modern-dark] modus-wc-switch modus-wc-input-label .modus-wc-input-label {
  color: var(--modus-wc-color-gray-10);
  padding-inline-start: var(--modus-wc-spacing-sm);
}
[data-theme=modus-modern-light] modus-wc-switch .modus-wc-toggle,
[data-theme=modus-modern-dark] modus-wc-switch .modus-wc-toggle {
  background-color: var(--modus-wc-color-white);
  border: none;
  box-shadow: 0 0 0 var(--modus-wc-border-width-xs) var(--modus-wc-color-base-200) inset;
  --modus-wc-toggle-thumb: var(--modus-wc-color-gray-0);
}
[data-theme=modus-modern-light] modus-wc-switch .modus-wc-toggle:indeterminate,
[data-theme=modus-modern-dark] modus-wc-switch .modus-wc-toggle:indeterminate {
  --modus-wc-toggle-thumb: var(--modus-wc-color-base-300);
}
[data-theme=modus-modern-light] modus-wc-switch .modus-wc-toggle:indeterminate::before,
[data-theme=modus-modern-dark] modus-wc-switch .modus-wc-toggle:indeterminate::before {
  translate: calc(var(--handleoffset) / 2) 0;
  width: calc(100% - var(--handleoffset) - var(--modus-wc-toggle-padding) * 4);
}
[data-theme=modus-modern-light] modus-wc-switch .modus-wc-toggle:checked,
[data-theme=modus-modern-dark] modus-wc-switch .modus-wc-toggle:checked {
  background-color: var(--modus-wc-color-primary);
  --modus-wc-toggle-thumb: var(--modus-wc-color-white);
}
[data-theme=modus-modern-light] modus-wc-switch .modus-wc-toggle:focus-visible,
[data-theme=modus-modern-dark] modus-wc-switch .modus-wc-toggle:focus-visible {
  outline: var(--modus-wc-border-width-sm) solid var(--modus-wc-color-primary);
  outline-offset: var(--modus-wc-border-width-sm);
}
[data-theme=modus-modern-light] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-xs,
[data-theme=modus-modern-dark] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-xs {
  --handleoffset: var(--modus-wc-spacing-sm);
  height: var(--modus-wc-spacing-lg);
  width: var(--modus-wc-spacing-xl);
}
[data-theme=modus-modern-light] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-xs ~ modus-wc-input-label .modus-wc-input-label,
[data-theme=modus-modern-dark] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-xs ~ modus-wc-input-label .modus-wc-input-label {
  font-size: var(--modus-wc-font-size-sm);
  line-height: var(--modus-wc-font-size-2xl);
}
[data-theme=modus-modern-light] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-sm,
[data-theme=modus-modern-dark] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-sm {
  --handleoffset: var(--modus-wc-spacing-md);
  height: var(--modus-wc-font-size-2xl);
  width: var(--modus-wc-spacing-2xl);
}
[data-theme=modus-modern-light] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-sm ~ modus-wc-input-label .modus-wc-input-label,
[data-theme=modus-modern-dark] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-sm ~ modus-wc-input-label .modus-wc-input-label {
  font-size: var(--modus-wc-font-size-md);
  line-height: var(--modus-wc-line-height-md);
}
[data-theme=modus-modern-light] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-md,
[data-theme=modus-modern-dark] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-md {
  --handleoffset: var(--modus-wc-spacing-lg);
  height: var(--modus-wc-spacing-xl);
  width: var(--modus-wc-size-md);
}
[data-theme=modus-modern-light] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-md ~ modus-wc-input-label .modus-wc-input-label,
[data-theme=modus-modern-dark] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-md ~ modus-wc-input-label .modus-wc-input-label {
  font-size: var(--modus-wc-font-size-lg);
  line-height: var(--modus-wc-line-height-md);
}
[data-theme=modus-modern-light] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-lg,
[data-theme=modus-modern-dark] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-lg {
  --handleoffset: var(--modus-wc-spacing-xl);
  height: var(--modus-wc-spacing-2xl);
  width: var(--modus-wc-size-xl);
}
[data-theme=modus-modern-light] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-lg ~ modus-wc-input-label .modus-wc-input-label,
[data-theme=modus-modern-dark] modus-wc-switch .modus-wc-toggle.modus-wc-toggle-lg ~ modus-wc-input-label .modus-wc-input-label {
  font-size: var(--modus-wc-font-size-xl);
  line-height: var(--modus-wc-line-height-lg);
}

[data-theme=modus-modern-light] modus-wc-switch .modus-wc-toggle:disabled:not(:checked) {
  --modus-wc-toggle-thumb: var(--modus-wc-color-base-300);
}
[data-theme=modus-modern-light] modus-wc-switch .modus-wc-toggle:checked {
  box-shadow: none;
}

[data-theme=modus-modern-dark] modus-wc-switch modus-wc-input-label .modus-wc-input-label {
  color: var(--modus-wc-color-gray-light);
}
[data-theme=modus-modern-dark] modus-wc-switch .modus-wc-toggle {
  box-shadow: 0 0 0 var(--modus-wc-border-width-xs) var(--modus-wc-color-base-300) inset;
  --modus-wc-toggle-thumb: var(--modus-wc-color-gray-9);
}
[data-theme=modus-modern-dark] modus-wc-switch .modus-wc-toggle:checked {
  background-color: var(--modus-wc-color-primary);
  box-shadow: none;
  --modus-wc-toggle-thumb: var(--modus-wc-color-white);
}
[data-theme=modus-modern-dark] modus-wc-switch .modus-wc-toggle:disabled:not(:checked) {
  --modus-wc-toggle-thumb: var(--modus-wc-color-base-300);
  opacity: 0.8;
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-tabs .modus-wc-tab modus-wc-icon + span,
modus-wc-tabs .modus-wc-tab span + modus-wc-icon {
  padding-inline-start: var(--modus-wc-spacing-xs);
}

modus-wc-tabs .modus-wc-tabs {
  align-items: flex-end;
  display: inline-flex;
  flex-wrap: wrap;
  font-weight: var(--modus-wc-font-weight-bold);
  gap: 0;
}
modus-wc-tabs .modus-wc-tabs-xs {
  height: var(--modus-wc-size-xs);
  min-height: var(--modus-wc-size-xs);
}
modus-wc-tabs .modus-wc-tabs-sm {
  height: var(--modus-wc-size-sm);
  min-height: var(--modus-wc-size-sm);
}
modus-wc-tabs .modus-wc-tabs-md {
  height: var(--modus-wc-size-md);
  min-height: var(--modus-wc-size-md);
}
modus-wc-tabs .modus-wc-tabs-lg {
  height: var(--modus-wc-size-lg);
  min-height: var(--modus-wc-size-lg);
}
modus-wc-tabs .modus-wc-tabs-xl {
  height: var(--modus-wc-size-xl);
  min-height: var(--modus-wc-size-xl);
}
modus-wc-tabs .modus-wc-tabs modus-wc-icon .modus-wc-icon--xs {
  line-height: calc(var(--modus-wc-line-height-xs) + 0.25rem);
}
modus-wc-tabs .modus-wc-tabs modus-wc-icon .modus-wc-icon--sm {
  line-height: calc(var(--modus-wc-line-height-sm) + 0.25rem);
}
modus-wc-tabs .modus-wc-tabs modus-wc-icon .modus-wc-icon--md {
  line-height: calc(var(--modus-wc-line-height-md) + 0.25rem);
}
modus-wc-tabs .modus-wc-tabs modus-wc-icon .modus-wc-icon--lg {
  line-height: calc(var(--modus-wc-line-height-lg) + 0.25rem);
}
modus-wc-tabs .modus-wc-tabs.modus-wc-tabs-bordered {
  border-bottom: var(--modus-wc-border-width-xs) solid var(--modus-wc-color-base-200);
}
modus-wc-tabs .modus-wc-tabs.modus-wc-tabs-bordered > .modus-wc-tab {
  border-bottom: var(--modus-wc-border-width-lg) solid transparent;
  color: var(--modus-wc-color-base-content-low-contrast);
  margin-bottom: calc(-1 * var(--modus-wc-border-width-xs));
}
modus-wc-tabs .modus-wc-tabs.modus-wc-tabs-bordered > .modus-wc-tab:is(.modus-wc-tab-active, [aria-selected=true]):not(.modus-wc-tab-disabled):not([disabled]) {
  background-color: var(--modus-wc-color-base-page);
  border-bottom-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary);
}
modus-wc-tabs .modus-wc-tabs.modus-wc-tabs-boxed {
  background: var(--modus-wc-color-base-100);
  border-radius: var(--modus-wc-border-radius-tab);
}
modus-wc-tabs .modus-wc-tabs.modus-wc-tabs-boxed.modus-wc-tabs {
  align-items: stretch;
  height: inherit;
}
modus-wc-tabs .modus-wc-tabs.modus-wc-tabs-boxed > .modus-wc-tab {
  border-radius: var(--modus-wc-border-radius-tab);
  height: inherit;
  min-height: var(--modus-wc-input-height-sm);
}
modus-wc-tabs .modus-wc-tabs.modus-wc-tabs-boxed > .modus-wc-tab:is(.modus-wc-tab-active, [aria-selected=true]):not(.modus-wc-tab-disabled):not([disabled]) {
  background: var(--modus-wc-color-primary);
  border-radius: var(--modus-wc-border-radius-tab);
  color: var(--modus-wc-color-primary-content);
}
modus-wc-tabs .modus-wc-tabs.modus-wc-tabs-lifted > .modus-wc-tab {
  border-top-left-radius: var(--modus-wc-border-radius-tab);
  border-top-right-radius: var(--modus-wc-border-radius-tab);
}

[data-theme=modus-modern-light] modus-wc-tabs .modus-wc-tabs,
[data-theme=modus-modern-dark] modus-wc-tabs .modus-wc-tabs {
  font-weight: var(--modus-wc-font-weight-semibold);
}

[data-theme=modus-modern-light] modus-wc-tabs .modus-wc-tab-active,
[data-theme=modus-modern-dark] modus-wc-tabs .modus-wc-tab-active,
[data-theme=connect-light] modus-wc-tabs .modus-wc-tab-active,
[data-theme=connect-dark] modus-wc-tabs .modus-wc-tab-active {
  background-color: transparent;
}

[data-theme=modus-modern-light] modus-wc-tabs .modus-wc-tabs.modus-wc-tabs-lifted > .modus-wc-tab:is(.modus-wc-tab-active, [aria-selected=true]):not(.modus-wc-tab-disabled):not([disabled]),
[data-theme=connect-light] modus-wc-tabs .modus-wc-tabs.modus-wc-tabs-lifted > .modus-wc-tab:is(.modus-wc-tab-active, [aria-selected=true]):not(.modus-wc-tab-disabled):not([disabled]),
[data-theme=connect-dark] modus-wc-tabs .modus-wc-tabs.modus-wc-tabs-lifted > .modus-wc-tab:is(.modus-wc-tab-active, [aria-selected=true]):not(.modus-wc-tab-disabled):not([disabled]) {
  --tab-bg: var(--modus-wc-color-base-page);
  color: var(--modus-wc-color-primary);
}

modus-wc-tabs .modus-wc-tab {
  align-items: center;
  appearance: none;
  background: transparent;
  border: none;
  border-radius: var(--tab-radius) var(--tab-radius) 0 0;
  cursor: pointer;
  display: inline-flex;
  font-size: var(--modus-wc-font-size-md);
  height: inherit;
  justify-content: center;
  min-height: var(--modus-wc-input-height-sm);
  padding-block: var(--modus-wc-spacing-sm);
  padding-inline: var(--modus-wc-spacing-md);
}
modus-wc-tabs .modus-wc-tab::before {
  content: none;
  display: none;
}
modus-wc-tabs .modus-wc-tab:hover {
  background-color: var(--modus-wc-color-base-100);
  color: var(--modus-wc-color-primary);
}
modus-wc-tabs .modus-wc-tab:focus {
  background-color: var(--modus-wc-color-base-200);
  color: var(--modus-wc-color-primary);
}
modus-wc-tabs .modus-wc-tab:active {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-tabs .modus-wc-tab-selected {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-tabs .modus-wc-tab-active {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-tabs .modus-wc-tab-open {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-tabs .modus-wc-tab.selected {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-tabs .modus-wc-tab.active {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-tabs .modus-wc-tab-disabled:hover {
  background-color: inherit;
}
modus-wc-tabs .modus-wc-tab--active {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-tabs .modus-wc-tab--selected {
  background-color: var(--modus-wc-color-primary-pale);
  color: var(--modus-wc-color-primary);
}
modus-wc-tabs .modus-wc-tab:checked {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
modus-wc-tabs .modus-wc-tab.checked {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
modus-wc-tabs .modus-wc-tab-checked {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
modus-wc-tabs .modus-wc-tab.pressed {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
modus-wc-tabs .modus-wc-tab-pressed {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
modus-wc-tabs .modus-wc-tab[aria-pressed=true] {
  background-color: var(--modus-wc-color-primary);
  color: var(--modus-wc-color-primary-content);
}
modus-wc-tabs .modus-wc-tab-active {
  background-color: var(--modus-wc-color-base-page);
  color: inherit;
}
modus-wc-tabs .modus-wc-tab:disabled, modus-wc-tabs .modus-wc-tab.modus-wc-tab-disabled {
  cursor: not-allowed;
  opacity: 0.4;
  pointer-events: none;
}

[data-theme=modus-classic-light] modus-wc-tabs .modus-wc-tab {
  --tab-color: var(--modus-wc-color-trimble-gray);
  --tab-bg: var(--modus-wc-color-white);
  border-color: var(--modus-wc-color-gray-2);
}
[data-theme=modus-classic-light] modus-wc-tabs .modus-wc-tab:not(.modus-wc-tab-active):not(.modus-wc-tab-disabled):hover {
  background-color: var(--modus-wc-color-blue-pale);
}
[data-theme=modus-classic-light] modus-wc-tabs .modus-wc-tab:not(.modus-wc-tab-disabled):active {
  --tab-color: var(--modus-wc-color-gray-10);
  --tab-border: var(
    --modus-wc-border-width-xs
  );
  --tab-bg: var(--modus-wc-color-white);
  background-color: var(--modus-wc-color-trimble-blue-pale) !important;
}
[data-theme=modus-classic-light] modus-wc-tabs .modus-wc-tab.modus-wc-tab-active {
  --tab-color: var(--modus-wc-color-gray-10);
  --tab-bg: var(--modus-wc-color-blue-light);
  background-color: var(--modus-wc-color-white);
  --tab-border-color: var(--modus-wc-color-blue-light);
  border-color: transparent;
}

[data-theme=modus-classic-dark] modus-wc-tabs .modus-wc-tab {
  --tab-color: var(--modus-wc-color-white);
  --tab-bg: var(--modus-wc-color-gray-8);
  border-color: var(--modus-wc-color-gray-8);
}
[data-theme=modus-classic-dark] modus-wc-tabs .modus-wc-tab:not(.modus-wc-tab-active):not(.modus-wc-tab-disabled):hover {
  background-color: var(--modus-wc-color-highlight-blue-pale);
  color: var(--modus-wc-color-gray-10);
}
[data-theme=modus-classic-dark] modus-wc-tabs .modus-wc-tab:not(.modus-wc-tab-disabled):active {
  background-color: var(--modus-wc-color-highlight-blue-pale) !important;
}
[data-theme=modus-classic-dark] modus-wc-tabs .modus-wc-tab.modus-wc-tab-active {
  --tab-color: var(--modus-wc-color-white);
  --tab-bg: var(--modus-wc-color-blue-light);
  border-bottom-width: var(--modus-wc-border-width-xs);
  --tab-border-color: var(--modus-wc-color-blue-light);
  border-color: var(--modus-wc-color-highlight-blue);
}
[data-theme=modus-classic-dark] modus-wc-tabs .modus-wc-tab.modus-wc-tab-disabled {
  --tab-color: var(--modus-wc-color-gray-2);
  background-color: var(--modus-wc-color-gray-9);
}

[data-theme^=modus-modern] modus-wc-tabs .modus-wc-tab:focus-visible:not(.modus-wc-tab-active):not(.modus-wc-tab-disabled) {
  background-color: transparent;
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-text-input .modus-wc-input {
  border-bottom-width: var(--input-bottom-border-width);
  max-width: 100%;
  min-width: 0;
  overflow: clip;
  overflow-clip-margin: var(--modus-wc-border-width-sm);
}
modus-wc-text-input .modus-wc-input--error {
  border-color: var(--modus-wc-color-error) !important;
}
modus-wc-text-input .modus-wc-input--info {
  border-color: var(--modus-wc-color-info) !important;
}
modus-wc-text-input .modus-wc-input--success {
  border-color: var(--modus-wc-color-success) !important;
}
modus-wc-text-input .modus-wc-input--warning {
  border-color: var(--modus-wc-color-warning) !important;
}
modus-wc-text-input .modus-wc-input-xs {
  height: var(--modus-wc-size-xs);
  min-height: var(--modus-wc-size-xs);
}
modus-wc-text-input .modus-wc-input-sm {
  height: var(--modus-wc-size-sm);
  min-height: var(--modus-wc-size-sm);
}
modus-wc-text-input .modus-wc-input-md {
  height: var(--modus-wc-size-md);
  min-height: var(--modus-wc-size-md);
}
modus-wc-text-input .modus-wc-input-lg {
  height: var(--modus-wc-size-lg);
  min-height: var(--modus-wc-size-lg);
}
modus-wc-text-input .modus-wc-input-xl {
  height: var(--modus-wc-size-xl);
  min-height: var(--modus-wc-size-xl);
}
modus-wc-text-input .modus-wc-input input {
  background-color: var(--modus-wc-color-base-page);
  color: var(--modus-wc-color-base-inverted);
  max-width: 100%;
  min-width: 0;
}
modus-wc-text-input .modus-wc-input input[type=search]::-webkit-search-cancel-button {
  display: none;
}
modus-wc-text-input .modus-wc-input:has(> input[disabled]) > input[disabled] {
  background-color: var(--modus-wc-color-base-200);
}
modus-wc-text-input .modus-wc-input:has(> input[readonly]) > input[readonly] {
  background-color: var(--modus-wc-color-base-100);
}

modus-wc-text-input {
  max-width: 100%;
  min-width: 0;
}
modus-wc-text-input .modus-wc-input-label {
  padding-bottom: var(--modus-wc-spacing-sm);
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input {
  background-color: var(--modus-wc-color-base-page);
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-sm {
  padding: 0 var(--modus-wc-spacing-sm);
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-sm input {
  max-height: var(--modus-wc-size-xs);
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-sm .modus-wc-text-input-icon:not(.modus-wc-text-input-icon-custom) {
  height: var(--modus-wc-line-height-sm);
  width: var(--modus-wc-line-height-sm);
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-md {
  font-size: var(--modus-wc-font-size-md);
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-md .modus-wc-text-input-icon:not(.modus-wc-text-input-icon-custom) {
  height: var(--modus-wc-line-height-md);
  width: var(--modus-wc-line-height-md);
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-lg {
  font-size: var(--modus-wc-font-size-lg);
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-lg .modus-wc-text-input-icon:not(.modus-wc-text-input-icon-custom) {
  height: var(--modus-wc-line-height-lg);
  width: var(--modus-wc-line-height-lg);
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xs {
  padding: 0 var(--modus-wc-spacing-sm);
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xs input {
  max-height: var(--modus-wc-size-xs);
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xs .modus-wc-text-input-icon:not(.modus-wc-text-input-icon-custom) {
  height: var(--modus-wc-line-height-sm);
  width: var(--modus-wc-line-height-sm);
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xl .modus-wc-text-input-icon:not(.modus-wc-text-input-icon-custom) {
  height: var(--modus-wc-line-height-lg);
  width: var(--modus-wc-line-height-lg);
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-text-input-icon {
  flex-shrink: 0;
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-text-input-icon.modus-wc-text-input-icon-clear {
  cursor: pointer;
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-text-input-icon.modus-wc-text-input-icon-custom, modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-text-input-icon.modus-wc-text-input-icon-password {
  align-items: center;
  align-self: center;
  color: var(--modus-wc-color-base-content);
  display: inline-flex;
  justify-content: center;
  line-height: 0;
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-disabled .modus-wc-text-input-icon-password {
  opacity: 0.5;
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-text-input--readonly {
  background-color: var(--modus-wc-color-base-100);
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-clear-icon-container {
  align-items: center;
  display: flex;
  justify-content: center;
  min-width: var(--modus-wc-line-height-md);
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-clear-icon-container.modus-wc-clear-icon-hidden {
  pointer-events: none;
  visibility: hidden;
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-clear-icon-container.modus-wc-clear-icon-visible {
  visibility: visible;
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-password-toggle-container {
  align-items: center;
  align-self: center;
  display: flex;
  flex-shrink: 0;
  justify-content: center;
  line-height: 0;
  max-height: 100%;
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-password-toggle-container modus-wc-button {
  display: inline-flex;
  line-height: 0;
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-password-toggle-container .modus-wc-btn {
  box-sizing: border-box;
  min-height: 0;
  padding: 0;
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-password-toggle-container .modus-wc-btn.modus-wc-btn-xs {
  height: var(--modus-wc-size-xs);
  max-height: var(--modus-wc-size-xs);
  width: var(--modus-wc-size-xs);
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-password-toggle-container .modus-wc-btn.modus-wc-btn-sm {
  height: var(--modus-wc-size-sm);
  max-height: var(--modus-wc-size-sm);
  width: var(--modus-wc-size-sm);
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-password-toggle-container .modus-wc-btn:hover, modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-password-toggle-container .modus-wc-btn:active, modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-password-toggle-container .modus-wc-btn:focus, modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-password-toggle-container .modus-wc-btn[aria-pressed=true], modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-password-toggle-container .modus-wc-btn.modus-wc-btn-active {
  background-color: transparent;
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-password-toggle-container .modus-wc-btn:focus-visible {
  background-color: transparent;
  border: var(--modus-wc-border-width-sm) solid var(--modus-wc-color-base-content);
  box-shadow: none;
  outline: none;
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-password-toggle-container modus-wc-icon,
modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-password-toggle-container modus-wc-icon i {
  color: var(--modus-wc-color-base-content);
  display: inline-flex;
  line-height: 0;
}
modus-wc-text-input .modus-wc-text-input.modus-wc-input:has(.modus-wc-password-toggle-container .modus-wc-btn:focus-visible) {
  box-shadow: none;
  outline: none;
}

[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-input-label,
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-input-label {
  color: var(--modus-wc-color-accent);
  padding-bottom: var(--modus-wc-spacing-xs);
}

[data-theme=modus-modern-light] modus-wc-text-input:has(.modus-wc-input-xs) .modus-wc-input-label,
[data-theme=modus-modern-dark] modus-wc-text-input:has(.modus-wc-input-xs) .modus-wc-input-label {
  font-size: var(--modus-wc-font-size-sm);
  line-height: 1.25rem;
}

[data-theme=modus-modern-light] modus-wc-text-input:has(.modus-wc-input-sm) .modus-wc-input-label,
[data-theme=modus-modern-dark] modus-wc-text-input:has(.modus-wc-input-sm) .modus-wc-input-label {
  font-size: var(--modus-wc-font-size-md);
  line-height: var(--modus-wc-line-height-md);
}

[data-theme=modus-modern-light] modus-wc-text-input:has(.modus-wc-input-md) .modus-wc-input-label,
[data-theme=modus-modern-dark] modus-wc-text-input:has(.modus-wc-input-md) .modus-wc-input-label {
  font-size: var(--modus-wc-font-size-lg);
  line-height: var(--modus-wc-line-height-md);
}

[data-theme=modus-modern-light] modus-wc-text-input:has(.modus-wc-input-lg) .modus-wc-input-label,
[data-theme=modus-modern-dark] modus-wc-text-input:has(.modus-wc-input-lg) .modus-wc-input-label,
[data-theme=modus-modern-light] modus-wc-text-input:has(.modus-wc-input-xl) .modus-wc-input-label,
[data-theme=modus-modern-dark] modus-wc-text-input:has(.modus-wc-input-xl) .modus-wc-input-label {
  font-size: var(--modus-wc-font-size-xl);
  line-height: var(--modus-wc-line-height-lg);
}

[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input,
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input {
  gap: var(--modus-wc-spacing-sm);
}
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xs,
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xs {
  font-size: var(--modus-wc-font-size-sm);
  height: var(--modus-wc-size-xs);
  line-height: 1.25rem;
  min-height: var(--modus-wc-size-xs);
  padding: var(--modus-wc-spacing-xs) var(--modus-wc-spacing-sm);
}
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xs input,
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xs input::placeholder,
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xs input,
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xs input::placeholder {
  line-height: 1.25rem;
}
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xs .modus-wc-text-input-icon:not(.modus-wc-text-input-icon-custom),
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xs .modus-wc-text-input-icon:not(.modus-wc-text-input-icon-custom) {
  height: var(--modus-wc-line-height-sm);
  width: var(--modus-wc-line-height-sm);
}
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xs .modus-wc-clear-icon-container,
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xs .modus-wc-clear-icon-container {
  min-width: var(--modus-wc-line-height-sm);
}
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-sm,
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-sm {
  font-size: var(--modus-wc-font-size-md);
  height: var(--modus-wc-size-sm);
  line-height: var(--modus-wc-line-height-md);
  min-height: var(--modus-wc-size-sm);
  padding: var(--modus-wc-spacing-xs) var(--modus-wc-spacing-md);
}
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-sm input,
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-sm input::placeholder,
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-sm input,
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-sm input::placeholder {
  line-height: var(--modus-wc-line-height-md);
}
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-sm .modus-wc-text-input-icon:not(.modus-wc-text-input-icon-custom),
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-sm .modus-wc-text-input-icon:not(.modus-wc-text-input-icon-custom) {
  height: var(--modus-wc-line-height-sm);
  width: var(--modus-wc-line-height-sm);
}
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-sm .modus-wc-clear-icon-container,
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-sm .modus-wc-clear-icon-container {
  min-width: var(--modus-wc-line-height-sm);
}
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-md,
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-md {
  font-size: var(--modus-wc-font-size-lg);
  height: var(--modus-wc-size-md);
  line-height: var(--modus-wc-line-height-md);
  min-height: var(--modus-wc-size-md);
  padding: var(--modus-wc-spacing-md) var(--modus-wc-spacing-lg);
}
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-md input,
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-md input::placeholder,
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-md input,
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-md input::placeholder {
  line-height: var(--modus-wc-line-height-md);
}
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-md .modus-wc-text-input-icon:not(.modus-wc-text-input-icon-custom),
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-md .modus-wc-text-input-icon:not(.modus-wc-text-input-icon-custom) {
  height: var(--modus-wc-line-height-md);
  width: var(--modus-wc-line-height-md);
}
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-md .modus-wc-clear-icon-container,
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-md .modus-wc-clear-icon-container {
  min-width: var(--modus-wc-line-height-md);
}
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-lg,
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-lg {
  font-size: var(--modus-wc-font-size-xl);
  height: var(--modus-wc-size-lg);
  line-height: var(--modus-wc-line-height-lg);
  min-height: var(--modus-wc-size-lg);
  padding: var(--modus-wc-spacing-lg) var(--modus-wc-spacing-xl);
}
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-lg input,
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-lg input::placeholder,
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-lg input,
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-lg input::placeholder {
  line-height: var(--modus-wc-line-height-lg);
}
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-lg .modus-wc-text-input-icon:not(.modus-wc-text-input-icon-custom),
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-lg .modus-wc-text-input-icon:not(.modus-wc-text-input-icon-custom) {
  height: var(--modus-wc-line-height-lg);
  width: var(--modus-wc-line-height-lg);
}
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-lg .modus-wc-clear-icon-container,
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-lg .modus-wc-clear-icon-container {
  min-width: var(--modus-wc-line-height-lg);
}
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xl,
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xl {
  font-size: var(--modus-wc-font-size-xl);
  height: var(--modus-wc-size-xl);
  line-height: var(--modus-wc-line-height-lg);
  min-height: var(--modus-wc-size-xl);
  padding: var(--modus-wc-spacing-lg) var(--modus-wc-spacing-xl);
}
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xl input,
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xl input::placeholder,
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xl input,
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xl input::placeholder {
  line-height: var(--modus-wc-line-height-lg);
}
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xl .modus-wc-text-input-icon:not(.modus-wc-text-input-icon-custom),
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xl .modus-wc-text-input-icon:not(.modus-wc-text-input-icon-custom) {
  height: var(--modus-wc-line-height-lg);
  width: var(--modus-wc-line-height-lg);
}
[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xl .modus-wc-clear-icon-container,
[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xl .modus-wc-clear-icon-container {
  min-width: var(--modus-wc-line-height-lg);
}

[data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-bordered {
  border-color: rgba(23, 28, 30, 0.2);
}
@supports (background-color: color-mix(in sRGB, red 50%, blue)) {
  [data-theme=modus-modern-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-bordered {
    border-color: color-mix(in sRGB, var(--modus-wc-color-gray-10) 20%, transparent);
  }
}

[data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-bordered {
  border-color: rgba(241, 241, 246, 0.2);
}
@supports (background-color: color-mix(in sRGB, red 50%, blue)) {
  [data-theme=modus-modern-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-bordered {
    border-color: color-mix(in sRGB, var(--modus-wc-color-gray-light) 20%, transparent);
  }
}

[data-theme=modus-classic-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input,
[data-theme=modus-classic-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input {
  border-radius: var(--modus-wc-border-radius-md);
}
[data-theme=modus-classic-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xs,
[data-theme=modus-classic-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xs {
  font-size: var(--modus-wc-font-size-sm);
  height: var(--modus-wc-size-xs);
  line-height: 1.25rem;
  padding: var(--modus-wc-spacing-xs) var(--modus-wc-spacing-sm);
}
[data-theme=modus-classic-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xs input,
[data-theme=modus-classic-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xs input::placeholder,
[data-theme=modus-classic-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xs input,
[data-theme=modus-classic-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xs input::placeholder {
  line-height: 1.25rem;
}
[data-theme=modus-classic-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xs .modus-wc-text-input-icon:not(.modus-wc-text-input-icon-custom),
[data-theme=modus-classic-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xs .modus-wc-text-input-icon:not(.modus-wc-text-input-icon-custom) {
  height: var(--modus-wc-line-height-sm);
  width: var(--modus-wc-line-height-sm);
}
[data-theme=modus-classic-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xs .modus-wc-clear-icon-container,
[data-theme=modus-classic-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xs .modus-wc-clear-icon-container {
  min-width: var(--modus-wc-line-height-sm);
}
[data-theme=modus-classic-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-sm,
[data-theme=modus-classic-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-sm {
  font-size: var(--modus-wc-font-size-sm);
  height: var(--modus-wc-input-height-sm);
  line-height: var(--modus-wc-line-height-sm);
  padding: var(--modus-wc-spacing-sm) var(--modus-wc-spacing-xs);
}
[data-theme=modus-classic-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-md,
[data-theme=modus-classic-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-md {
  font-size: var(--modus-wc-font-size-md);
  height: var(--modus-wc-input-height-md);
  line-height: var(--modus-wc-line-height-md);
  padding: var(--modus-wc-spacing-sm);
}
[data-theme=modus-classic-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-lg,
[data-theme=modus-classic-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-lg {
  font-size: var(--modus-wc-font-size-lg);
  height: var(--modus-wc-input-height-lg);
  line-height: var(--modus-wc-line-height-lg);
  padding: var(--modus-wc-spacing-md) var(--modus-wc-spacing-sm);
}
[data-theme=modus-classic-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xl,
[data-theme=modus-classic-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xl {
  font-size: var(--modus-wc-font-size-xl);
  height: var(--modus-wc-size-xl);
  line-height: var(--modus-wc-line-height-lg);
  padding: var(--modus-wc-spacing-lg) var(--modus-wc-spacing-xl);
}
[data-theme=modus-classic-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xl input,
[data-theme=modus-classic-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xl input::placeholder,
[data-theme=modus-classic-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xl input,
[data-theme=modus-classic-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xl input::placeholder {
  line-height: var(--modus-wc-line-height-lg);
}
[data-theme=modus-classic-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xl .modus-wc-text-input-icon:not(.modus-wc-text-input-icon-custom),
[data-theme=modus-classic-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xl .modus-wc-text-input-icon:not(.modus-wc-text-input-icon-custom) {
  height: var(--modus-wc-line-height-lg);
  width: var(--modus-wc-line-height-lg);
}
[data-theme=modus-classic-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xl .modus-wc-clear-icon-container,
[data-theme=modus-classic-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-xl .modus-wc-clear-icon-container {
  min-width: var(--modus-wc-line-height-lg);
}
[data-theme=modus-classic-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input:focus-within,
[data-theme=modus-classic-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input:focus-within {
  border-width: var(--modus-wc-border-width-sm);
  box-shadow: none;
  outline: none;
}
[data-theme=modus-classic-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-text-input-icon.modus-wc-text-input-icon-clear:focus:not(:focus-visible),
[data-theme=modus-classic-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-text-input-icon.modus-wc-text-input-icon-clear:focus:not(:focus-visible) {
  outline: none;
}
[data-theme=modus-classic-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-text-input--readonly,
[data-theme=modus-classic-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-text-input--readonly {
  background-color: var(--modus-wc-color-base-100);
}

[data-theme=modus-classic-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-bordered:not(:disabled) {
  border-color: var(--modus-wc-color-accent);
}
[data-theme=modus-classic-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input.modus-wc-input-bordered:not(:disabled):focus-within {
  border-color: var(--modus-wc-color-blue-light);
}
[data-theme=modus-classic-light] modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-text-input-icon {
  color: var(--modus-wc-color-gray-8);
}

[data-theme=modus-classic-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input .modus-wc-text-input-icon {
  color: var(--modus-wc-color-gray-2);
}
[data-theme=modus-classic-dark] modus-wc-text-input .modus-wc-text-input.modus-wc-input:focus-within {
  border-color: var(--modus-wc-color-highlight-blue);
}

[data-theme=connect-light] modus-wc-text-input input,
[data-theme=connect-dark] modus-wc-text-input input {
  font-weight: var(--modus-wc-font-weight-normal);
}
[data-theme=connect-light] modus-wc-text-input input::placeholder,
[data-theme=connect-dark] modus-wc-text-input input::placeholder {
  color: #9d9da6;
  font-style: italic;
  font-weight: var(--modus-wc-font-weight-normal);
  opacity: 1;
}
[data-theme=connect-light] modus-wc-text-input .modus-wc-text-input,
[data-theme=connect-dark] modus-wc-text-input .modus-wc-text-input {
  border-bottom-width: var(--input-bottom-border-width);
  outline-width: 0 !important;
}
[data-theme=connect-light] modus-wc-text-input .modus-wc-text-input:not(.modus-wc-select, .modus-wc-number-input),
[data-theme=connect-dark] modus-wc-text-input .modus-wc-text-input:not(.modus-wc-select, .modus-wc-number-input) {
  padding: 0 var(--modus-wc-spacing-sm);
}
[data-theme=connect-light] modus-wc-text-input .modus-wc-text-input:focus,
[data-theme=connect-dark] modus-wc-text-input .modus-wc-text-input:focus {
  border-bottom-color: var(--modus-wc-color-primary);
  outline: none;
}
[data-theme=connect-light] modus-wc-text-input .modus-wc-text-input:focus-within,
[data-theme=connect-dark] modus-wc-text-input .modus-wc-text-input:focus-within {
  border-bottom-color: var(--modus-wc-color-primary);
  outline: none;
}

[data-theme^=modus-modern] modus-wc-text-input .modus-wc-text-input:focus-within {
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: 2px;
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
.modus-wc-input--error {
  border-color: var(--modus-wc-color-error) !important;
}
.modus-wc-input--info {
  border-color: var(--modus-wc-color-info) !important;
}
.modus-wc-input--success {
  border-color: var(--modus-wc-color-success) !important;
}
.modus-wc-input--warning {
  border-color: var(--modus-wc-color-warning) !important;
}

modus-wc-textarea[disabled], modus-wc-textarea:has(input[disabled], textarea[disabled], select[disabled]) {
  opacity: var(--modus-wc-opacity-overlay);
}
modus-wc-textarea[disabled] input:disabled,
modus-wc-textarea[disabled] textarea:disabled,
modus-wc-textarea[disabled] select:disabled, modus-wc-textarea:has(input[disabled], textarea[disabled], select[disabled]) input:disabled,
modus-wc-textarea:has(input[disabled], textarea[disabled], select[disabled]) textarea:disabled,
modus-wc-textarea:has(input[disabled], textarea[disabled], select[disabled]) select:disabled {
  opacity: 1;
}
modus-wc-textarea[disabled] modus-wc-text-input:has(input[disabled]),
modus-wc-textarea[disabled] modus-wc-textarea:has(textarea[disabled]),
modus-wc-textarea[disabled] modus-wc-select:has(select[disabled]), modus-wc-textarea:has(input[disabled], textarea[disabled], select[disabled]) modus-wc-text-input:has(input[disabled]),
modus-wc-textarea:has(input[disabled], textarea[disabled], select[disabled]) modus-wc-textarea:has(textarea[disabled]),
modus-wc-textarea:has(input[disabled], textarea[disabled], select[disabled]) modus-wc-select:has(select[disabled]) {
  opacity: 1;
}
modus-wc-textarea .modus-wc-input-label {
  padding-bottom: var(--modus-wc-spacing-sm);
}
modus-wc-textarea .modus-wc-textarea:disabled, modus-wc-textarea .modus-wc-textarea:has(> :is(input, select, textarea)[disabled]), modus-wc-textarea .modus-wc-textarea.modus-wc-input-disabled, modus-wc-textarea .modus-wc-textarea:has(.modus-wc-autocomplete-multi-select--disabled) {
  background-color: var(--modus-wc-color-base-200);
  border: none;
  color: var(--modus-wc-color-base-inverted);
}
modus-wc-textarea .modus-wc-textarea {
  color: var(--modus-wc-color-base-inverted);
}
modus-wc-textarea .modus-wc-textarea:read-only:not(:disabled) {
  background-color: var(--modus-wc-color-base-100);
}

[data-theme=modus-modern-light] modus-wc-textarea .modus-wc-textarea.modus-wc-textarea-bordered:not(:disabled) {
  border-color: rgba(23, 28, 30, 0.2);
}
@supports (background-color: color-mix(in sRGB, red 50%, blue)) {
  [data-theme=modus-modern-light] modus-wc-textarea .modus-wc-textarea.modus-wc-textarea-bordered:not(:disabled) {
    border-color: color-mix(in sRGB, var(--modus-wc-color-gray-10) 20%, transparent);
  }
}

[data-theme=modus-modern-dark] modus-wc-textarea .modus-wc-textarea.modus-wc-textarea-bordered:not(:disabled) {
  border-color: rgba(241, 241, 246, 0.2);
}
@supports (background-color: color-mix(in sRGB, red 50%, blue)) {
  [data-theme=modus-modern-dark] modus-wc-textarea .modus-wc-textarea.modus-wc-textarea-bordered:not(:disabled) {
    border-color: color-mix(in sRGB, var(--modus-wc-color-gray-light) 20%, transparent);
  }
}

[data-theme=modus-classic-light] modus-wc-textarea .modus-wc-textarea,
[data-theme=modus-classic-dark] modus-wc-textarea .modus-wc-textarea {
  border-radius: var(--modus-wc-border-radius-md);
}
[data-theme=modus-classic-light] modus-wc-textarea .modus-wc-textarea.modus-wc-textarea-sm,
[data-theme=modus-classic-dark] modus-wc-textarea .modus-wc-textarea.modus-wc-textarea-sm {
  font-size: var(--modus-wc-font-size-sm);
  padding: var(--modus-wc-spacing-sm);
}
[data-theme=modus-classic-light] modus-wc-textarea .modus-wc-textarea.modus-wc-textarea-md,
[data-theme=modus-classic-dark] modus-wc-textarea .modus-wc-textarea.modus-wc-textarea-md {
  font-size: var(--modus-wc-font-size-md);
  padding: var(--modus-wc-spacing-sm) var(--modus-wc-spacing-sm) var(--modus-wc-spacing-md) var(--modus-wc-spacing-sm);
}
[data-theme=modus-classic-light] modus-wc-textarea .modus-wc-textarea.modus-wc-textarea-lg,
[data-theme=modus-classic-dark] modus-wc-textarea .modus-wc-textarea.modus-wc-textarea-lg {
  font-size: var(--modus-wc-font-size-lg);
  padding: var(--modus-wc-spacing-md);
}
[data-theme=modus-classic-light] modus-wc-textarea .modus-wc-textarea:focus,
[data-theme=modus-classic-dark] modus-wc-textarea .modus-wc-textarea:focus {
  border-color: var(--modus-wc-color-blue-light);
  border-width: var(--modus-wc-border-width-sm);
  box-shadow: none;
  outline: none;
}

[data-theme=modus-classic-light] modus-wc-textarea .modus-wc-textarea.modus-wc-textarea-bordered:not(:disabled):not(:focus) {
  border-color: var(--modus-wc-color-gray-6);
}

[data-theme=modus-classic-dark] modus-wc-textarea .modus-wc-textarea:focus {
  border-color: var(--modus-wc-color-highlight-blue);
}

[data-theme=connect-light] modus-wc-textarea .modus-wc-textarea,
[data-theme=connect-dark] modus-wc-textarea .modus-wc-textarea {
  border-bottom-width: var(--input-bottom-border-width);
  outline-width: 0 !important;
}
[data-theme=connect-light] modus-wc-textarea .modus-wc-textarea:not(.modus-wc-select, .modus-wc-number-input),
[data-theme=connect-dark] modus-wc-textarea .modus-wc-textarea:not(.modus-wc-select, .modus-wc-number-input) {
  padding: 0 var(--modus-wc-spacing-sm);
}
[data-theme=connect-light] modus-wc-textarea .modus-wc-textarea:focus,
[data-theme=connect-dark] modus-wc-textarea .modus-wc-textarea:focus {
  border-bottom-color: var(--modus-wc-color-primary);
  outline: none;
}
[data-theme=connect-light] modus-wc-textarea .modus-wc-textarea:focus-within,
[data-theme=connect-dark] modus-wc-textarea .modus-wc-textarea:focus-within {
  border-bottom-color: var(--modus-wc-color-primary);
  outline: none;
}
[data-theme=connect-light] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--error, .modus-wc-select--error),
[data-theme=connect-dark] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--error, .modus-wc-select--error) {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-error) !important;
}
[data-theme=connect-light] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--error, .modus-wc-select--error):focus, [data-theme=connect-light] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--error, .modus-wc-select--error):focus-within,
[data-theme=connect-dark] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--error, .modus-wc-select--error):focus,
[data-theme=connect-dark] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--error, .modus-wc-select--error):focus-within {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-error) !important;
  box-shadow: none;
  outline: none;
}
[data-theme=connect-light] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--info, .modus-wc-select--info),
[data-theme=connect-dark] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--info, .modus-wc-select--info) {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-info) !important;
}
[data-theme=connect-light] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--info, .modus-wc-select--info):focus, [data-theme=connect-light] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--info, .modus-wc-select--info):focus-within,
[data-theme=connect-dark] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--info, .modus-wc-select--info):focus,
[data-theme=connect-dark] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--info, .modus-wc-select--info):focus-within {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-info) !important;
  box-shadow: none;
  outline: none;
}
[data-theme=connect-light] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--success, .modus-wc-select--success),
[data-theme=connect-dark] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--success, .modus-wc-select--success) {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-success) !important;
}
[data-theme=connect-light] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--success, .modus-wc-select--success):focus, [data-theme=connect-light] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--success, .modus-wc-select--success):focus-within,
[data-theme=connect-dark] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--success, .modus-wc-select--success):focus,
[data-theme=connect-dark] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--success, .modus-wc-select--success):focus-within {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-success) !important;
  box-shadow: none;
  outline: none;
}
[data-theme=connect-light] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--warning, .modus-wc-select--warning),
[data-theme=connect-dark] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--warning, .modus-wc-select--warning) {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-warning) !important;
}
[data-theme=connect-light] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--warning, .modus-wc-select--warning):focus, [data-theme=connect-light] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--warning, .modus-wc-select--warning):focus-within,
[data-theme=connect-dark] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--warning, .modus-wc-select--warning):focus,
[data-theme=connect-dark] modus-wc-textarea .modus-wc-textarea:is(.modus-wc-input--warning, .modus-wc-select--warning):focus-within {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-warning) !important;
  box-shadow: none;
  outline: none;
}

[data-theme^=modus-modern] modus-wc-textarea .modus-wc-textarea:focus {
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: 2px;
}
/**
* Theme switcher uses a 2-column grid: track checkbox spans both columns;
* sun and moon icons sit centered in each column on top of the track.
*/
modus-wc-theme-switcher {
  display: inline-block;
}
modus-wc-theme-switcher .modus-wc-theme-switcher-label {
  cursor: pointer;
  display: inline-grid;
  grid-template-columns: 1fr 1fr;
  height: 2rem;
  position: relative;
  width: 4.5rem;
}
modus-wc-theme-switcher .modus-wc-theme-switcher-toggle {
  --handleoffset: 2.125rem;
  --handleoffsetcalculator: 0;
  --modus-wc-theme-switcher-thumb: var(--modus-wc-color-white);
  --modus-wc-theme-switcher-track: var(--modus-wc-color-base-200);
  --modus-wc-toggle-padding: 2px;
  appearance: none;
  background-color: var(--modus-wc-theme-switcher-track);
  border: var(--modus-wc-border-width-xs) solid var(--modus-wc-color-base-200);
  border-radius: var(--modus-wc-border-radius-rounded);
  cursor: pointer;
  display: inline-block;
  grid-column: 1/-1;
  grid-row: 1;
  height: 100%;
  margin: 0;
  padding: 0;
  position: relative;
  width: 100%;
}
modus-wc-theme-switcher .modus-wc-theme-switcher-toggle::before {
  background-color: var(--modus-wc-theme-switcher-thumb);
  border-radius: var(--modus-wc-border-radius-rounded);
  box-shadow: 0 0 0 var(--modus-wc-border-width-xs) var(--modus-wc-color-base-200);
  content: "";
  height: calc(100% - var(--modus-wc-toggle-padding) * 2);
  inset-inline-start: var(--modus-wc-toggle-padding);
  pointer-events: none;
  position: absolute;
  top: var(--modus-wc-toggle-padding);
  transition: translate 0.2s ease, background-color 0.15s ease;
  translate: var(--handleoffsetcalculator) 0;
  width: calc(100% - var(--handleoffset) - var(--modus-wc-toggle-padding) * 2);
}
modus-wc-theme-switcher .modus-wc-theme-switcher-toggle:checked {
  --handleoffsetcalculator: var(--handleoffset);
}
modus-wc-theme-switcher .modus-wc-theme-switcher-toggle:focus-visible {
  outline: var(--modus-wc-border-width-sm) solid var(--modus-wc-color-primary);
  outline-offset: var(--modus-wc-border-width-sm);
}
modus-wc-theme-switcher .modus-wc-theme-switcher-icon {
  grid-row: 1;
  height: 0.875rem;
  place-self: center;
  pointer-events: none;
  width: 0.875rem;
  z-index: 1;
}
modus-wc-theme-switcher .modus-wc-theme-switcher-icon-sun {
  grid-column: 1;
}
modus-wc-theme-switcher .modus-wc-theme-switcher-icon-moon {
  grid-column: 2;
}

[data-theme=modus-modern-dark] modus-wc-theme-switcher .modus-wc-theme-switcher-toggle {
  --modus-wc-theme-switcher-thumb: var(--modus-wc-color-white);
  --modus-wc-theme-switcher-track: var(--modus-wc-color-gray-9);
  border-color: var(--modus-wc-color-black);
}
[data-theme=modus-modern-dark] modus-wc-theme-switcher .modus-wc-theme-switcher-icon {
  fill: var(--modus-wc-color-gray-9);
  stroke: var(--modus-wc-color-white);
}

[data-theme=modus-modern-light] modus-wc-theme-switcher .modus-wc-theme-switcher-toggle {
  --modus-wc-theme-switcher-thumb: var(--modus-wc-color-white);
  --modus-wc-theme-switcher-track: var(--modus-wc-color-base-200);
  border-color: var(--modus-wc-color-base-200);
}
[data-theme=modus-modern-light] modus-wc-theme-switcher .modus-wc-theme-switcher-toggle:checked {
  --modus-wc-theme-switcher-track: var(--modus-wc-color-gray-9);
  --modus-wc-theme-switcher-thumb: var(--modus-wc-color-white);
  border-color: var(--modus-wc-color-gray-9);
}
[data-theme=modus-modern-light] modus-wc-theme-switcher .modus-wc-theme-switcher-icon-sun,
[data-theme=modus-modern-light] modus-wc-theme-switcher .modus-wc-theme-switcher-icon-moon {
  fill: var(--modus-wc-color-base-200);
  stroke: var(--modus-wc-color-gray-10);
}
[data-theme=modus-modern-light] modus-wc-theme-switcher .modus-wc-theme-switcher-toggle:not(:checked) ~ .modus-wc-theme-switcher-icon-sun {
  fill: var(--modus-wc-color-white);
  stroke: var(--modus-wc-color-gray-10);
}
[data-theme=modus-modern-light] modus-wc-theme-switcher .modus-wc-theme-switcher-toggle:checked ~ .modus-wc-theme-switcher-icon-moon {
  fill: var(--modus-wc-color-gray-9);
  stroke: var(--modus-wc-color-white);
}

[data-theme^=modus-modern] modus-wc-theme-switcher .modus-wc-theme-controller:focus-visible {
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: 2px;
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-time-input .modus-wc-time-input.modus-wc-input--error {
  border-color: var(--modus-wc-color-error) !important;
}
modus-wc-time-input .modus-wc-time-input.modus-wc-input--info {
  border-color: var(--modus-wc-color-info) !important;
}
modus-wc-time-input .modus-wc-time-input.modus-wc-input--success {
  border-color: var(--modus-wc-color-success) !important;
}
modus-wc-time-input .modus-wc-time-input.modus-wc-input--warning {
  border-color: var(--modus-wc-color-warning) !important;
}
modus-wc-time-input .modus-wc-time-input.modus-wc-input-xs {
  height: var(--modus-wc-size-xs);
  min-height: var(--modus-wc-size-xs);
}
modus-wc-time-input .modus-wc-time-input.modus-wc-input-sm {
  height: var(--modus-wc-size-sm);
  min-height: var(--modus-wc-size-sm);
}
modus-wc-time-input .modus-wc-time-input.modus-wc-input-md {
  height: var(--modus-wc-size-md);
  min-height: var(--modus-wc-size-md);
}
modus-wc-time-input .modus-wc-time-input.modus-wc-input-lg {
  height: var(--modus-wc-size-lg);
  min-height: var(--modus-wc-size-lg);
}
modus-wc-time-input .modus-wc-time-input.modus-wc-input-xl {
  height: var(--modus-wc-size-xl);
  min-height: var(--modus-wc-size-xl);
}
modus-wc-time-input .modus-wc-time-input.modus-wc-input:disabled, modus-wc-time-input .modus-wc-time-input.modus-wc-input:has(> :is(input, select, textarea)[disabled]), modus-wc-time-input .modus-wc-time-input.modus-wc-input.modus-wc-input-disabled, modus-wc-time-input .modus-wc-time-input.modus-wc-input:has(.modus-wc-autocomplete-multi-select--disabled) {
  background-color: var(--modus-wc-color-base-200);
  border: none;
  color: var(--modus-wc-color-base-inverted);
}

modus-wc-time-input[disabled], modus-wc-time-input:has(input[disabled], textarea[disabled], select[disabled]) {
  opacity: var(--modus-wc-opacity-overlay);
}
modus-wc-time-input[disabled] input:disabled,
modus-wc-time-input[disabled] textarea:disabled,
modus-wc-time-input[disabled] select:disabled, modus-wc-time-input:has(input[disabled], textarea[disabled], select[disabled]) input:disabled,
modus-wc-time-input:has(input[disabled], textarea[disabled], select[disabled]) textarea:disabled,
modus-wc-time-input:has(input[disabled], textarea[disabled], select[disabled]) select:disabled {
  opacity: 1;
}
modus-wc-time-input[disabled] modus-wc-text-input:has(input[disabled]),
modus-wc-time-input[disabled] modus-wc-textarea:has(textarea[disabled]),
modus-wc-time-input[disabled] modus-wc-select:has(select[disabled]), modus-wc-time-input:has(input[disabled], textarea[disabled], select[disabled]) modus-wc-text-input:has(input[disabled]),
modus-wc-time-input:has(input[disabled], textarea[disabled], select[disabled]) modus-wc-textarea:has(textarea[disabled]),
modus-wc-time-input:has(input[disabled], textarea[disabled], select[disabled]) modus-wc-select:has(select[disabled]) {
  opacity: 1;
}
modus-wc-time-input .modus-wc-input-label {
  padding-bottom: var(--modus-wc-spacing-sm);
}

[data-theme=modus-classic-light] modus-wc-time-input .modus-wc-time-input.modus-wc-input,
[data-theme=modus-classic-dark] modus-wc-time-input .modus-wc-time-input.modus-wc-input {
  border-radius: var(--modus-wc-border-radius-md);
}
[data-theme=modus-classic-light] modus-wc-time-input .modus-wc-time-input.modus-wc-input.modus-wc-input-sm,
[data-theme=modus-classic-dark] modus-wc-time-input .modus-wc-time-input.modus-wc-input.modus-wc-input-sm {
  font-size: var(--modus-wc-font-size-sm);
  height: var(--modus-wc-input-height-sm);
  padding: var(--modus-wc-spacing-sm) var(--modus-wc-spacing-xs);
}
[data-theme=modus-classic-light] modus-wc-time-input .modus-wc-time-input.modus-wc-input.modus-wc-input-md,
[data-theme=modus-classic-dark] modus-wc-time-input .modus-wc-time-input.modus-wc-input.modus-wc-input-md {
  font-size: var(--modus-wc-font-size-md);
  height: var(--modus-wc-input-height-md);
  padding: var(--modus-wc-spacing-sm);
}
[data-theme=modus-classic-light] modus-wc-time-input .modus-wc-time-input.modus-wc-input.modus-wc-input-lg,
[data-theme=modus-classic-dark] modus-wc-time-input .modus-wc-time-input.modus-wc-input.modus-wc-input-lg {
  font-size: var(--modus-wc-font-size-lg);
  height: var(--modus-wc-input-height-lg);
  padding: var(--modus-wc-spacing-md) var(--modus-wc-spacing-sm);
}
[data-theme=modus-classic-light] modus-wc-time-input .modus-wc-time-input.modus-wc-input:focus, [data-theme=modus-classic-light] modus-wc-time-input .modus-wc-time-input.modus-wc-input:focus-within,
[data-theme=modus-classic-dark] modus-wc-time-input .modus-wc-time-input.modus-wc-input:focus,
[data-theme=modus-classic-dark] modus-wc-time-input .modus-wc-time-input.modus-wc-input:focus-within {
  border-color: var(--modus-wc-color-blue-light);
  border-width: var(--modus-wc-border-width-sm);
  box-shadow: none;
  outline: none;
}
[data-theme=modus-classic-light] modus-wc-time-input .modus-wc-time-input.modus-wc-input.modus-wc-time-input--readonly,
[data-theme=modus-classic-dark] modus-wc-time-input .modus-wc-time-input.modus-wc-input.modus-wc-time-input--readonly {
  background-color: var(--modus-wc-color-base-100);
}

[data-theme=modus-classic-light] modus-wc-time-input .modus-wc-time-input.modus-wc-input.modus-wc-input-bordered:not(:disabled):not(:focus) {
  border-color: var(--modus-wc-color-gray-6);
}

[data-theme=modus-classic-dark] modus-wc-time-input .modus-wc-time-input.modus-wc-input {
  color-scheme: dark;
}
[data-theme=modus-classic-dark] modus-wc-time-input .modus-wc-time-input.modus-wc-input:focus {
  border-color: var(--modus-wc-color-highlight-blue);
}

[data-theme=connect-light] modus-wc-time-input .modus-wc-time-input,
[data-theme=connect-dark] modus-wc-time-input .modus-wc-time-input {
  border-bottom-width: var(--input-bottom-border-width);
  outline-width: 0 !important;
}
[data-theme=connect-light] modus-wc-time-input .modus-wc-time-input:not(.modus-wc-select, .modus-wc-number-input),
[data-theme=connect-dark] modus-wc-time-input .modus-wc-time-input:not(.modus-wc-select, .modus-wc-number-input) {
  padding: 0 var(--modus-wc-spacing-sm);
}
[data-theme=connect-light] modus-wc-time-input .modus-wc-time-input:focus,
[data-theme=connect-dark] modus-wc-time-input .modus-wc-time-input:focus {
  border-bottom-color: var(--modus-wc-color-primary);
  outline: none;
}
[data-theme=connect-light] modus-wc-time-input .modus-wc-time-input:focus-within,
[data-theme=connect-dark] modus-wc-time-input .modus-wc-time-input:focus-within {
  border-bottom-color: var(--modus-wc-color-primary);
  outline: none;
}
[data-theme=connect-light] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--error, .modus-wc-select--error),
[data-theme=connect-dark] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--error, .modus-wc-select--error) {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-error) !important;
}
[data-theme=connect-light] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--error, .modus-wc-select--error):focus, [data-theme=connect-light] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--error, .modus-wc-select--error):focus-within,
[data-theme=connect-dark] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--error, .modus-wc-select--error):focus,
[data-theme=connect-dark] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--error, .modus-wc-select--error):focus-within {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-error) !important;
  box-shadow: none;
  outline: none;
}
[data-theme=connect-light] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--info, .modus-wc-select--info),
[data-theme=connect-dark] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--info, .modus-wc-select--info) {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-info) !important;
}
[data-theme=connect-light] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--info, .modus-wc-select--info):focus, [data-theme=connect-light] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--info, .modus-wc-select--info):focus-within,
[data-theme=connect-dark] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--info, .modus-wc-select--info):focus,
[data-theme=connect-dark] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--info, .modus-wc-select--info):focus-within {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-info) !important;
  box-shadow: none;
  outline: none;
}
[data-theme=connect-light] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--success, .modus-wc-select--success),
[data-theme=connect-dark] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--success, .modus-wc-select--success) {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-success) !important;
}
[data-theme=connect-light] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--success, .modus-wc-select--success):focus, [data-theme=connect-light] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--success, .modus-wc-select--success):focus-within,
[data-theme=connect-dark] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--success, .modus-wc-select--success):focus,
[data-theme=connect-dark] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--success, .modus-wc-select--success):focus-within {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-success) !important;
  box-shadow: none;
  outline: none;
}
[data-theme=connect-light] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--warning, .modus-wc-select--warning),
[data-theme=connect-dark] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--warning, .modus-wc-select--warning) {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-warning) !important;
}
[data-theme=connect-light] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--warning, .modus-wc-select--warning):focus, [data-theme=connect-light] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--warning, .modus-wc-select--warning):focus-within,
[data-theme=connect-dark] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--warning, .modus-wc-select--warning):focus,
[data-theme=connect-dark] modus-wc-time-input .modus-wc-time-input:is(.modus-wc-input--warning, .modus-wc-select--warning):focus-within {
  border-color: var(--fallback-bc, oklch(var(--bc)/0.2)) !important;
  border-bottom-color: var(--modus-wc-color-warning) !important;
  box-shadow: none;
  outline: none;
}

[data-theme^=modus-modern] modus-wc-time-input .modus-wc-time-input.modus-wc-input:focus,
[data-theme^=modus-modern] modus-wc-time-input .modus-wc-time-input.modus-wc-input:focus-within {
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: 2px;
}
/**
* Toast container positioning (Modus-owned; no Daisy toast grid).
*/
/* Connect light and connect dark toasts share these colors. */
[data-theme=connect-light] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-success,
[data-theme=connect-light] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-error,
[data-theme=connect-light] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-warning,
[data-theme=connect-light] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-info,
[data-theme=connect-dark] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-success,
[data-theme=connect-dark] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-error,
[data-theme=connect-dark] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-warning,
[data-theme=connect-dark] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-info {
  color: var(--modus-wc-color-white);
  font-weight: 500;
}
[data-theme=connect-light] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-success .title,
[data-theme=connect-light] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-success .description,
[data-theme=connect-light] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-error .title,
[data-theme=connect-light] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-error .description,
[data-theme=connect-light] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-warning .title,
[data-theme=connect-light] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-warning .description,
[data-theme=connect-light] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-info .title,
[data-theme=connect-light] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-info .description,
[data-theme=connect-dark] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-success .title,
[data-theme=connect-dark] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-success .description,
[data-theme=connect-dark] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-error .title,
[data-theme=connect-dark] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-error .description,
[data-theme=connect-dark] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-warning .title,
[data-theme=connect-dark] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-warning .description,
[data-theme=connect-dark] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-info .title,
[data-theme=connect-dark] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-info .description {
  color: var(--modus-wc-color-white);
  font-weight: 500;
}
[data-theme=connect-light] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-success,
[data-theme=connect-dark] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-success {
  background-color: #5e9331;
  border-color: #5e9331;
}
[data-theme=connect-light] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-error,
[data-theme=connect-dark] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-error {
  background-color: #c81922;
  border-color: #c81922;
}
[data-theme=connect-light] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-warning,
[data-theme=connect-dark] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-warning {
  background-color: #ffbe00;
  border-color: #ffbe00;
}
[data-theme=connect-light] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-info,
[data-theme=connect-dark] modus-wc-toast .modus-wc-toast modus-wc-alert .modus-wc-alert.modus-wc-alert-info {
  background-color: #363545;
  border-color: #363545;
}

modus-wc-toast .modus-wc-toast {
  background-color: transparent;
  display: flex;
  flex-direction: column;
  gap: var(--modus-wc-spacing-sm);
  inset-inline-end: var(--modus-wc-spacing-md);
  inset-inline-start: auto;
  bottom: var(--modus-wc-spacing-md);
  max-width: calc(100vw - 2rem);
  position: fixed;
  top: auto;
  width: max-content;
  z-index: 9999;
}
modus-wc-toast .modus-wc-toast.modus-wc-toast-top {
  bottom: auto;
  top: var(--modus-wc-spacing-md);
}
modus-wc-toast .modus-wc-toast.modus-wc-toast-bottom {
  bottom: var(--modus-wc-spacing-md);
  top: auto;
}
modus-wc-toast .modus-wc-toast.modus-wc-toast-middle {
  bottom: auto;
  top: 50%;
  translate: var(--modus-wc-toast-x, 0) -50%;
}
modus-wc-toast .modus-wc-toast.modus-wc-toast-start {
  inset-inline-end: auto;
  inset-inline-start: var(--modus-wc-spacing-md);
  --modus-wc-toast-x: 0;
}
modus-wc-toast .modus-wc-toast.modus-wc-toast-end {
  inset-inline-end: var(--modus-wc-spacing-md);
  inset-inline-start: auto;
  --modus-wc-toast-x: 0;
}
modus-wc-toast .modus-wc-toast.modus-wc-toast-center {
  inset-inline-end: 50%;
  inset-inline-start: 50%;
  --modus-wc-toast-x: -50%;
}
modus-wc-toast .modus-wc-toast.modus-wc-toast-center:dir(rtl) {
  --modus-wc-toast-x: 50%;
}
modus-wc-toast .modus-wc-toast.modus-wc-toast-top, modus-wc-toast .modus-wc-toast.modus-wc-toast-bottom {
  translate: var(--modus-wc-toast-x, 0) 0;
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
.modus-wc-navbar {
  background: var(--modus-wc-color-base-page);
  border-radius: var(--modus-wc-border-radius-box);
  box-shadow: 0 1px 2px -1px color-mix(in sRGB, var(--modus-wc-color-black) 10%, transparent), 0 1px 3px 0 color-mix(in sRGB, var(--modus-wc-color-black) 10%, transparent);
}
/**
* This component uses custom styling with PopperJS.
* Only add styles here that should not be applied by Tailwind or the theme.
*/
/* Reset popover UA styles so they don't interfere with Popper positioning */
.modus-wc-tooltip-content[popover] {
  overflow: visible;
}

/* Tooltip content styling for PopperJS */
.modus-wc-tooltip-content {
  background-color: var(--modus-wc-color-neutral-content);
  border-radius: 0.25rem;
  color: var(--modus-wc-color-neutral);
  font-size: 0.875rem;
  font-weight: var(--modus-wc-font-weight-regular);
  max-width: 20rem;
  overflow-wrap: break-word;
  padding: 0.25rem 0.5rem;
  pointer-events: none;
  position: relative;
  text-align: center;
  white-space: normal;
  width: max-content;
  z-index: 1000;
}

/* Arrow styling */
.modus-wc-tooltip-arrow,
.modus-wc-tooltip-arrow::before {
  background: inherit;
  height: 8px;
  position: absolute;
  width: 8px;
}

.modus-wc-tooltip-arrow {
  text-align: initial;
  visibility: hidden;
}

.modus-wc-tooltip-arrow::before {
  background-color: var(--modus-wc-color-neutral-content);
  content: "";
  transform: rotate(45deg);
  visibility: visible;
}

/* Arrow placement based on tooltip position */
.modus-wc-tooltip-content[data-popper-placement^=top] .modus-wc-tooltip-arrow {
  bottom: -4px;
}

.modus-wc-tooltip-content[data-popper-placement^=bottom] .modus-wc-tooltip-arrow {
  top: -4px;
}

.modus-wc-tooltip-content[data-popper-placement^=left] .modus-wc-tooltip-arrow {
  right: -4px;
}

.modus-wc-tooltip-content[data-popper-placement^=right] .modus-wc-tooltip-arrow {
  left: -4px;
}

[data-theme=modus-classic-light] .modus-wc-tooltip-content {
  background-color: var(--modus-wc-color-gray-7);
  color: var(--modus-wc-color-white);
}

[data-theme=modus-classic-light] .modus-wc-tooltip-arrow::before {
  background-color: var(--modus-wc-color-gray-7);
}

[data-theme=modus-classic-dark] .modus-wc-tooltip-content {
  background-color: var(--modus-wc-color-gray-0);
  color: var(--modus-wc-color-trimble-gray);
}

[data-theme=modus-classic-dark] .modus-wc-tooltip-arrow::before {
  background-color: var(--modus-wc-color-gray-0);
}

[data-theme=connect-light] .modus-wc-tooltip-content,
[data-theme=connect-dark] .modus-wc-tooltip-content {
  background-color: var(--modus-wc-color-base-content);
  color: var(--modus-wc-color-base-page);
}

[data-theme=connect-light] .modus-wc-tooltip-arrow::before,
[data-theme=connect-dark] .modus-wc-tooltip-arrow::before {
  background-color: var(--modus-wc-color-base-content);
}

[data-theme^=modus-modern-light] .modus-wc-tooltip-content {
  background-color: var(--modus-wc-color-gray-10);
  color: var(--modus-wc-color-white);
}

[data-theme^=modus-modern-light] .modus-wc-tooltip-arrow::before {
  background-color: var(--modus-wc-color-gray-10);
}

[data-theme^=modus-modern-dark] .modus-wc-tooltip-content {
  background-color: var(--modus-wc-color-gray-0);
  color: var(--modus-wc-color-gray-10);
}

[data-theme^=modus-modern-dark] .modus-wc-tooltip-arrow::before {
  background-color: var(--modus-wc-color-gray-0);
}
/**
* Only add styles here that should not be applied by Tailwind or the theme.
*/
modus-wc-tree-item .modus-wc-menu-item {
  display: flex;
  flex-direction: column;
  width: 100%;
}
modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive {
  align-items: center;
  border-radius: inherit;
  display: flex;
  width: 100%;
}
modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive:focus {
  background-color: transparent;
}
modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive .modus-wc-menu-submenu-chevron {
  align-items: center;
  color: var(--modus-wc-color-base-content);
  display: inline-flex;
  flex-shrink: 0;
  height: 20px;
  justify-content: center;
  margin-inline-start: auto;
  pointer-events: none;
  transform: rotate(0deg);
  transition-duration: 0.2s;
  transition-property: transform;
  transition-timing-function: cubic-bezier(0, 0, 0.2, 1);
  width: 20px;
}
modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive .modus-wc-menu-item-content {
  align-items: center;
  display: flex;
  flex: 1;
  min-width: 0;
  width: 100%;
}
modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive .modus-wc-menu-item-content [slot=start] {
  padding-inline-end: var(--modus-wc-spacing-sm);
}
modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive .modus-wc-menu-item-content [slot=end] {
  margin-inline-start: auto;
  padding-inline-start: var(--modus-wc-spacing-sm);
}
modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive .modus-wc-menu-item-content [slot=end]:is(modus-wc-dropdown-menu) {
  background-color: transparent;
  padding-inline-start: 0;
}
modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive .modus-wc-menu-item-content modus-wc-checkbox {
  padding-inline-end: var(--modus-wc-spacing-sm);
}
modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive .modus-wc-menu-item-content .modus-wc-menu-item-labels {
  padding-inline-end: var(--modus-wc-spacing-xs);
  padding-inline-start: var(--modus-wc-spacing-md);
  white-space: nowrap;
}
modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive .modus-wc-menu-item-content .modus-wc-menu-item-sublabel {
  font-size: var(--modus-wc-font-size-sm);
  white-space: nowrap;
}
modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-sm .modus-wc-menu-item-interactive {
  font-size: var(--modus-wc-font-size-sm);
}
modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-sm .modus-wc-menu-item-interactive .modus-wc-menu-item-sublabel {
  font-size: var(--modus-wc-font-size-xs);
}
modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-md .modus-wc-menu-item-interactive {
  font-size: var(--modus-wc-font-size-md);
}
modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-md .modus-wc-menu-item-interactive .modus-wc-menu-item-sublabel {
  font-size: var(--modus-wc-font-size-sm);
}
modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-lg .modus-wc-menu-item-interactive {
  font-size: var(--modus-wc-font-size-lg);
}
modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-lg .modus-wc-menu-item-interactive .modus-wc-menu-item-sublabel {
  font-size: var(--modus-wc-font-size-md);
}
modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-expanded .modus-wc-menu-submenu-chevron, modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-dropdown-show .modus-wc-menu-submenu-chevron {
  transform: rotate(180deg);
}
@media (prefers-reduced-motion: reduce) {
  modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-submenu-chevron {
    transition: none;
  }
}
modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-bordered {
  border-bottom: var(--modus-wc-border-width-xs) solid var(--modus-wc-color-base-200);
  border-radius: 0;
  border-top: var(--modus-wc-border-width-xs) solid var(--modus-wc-color-base-200);
}
modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-bordered.modus-wc-menu-item-selected, modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-bordered.modus-wc-menu-item-active {
  border-color: transparent;
}
modus-wc-tree-item .modus-wc-menu-item:not(.modus-wc-menu-item-selected) {
  color: var(--modus-wc-color-base-content);
}
modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-selected {
  background-color: color-mix(in sRGB, var(--modus-wc-color-primary-pale) 50%, transparent);
  border-radius: inherit;
  color: var(--modus-wc-base-content);
}
modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-selected:focus {
  background-color: color-mix(in sRGB, var(--modus-wc-color-primary-pale) 50%, transparent);
}
modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-selected .modus-wc-menu-item-interactive {
  background-color: transparent;
}
modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-selected .modus-wc-menu-item-interactive:hover, modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-selected .modus-wc-menu-item-interactive:focus {
  background-color: transparent;
  border-radius: inherit;
  box-shadow: none;
  color: inherit;
}
modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-active {
  background-color: color-mix(in sRGB, var(--modus-wc-color-primary-pale) 50%, transparent);
  border-radius: inherit;
  color: var(--modus-wc-color-base-content);
}
modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-active:focus {
  background-color: color-mix(in sRGB, var(--modus-wc-color-primary-pale) 50%, transparent);
}
modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-active .modus-wc-menu-item-interactive {
  background-color: transparent;
}
modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-active .modus-wc-menu-item-interactive:hover, modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-active .modus-wc-menu-item-interactive:focus {
  background-color: transparent;
  border-radius: inherit;
  box-shadow: none;
  color: inherit;
}
modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-disabled {
  opacity: 0.4;
}
modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-disabled .modus-wc-menu-item-interactive {
  pointer-events: none;
}
modus-wc-tree-item .modus-wc-menu-item:not(.modus-wc-menu-item-disabled):not(.modus-wc-menu-item-focused):not(:has(.modus-wc-menu-dropdown)):not(:has([slot=end] :hover)):not(:has([slot=end] :active)):not(:has([slot=start] :hover)):not(:has([slot=start] :active)):hover {
  background-color: var(--modus-wc-color-base-100);
  outline: none;
}
modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-focused:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)):not(:has([slot=end] :hover)):not(:has([slot=end] :active)):not(:has([slot=start] :hover)):not(:has([slot=start] :active)):hover {
  background-color: var(--modus-wc-color-base-100);
}
modus-wc-tree-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)):focus:not(:focus-visible), modus-wc-tree-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)).modus-wc-arrow-focused {
  background-color: var(--modus-wc-color-base-100);
  color: var(--modus-wc-color-primary);
  outline: none;
}
modus-wc-tree-item .modus-wc-menu-item:focus-visible {
  background-color: transparent;
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: -2px;
}
modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-focused {
  border-radius: inherit;
  outline: 2px solid var(--modus-wc-color-primary);
  outline-offset: -2px;
}

[data-theme=modus-modern-light] modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive:hover,
[data-theme=modus-modern-dark] modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive:hover,
[data-theme=modus-classic-light] modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive:hover,
[data-theme=modus-classic-dark] modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive:hover {
  background-color: transparent;
}

[data-theme=modus-classic-dark] modus-wc-tree-item .modus-wc-menu-item:not(.modus-wc-menu-item-active),
[data-theme=connect-dark] modus-wc-tree-item .modus-wc-menu-item:not(.modus-wc-menu-item-active) {
  color: var(--modus-wc-color-gray-light);
}
[data-theme=modus-classic-dark] modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive .modus-wc-menu-submenu-chevron,
[data-theme=connect-dark] modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive .modus-wc-menu-submenu-chevron {
  color: var(--modus-wc-color-gray-3);
}
[data-theme=modus-classic-dark] modus-wc-tree-item .modus-wc-menu-item:not(.modus-wc-menu-item-disabled):not(.modus-wc-menu-item-focused):not(:has(.modus-wc-menu-dropdown)):not(:has([slot=end] :hover)):not(:has([slot=end] :active)):not(:has([slot=start] :hover)):not(:has([slot=start] :active)):hover,
[data-theme=connect-dark] modus-wc-tree-item .modus-wc-menu-item:not(.modus-wc-menu-item-disabled):not(.modus-wc-menu-item-focused):not(:has(.modus-wc-menu-dropdown)):not(:has([slot=end] :hover)):not(:has([slot=end] :active)):not(:has([slot=start] :hover)):not(:has([slot=start] :active)):hover {
  background-color: var(--modus-wc-color-gray-9);
  color: inherit;
  outline: none;
}
[data-theme=modus-classic-dark] modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-focused:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)):not(:has([slot=end] :hover)):not(:has([slot=end] :active)):not(:has([slot=start] :hover)):not(:has([slot=start] :active)):hover,
[data-theme=connect-dark] modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-focused:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)):not(:has([slot=end] :hover)):not(:has([slot=end] :active)):not(:has([slot=start] :hover)):not(:has([slot=start] :active)):hover {
  background-color: var(--modus-wc-color-gray-9);
  color: inherit;
}
[data-theme=modus-classic-dark] modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-active, [data-theme=modus-classic-dark] modus-wc-tree-item .modus-wc-menu-item:active:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)):not(:has([slot=end] :active)):not(:has([slot=start] :active)),
[data-theme=connect-dark] modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-active,
[data-theme=connect-dark] modus-wc-tree-item .modus-wc-menu-item:active:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)):not(:has([slot=end] :active)):not(:has([slot=start] :active)) {
  background-color: color-mix(in sRGB, var(--modus-wc-color-primary) 30%, transparent);
}
[data-theme=modus-classic-dark] modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-active .modus-wc-menu-item-interactive, [data-theme=modus-classic-dark] modus-wc-tree-item .modus-wc-menu-item:active:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)):not(:has([slot=end] :active)):not(:has([slot=start] :active)) .modus-wc-menu-item-interactive,
[data-theme=connect-dark] modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-active .modus-wc-menu-item-interactive,
[data-theme=connect-dark] modus-wc-tree-item .modus-wc-menu-item:active:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)):not(:has([slot=end] :active)):not(:has([slot=start] :active)) .modus-wc-menu-item-interactive {
  background-color: transparent;
}
[data-theme=modus-classic-dark] modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-active .modus-wc-menu-item-interactive:hover, [data-theme=modus-classic-dark] modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-active .modus-wc-menu-item-interactive:focus, [data-theme=modus-classic-dark] modus-wc-tree-item .modus-wc-menu-item:active:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)):not(:has([slot=end] :active)):not(:has([slot=start] :active)) .modus-wc-menu-item-interactive:hover, [data-theme=modus-classic-dark] modus-wc-tree-item .modus-wc-menu-item:active:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)):not(:has([slot=end] :active)):not(:has([slot=start] :active)) .modus-wc-menu-item-interactive:focus,
[data-theme=connect-dark] modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-active .modus-wc-menu-item-interactive:hover,
[data-theme=connect-dark] modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-active .modus-wc-menu-item-interactive:focus,
[data-theme=connect-dark] modus-wc-tree-item .modus-wc-menu-item:active:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)):not(:has([slot=end] :active)):not(:has([slot=start] :active)) .modus-wc-menu-item-interactive:hover,
[data-theme=connect-dark] modus-wc-tree-item .modus-wc-menu-item:active:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)):not(:has([slot=end] :active)):not(:has([slot=start] :active)) .modus-wc-menu-item-interactive:focus {
  background-color: transparent;
  box-shadow: none;
  color: inherit;
}
[data-theme=modus-classic-dark] modus-wc-tree-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)):focus:not(:focus-visible), [data-theme=modus-classic-dark] modus-wc-tree-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)).modus-wc-arrow-focused,
[data-theme=connect-dark] modus-wc-tree-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)):focus:not(:focus-visible),
[data-theme=connect-dark] modus-wc-tree-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)).modus-wc-arrow-focused {
  background-color: var(--modus-wc-color-gray-9);
}

[data-theme=connect-light] modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive .modus-wc-menu-item-content:not(:has([slot=start])) .modus-wc-menu-item-labels,
[data-theme=connect-dark] modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive .modus-wc-menu-item-content:not(:has([slot=start])) .modus-wc-menu-item-labels {
  padding-inline-start: 0;
}
[data-theme=connect-light] modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive .modus-wc-menu-item-content:not(:has([slot=end])) .modus-wc-menu-item-labels,
[data-theme=connect-dark] modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive .modus-wc-menu-item-content:not(:has([slot=end])) .modus-wc-menu-item-labels {
  padding-inline-end: 0;
}
[data-theme=connect-light] modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive .modus-wc-menu-item-labels,
[data-theme=connect-dark] modus-wc-tree-item .modus-wc-menu-item .modus-wc-menu-item-interactive .modus-wc-menu-item-labels {
  font-weight: var(--modus-wc-font-weight-normal);
}
[data-theme=connect-light] modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-active .modus-wc-menu-item-interactive .modus-wc-menu-item-labels,
[data-theme=connect-dark] modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-active .modus-wc-menu-item-interactive .modus-wc-menu-item-labels {
  font-weight: var(--modus-wc-font-weight-semibold);
}
[data-theme=connect-light] modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-md .modus-wc-menu-item-interactive .modus-wc-menu-item-labels,
[data-theme=connect-dark] modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-md .modus-wc-menu-item-interactive .modus-wc-menu-item-labels {
  font-size: 0.8125rem;
  line-height: 1.125rem;
}

/* Connect light side nav: suppress base-100 li hover; paint row on interactive. */
[data-theme=connect-light] modus-wc-side-navigation modus-wc-tree-menu .modus-wc-menu li.modus-wc-menu-item:hover,
[data-theme=connect-light] modus-wc-side-navigation modus-wc-tree-item .modus-wc-menu-item:hover {
  background-color: transparent;
}
[data-theme=connect-light] modus-wc-side-navigation modus-wc-tree-item .modus-wc-menu-item:not(.modus-wc-menu-item-active) > .modus-wc-menu-item-interactive:hover {
  background-color: var(--modus-wc-color-trimble-blue) !important;
  color: var(--modus-wc-color-white) !important;
}
[data-theme=connect-light] modus-wc-side-navigation modus-wc-tree-item .modus-wc-menu-item:not(.modus-wc-menu-item-disabled):not(.modus-wc-menu-item-focused):not(:has(.modus-wc-menu-dropdown)):not(:has([slot=end] :hover)):not(:has([slot=end] :active)):not(:has([slot=start] :hover)):not(:has([slot=start] :active)):hover {
  background-color: transparent;
  outline: none;
}
[data-theme=connect-light] modus-wc-side-navigation modus-wc-tree-item .modus-wc-menu-item.modus-wc-menu-item-focused:not(.modus-wc-menu-item-disabled):not(:has(.modus-wc-menu-dropdown)):not(:has([slot=end] :hover)):not(:has([slot=end] :active)):not(:has([slot=start] :hover)):not(:has([slot=start] :active)):hover {
  background-color: transparent;
}

modus-wc-tree-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):has([slot=end] :active) {
  background-color: transparent;
  color: inherit;
}

modus-wc-tree-item .modus-wc-menu-item:has([slot=end] :active) > .modus-wc-menu-item-interactive {
  background-color: transparent;
  color: inherit;
}

modus-wc-tree-item .modus-wc-menu-item:not(.modus-wc-menu-item-active):has([slot=start] :active) {
  background-color: transparent;
  color: inherit;
}

modus-wc-tree-item .modus-wc-menu-item:has([slot=start] :active) > .modus-wc-menu-item-interactive {
  background-color: transparent;
  color: inherit;
}
/**
* Only add styles here that should not be applied by Tailwind or the theme.
*/
modus-wc-tree-menu.modus-wc-menu-submenu {
  display: contents;
}

modus-wc-tree-menu .modus-wc-menu {
  background-color: var(--modus-wc-color-base-page);
  border-radius: var(--modus-wc-border-radius-md);
  /* Enforce Tailwind CSS reset */
  list-style: none;
  margin: 0;
  padding: 0;
  padding-inline-start: 0;
}
modus-wc-tree-menu .modus-wc-menu.modus-wc-menu--bordered {
  border: var(--modus-wc-border-width-xs) solid var(--modus-wc-color-base-200);
}

modus-wc-tree-menu .modus-wc-menu-dropdown {
  display: none;
  list-style: none;
}
modus-wc-tree-menu .modus-wc-menu-dropdown-show {
  display: block;
}

[data-theme=modus-classic-light] modus-wc-tree-menu .modus-wc-menu {
  background-color: var(--modus-wc-color-white);
  border-color: var(--modus-wc-color-gray-0);
}

[data-theme=modus-classic-dark] modus-wc-tree-menu .modus-wc-menu {
  background-color: var(--modus-wc-color-black);
  border-color: var(--modus-wc-color-gray-8);
}
/**
* This component uses Tailwind CSS and DaisyUI.
* Only add styles here that should not be applied by Tailwind, Daisy, or the theme.
*/
modus-wc-typography h1.modus-wc-typography:not(.modus-wc-typography-override) {
  font-size: var(--modus-wc-font-size-3xl);
  font-weight: var(--modus-wc-font-weight-normal);
  letter-spacing: 0.5px;
  line-height: 36px;
}
modus-wc-typography h2.modus-wc-typography:not(.modus-wc-typography-override) {
  font-size: var(--modus-wc-font-size-2xl);
  font-weight: var(--modus-wc-font-weight-normal);
  letter-spacing: 0.15px;
  line-height: 30px;
}
modus-wc-typography h3.modus-wc-typography:not(.modus-wc-typography-override) {
  font-size: var(--modus-wc-font-size-xl);
  font-weight: var(--modus-wc-font-weight-semibold);
  letter-spacing: 0.15px;
  line-height: 27px;
}
modus-wc-typography h4.modus-wc-typography:not(.modus-wc-typography-override) {
  font-size: var(--modus-wc-font-size-lg);
  font-weight: var(--modus-wc-font-weight-semibold);
  letter-spacing: 0.15px;
  line-height: 24px;
}
modus-wc-typography h5.modus-wc-typography:not(.modus-wc-typography-override) {
  font-size: var(--modus-wc-font-size-md);
  font-weight: var(--modus-wc-font-weight-bold);
  letter-spacing: 0.45px;
  line-height: 24px;
}
modus-wc-typography h6.modus-wc-typography:not(.modus-wc-typography-override) {
  font-size: var(--modus-wc-font-size-sm);
  font-weight: var(--modus-wc-font-weight-bold);
  letter-spacing: 0.45px;
  line-height: 18px;
}
modus-wc-typography .modus-wc-typography-weight-light {
  font-weight: var(--modus-wc-font-weight-light);
}
modus-wc-typography .modus-wc-typography-weight-normal {
  font-weight: var(--modus-wc-font-weight-normal);
}
modus-wc-typography .modus-wc-typography-weight-semibold {
  font-weight: var(--modus-wc-font-weight-semibold);
}
modus-wc-typography .modus-wc-typography-weight-bold {
  font-weight: var(--modus-wc-font-weight-bold);
}
modus-wc-typography .modus-wc-text-xs {
  font-size: var(--modus-wc-font-size-xs);
}
modus-wc-typography .modus-wc-text-sm {
  font-size: var(--modus-wc-font-size-sm);
}
modus-wc-typography .modus-wc-text-md {
  font-size: var(--modus-wc-font-size-md);
}
modus-wc-typography .modus-wc-text-lg {
  font-size: var(--modus-wc-font-size-lg);
}
modus-wc-typography .modus-wc-text-xl {
  font-size: var(--modus-wc-font-size-xl);
}
modus-wc-typography .modus-wc-text-2xl {
  font-size: var(--modus-wc-font-size-2xl);
}
modus-wc-typography .modus-wc-text-3xl {
  font-size: var(--modus-wc-font-size-3xl);
}

[data-theme=connect-light] modus-wc-typography :not(a),
[data-theme=connect-dark] modus-wc-typography :not(a) {
  color: var(--modus-wc-color-base-content-low-contrast);
}
[data-theme=connect-light] modus-wc-typography h1.modus-wc-typography,
[data-theme=connect-dark] modus-wc-typography h1.modus-wc-typography {
  font-size: var(--modus-wc-font-size-4xl);
  font-weight: var(--modus-wc-font-weight-normal);
  letter-spacing: 0.5px;
  line-height: 30px;
}
[data-theme=connect-light] modus-wc-typography h2.modus-wc-typography,
[data-theme=connect-dark] modus-wc-typography h2.modus-wc-typography {
  font-size: var(--modus-wc-font-size-3xl);
  font-weight: var(--modus-wc-font-weight-semibold);
  letter-spacing: 0.15px;
  line-height: 24px;
}
[data-theme=connect-light] modus-wc-typography h3.modus-wc-typography,
[data-theme=connect-dark] modus-wc-typography h3.modus-wc-typography {
  font-size: var(--modus-wc-font-size-xl);
  font-weight: var(--modus-wc-font-weight-semibold);
  letter-spacing: 0.15px;
  line-height: 18px;
}
[data-theme=connect-light] modus-wc-typography h4.modus-wc-typography,
[data-theme=connect-dark] modus-wc-typography h4.modus-wc-typography {
  font-size: var(--modus-wc-font-size-lg);
  letter-spacing: 0.15px;
  line-height: 24px;
}
[data-theme=connect-light] modus-wc-typography h5.modus-wc-typography,
[data-theme=connect-dark] modus-wc-typography h5.modus-wc-typography {
  font-size: var(--modus-wc-font-size-md);
  font-weight: var(--modus-wc-font-weight-bold);
  letter-spacing: 0.45px;
  line-height: 24px;
}
[data-theme=connect-light] modus-wc-typography h6.modus-wc-typography,
[data-theme=connect-dark] modus-wc-typography h6.modus-wc-typography {
  font-size: var(--modus-wc-font-size-xs);
  font-weight: var(--modus-wc-font-weight-bold);
  letter-spacing: 0.45px;
  line-height: 18px;
  text-transform: uppercase;
}
modus-wc-utility-panel {
  --modus-wc-utility-panel-padding: 1rem;
  --modus-wc-utility-panel-width: 312px;
  --modus-wc-utility-panel-header-height: 50px;
  --modus-wc-utility-panel-border-color: var(--modus-wc-color-base-200);
  --modus-wc-utility-panel-box-shadow: -2px 0 4px rgb(0, 0, 0, 0.1);
  --modus-wc-utility-panel-transition-duration: 0.3s;
}

.modus-wc-utility-panel-backdrop {
  background-color: rgba(0, 0, 0, 0.4);
  inset: 0;
  pointer-events: auto;
  position: fixed;
  z-index: 999;
}

.modus-wc-utility-panel {
  background-color: var(--modus-wc-color-base-page);
  box-shadow: var(--modus-wc-utility-panel-box-shadow);
  color: var(--modus-wc-utility-panel-color);
  height: 100%;
  position: absolute;
  right: calc(var(--modus-wc-utility-panel-width) * -1 - 12px);
  top: 0;
  transition: right var(--modus-wc-utility-panel-transition-duration) ease-out;
  width: var(--modus-wc-utility-panel-width);
  z-index: 1000;
}
.modus-wc-utility-panel.open {
  background: var(--modus-wc-color-base-page);
  right: 0;
  transition: right var(--modus-wc-utility-panel-transition-duration) ease-out;
}
.modus-wc-utility-panel .modus-wc-utility-panel-content {
  background: var(--modus-wc-color-base-page);
  display: flex;
  flex-direction: column;
  height: 100%;
}
.modus-wc-utility-panel .modus-wc-utility-panel-content .modus-wc-utility-panel-header,
.modus-wc-utility-panel .modus-wc-utility-panel-content .modus-wc-utility-panel-footer {
  align-items: center;
  background: var(--modus-wc-color-base-page);
  display: flex;
  height: var(--modus-wc-utility-panel-header-height);
  padding: 0 var(--modus-wc-utility-panel-padding);
}
.modus-wc-utility-panel .modus-wc-utility-panel-content .modus-wc-utility-panel-body {
  background: var(--modus-wc-color-base-page);
  flex: 1;
  overflow: auto;
  padding: var(--modus-wc-utility-panel-padding);
}
.modus-wc-utility-panel .modus-wc-utility-panel-content hr {
  border: none;
  border-top: 1px solid var(--modus-wc-utility-panel-border-color);
  margin: 0;
}
`,u=`/*! tailwindcss v4.3.3 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:inline))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-border-style:solid;--tw-font-weight:initial}}}*,:before,:after{box-sizing:border-box;font-family:var(--modus-wc-font-family), sans-serif}body{background-color:var(--modus-wc-color-base-page)}:root:has(:is(.modus-wc-modal-open,.modus-wc-modal:target,.modus-wc-modal-toggle:checked+.modus-wc-modal,.modus-wc-modal[open])){scrollbar-gutter:auto!important;overflow:auto!important}.modus-wc-border{border-color:var(--modus-wc-color-base-200);border-style:solid;border-radius:1px}modus-wc-text-input .modus-wc-text-input,modus-wc-textarea .modus-wc-textarea,modus-wc-time-input .modus-wc-time-input,modus-wc-date .modus-wc-date{background:var(--modus-wc-color-base-page);padding:0 var(--modus-wc-spacing-sm)}modus-wc-select{background-color:#0000}modus-wc-number-input .modus-wc-number-input{background:var(--modus-wc-color-base-page)}.modus-wc-utility-panel-push-target{transition:margin-inline-end var(--modus-wc-utility-panel-transition-duration,.3s) ease-out}.modus-wc-utility-panel-push-target.modus-wc-utility-panel-pushed{margin-inline-end:var(--modus-wc-utility-panel-width,312px)}.modus-wc-utility-panel-overlay-target{z-index:0;position:relative}.modus-wc-utility-panel-overlay-target>.modus-wc-utility-panel-backdrop{position:absolute}[data-theme=modus-modern-light]:root{color-scheme:light;--modus-wc-color-base-page:var(--modus-wc-color-white);--modus-wc-color-base-100:var(--modus-wc-color-gray-01);--modus-wc-color-base-200:var(--modus-wc-color-gray-02);--modus-wc-color-base-300:var(--modus-wc-color-gray-1);--modus-wc-color-base-content:var(--modus-wc-color-gray-10);--modus-wc-color-primary:var(--modus-wc-color-trimble-blue);--modus-wc-color-primary-content:var(--modus-wc-color-white);--modus-wc-color-info-blue-on-dark:var(--modus-wc-color-info-blue)}[data-theme=modus-modern-dark]:root{color-scheme:dark;--modus-wc-color-base-page:var(--modus-wc-color-gray-10);--modus-wc-color-base-100:var(--modus-wc-color-gray-9);--modus-wc-color-base-200:var(--modus-wc-color-gray-8);--modus-wc-color-base-300:var(--modus-wc-color-trimble-gray);--modus-wc-color-base-content:var(--modus-wc-color-gray-1);--modus-wc-color-primary:var(--modus-wc-color-highlight-blue);--modus-wc-color-primary-content:var(--modus-wc-color-black);--modus-wc-color-info-blue-on-dark:var(--modus-wc-color-white)}[data-theme=modus-classic-light]:root{color-scheme:light;--modus-wc-color-base-page:var(--modus-wc-color-white);--modus-wc-color-base-100:var(--modus-wc-color-gray-light);--modus-wc-color-base-200:var(--modus-wc-color-gray-1);--modus-wc-color-base-300:var(--modus-wc-color-gray-2);--modus-wc-color-base-content:var(--modus-wc-color-gray-10);--modus-wc-color-info:var(--modus-wc-color-trimble-blue);--modus-wc-color-success:var(--modus-wc-color-green);--modus-wc-color-error:var(--modus-wc-color-red);--modus-wc-color-warning:var(--modus-wc-color-yellow);--modus-wc-color-info-blue-on-dark:var(--modus-wc-color-info-blue)}[data-theme=modus-classic-dark]:root{color-scheme:dark;--modus-wc-color-base-page:var(--modus-wc-color-black);--modus-wc-color-base-100:var(--modus-wc-color-trimble-gray);--modus-wc-color-base-200:var(--modus-wc-color-gray-8);--modus-wc-color-base-300:var(--modus-wc-color-gray-9);--modus-wc-color-base-content:var(--modus-wc-color-gray-1);--modus-wc-color-info:var(--modus-wc-color-trimble-blue);--modus-wc-color-success:var(--modus-wc-color-green);--modus-wc-color-error:var(--modus-wc-color-red);--modus-wc-color-warning:var(--modus-wc-color-yellow);--modus-wc-color-info-blue-on-dark:var(--modus-wc-color-white)}[data-theme=connect-light]:root{color-scheme:light;--modus-wc-color-base-page:var(--modus-wc-color-white);--modus-wc-color-base-100:var(--modus-wc-color-gray-light);--modus-wc-color-base-200:var(--modus-wc-color-gray-1);--modus-wc-color-base-300:var(--modus-wc-color-gray-2);--modus-wc-color-base-content:var(--modus-wc-color-gray-10);--modus-wc-color-info-blue-on-dark:var(--modus-wc-color-info-blue)}[data-theme=connect-dark]:root{color-scheme:dark;--modus-wc-color-base-page:var(--modus-wc-color-black);--modus-wc-color-base-100:var(--modus-wc-color-trimble-gray);--modus-wc-color-base-200:var(--modus-wc-color-gray-8);--modus-wc-color-base-300:var(--modus-wc-color-gray-9);--modus-wc-color-base-content:var(--modus-wc-color-gray-1);--modus-wc-color-info-blue-on-dark:var(--modus-wc-color-white)}:root{color-scheme:light dark;--modus-wc-color-white:#fff;--modus-wc-color-gray-light:#f1f1f6;--modus-wc-color-gray-01:#f5f5f8;--modus-wc-color-gray-02:#e9eaf0;--modus-wc-color-gray-0:#e0e1e9;--modus-wc-color-gray-1:#cbcdd6;--modus-wc-color-gray-2:#b7b9c3;--modus-wc-color-gray-3:#a3a6b1;--modus-wc-color-gray-4:#90939f;--modus-wc-color-gray-5:#7d808d;--modus-wc-color-gray-6:#6a6e79;--modus-wc-color-gray-7:#585c65;--modus-wc-color-gray-8:#464b52;--modus-wc-color-gray-9:#353a40;--modus-wc-color-gray-10:#171c1e;--modus-wc-color-trimble-gray:#252a2e;--modus-wc-color-black:#000;--modus-wc-color-blue-pale:#dcedf9;--modus-wc-color-highlight-blue:#019aeb;--modus-wc-color-blue-light:#217cbb;--modus-wc-color-trimble-blue:#0063a3;--modus-wc-color-connect-blue:#00437b;--modus-wc-color-blue-dark:#0e416c;--modus-wc-color-info-blue:#004f83;--modus-wc-color-highlight-blue-pale:#019aeb80;--modus-wc-color-info-blue-on-dark:var(--modus-wc-color-info-blue);--modus-wc-color-yellow-pale:#fff5e4;--modus-wc-color-yellow-light:#fec157;--modus-wc-color-yellow:#fbad26;--modus-wc-color-yellow-dark:#e49325;--modus-wc-color-red-pale:#fbd4d7;--modus-wc-color-red-light:#e86363;--modus-wc-color-red:#da212c;--modus-wc-color-red-dark:#ab1f26;--modus-wc-color-green-pale:#e0eccf;--modus-wc-color-green-light:#4ea646;--modus-wc-color-green:#1e8a44;--modus-wc-color-green-dark:#006638;--modus-wc-in-field-success-dark-bg:#00fe00;--modus-wc-in-field-success-light-bg:#00d22f;--modus-wc-in-field-warning:#ff8b00;--modus-wc-in-field-error:#da212c;--modus-wc-in-field-info:#019aeb;--modus-wc-in-field-avoidance:#df4eb2;--modus-wc-in-field-black:#000;--modus-wc-border-width-xs:1px;--modus-wc-border-width-sm:2px;--modus-wc-border-width-md:3px;--modus-wc-border-width-lg:4px;--modus-wc-border-width-xl:8px;--modus-wc-border-width-2xl:12px;--modus-wc-border-width-3xl:24px;--modus-wc-border-radius-sm:2px;--modus-wc-border-radius-md:4px;--modus-wc-border-radius-lg:8px;--modus-wc-border-radius-xl:12px;--modus-wc-border-radius-2xl:16px;--modus-wc-border-radius-3xl:24px;--modus-wc-border-radius-rounded:1000px;--modus-wc-line-height-xs:.5rem;--modus-wc-line-height-sm:1rem;--modus-wc-line-height-md:1.5rem;--modus-wc-line-height-lg:2rem;--modus-wc-line-height-xl:3rem;--modus-wc-line-height-h6:1.125rem;--modus-wc-line-height-h3:1.6875rem;--modus-wc-line-height-h2:1.875rem;--modus-wc-line-height-h1:2.25rem;--modus-wc-line-height-h0:2.75rem;--modus-wc-font-family:"Open Sans", "Segoe UI", "Noto Sans", "San Francisco", "Helvetica", "Arial", sans-serif;--modus-wc-font-size-2xs:.5rem;--modus-wc-font-size-xs:.625rem;--modus-wc-font-size-sm:.75rem;--modus-wc-font-size-md:.875rem;--modus-wc-font-size-lg:1rem;--modus-wc-font-size-xl:1.125rem;--modus-wc-font-size-2xl:1.25rem;--modus-wc-font-size-3xl:1.5rem;--modus-wc-font-size-4xl:1.875rem;--modus-wc-font-weight-light:300;--modus-wc-font-weight-normal:400;--modus-wc-font-weight-semibold:600;--modus-wc-font-weight-bold:700;--modus-wc-size-xxs:.75rem;--modus-wc-size-xs:1.5rem;--modus-wc-size-sm:2rem;--modus-wc-size-md:2.5rem;--modus-wc-size-lg:3rem;--modus-wc-size-xl:3.5rem;--modus-wc-size-xxl:4.5rem;--modus-wc-spacing-2xs:.125rem;--modus-wc-spacing-xs:.25rem;--modus-wc-spacing-sm:.5rem;--modus-wc-spacing-md:.75rem;--modus-wc-spacing-lg:1rem;--modus-wc-spacing-xl:1.5rem;--modus-wc-spacing-2xl:2rem;--modus-wc-spacing-3xl:3rem;--modus-wc-spacing-20:5rem;--modus-wc-spacing-24:6rem;--modus-wc-input-height-sm:1.5rem;--modus-wc-input-height-md:2rem;--modus-wc-input-height-lg:3rem;--modus-wc-border-radius-badge:var(--modus-wc-border-radius-md);--modus-wc-border-radius-btn:var(--modus-wc-border-radius-lg);--modus-wc-border-radius-box:var(--modus-wc-border-radius-2xl);--modus-wc-border-radius-tab:var(--modus-wc-border-radius-lg);--modus-wc-border-radius-input:var(--modus-wc-border-radius-lg);--modus-wc-border-radius-table:var(--modus-wc-border-radius-2xl);--modus-wc-border-radius-chip:var(--modus-wc-border-radius-lg);--modus-wc-border-radius-alert:var(--modus-wc-border-radius-md);--modus-wc-opacity-overlay:.6;--modus-wc-color-base-page:light-dark(var(--modus-wc-color-white),var(--modus-wc-color-trimble-gray));--modus-wc-color-base-100:light-dark(var(--modus-wc-color-gray-01),var(--modus-wc-color-gray-8));--modus-wc-color-base-200:light-dark(var(--modus-wc-color-gray-02),var(--modus-wc-color-gray-10));--modus-wc-color-base-300:light-dark(var(--modus-wc-color-gray-0),var(--modus-wc-color-gray-10));--modus-wc-color-base-content:light-dark(var(--modus-wc-color-gray-10),var(--modus-wc-color-gray-1));--modus-wc-color-base-content-low-contrast:light-dark(var(--modus-wc-color-gray-8),var(--modus-wc-color-gray-3));--modus-wc-color-base-content-high-contrast:light-dark(var(--modus-wc-color-black),var(--modus-wc-color-white));--modus-wc-color-base-inverted:light-dark(var(--modus-wc-color-gray-10),var(--modus-wc-color-gray-light));--modus-wc-color-primary:light-dark(var(--modus-wc-color-trimble-blue),var(--modus-wc-color-highlight-blue));--modus-wc-color-primary-content:light-dark(var(--modus-wc-color-white),var(--modus-wc-color-black));--modus-wc-color-primary-pale:light-dark(var(--modus-wc-color-blue-pale),var(--modus-wc-color-highlight-blue-pale));--modus-wc-color-secondary:light-dark(var(--modus-wc-color-yellow),var(--modus-wc-color-yellow-light));--modus-wc-color-secondary-content:light-dark(var(--modus-wc-color-black),var(--modus-wc-color-black));--modus-wc-color-secondary-pale:light-dark(var(--modus-wc-color-yellow-pale),var(--modus-wc-color-yellow-pale));--modus-wc-color-accent:light-dark(var(--modus-wc-color-gray-6),var(--modus-wc-color-gray-4));--modus-wc-color-accent-content:light-dark(var(--modus-wc-color-white),var(--modus-wc-color-black));--modus-wc-color-accent-pale:light-dark(var(--modus-wc-color-gray-6),var(--modus-wc-color-gray-4));--modus-wc-color-neutral:light-dark(var(--modus-wc-color-base-100),var(--modus-wc-color-base-100));--modus-wc-color-neutral-content:light-dark(var(--modus-wc-color-base-content),var(--modus-wc-color-base-content));--modus-wc-color-neutral-pale:light-dark(var(--modus-wc-color-base-100),var(--modus-wc-color-base-100));--modus-wc-color-trimble-neutral:light-dark(var(--modus-wc-color-trimble-gray),var(--modus-wc-color-gray-light));--modus-wc-color-trimble-neutral-content:light-dark(var(--modus-wc-color-white),var(--modus-wc-color-black));--modus-wc-color-info:light-dark(var(--modus-wc-color-blue-dark),var(--modus-wc-color-blue-light));--modus-wc-color-info-content:light-dark(var(--modus-wc-color-white),var(--modus-wc-color-white));--modus-wc-color-info-pale:light-dark(var(--modus-wc-color-blue-pale),var(--modus-wc-color-blue-pale));--modus-wc-color-success:light-dark(var(--modus-wc-color-green-dark),var(--modus-wc-color-green-light));--modus-wc-color-success-content:light-dark(var(--modus-wc-color-white),var(--modus-wc-color-black));--modus-wc-color-success-pale:light-dark(var(--modus-wc-color-green-pale),var(--modus-wc-color-green-pale));--modus-wc-color-warning:light-dark(var(--modus-wc-color-yellow-dark),var(--modus-wc-color-yellow-light));--modus-wc-color-warning-content:light-dark(var(--modus-wc-color-black),var(--modus-wc-color-black));--modus-wc-color-warning-pale:light-dark(var(--modus-wc-color-yellow-pale),var(--modus-wc-color-yellow-pale));--modus-wc-color-error:light-dark(var(--modus-wc-color-red),var(--modus-wc-color-red-light));--modus-wc-color-error-content:light-dark(var(--modus-wc-color-white),var(--modus-wc-color-black));--modus-wc-color-error-pale:light-dark(var(--modus-wc-color-red-pale),var(--modus-wc-color-red-pale));--tw-orange-50:#fff7ed;--tw-orange-100:#ffedd5;--tw-orange-200:#fed7aa;--tw-orange-300:#fdba74;--tw-orange-400:#fb923c;--tw-orange-500:#f97316;--tw-orange-600:#ea580c;--tw-orange-700:#c2410c;--tw-orange-800:#9a3412;--tw-orange-900:#7c2d12;--tw-orange-950:#431407;--tw-amber-50:#fffbeb;--tw-amber-100:#fef3c7;--tw-amber-200:#fde68a;--tw-amber-300:#fcd34d;--tw-amber-400:#fbbf24;--tw-amber-500:#f59e0b;--tw-amber-600:#d97706;--tw-amber-700:#b45309;--tw-amber-800:#92400e;--tw-amber-900:#78350f;--tw-amber-950:#451a03;--tw-lime-50:#f7fee7;--tw-lime-100:#ecfccb;--tw-lime-200:#d9f99d;--tw-lime-300:#bef264;--tw-lime-400:#a3e635;--tw-lime-500:#84cc16;--tw-lime-600:#65a30d;--tw-lime-700:#4d7c0f;--tw-lime-800:#3f6212;--tw-lime-900:#365314;--tw-lime-950:#1a2e05;--tw-emerald-50:#ecfdf5;--tw-emerald-100:#d1fae5;--tw-emerald-200:#a7f3d0;--tw-emerald-300:#6ee7b7;--tw-emerald-400:#34d399;--tw-emerald-500:#10b981;--tw-emerald-600:#059669;--tw-emerald-700:#047857;--tw-emerald-800:#065f46;--tw-emerald-900:#064e3b;--tw-emerald-950:#022c22;--tw-teal-50:#f0fdfa;--tw-teal-100:#ccfbf1;--tw-teal-200:#99f6e4;--tw-teal-300:#5eead4;--tw-teal-400:#2dd4bf;--tw-teal-500:#14b8a6;--tw-teal-600:#0d9488;--tw-teal-700:#0f766e;--tw-teal-800:#115e59;--tw-teal-900:#134e4a;--tw-teal-950:#042f2e;--tw-cyan-50:#ecfeff;--tw-cyan-100:#cffafe;--tw-cyan-200:#a5f3fc;--tw-cyan-300:#67e8f9;--tw-cyan-400:#22d3ee;--tw-cyan-500:#06b6d4;--tw-cyan-600:#0891b2;--tw-cyan-700:#0e7490;--tw-cyan-800:#155e75;--tw-cyan-900:#164e63;--tw-cyan-950:#083344;--tw-indigo-50:#eef2ff;--tw-indigo-100:#e0e7ff;--tw-indigo-200:#c7d2fe;--tw-indigo-300:#a5b4fc;--tw-indigo-400:#818cf8;--tw-indigo-500:#6366f1;--tw-indigo-600:#4f46e5;--tw-indigo-700:#4338ca;--tw-indigo-800:#3730a3;--tw-indigo-900:#312e81;--tw-indigo-950:#1e1b4b;--tw-violet-50:#f5f3ff;--tw-violet-100:#ede9fe;--tw-violet-200:#ddd6fe;--tw-violet-300:#c4b5fd;--tw-violet-400:#a78bfa;--tw-violet-500:#8b5cf6;--tw-violet-600:#7c3aed;--tw-violet-700:#6d28d9;--tw-violet-800:#5b21b6;--tw-violet-900:#4c1d95;--tw-violet-950:#2e1065;--tw-purple-50:#faf5ff;--tw-purple-100:#f3e8ff;--tw-purple-200:#e9d5ff;--tw-purple-300:#d8b4fe;--tw-purple-400:#c084fc;--tw-purple-500:#a855f7;--tw-purple-600:#9333ea;--tw-purple-700:#7e22ce;--tw-purple-800:#6b21a8;--tw-purple-900:#581c87;--tw-purple-950:#3b0764;--tw-fuchsia-50:#fdf4ff;--tw-fuchsia-100:#fae8ff;--tw-fuchsia-200:#f5d0fe;--tw-fuchsia-300:#f0abfc;--tw-fuchsia-400:#e879f9;--tw-fuchsia-500:#d946ef;--tw-fuchsia-600:#c026d3;--tw-fuchsia-700:#a21caf;--tw-fuchsia-800:#86198f;--tw-fuchsia-900:#701a75;--tw-fuchsia-950:#4a044e;--tw-pink-50:#fdf2f8;--tw-pink-100:#fce7f3;--tw-pink-200:#fbcfe8;--tw-pink-300:#f9a8d4;--tw-pink-400:#f47286;--tw-pink-500:#ec4899;--tw-pink-600:#db2777;--tw-pink-700:#be185d;--tw-pink-800:#9d174d;--tw-pink-900:#831843;--tw-pink-950:#500724;--tw-rose-50:#fff1f2;--tw-rose-100:#ffe4e6;--tw-rose-200:#fecdd3;--tw-rose-300:#fda4af;--tw-rose-400:#fb7185;--tw-rose-500:#f43f5e;--tw-rose-600:#e11d48;--tw-rose-700:#be123c;--tw-rose-800:#9f1239;--tw-rose-900:#881337;--tw-rose-950:#4c0519;--modus-tw-color-orange-100:light-dark(var(--tw-orange-600),var(--tw-orange-100));--modus-tw-color-orange-200:light-dark(var(--tw-orange-700),var(--tw-orange-200));--modus-tw-color-orange-300:light-dark(var(--tw-orange-800),var(--tw-orange-300));--modus-tw-color-orange-400:light-dark(var(--tw-orange-900),var(--tw-orange-400));--modus-tw-color-amber-100:light-dark(var(--tw-amber-600),var(--tw-amber-100));--modus-tw-color-amber-200:light-dark(var(--tw-amber-700),var(--tw-amber-200));--modus-tw-color-amber-300:light-dark(var(--tw-amber-800),var(--tw-amber-300));--modus-tw-color-amber-400:light-dark(var(--tw-amber-900),var(--tw-amber-400));--modus-tw-color-lime-100:light-dark(var(--tw-lime-600),var(--tw-lime-100));--modus-tw-color-lime-200:light-dark(var(--tw-lime-700),var(--tw-lime-200));--modus-tw-color-lime-300:light-dark(var(--tw-lime-800),var(--tw-lime-300));--modus-tw-color-lime-400:light-dark(var(--tw-lime-900),var(--tw-lime-400));--modus-tw-color-emerald-100:light-dark(var(--tw-emerald-600),var(--tw-emerald-100));--modus-tw-color-emerald-200:light-dark(var(--tw-emerald-700),var(--tw-emerald-200));--modus-tw-color-emerald-300:light-dark(var(--tw-emerald-800),var(--tw-emerald-300));--modus-tw-color-emerald-400:light-dark(var(--tw-emerald-900),var(--tw-emerald-400));--modus-tw-color-teal-100:light-dark(var(--tw-teal-600),var(--tw-teal-100));--modus-tw-color-teal-200:light-dark(var(--tw-teal-700),var(--tw-teal-200));--modus-tw-color-teal-300:light-dark(var(--tw-teal-800),var(--tw-teal-300));--modus-tw-color-teal-400:light-dark(var(--tw-teal-900),var(--tw-teal-400));--modus-tw-color-cyan-100:light-dark(var(--tw-cyan-600),var(--tw-cyan-100));--modus-tw-color-cyan-200:light-dark(var(--tw-cyan-700),var(--tw-cyan-200));--modus-tw-color-cyan-300:light-dark(var(--tw-cyan-800),var(--tw-cyan-300));--modus-tw-color-cyan-400:light-dark(var(--tw-cyan-900),var(--tw-cyan-400));--modus-tw-color-indigo-100:light-dark(var(--tw-indigo-600),var(--tw-indigo-100));--modus-tw-color-indigo-200:light-dark(var(--tw-indigo-700),var(--tw-indigo-200));--modus-tw-color-indigo-300:light-dark(var(--tw-indigo-800),var(--tw-indigo-300));--modus-tw-color-indigo-400:light-dark(var(--tw-indigo-900),var(--tw-indigo-400));--modus-tw-color-violet-100:light-dark(var(--tw-violet-600),var(--tw-violet-100));--modus-tw-color-violet-200:light-dark(var(--tw-violet-700),var(--tw-violet-200));--modus-tw-color-violet-300:light-dark(var(--tw-violet-800),var(--tw-violet-300));--modus-tw-color-violet-400:light-dark(var(--tw-violet-900),var(--tw-violet-400));--modus-tw-color-purple-100:light-dark(var(--tw-purple-600),var(--tw-purple-100));--modus-tw-color-purple-200:light-dark(var(--tw-purple-700),var(--tw-purple-200));--modus-tw-color-purple-300:light-dark(var(--tw-purple-800),var(--tw-purple-300));--modus-tw-color-purple-400:light-dark(var(--tw-purple-900),var(--tw-purple-400));--modus-tw-color-fuchsia-100:light-dark(var(--tw-fuchsia-600),var(--tw-fuchsia-100));--modus-tw-color-fuchsia-200:light-dark(var(--tw-fuchsia-700),var(--tw-fuchsia-200));--modus-tw-color-fuchsia-300:light-dark(var(--tw-fuchsia-800),var(--tw-fuchsia-300));--modus-tw-color-fuchsia-400:light-dark(var(--tw-fuchsia-900),var(--tw-fuchsia-400));--modus-tw-color-pink-100:light-dark(var(--tw-pink-600),var(--tw-pink-100));--modus-tw-color-pink-200:light-dark(var(--tw-pink-700),var(--tw-pink-200));--modus-tw-color-pink-300:light-dark(var(--tw-pink-800),var(--tw-pink-300));--modus-tw-color-pink-400:light-dark(var(--tw-pink-900),var(--tw-pink-400));--modus-tw-color-rose-100:light-dark(var(--tw-rose-600),var(--tw-rose-100));--modus-tw-color-rose-200:light-dark(var(--tw-rose-700),var(--tw-rose-200));--modus-tw-color-rose-300:light-dark(var(--tw-rose-800),var(--tw-rose-300));--modus-tw-color-rose-400:light-dark(var(--tw-rose-900),var(--tw-rose-400))}@font-face{font-family:Open Sans;font-style:normal;font-weight:300 800;font-stretch:100%;font-display:swap;src:url(assets/fonts/open-sans/OpenSans-VariableFont.woff2)format("woff2")}@font-face{font-family:Open Sans;font-style:italic;font-weight:300 800;font-stretch:100%;font-display:swap;src:url(assets/fonts/open-sans/OpenSans-Italic-VariableFont.woff2)format("woff2")}@layer theme{:root,:host{--moduswc-font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--moduswc-font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--moduswc-spacing:.25rem;--moduswc-text-xs:.75rem;--moduswc-text-xs--line-height:calc(1 / .75);--moduswc-text-sm:.875rem;--moduswc-text-sm--line-height:calc(1.25 / .875);--moduswc-text-base:1rem;--moduswc-text-base--line-height:calc(1.5 / 1);--moduswc-text-lg:1.125rem;--moduswc-text-lg--line-height:calc(1.75 / 1.125);--moduswc-text-xl:1.25rem;--moduswc-text-xl--line-height:calc(1.75 / 1.25);--moduswc-text-2xl:1.5rem;--moduswc-text-2xl--line-height:calc(2 / 1.5);--moduswc-text-3xl:1.875rem;--moduswc-text-3xl--line-height:calc(2.25 / 1.875);--moduswc-text-4xl:2.25rem;--moduswc-text-4xl--line-height:calc(2.5 / 2.25);--moduswc-text-5xl:3rem;--moduswc-text-5xl--line-height:1;--moduswc-text-6xl:3.75rem;--moduswc-text-6xl--line-height:1;--moduswc-text-7xl:4.5rem;--moduswc-text-7xl--line-height:1;--moduswc-text-8xl:6rem;--moduswc-text-8xl--line-height:1;--moduswc-text-9xl:8rem;--moduswc-text-9xl--line-height:1;--moduswc-font-weight-bold:700;--moduswc-radius-lg:.5rem;--moduswc-default-font-family:var(--moduswc-font-sans);--moduswc-default-mono-font-family:var(--moduswc-font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--moduswc-default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--moduswc-default-font-feature-settings,normal);font-variation-settings:var(--moduswc-default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--moduswc-default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--moduswc-default-mono-font-feature-settings,normal);font-variation-settings:var(--moduswc-default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}h1{font-size:var(--modus-wc-font-size-3xl);font-weight:var(--modus-wc-font-weight-normal);line-height:var(--modus-wc-line-height-h1)}h2{font-size:var(--modus-wc-font-size-2xl);font-weight:var(--modus-wc-font-weight-normal);line-height:var(--modus-wc-line-height-h2)}h3{font-size:var(--modus-wc-font-size-xl);font-weight:var(--modus-wc-font-weight-semibold);line-height:var(--modus-wc-line-height-h3)}h4{font-size:var(--modus-wc-font-size-lg);font-weight:var(--modus-wc-font-weight-semibold);line-height:var(--modus-wc-line-height-md)}h5{font-size:var(--modus-wc-font-size-md);font-weight:var(--modus-wc-font-weight-bold);line-height:var(--modus-wc-line-height-md)}h6{font-size:var(--modus-wc-font-size-sm);font-weight:var(--modus-wc-font-weight-bold);line-height:var(--modus-wc-line-height-h6)}:root,[data-theme]{background-color:var(--root-bg);color:var(--color-base-content)}:root{background-color:var(--page-scroll-bg,var(--root-bg))}:where(:root,[data-theme]){--root-bg:var(--color-base-100)}:root{--fx-noise:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cfilter id='a'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.34' numOctaves='4' stitchTiles='stitch'%3E%3C/feTurbulence%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23a)' opacity='0.2'%3E%3C/rect%3E%3C/svg%3E");--page-has-backdrop:var(--page-scroll-lock) 1;--page-scroll-bg:var(--page-scroll-lock) var(--root-bg,#0000)}@supports (color:color-mix(in lab, red, red)){:root{--page-scroll-bg:var(--page-scroll-lock) color-mix(in srgb, var(--root-bg,#0000), oklch(0% 0 0) calc(var(--page-has-backdrop,0) * 40%))}}:root{background-image:var(--page-scroll-lock) linear-gradient(var(--root-bg,#0000), var(--root-bg,#0000));transition:var(--page-scroll-lock) background-color .3s ease-out;animation:var(--page-scroll-lock) set-page-has-scroll forwards;animation-timeline:var(--page-scroll-lock) scroll();--page-has-scroll:initial;scrollbar-gutter:var(--page-has-scroll) var(--page-scroll-lock) stable}@keyframes set-page-has-scroll{0%,to{--page-has-scroll: }}@property --radialprogress{syntax:"<percentage>";inherits:true;initial-value:0%}@property --aura-angle{syntax:"<angle>";inherits:false;initial-value:0deg}:root{scrollbar-color:currentColor #0000}@supports (color:color-mix(in lab, red, red)){:root{scrollbar-color:color-mix(in oklch, currentColor 35%, #0000) #0000}}:root{--page-scroll-lock:initial;--page-overflow:var(--page-scroll-lock) hidden}:root:not(span){overflow:var(--page-overflow)}:where(:root),:root:has(input.theme-controller[value=modus-modern-light]:checked),[data-theme=modus-modern-light]{color-scheme:light;--color-primary:#0063a3;--color-primary-content:#fff;--color-secondary:#fbad26;--color-secondary-content:#000;--color-accent:#6a6e79;--color-accent-content:#fff;--color-neutral:#cbcdd6;--color-neutral-content:#252a2e;--color-base-100:#fff;--color-base-200:#cbcdd6;--color-base-300:#b7b9c3;--color-base-content:#252a2e;--color-info:#0063a3;--color-info-content:#fff;--color-success:#006638;--color-success-content:#fff;--color-warning:#e49325;--color-warning-content:#252a2e;--color-error:#da212c;--color-error-content:#fff;--radius-field:.5rem;--radius-box:1rem;--radius-selector:.25rem;--border:1px;--depth:0;--size-field:.3rem;--size-selector:.25rem;--color-primary-focus:#004f83;--color-secondary-focus:#e49325;--color-accent-focus:#464b52;--color-neutral-focus:#a3a6b1}:root:has(input.theme-controller[value=modus-modern-dark]:checked),[data-theme=modus-modern-dark]{color-scheme:dark;--color-primary:#019aeb;--color-primary-content:#000;--color-secondary:#fec157;--color-secondary-content:#000;--color-accent:#6a6e79;--color-accent-content:#fff;--color-neutral:#353a40;--color-neutral-content:#fff;--color-base-100:#171c1e;--color-base-200:#353a40;--color-base-300:#464b52;--color-base-content:#fff;--color-info:#217cbb;--color-info-content:#fff;--color-success:#4ea646;--color-success-content:#000;--color-warning:#fec157;--color-warning-content:#252a2e;--color-error:#e86363;--color-error-content:#000;--radius-field:.5rem;--radius-box:1rem;--radius-selector:.25rem;--border:1px;--depth:0;--size-field:.3rem;--size-selector:.25rem;--color-primary-focus:#004f83;--color-secondary-focus:#e49325;--color-accent-focus:#464b52;--color-neutral-focus:#171c1e}:root:has(input.theme-controller[value=modus-classic-light]:checked),[data-theme=modus-classic-light]{color-scheme:light;--color-primary:#0063a3;--color-primary-content:#fff;--color-secondary:#6a6e79;--color-secondary-content:#fff;--color-accent:#6a6e79;--color-accent-content:#fff;--color-neutral:#cbcdd6;--color-neutral-content:#252a2e;--color-base-100:#fff;--color-base-200:#cbcdd6;--color-base-300:#b7b9c3;--color-base-content:#252a2e;--color-info:#0063a3;--color-info-content:#fff;--color-success:#1e8a44;--color-success-content:#fff;--color-warning:#fbad26;--color-warning-content:#252a2e;--color-error:#da212c;--color-error-content:#fff;--radius-field:.25rem;--radius-box:.5rem;--radius-selector:.25rem;--border:1px;--depth:0;--size-field:.3rem;--size-selector:.25rem;--color-primary-focus:#004f83;--color-secondary-focus:#464b52;--color-accent-focus:#464b52;--color-neutral-focus:#a3a6b1}:root:has(input.theme-controller[value=modus-classic-dark]:checked),[data-theme=modus-classic-dark]{color-scheme:dark;--color-primary:#0063a3;--color-primary-content:#fff;--color-secondary:#fbad26;--color-secondary-content:#252a2e;--color-accent:#6a6e79;--color-accent-content:#fff;--color-neutral:#353a40;--color-neutral-content:#fff;--color-base-100:#171c1e;--color-base-200:#353a40;--color-base-300:#464b52;--color-base-content:#fff;--color-info:#0063a3;--color-info-content:#fff;--color-success:#1e8a44;--color-success-content:#fff;--color-warning:#fbad26;--color-warning-content:#252a2e;--color-error:#da212c;--color-error-content:#fff;--radius-field:.25rem;--radius-box:.5rem;--radius-selector:.25rem;--border:1px;--depth:0;--size-field:.3rem;--size-selector:.25rem;--color-primary-focus:#004f83;--color-secondary-focus:#e49325;--color-accent-focus:#464b52;--color-neutral-focus:#171c1e}:root:has(input.theme-controller[value=connect-light]:checked),[data-theme=connect-light]{color-scheme:light;--color-primary:#005f9e;--color-primary-content:#fff;--color-secondary:#6a6976;--color-secondary-content:#fff;--color-accent:#6a6e79;--color-accent-content:#fff;--color-neutral:#cbcdd6;--color-neutral-content:#252a2e;--color-base-100:#fff;--color-base-200:#cbcdd6;--color-base-300:#b7b9c3;--color-base-content:#252a2e;--color-info:#0063a3;--color-info-content:#fff;--color-success:#72a544;--color-success-content:#fff;--color-warning:#ffbe00;--color-warning-content:#252a2e;--color-error:#d52a33;--color-error-content:#fff;--radius-field:2px;--radius-box:0;--radius-selector:2px;--border:1px;--depth:0;--size-field:.3rem;--size-selector:.25rem;--color-primary-focus:#00437b;--color-secondary-focus:#474655;--color-accent-focus:#464b52;--color-neutral-focus:#a3a6b1}:root:has(input.theme-controller[value=connect-dark]:checked),[data-theme=connect-dark]{color-scheme:dark;--color-primary:#019aeb;--color-primary-content:#000;--color-secondary:#f1f1f6;--color-secondary-content:#000;--color-accent:#6a6e79;--color-accent-content:#fff;--color-neutral:#353a40;--color-neutral-content:#fff;--color-base-100:#171c1e;--color-base-200:#353a40;--color-base-300:#464b52;--color-base-content:#fff;--color-info:#217cbb;--color-info-content:#fff;--color-success:#4ea646;--color-success-content:#000;--color-warning:#fec157;--color-warning-content:#252a2e;--color-error:#e86363;--color-error-content:#000;--radius-field:2px;--radius-box:0;--radius-selector:2px;--border:1px;--depth:0;--size-field:.3rem;--size-selector:.25rem;--color-primary-focus:#004f83;--color-secondary-focus:#e49325;--color-accent-focus:#464b52;--color-neutral-focus:#171c1e}}@layer components{modus-wc-button .modus-wc-btn.modus-wc-btn-primary{--_btn-bg:var(--color-primary);--_btn-fg:var(--color-primary-content);--_btn-ink:var(--_btn-bg)}modus-wc-button .modus-wc-btn.modus-wc-btn-secondary{--_btn-bg:var(--color-secondary);--_btn-fg:var(--color-secondary-content);--_btn-ink:var(--_btn-bg)}modus-wc-button .modus-wc-btn.modus-wc-btn-neutral{--_btn-bg:var(--color-neutral);--_btn-fg:var(--color-neutral-content);--_btn-ink:var(--modus-wc-color-base-content)}modus-wc-button .modus-wc-btn.modus-wc-btn-warning{--_btn-bg:var(--color-warning);--_btn-fg:var(--color-warning-content);--_btn-ink:var(--_btn-bg)}modus-wc-button .modus-wc-btn.modus-wc-btn-error{--_btn-bg:var(--color-error);--_btn-fg:var(--color-error-content);--_btn-ink:var(--_btn-bg)}modus-wc-button .modus-wc-btn.modus-wc-btn-success{--_btn-bg:var(--color-success);--_btn-fg:var(--color-success-content);--_btn-ink:var(--_btn-bg)}modus-wc-button .modus-wc-btn.modus-wc-btn-base-inverted{--_btn-bg:var(--modus-wc-color-trimble-neutral);--_btn-fg:var(--modus-wc-color-base-page);--_btn-ink:var(--_btn-bg)}modus-wc-button .modus-wc-btn:disabled,modus-wc-button .modus-wc-btn.modus-wc-btn-disabled{--tw-bg-opacity:1;--tw-text-opacity:1;--tw-border-opacity:1}modus-wc-button .modus-wc-btn.modus-wc-btn-filled:disabled,modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-disabled{background-color:var(--_btn-bg);border-color:var(--_btn-bg);color:var(--_btn-fg)}modus-wc-button .modus-wc-btn.modus-wc-btn-outline:disabled,modus-wc-button .modus-wc-btn.modus-wc-btn-outline.modus-wc-btn-disabled,modus-wc-button .modus-wc-btn.modus-wc-btn-borderless:disabled,modus-wc-button .modus-wc-btn.modus-wc-btn-borderless.modus-wc-btn-disabled{color:var(--_btn-ink);background-color:#0000}modus-wc-button .modus-wc-btn.modus-wc-btn-outline:disabled,modus-wc-button .modus-wc-btn.modus-wc-btn-outline.modus-wc-btn-disabled{border-color:var(--_btn-ink)}[data-theme^=modus-classic] modus-wc-button .modus-wc-btn.modus-wc-btn-outline:disabled[aria-pressed=true],[data-theme^=modus-classic] modus-wc-button .modus-wc-btn.modus-wc-btn-outline.modus-wc-btn-disabled[aria-pressed=true],[data-theme^=modus-classic] modus-wc-button .modus-wc-btn.modus-wc-btn-outline.modus-wc-btn-active:disabled,[data-theme^=modus-classic] modus-wc-button .modus-wc-btn.modus-wc-btn-outline.modus-wc-btn-active.modus-wc-btn-disabled,[data-theme^=modus-classic] modus-wc-button .modus-wc-btn.modus-wc-btn-borderless:disabled[aria-pressed=true],[data-theme^=modus-classic] modus-wc-button .modus-wc-btn.modus-wc-btn-borderless.modus-wc-btn-disabled[aria-pressed=true],[data-theme^=modus-classic] modus-wc-button .modus-wc-btn.modus-wc-btn-borderless.modus-wc-btn-active:disabled,[data-theme^=modus-classic] modus-wc-button .modus-wc-btn.modus-wc-btn-borderless.modus-wc-btn-active.modus-wc-btn-disabled{color:var(--_btn-ink);background-color:#0000}[data-theme^=modus-classic] modus-wc-button .modus-wc-btn.modus-wc-btn-outline:disabled[aria-pressed=true],[data-theme^=modus-classic] modus-wc-button .modus-wc-btn.modus-wc-btn-outline.modus-wc-btn-disabled[aria-pressed=true],[data-theme^=modus-classic] modus-wc-button .modus-wc-btn.modus-wc-btn-outline.modus-wc-btn-active:disabled,[data-theme^=modus-classic] modus-wc-button .modus-wc-btn.modus-wc-btn-outline.modus-wc-btn-active.modus-wc-btn-disabled{border-color:var(--_btn-ink)}[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-outline:disabled[aria-pressed=true],[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-outline.modus-wc-btn-disabled[aria-pressed=true],[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-outline.modus-wc-btn-active:disabled,[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-outline.modus-wc-btn-active.modus-wc-btn-disabled,[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-borderless:disabled[aria-pressed=true],[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-borderless.modus-wc-btn-disabled[aria-pressed=true],[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-borderless.modus-wc-btn-active:disabled,[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-borderless.modus-wc-btn-active.modus-wc-btn-disabled,[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-outline:disabled[aria-pressed=true],[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-outline.modus-wc-btn-disabled[aria-pressed=true],[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-outline.modus-wc-btn-active:disabled,[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-outline.modus-wc-btn-active.modus-wc-btn-disabled,[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-borderless:disabled[aria-pressed=true],[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-borderless.modus-wc-btn-disabled[aria-pressed=true],[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-borderless.modus-wc-btn-active:disabled,[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-borderless.modus-wc-btn-active.modus-wc-btn-disabled{background-color:var(--_btn-bg);color:var(--_btn-fg);border-color:#0000}[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-filled:disabled[aria-pressed=true],[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-disabled[aria-pressed=true],[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-active:disabled,[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-active.modus-wc-btn-disabled,[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-filled:disabled[aria-pressed=true],[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-disabled[aria-pressed=true],[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-active:disabled,[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-active.modus-wc-btn-disabled{background-color:var(--_btn-bg)}@supports (color:color-mix(in lab, red, red)){[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-filled:disabled[aria-pressed=true],[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-disabled[aria-pressed=true],[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-active:disabled,[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-active.modus-wc-btn-disabled,[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-filled:disabled[aria-pressed=true],[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-disabled[aria-pressed=true],[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-active:disabled,[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-active.modus-wc-btn-disabled{background-color:color-mix(in oklab, var(--_btn-bg) 80%, var(--modus-wc-color-black))}}[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-filled:disabled[aria-pressed=true],[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-disabled[aria-pressed=true],[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-active:disabled,[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-active.modus-wc-btn-disabled,[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-filled:disabled[aria-pressed=true],[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-disabled[aria-pressed=true],[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-active:disabled,[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-active.modus-wc-btn-disabled{border-color:var(--_btn-bg)}@supports (color:color-mix(in lab, red, red)){[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-filled:disabled[aria-pressed=true],[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-disabled[aria-pressed=true],[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-active:disabled,[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-active.modus-wc-btn-disabled,[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-filled:disabled[aria-pressed=true],[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-disabled[aria-pressed=true],[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-active:disabled,[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-active.modus-wc-btn-disabled{border-color:color-mix(in oklab, var(--_btn-bg) 80%, var(--modus-wc-color-black))}}[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-filled:disabled[aria-pressed=true],[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-disabled[aria-pressed=true],[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-active:disabled,[data-theme^=modus-modern] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-active.modus-wc-btn-disabled,[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-filled:disabled[aria-pressed=true],[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-disabled[aria-pressed=true],[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-active:disabled,[data-theme^=connect] modus-wc-button .modus-wc-btn.modus-wc-btn-filled.modus-wc-btn-active.modus-wc-btn-disabled{color:var(--_btn-fg)}[data-theme$=-light] modus-wc-button .modus-wc-btn:disabled,[data-theme$=-light] modus-wc-button .modus-wc-btn.modus-wc-btn-disabled{opacity:.3}[data-theme$=-dark] modus-wc-button .modus-wc-btn:disabled,[data-theme$=-dark] modus-wc-button .modus-wc-btn.modus-wc-btn-disabled{opacity:.4}[data-theme=connect-light] modus-wc-button .modus-wc-btn:disabled,[data-theme=connect-light] modus-wc-button .modus-wc-btn.modus-wc-btn-disabled,[data-theme=connect-dark] modus-wc-button .modus-wc-btn:disabled,[data-theme=connect-dark] modus-wc-button .modus-wc-btn.modus-wc-btn-disabled{opacity:.5}}@layer utilities{@layer daisyui.l1.l2.l3{.moduswc\\:range{appearance:none;webkit-appearance:none;--range-thumb:var(--color-base-100);--range-thumb-size:calc(var(--size-selector,.25rem) * 6);--range-progress:currentColor;--range-fill:1;--range-p:.25rem;--range-bg:currentColor}@supports (color:color-mix(in lab, red, red)){.moduswc\\:range{--range-bg:color-mix(in oklab, currentColor 10%, #0000)}}.moduswc\\:range{--range-fill-x:calc((var(--range-dir,1) * -100cqw) - (var(--range-dir,1) * var(--range-thumb-size) / 2));--range-fill-y:0;--range-fill-spread:calc(100cqw * var(--range-fill));cursor:pointer;vertical-align:middle;--radius-selector-max:calc(var(--radius-selector) + var(--radius-selector) + var(--radius-selector));border-radius:calc(var(--radius-selector) + min(var(--range-p), var(--radius-selector-max)));width:clamp(3rem,20rem,100%);height:var(--range-thumb-size);background-color:#0000;border:none;overflow:hidden;container-type:inline-size}[dir=rtl] .moduswc\\:range{--range-dir:-1}.moduswc\\:range:focus{outline:none}.moduswc\\:range:focus-visible{outline-offset:2px;outline:2px solid}.moduswc\\:range::-webkit-slider-runnable-track{background-color:var(--range-bg);border-radius:var(--radius-selector);width:100%;height:calc(var(--range-thumb-size) * .5)}@media (forced-colors:active){.moduswc\\:range::-webkit-slider-runnable-track{border:1px solid}.moduswc\\:range::-moz-range-track{border:1px solid}}.moduswc\\:range::-moz-range-track{background-color:var(--range-bg);border-radius:var(--radius-selector);width:100%;height:calc(var(--range-thumb-size) * .5)}.moduswc\\:range::-webkit-slider-thumb{box-sizing:border-box;border-radius:calc(var(--radius-selector) + min(var(--range-p), var(--radius-selector-max)));background-color:var(--range-thumb);height:var(--range-thumb-size);width:var(--range-thumb-size);border:var(--range-p) solid;appearance:none;webkit-appearance:none;color:var(--range-progress);box-shadow:0 -1px oklch(0% 0 0 / calc(var(--depth) * .1)) inset, 0 8px 0 -4px oklch(100% 0 0 / calc(var(--depth) * .1)) inset, 0 1px currentColor, 0 0 0 2rem var(--range-thumb) inset, var(--range-fill-x) var(--range-fill-y) 0 var(--range-fill-spread);position:relative;inset-block-start:50%;transform:translateY(-50%)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:range::-webkit-slider-thumb{box-shadow:0 -1px oklch(0% 0 0 / calc(var(--depth) * .1)) inset, 0 8px 0 -4px oklch(100% 0 0 / calc(var(--depth) * .1)) inset, 0 1px color-mix(in oklab, currentColor calc(var(--depth) * 10%), #0000), 0 0 0 2rem var(--range-thumb) inset, var(--range-fill-x) var(--range-fill-y) 0 var(--range-fill-spread)}}.moduswc\\:range::-moz-range-thumb{box-sizing:border-box;border-radius:calc(var(--radius-selector) + min(var(--range-p), var(--radius-selector-max)));height:var(--range-thumb-size);width:var(--range-thumb-size);border:var(--range-p) solid;color:var(--range-progress);box-shadow:0 -1px oklch(0% 0 0 / calc(var(--depth) * .1)) inset, 0 8px 0 -4px oklch(100% 0 0 / calc(var(--depth) * .1)) inset, 0 1px currentColor, 0 0 0 2rem var(--range-thumb) inset, var(--range-fill-x) var(--range-fill-y) 0 var(--range-fill-spread);background-color:currentColor;position:relative}@supports (color:color-mix(in lab, red, red)){.moduswc\\:range::-moz-range-thumb{box-shadow:0 -1px oklch(0% 0 0 / calc(var(--depth) * .1)) inset, 0 8px 0 -4px oklch(100% 0 0 / calc(var(--depth) * .1)) inset, 0 1px color-mix(in oklab, currentColor calc(var(--depth) * 10%), #0000), 0 0 0 2rem var(--range-thumb) inset, var(--range-fill-x) var(--range-fill-y) 0 var(--range-fill-spread)}}.moduswc\\:range:disabled{cursor:not-allowed;opacity:.3}.moduswc\\:modal{pointer-events:none;visibility:hidden;width:100%;max-width:none;height:100%;max-height:none;color:inherit;transition:overlay .3s allow-discrete, visibility .3s allow-discrete, background-color .3s ease-out, opacity .1s ease-out;overscroll-behavior:contain;z-index:999;scrollbar-gutter:auto;background-color:#0000;place-items:center;margin:0;padding:0;display:grid;position:fixed;inset:0;overflow:clip}.moduswc\\:modal::backdrop{display:none}.moduswc\\:modal[popover]{color:inherit;background:0 0;border:0;max-width:none;max-height:none;margin:0;padding:0;inset:0}.moduswc\\:modal[popover]::backdrop{background-color:oklch(0% 0 0/.4);transition:background-color .3s ease-out}@media (hover:hover){.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab):hover{color:var(--color-base-content)}}@supports (color:color-mix(in lab, red, red)){.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab):not(:checked,label:has(:checked),:hover,.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]){color:color-mix(in oklab, var(--color-base-content) 50%, transparent)}}@media (forced-colors:active){.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab):focus{outline-offset:2px;outline:2px solid #0000}}@media (hover:hover){.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab):hover{color:var(--color-base-content)}}@supports (color:color-mix(in lab, red, red)){.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab):not(:checked,label:has(:checked),:hover,.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]){color:color-mix(in oklab, var(--color-base-content) 50%, transparent)}}@media (forced-colors:active){.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab):focus{outline-offset:2px;outline:2px solid #0000}}.moduswc\\:tabs{--tabs-height:auto;--tabs-direction:row;--tab-height:calc(var(--size-field,.25rem) * 10);height:var(--tabs-height);flex-wrap:wrap;flex-direction:var(--tabs-direction);display:flex}.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab){cursor:pointer;appearance:none;text-align:center;webkit-user-select:none;-webkit-user-select:none;user-select:none;flex-wrap:wrap;justify-content:center;align-items:center;display:inline-flex;position:relative}@media (hover:hover){.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab):hover{color:var(--color-base-content)}}.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab){--tab-p:.75rem;--tab-bg:var(--color-base-100);--tab-border-color:var(--color-base-300);--tab-radius-ss:0;--tab-radius-se:0;--tab-radius-es:0;--tab-radius-ee:0;--tab-order:0;--tab-radius-min:calc(.75rem - var(--border));--tab-radius-limit:min(var(--radius-field), var(--tab-radius-min));--tab-radius-grad:#0000 calc(69% - var(--border)), var(--tab-border-color) calc(69% - var(--border) + .25px), var(--tab-border-color) 69%, var(--tab-bg) calc(69% + .25px);order:var(--tab-order);height:var(--tab-height);padding-inline:var(--tab-p);border-color:#0000;font-size:.875rem}.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab):is(input[type=radio]){min-width:fit-content}.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab):is(input[type=radio]):after{--tw-content:attr(aria-label);content:var(--tw-content)}.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab):is(label){position:relative}.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab):is(label) input{cursor:pointer;appearance:none;opacity:0;position:absolute;inset:0}:is(.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab):checked,.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab):is(label:has(:checked)),.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab):is(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]))+.moduswc\\:tab-content{display:block}.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab):not(:checked,label:has(:checked),:hover,.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]){color:var(--color-base-content)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab):not(:checked,label:has(:checked),:hover,.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]){color:color-mix(in oklab, var(--color-base-content) 50%, transparent)}}.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab):not(input):empty{cursor:default;flex-grow:1}.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab):focus{--tw-outline-style:none;outline-style:none}@media (forced-colors:active){.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab):focus{outline-offset:2px;outline:2px solid #0000}}.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab):focus-visible,.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab):is(label:has(:checked:focus-visible)){outline-offset:-5px;outline:2px solid}.moduswc\\:tab:is(.moduswc\\:tabs>.moduswc\\:tab)[disabled]{pointer-events:none;opacity:.4}.moduswc\\:menu{--menu-active-fg:var(--color-neutral-content);--menu-active-bg:var(--color-neutral);flex-flow:column wrap;width:fit-content;padding:.5rem;font-size:.875rem;display:flex}.moduswc\\:menu :where(li ul,li menu){white-space:nowrap;margin-inline-start:1rem;padding-inline-start:.5rem;position:relative}.moduswc\\:menu :where(li ul,li menu):before{background-color:var(--color-base-content);opacity:.1;width:var(--border);content:"";inset-inline-start:0;position:absolute;top:.75rem;bottom:.75rem}.moduswc\\:menu :where(li:not(.moduswc\\:menu-title)>:not(ul,menu,details,.moduswc\\:menu-title,.moduswc\\:btn)),.moduswc\\:menu :where(li:not(.moduswc\\:menu-title)>details>summary:not(.moduswc\\:menu-title)){border-radius:var(--radius-field);text-align:start;-webkit-user-select:none;user-select:none;grid-auto-columns:minmax(auto,max-content) auto max-content;grid-auto-flow:column;align-content:flex-start;align-items:center;gap:.5rem;padding-block:.375rem;padding-inline:.75rem;transition-property:color,background-color,box-shadow;transition-duration:.2s;transition-timing-function:cubic-bezier(0,0,.2,1);display:grid}.moduswc\\:menu :where(li>details>summary){--tw-outline-style:none;outline-style:none}@media (forced-colors:active){.moduswc\\:menu :where(li>details>summary){outline-offset:2px;outline:2px solid #0000}}.moduswc\\:menu :where(li>details>summary)::-webkit-details-marker{display:none}:is(.moduswc\\:menu :where(li>details>summary),.moduswc\\:menu :where(li>.moduswc\\:menu-dropdown-toggle)):after{content:"";transform-origin:50%;pointer-events:none;justify-self:flex-end;width:.375rem;height:.375rem;transition-property:rotate,translate;transition-duration:.2s;display:block;translate:0 -1px;rotate:-135deg;box-shadow:inset 2px 2px}.moduswc\\:menu details{interpolate-size:allow-keywords;overflow:hidden}.moduswc\\:menu details::details-content{block-size:0}@media (prefers-reduced-motion:no-preference){.moduswc\\:menu details::details-content{transition-behavior:allow-discrete;transition-property:block-size,content-visibility;transition-duration:.2s;transition-timing-function:cubic-bezier(0,0,.2,1)}}.moduswc\\:menu details[open]::details-content{block-size:auto}.moduswc\\:menu :where(li>details[open]>summary):after,.moduswc\\:menu :where(li>.moduswc\\:menu-dropdown-toggle.moduswc\\:menu-dropdown-show):after{translate:0 1px;rotate:45deg}@supports (color:color-mix(in lab, red, red)){.moduswc\\:menu :where(li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>:not(ul,menu,details,.moduswc\\:menu-title),li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>details>summary:not(.moduswc\\:menu-title)):not(.moduswc\\:menu-active,:active,.moduswc\\:btn,[aria-current]:not([aria-current=false],[aria-current=""])).moduswc\\:menu-focus{background-color:color-mix(in oklab, var(--color-base-content) 10%, transparent)}}@media (forced-colors:active){.moduswc\\:menu :where(li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>:not(ul,menu,details,.moduswc\\:menu-title),li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>details>summary:not(.moduswc\\:menu-title)):not(.moduswc\\:menu-active,:active,.moduswc\\:btn,[aria-current]:not([aria-current=false],[aria-current=""])).moduswc\\:menu-focus{outline-offset:2px;outline:2px solid #0000}}.moduswc\\:menu :where(li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>:not(ul,menu,details,.moduswc\\:menu-title),li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>details>summary:not(.moduswc\\:menu-title)):not(.moduswc\\:menu-active,:active,.moduswc\\:btn,[aria-current]:not([aria-current=false],[aria-current=""])):focus-visible{cursor:pointer;background-color:var(--color-base-content)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:menu :where(li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>:not(ul,menu,details,.moduswc\\:menu-title),li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>details>summary:not(.moduswc\\:menu-title)):not(.moduswc\\:menu-active,:active,.moduswc\\:btn,[aria-current]:not([aria-current=false],[aria-current=""])):focus-visible{background-color:color-mix(in oklab, var(--color-base-content) 10%, transparent)}}.moduswc\\:menu :where(li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>:not(ul,menu,details,.moduswc\\:menu-title),li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>details>summary:not(.moduswc\\:menu-title)):not(.moduswc\\:menu-active,:active,.moduswc\\:btn,[aria-current]:not([aria-current=false],[aria-current=""])):focus-visible{color:var(--color-base-content);--tw-outline-style:none;outline-style:none}@media (forced-colors:active){.moduswc\\:menu :where(li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>:not(ul,menu,details,.moduswc\\:menu-title),li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>details>summary:not(.moduswc\\:menu-title)):not(.moduswc\\:menu-active,:active,.moduswc\\:btn,[aria-current]:not([aria-current=false],[aria-current=""])):focus-visible{outline-offset:2px;outline:2px solid #0000}}.moduswc\\:menu :where(li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>:not(ul,menu,details,.moduswc\\:menu-title):not(.moduswc\\:menu-active,:active,.moduswc\\:btn,[aria-current]:not([aria-current=false],[aria-current=""])):hover,li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>details>summary:not(.moduswc\\:menu-title):not(.moduswc\\:menu-active,:active,.moduswc\\:btn,[aria-current]:not([aria-current=false],[aria-current=""])):hover){cursor:pointer;background-color:var(--color-base-content)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:menu :where(li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>:not(ul,menu,details,.moduswc\\:menu-title):not(.moduswc\\:menu-active,:active,.moduswc\\:btn,[aria-current]:not([aria-current=false],[aria-current=""])):hover,li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>details>summary:not(.moduswc\\:menu-title):not(.moduswc\\:menu-active,:active,.moduswc\\:btn,[aria-current]:not([aria-current=false],[aria-current=""])):hover){background-color:color-mix(in oklab, var(--color-base-content) 10%, transparent)}}.moduswc\\:menu :where(li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>:not(ul,menu,details,.moduswc\\:menu-title):not(.moduswc\\:menu-active,:active,.moduswc\\:btn,[aria-current]:not([aria-current=false],[aria-current=""])):hover,li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>details>summary:not(.moduswc\\:menu-title):not(.moduswc\\:menu-active,:active,.moduswc\\:btn,[aria-current]:not([aria-current=false],[aria-current=""])):hover){--tw-outline-style:none;outline-style:none}@media (forced-colors:active){.moduswc\\:menu :where(li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>:not(ul,menu,details,.moduswc\\:menu-title):not(.moduswc\\:menu-active,:active,.moduswc\\:btn,[aria-current]:not([aria-current=false],[aria-current=""])):hover,li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>details>summary:not(.moduswc\\:menu-title):not(.moduswc\\:menu-active,:active,.moduswc\\:btn,[aria-current]:not([aria-current=false],[aria-current=""])):hover){outline-offset:2px;outline:2px solid #0000}}.moduswc\\:menu :where(li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>:not(ul,menu,details,.moduswc\\:menu-title):not(.moduswc\\:menu-active,:active,.moduswc\\:btn,[aria-current]:not([aria-current=false],[aria-current=""])):hover,li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>details>summary:not(.moduswc\\:menu-title):not(.moduswc\\:menu-active,:active,.moduswc\\:btn,[aria-current]:not([aria-current=false],[aria-current=""])):hover){box-shadow:inset 0 1px oklch(0% 0 0/.01),inset 0 -1px oklch(100% 0 0/.01)}.moduswc\\:menu :where(li:empty){background-color:var(--color-base-content);opacity:.1;height:1px;margin:.5rem 1rem}.moduswc\\:menu :where(li){flex-flow:column wrap;flex-shrink:0;align-items:stretch;display:flex;position:relative}.moduswc\\:menu :where(li) .moduswc\\:badge{justify-self:flex-end}.moduswc\\:menu :where(li)>:not(ul,menu,.moduswc\\:menu-title,details,.moduswc\\:btn):active,.moduswc\\:menu :where(li)>:not(ul,menu,.moduswc\\:menu-title,details,.moduswc\\:btn).moduswc\\:menu-active,.moduswc\\:menu :where(li)>:not(ul,menu,.moduswc\\:menu-title,details,.moduswc\\:btn)[aria-current]:not([aria-current=false],[aria-current=""]),.moduswc\\:menu :where(li)>details>summary:active{--tw-outline-style:none;outline-style:none}@media (forced-colors:active){.moduswc\\:menu :where(li)>:not(ul,menu,.moduswc\\:menu-title,details,.moduswc\\:btn):active,.moduswc\\:menu :where(li)>:not(ul,menu,.moduswc\\:menu-title,details,.moduswc\\:btn).moduswc\\:menu-active,.moduswc\\:menu :where(li)>:not(ul,menu,.moduswc\\:menu-title,details,.moduswc\\:btn)[aria-current]:not([aria-current=false],[aria-current=""]),.moduswc\\:menu :where(li)>details>summary:active{outline-offset:2px;outline:2px solid #0000}}.moduswc\\:menu :where(li)>:not(ul,menu,.moduswc\\:menu-title,details,.moduswc\\:btn):active,.moduswc\\:menu :where(li)>:not(ul,menu,.moduswc\\:menu-title,details,.moduswc\\:btn).moduswc\\:menu-active,.moduswc\\:menu :where(li)>:not(ul,menu,.moduswc\\:menu-title,details,.moduswc\\:btn)[aria-current]:not([aria-current=false],[aria-current=""]),.moduswc\\:menu :where(li)>details>summary:active{color:var(--menu-active-fg);background-color:var(--menu-active-bg);background-size:auto, calc(var(--noise) * 100%);background-image:none, var(--fx-noise)}:is(.moduswc\\:menu :where(li)>:not(ul,menu,.moduswc\\:menu-title,details,.moduswc\\:btn):active,.moduswc\\:menu :where(li)>:not(ul,menu,.moduswc\\:menu-title,details,.moduswc\\:btn).moduswc\\:menu-active,.moduswc\\:menu :where(li)>:not(ul,menu,.moduswc\\:menu-title,details,.moduswc\\:btn)[aria-current]:not([aria-current=false],[aria-current=""]),.moduswc\\:menu :where(li)>details>summary:active):not(:is(.moduswc\\:menu :where(li)>:not(ul,menu,.moduswc\\:menu-title,details,.moduswc\\:btn):active,.moduswc\\:menu :where(li)>:not(ul,menu,.moduswc\\:menu-title,details,.moduswc\\:btn).moduswc\\:menu-active,.moduswc\\:menu :where(li)>:not(ul,menu,.moduswc\\:menu-title,details,.moduswc\\:btn)[aria-current]:not([aria-current=false],[aria-current=""]),.moduswc\\:menu :where(li)>details>summary:active):active){box-shadow:0 2px calc(var(--depth) * 3px) -2px var(--menu-active-bg)}.moduswc\\:menu :where(li).moduswc\\:menu-disabled,.moduswc\\:menu :where(li) [disabled]{pointer-events:none;color:var(--color-base-content)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:menu :where(li).moduswc\\:menu-disabled,.moduswc\\:menu :where(li) [disabled]{color:color-mix(in oklab, var(--color-base-content) 20%, transparent)}}.moduswc\\:menu .moduswc\\:dropdown:focus-within .moduswc\\:menu-dropdown-toggle:after{translate:0 1px;rotate:45deg}.moduswc\\:menu .moduswc\\:dropdown-content{margin-top:.5rem;padding:.5rem}.moduswc\\:menu .moduswc\\:dropdown-content:before{display:none}:where(.moduswc\\:btn){width:unset}.moduswc\\:btn{--size:calc(var(--size-field,.25rem) * 10);--btn-p:1rem;--btn-fg:var(--color-base-content);cursor:pointer;text-align:center;vertical-align:middle;outline-offset:2px;webkit-user-select:none;-webkit-user-select:none;user-select:none;border-width:var(--border);touch-action:manipulation;--btn-bg:var(--btn-color,var(--color-base-200));--btn-border:var(--btn-color,var(--color-base-200));border-start-start-radius:var(--join-ss,var(--radius-field));border-start-end-radius:var(--join-se,var(--radius-field));border-end-end-radius:var(--join-ee,var(--radius-field));border-end-start-radius:var(--join-es,var(--radius-field));flex-wrap:nowrap;flex-shrink:0;justify-content:center;align-items:center;gap:.375rem;font-weight:600;transition-property:color,background-color,border-color,box-shadow,transform;transition-duration:.2s;transition-timing-function:cubic-bezier(0,0,.2,1);display:inline-flex}@supports (color:color-mix(in lab, red, red)){.moduswc\\:btn{--btn-border:color-mix(in oklab, var(--btn-color,var(--color-base-200)), #000 calc(var(--depth) * 5%))}}.moduswc\\:btn{--btn-soft-bg:initial;--btn-shadow:0 3px 2px -2px var(--btn-bg), 0 4px 3px -2px var(--btn-bg)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:btn{--btn-shadow:0 3px 2px -2px color-mix(in oklab, var(--btn-bg) calc(var(--depth) * 30%), #0000), 0 4px 3px -2px color-mix(in oklab, var(--btn-bg) calc(var(--depth) * 30%), #0000)}}.moduswc\\:btn{--btn-inset:0 .5px 0 .5px oklch(100% 0 0 / calc(var(--depth) * 6%));height:var(--size);padding-inline:var(--btn-p);font-size:var(--fontsize,.875rem);background-color:var(--btn-bg);color:var(--btn-fg);border-color:var(--btn-border);border-style:var(--btn-border-style,solid);outline-color:var(--btn-color,var(--color-base-content));--tw-prose-links:var(--btn-fg);background-image:none, var(--fx-noise);background-size:auto, calc(var(--noise,0) * 100%);text-shadow:0 .5px oklch(100% 0 0 / calc(var(--depth) * .15));box-shadow:var(--btn-inset) inset, var(--btn-shadow)}.moduswc\\:btn:is([type=checkbox],[type=radio]){appearance:none}.moduswc\\:btn:is([type=checkbox],[type=radio])[aria-label]:after{--tw-content:attr(aria-label);content:var(--tw-content)}.moduswc\\:btn:where(:checked:not(.moduswc\\:filter [type=radio].moduswc\\:btn)){--btn-color:var(--color-primary);--btn-fg:var(--color-primary-content)}.moduswc\\:loading{pointer-events:none;aspect-ratio:1;vertical-align:middle;width:calc(var(--size-selector,.25rem) * 6);background-color:currentColor;flex-shrink:0;display:inline-block;-webkit-mask-image:url("data:image/svg+xml,%3Csvg width='24' height='24' stroke='black' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cg transform-origin='center'%3E%3Ccircle cx='12' cy='12' r='9.5' fill='none' stroke-width='3' stroke-linecap='round'%3E%3CanimateTransform attributeName='transform' type='rotate' from='0 12 12' to='360 12 12' dur='8s' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-dasharray' values='0,150;42,150;42,150' keyTimes='0;0.475;1' dur='6s' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-dashoffset' values='0;-16;-59' keyTimes='0;0.475;1' dur='6s' repeatCount='indefinite'/%3E%3C/circle%3E%3C/g%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg width='24' height='24' stroke='black' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cg transform-origin='center'%3E%3Ccircle cx='12' cy='12' r='9.5' fill='none' stroke-width='3' stroke-linecap='round'%3E%3CanimateTransform attributeName='transform' type='rotate' from='0 12 12' to='360 12 12' dur='8s' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-dasharray' values='0,150;42,150;42,150' keyTimes='0;0.475;1' dur='6s' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-dashoffset' values='0;-16;-59' keyTimes='0;0.475;1' dur='6s' repeatCount='indefinite'/%3E%3C/circle%3E%3C/g%3E%3C/svg%3E");-webkit-mask-position:50%;mask-position:50%;-webkit-mask-size:100%;mask-size:100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}@media (forced-colors:active){.moduswc\\:loading{background-color:canvastext}}@media (prefers-reduced-motion:no-preference){.moduswc\\:loading{-webkit-mask-image:url("data:image/svg+xml,%3Csvg width='24' height='24' stroke='black' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cg transform-origin='center'%3E%3Ccircle cx='12' cy='12' r='9.5' fill='none' stroke-width='3' stroke-linecap='round'%3E%3CanimateTransform attributeName='transform' type='rotate' from='0 12 12' to='360 12 12' dur='2s' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-dasharray' values='0,150;42,150;42,150' keyTimes='0;0.475;1' dur='1.5s' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-dashoffset' values='0;-16;-59' keyTimes='0;0.475;1' dur='1.5s' repeatCount='indefinite'/%3E%3C/circle%3E%3C/g%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg width='24' height='24' stroke='black' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cg transform-origin='center'%3E%3Ccircle cx='12' cy='12' r='9.5' fill='none' stroke-width='3' stroke-linecap='round'%3E%3CanimateTransform attributeName='transform' type='rotate' from='0 12 12' to='360 12 12' dur='2s' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-dasharray' values='0,150;42,150;42,150' keyTimes='0;0.475;1' dur='1.5s' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-dashoffset' values='0;-16;-59' keyTimes='0;0.475;1' dur='1.5s' repeatCount='indefinite'/%3E%3C/circle%3E%3C/g%3E%3C/svg%3E")}}.moduswc\\:radial-progress{height:var(--size);width:var(--size);vertical-align:middle;box-sizing:content-box;--value:0;--size:5rem;--thickness:calc(var(--size) / 10);--radialprogress:calc(var(--value) * 1%);background-color:#0000;border-radius:3.40282e38px;flex-shrink:0;place-content:center;transition:--radialprogress .3s linear;display:inline-grid;position:relative}@media (forced-colors:active){.moduswc\\:radial-progress:before,.moduswc\\:radial-progress:after{color:canvastext;forced-color-adjust:none}}.moduswc\\:radial-progress:before{content:"";background:radial-gradient(farthest-side, currentColor 98%, #0000) top/var(--thickness) var(--thickness) no-repeat, conic-gradient(currentColor var(--radialprogress), #0000 0);webkit-mask:radial-gradient(farthest-side, #0000 calc(100% - var(--thickness)), #000 calc(100% + .5px - var(--thickness)));-webkit-mask:radial-gradient(farthest-side, #0000 calc(100% - var(--thickness)), #000 calc(100% + .5px - var(--thickness)));-webkit-mask:radial-gradient(farthest-side, #0000 calc(100% - var(--thickness)), #000 calc(100% + .5px - var(--thickness)));mask:radial-gradient(farthest-side, #0000 calc(100% - var(--thickness)), #000 calc(100% + .5px - var(--thickness)));border-radius:3.40282e38px;position:absolute;inset:0}.moduswc\\:radial-progress:after{content:"";inset:calc(50% - var(--thickness) / 2);transform:rotate(calc(var(--value) * 3.6deg - 90deg)) translate(calc(var(--size) / 2 - 50%));background-color:currentColor;border-radius:3.40282e38px;transition:transform .3s linear;position:absolute}.moduswc\\:input{appearance:none;background-color:var(--color-base-100);vertical-align:middle;white-space:nowrap;--size:calc(var(--size-field,.25rem) * var(--in-size-mul,10));--input-color:var(--color-base-content);flex-shrink:1;align-items:center;gap:.5rem;padding-inline:.75rem;display:inline-flex;position:relative}@supports (color:color-mix(in lab, red, red)){.moduswc\\:input{--input-color:color-mix(in oklab, var(--color-base-content) 20%, #0000)}}.moduswc\\:input{cursor:text;width:clamp(3rem,20rem,100%);height:var(--size);font-size:max(var(--font-size,0rem), var(--font-size-min,.875rem));touch-action:manipulation;border:var(--border) solid var(--input-color,#0000);box-shadow:0 1px var(--input-color) inset, 0 -1px oklch(100% 0 0 / calc(var(--depth) * .1)) inset;border-start-start-radius:var(--join-ss,var(--radius-field));border-start-end-radius:var(--join-se,var(--radius-field));border-end-end-radius:var(--join-ee,var(--radius-field));border-end-start-radius:var(--join-es,var(--radius-field))}@supports (color:color-mix(in lab, red, red)){.moduswc\\:input{box-shadow:0 1px color-mix(in oklab, var(--input-color) calc(var(--depth) * 10%), #0000) inset, 0 -1px oklch(100% 0 0 / calc(var(--depth) * .1)) inset}}.moduswc\\:input input{appearance:none;background-color:#0000;border:none;width:100%;height:100%}.moduswc\\:input input::placeholder{color:var(--color-base-content);opacity:.5}.moduswc\\:input input:focus,.moduswc\\:input input:focus-within{--tw-outline-style:none;outline-style:none}@media (forced-colors:active){.moduswc\\:input input:focus,.moduswc\\:input input:focus-within{outline-offset:2px;outline:2px solid #0000}}.moduswc\\:input input::-webkit-calendar-picker-indicator{inset-inline-end:-.15em}.moduswc\\:input::-webkit-inner-spin-button{margin-inline-end:-10px}.moduswc\\:input::-webkit-calendar-picker-indicator{inset-inline-end:.75em}input.moduswc\\:input{text-align:start;display:inline-flex;position:relative}input.moduswc\\:input[type=url],input.moduswc\\:input[type=tel],input.moduswc\\:input[type=email],input.moduswc\\:input[type=number]{direction:ltr}input.moduswc\\:input::-webkit-datetime-edit{min-height:100%;text-align:inherit;align-items:center;display:grid}input.moduswc\\:input::-webkit-date-and-time-value{min-height:100%;text-align:inherit;align-items:center;display:grid}input.moduswc\\:input::-webkit-inner-spin-button{margin-block:calc(.25rem * var(--spin-my,-3))}input.moduswc\\:input::-webkit-calendar-picker-indicator{cursor:pointer;width:1em;height:1em;position:absolute}input.moduswc\\:input::-webkit-color-swatch-wrapper{padding-block:.25rem}.moduswc\\:input input{text-align:start;display:inline-flex;position:relative}.moduswc\\:input input[type=url],.moduswc\\:input input[type=tel],.moduswc\\:input input[type=email],.moduswc\\:input input[type=number]{direction:ltr}.moduswc\\:input input::-webkit-datetime-edit{min-height:100%;text-align:inherit;align-items:center;display:grid}.moduswc\\:input input::-webkit-date-and-time-value{min-height:100%;text-align:inherit;align-items:center;display:grid}.moduswc\\:input input::-webkit-inner-spin-button{margin-block:calc(.25rem * var(--spin-my,-3))}.moduswc\\:input input::-webkit-calendar-picker-indicator{cursor:pointer;width:1em;height:1em;position:absolute}.moduswc\\:input input::-webkit-color-swatch-wrapper{padding-block:.25rem}.moduswc\\:input:focus{--input-color:var(--color-base-content);box-shadow:0 1px var(--input-color)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:input:focus{box-shadow:0 1px color-mix(in oklab, var(--input-color) calc(var(--depth) * 10%), #0000)}}.moduswc\\:input:focus{outline:2px solid var(--input-color);outline-offset:2px}@media (pointer:coarse){@supports (-webkit-touch-callout:none){.moduswc\\:input:focus{--font-size:1rem}}}.moduswc\\:input:focus-within{--input-color:var(--color-base-content);box-shadow:0 1px var(--input-color)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:input:focus-within{box-shadow:0 1px color-mix(in oklab, var(--input-color) calc(var(--depth) * 10%), #0000)}}.moduswc\\:input:focus-within{outline:2px solid var(--input-color);outline-offset:2px}@media (pointer:coarse){@supports (-webkit-touch-callout:none){.moduswc\\:input:focus-within{--font-size:1rem}}}.moduswc\\:steps{counter-reset:step;grid-auto-columns:1fr;grid-auto-flow:column;display:inline-grid;overflow:auto hidden}.moduswc\\:steps .moduswc\\:step{text-align:center;--step-bg:var(--color-base-300);--step-fg:var(--color-base-content);grid-template-rows:40px 1fr;grid-template-columns:auto;place-items:center;min-width:4rem;display:grid}.moduswc\\:steps .moduswc\\:step:before{width:100%;height:.5rem;color:var(--step-bg);background-color:var(--step-bg);content:"";border:1px solid;grid-row-start:1;grid-column-start:1;margin-inline-start:-100%;top:0}.moduswc\\:steps .moduswc\\:step>.moduswc\\:step-icon,.moduswc\\:steps .moduswc\\:step:not(:has(.moduswc\\:step-icon)):after{--tw-content:counter(step);content:var(--tw-content);counter-increment:step;z-index:1;color:var(--step-fg);background-color:var(--step-bg);border:1px solid var(--step-bg);border-radius:3.40282e38px;grid-row-start:1;grid-column-start:1;place-self:center;place-items:center;width:2rem;height:2rem;display:grid;position:relative}.moduswc\\:steps .moduswc\\:step:first-child:before{--tw-content:none;content:var(--tw-content)}.moduswc\\:steps .moduswc\\:step[data-content]:after{--tw-content:attr(data-content);content:var(--tw-content)}.moduswc\\:select{appearance:none;background-color:var(--color-base-100);vertical-align:middle;--size:calc(var(--size-field,.25rem) * var(--sl-size-mul,10));--input-color:var(--color-base-content);flex-shrink:1;align-items:center;gap:.375rem;padding-inline:.75rem 1.75rem;display:inline-flex;position:relative}@supports (color:color-mix(in lab, red, red)){.moduswc\\:select{--input-color:color-mix(in oklab, var(--color-base-content) 20%, #0000)}}.moduswc\\:select{width:clamp(3rem,20rem,100%);height:var(--size);font-size:max(var(--font-size,0rem), var(--font-size-min,.875rem));touch-action:manipulation;white-space:nowrap;text-overflow:ellipsis;border:var(--border) solid var(--input-color,#0000);box-shadow:0 1px var(--input-color) inset, 0 -1px oklch(100% 0 0 / calc(var(--depth) * .1)) inset;background-image:linear-gradient(45deg,#0000 50%,currentColor 50%),linear-gradient(135deg,currentColor 50%,#0000 50%);background-position:calc(100% - 20px) calc(1px + 50%),calc(100% - 16.1px) calc(1px + 50%);background-repeat:no-repeat;background-size:4px 4px,4px 4px;border-start-start-radius:var(--join-ss,var(--radius-field));border-start-end-radius:var(--join-se,var(--radius-field));border-end-end-radius:var(--join-ee,var(--radius-field));border-end-start-radius:var(--join-es,var(--radius-field));overflow:hidden}@supports (color:color-mix(in lab, red, red)){.moduswc\\:select{box-shadow:0 1px color-mix(in oklab, var(--input-color) calc(var(--depth) * 10%), #0000) inset, 0 -1px oklch(100% 0 0 / calc(var(--depth) * .1)) inset}}[dir=rtl] .moduswc\\:select{background-position:12px calc(1px + 50%),16px calc(1px + 50%)}.moduswc\\:select[multiple]{background-image:none;height:auto;padding-block:.75rem;padding-inline-end:.75rem;overflow:auto}.moduswc\\:select select{appearance:none;width:calc(100% + 2.75rem);height:calc(100% - calc(var(--border) * 2));background:inherit;border-radius:inherit;border-style:none;align-items:center;margin-inline:-.75rem -1.75rem;padding-inline:.75rem 1.75rem}.moduswc\\:select select::placeholder{color:var(--color-base-content);opacity:.5}.moduswc\\:select select:focus,.moduswc\\:select select:focus-within{--tw-outline-style:none;outline-style:none}@media (forced-colors:active){.moduswc\\:select select:focus,.moduswc\\:select select:focus-within{outline-offset:2px;outline:2px solid #0000}}.moduswc\\:select select:not(:last-child){background-image:none;margin-inline-end:-1.375rem}.moduswc\\:select:focus{--input-color:var(--color-base-content);box-shadow:0 1px var(--input-color)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:select:focus{box-shadow:0 1px color-mix(in oklab, var(--input-color) calc(var(--depth) * 10%), #0000)}}.moduswc\\:select:focus{outline:2px solid var(--input-color);outline-offset:2px}.moduswc\\:select:focus-within{--input-color:var(--color-base-content);box-shadow:0 1px var(--input-color)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:select:focus-within{box-shadow:0 1px color-mix(in oklab, var(--input-color) calc(var(--depth) * 10%), #0000)}}.moduswc\\:select:focus-within{outline:2px solid var(--input-color);outline-offset:2px}.moduswc\\:select:open{--input-color:var(--color-base-content);box-shadow:0 1px var(--input-color)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:select:open{box-shadow:0 1px color-mix(in oklab, var(--input-color) calc(var(--depth) * 10%), #0000)}}.moduswc\\:select:open{outline:2px solid var(--input-color);outline-offset:2px;background-image:linear-gradient(135deg,#0000 50%,currentColor 50%),linear-gradient(45deg,currentColor 50%,#0000 50%)}@supports (appearance:base-select){:is(.moduswc\\:select,.moduswc\\:select select){appearance:base-select}:is(.moduswc\\:select,.moduswc\\:select select)::picker(select){appearance:base-select}}:is(.moduswc\\:select,.moduswc\\:select select)::picker(select){color:inherit;border:var(--border) solid var(--color-base-200);border-radius:var(--radius-box);background-color:inherit;max-height:min(24rem,70dvh);box-shadow:0 2px calc(var(--depth) * 3px) -2px oklch(0% 0 0/.2);box-shadow:0 20px 25px -5px rgb(0 0 0/calc(var(--depth) * .1)), 0 8px 10px -6px rgb(0 0 0/calc(var(--depth) * .1));margin-block:.5rem;margin-inline:.5rem;padding:.5rem;translate:-.5rem}:is(.moduswc\\:select,.moduswc\\:select select)::picker-icon{display:none}:is(.moduswc\\:select,.moduswc\\:select select) selectedcontent{text-overflow:ellipsis;white-space:nowrap;width:100%;overflow:hidden}:is(.moduswc\\:select,.moduswc\\:select select) optgroup{padding-top:.5em}:is(.moduswc\\:select,.moduswc\\:select select) optgroup option:first-child{margin-top:.5em}@supports (color:color-mix(in lab, red, red)){:is(.moduswc\\:select,.moduswc\\:select select) option:not(:disabled):hover,:is(.moduswc\\:select,.moduswc\\:select select) option:not(:disabled):focus-visible{background-color:color-mix(in oklab, var(--color-base-content) 10%, transparent)}}@media (forced-colors:active){:is(.moduswc\\:select,.moduswc\\:select select) option:not(:disabled):hover,:is(.moduswc\\:select,.moduswc\\:select select) option:not(:disabled):focus-visible{outline-offset:2px;outline:2px solid #0000}}:is(.moduswc\\:select,.moduswc\\:select select) option{border-radius:var(--radius-field);padding-block:.375rem;padding-inline:calc(.25rem * var(--option-px,3));white-space:normal;transition-property:color,background-color;transition-duration:.2s;transition-timing-function:cubic-bezier(0,0,.2,1)}:is(.moduswc\\:select,.moduswc\\:select select) option:not(:disabled):hover,:is(.moduswc\\:select,.moduswc\\:select select) option:not(:disabled):focus-visible{cursor:pointer;background-color:var(--color-base-content)}@supports (color:color-mix(in lab, red, red)){:is(.moduswc\\:select,.moduswc\\:select select) option:not(:disabled):hover,:is(.moduswc\\:select,.moduswc\\:select select) option:not(:disabled):focus-visible{background-color:color-mix(in oklab, var(--color-base-content) 10%, transparent)}}:is(.moduswc\\:select,.moduswc\\:select select) option:not(:disabled):hover,:is(.moduswc\\:select,.moduswc\\:select select) option:not(:disabled):focus-visible{--tw-outline-style:none;outline-style:none}@media (forced-colors:active){:is(.moduswc\\:select,.moduswc\\:select select) option:not(:disabled):hover,:is(.moduswc\\:select,.moduswc\\:select select) option:not(:disabled):focus-visible{outline-offset:2px;outline:2px solid #0000}}:is(.moduswc\\:select,.moduswc\\:select select) option:not(:disabled):active{background-color:var(--color-neutral);color:var(--color-neutral-content);box-shadow:0 2px calc(var(--depth) * 3px) -2px var(--color-neutral)}[dir=rtl] .moduswc\\:select::picker(select){translate:.5rem}[dir=rtl] .moduswc\\:select select::picker(select){translate:.5rem}.moduswc\\:avatar-group .moduswc\\:avatar{border:4px solid var(--color-base-100);border-radius:3.40282e38px;overflow:hidden}.moduswc\\:avatar{vertical-align:middle;align-self:center;display:inline-flex;position:relative}.moduswc\\:avatar>div{aspect-ratio:1;display:block;overflow:hidden}.moduswc\\:avatar img{object-fit:cover;width:100%;height:100%}.moduswc\\:radio{cursor:pointer;appearance:none;vertical-align:middle;border:var(--border) solid var(--input-color,currentColor);border-radius:3.40282e38px;flex-shrink:0;padding:.25rem;display:inline-block;position:relative}@supports (color:color-mix(in lab, red, red)){.moduswc\\:radio{border:var(--border) solid var(--input-color,color-mix(in srgb, currentColor 20%, #0000))}}.moduswc\\:radio{box-shadow:0 1px oklch(0% 0 0 / calc(var(--depth) * .1)) inset;--size:calc(var(--size-selector,.25rem) * 6);width:var(--size);height:var(--size);color:var(--input-color,currentColor)}.moduswc\\:radio:before{--tw-content:"";content:var(--tw-content);background-size:auto, calc(var(--noise) * 100%);background-image:none, var(--fx-noise);border-radius:3.40282e38px;width:100%;height:100%;display:block}.moduswc\\:radio:focus-visible{outline:2px solid}.moduswc\\:radio:checked{background-color:var(--color-base-100);border-color:currentColor}@media (prefers-reduced-motion:no-preference){.moduswc\\:radio:checked{animation:.2s ease-out radio}}.moduswc\\:radio:checked:before{box-shadow:0 -1px oklch(0% 0 0 / calc(var(--depth) * .1)) inset, 0 8px 0 -4px oklch(100% 0 0 / calc(var(--depth) * .1)) inset, 0 1px oklch(0% 0 0 / calc(var(--depth) * .1));background-color:currentColor}@media (forced-colors:active){.moduswc\\:radio:checked:before{outline-style:var(--tw-outline-style);outline-offset:calc(1px * -1);outline-width:1px}}@media print{.moduswc\\:radio:checked:before{outline-offset:-1rem;outline:.25rem solid}}.moduswc\\:radio[aria-checked=true]{background-color:var(--color-base-100);border-color:currentColor}@media (prefers-reduced-motion:no-preference){.moduswc\\:radio[aria-checked=true]{animation:.2s ease-out radio}}.moduswc\\:radio[aria-checked=true]:before{box-shadow:0 -1px oklch(0% 0 0 / calc(var(--depth) * .1)) inset, 0 8px 0 -4px oklch(100% 0 0 / calc(var(--depth) * .1)) inset, 0 1px oklch(0% 0 0 / calc(var(--depth) * .1));background-color:currentColor}@media (forced-colors:active){.moduswc\\:radio[aria-checked=true]:before{outline-style:var(--tw-outline-style);outline-offset:calc(1px * -1);outline-width:1px}}@media print{.moduswc\\:radio[aria-checked=true]:before{outline-offset:-1rem;outline:.25rem solid}}.moduswc\\:navbar{align-items:center;width:100%;min-height:4rem;padding:.5rem;display:flex}.moduswc\\:progress{appearance:none;border-radius:var(--radius-box);background-color:currentColor;width:100%;height:.5rem;position:relative;overflow:hidden}@supports (color:color-mix(in lab, red, red)){.moduswc\\:progress{background-color:color-mix(in oklab, currentcolor 20%, transparent)}}.moduswc\\:progress{color:var(--color-base-content)}@media (forced-colors:active){.moduswc\\:progress{border:1px solid}}.moduswc\\:progress:indeterminate{background-image:repeating-linear-gradient(90deg,currentColor -1% 10%,#0000 10% 90%);background-position-x:15%;background-size:200%}@media (prefers-reduced-motion:no-preference){.moduswc\\:progress:indeterminate{animation:5s ease-in-out infinite progress}}@supports ((-moz-appearance:none)){.moduswc\\:progress:indeterminate::-moz-progress-bar{background-color:#0000}@media (prefers-reduced-motion:no-preference){.moduswc\\:progress:indeterminate::-moz-progress-bar{background-image:repeating-linear-gradient(90deg,currentColor -1% 10%,#0000 10% 90%);background-position-x:15%;background-size:200%;animation:5s ease-in-out infinite progress}}.moduswc\\:progress::-moz-progress-bar{border-radius:var(--radius-box);background-color:currentColor}@media (forced-colors:active){.moduswc\\:progress::-moz-progress-bar{background-color:canvastext}}@media (prefers-reduced-motion:no-preference){.moduswc\\:progress::-moz-progress-bar{transition:inline-size .3s}}}@supports ((-webkit-appearance:none)){.moduswc\\:progress::-webkit-progress-bar{border-radius:var(--radius-box);background-color:#0000}.moduswc\\:progress::-webkit-progress-value{border-radius:var(--radius-box);background-color:currentColor}@media (forced-colors:active){.moduswc\\:progress::-webkit-progress-value{background-color:canvastext}}@media (prefers-reduced-motion:no-preference){.moduswc\\:progress::-webkit-progress-value{transition:inline-size .3s}}}.moduswc\\:file-input{border:var(--border) solid #0000;cursor:pointer;appearance:none;background-color:var(--color-base-100);vertical-align:middle;webkit-user-select:none;-webkit-user-select:none;user-select:none;width:clamp(3rem,20rem,100%);height:var(--size);border-color:var(--input-color);box-shadow:0 1px var(--input-color) inset, 0 -1px oklch(100% 0 0 / calc(var(--depth) * .1)) inset;border-start-start-radius:var(--join-ss,var(--radius-field));border-start-end-radius:var(--join-se,var(--radius-field));border-end-end-radius:var(--join-ee,var(--radius-field));border-end-start-radius:var(--join-es,var(--radius-field));align-items:center;padding-inline-end:.75rem;font-size:.875rem;line-height:2;display:inline-flex}@supports (color:color-mix(in lab, red, red)){.moduswc\\:file-input{box-shadow:0 1px color-mix(in oklab, var(--input-color) calc(var(--depth) * 10%), #0000) inset, 0 -1px oklch(100% 0 0 / calc(var(--depth) * .1)) inset}}.moduswc\\:file-input{--size:calc(var(--size-field,.25rem) * 10);--input-color:var(--color-base-content)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:file-input{--input-color:color-mix(in oklab, var(--color-base-content) 20%, #0000)}}.moduswc\\:file-input::file-selector-button{cursor:pointer;webkit-user-select:none;-webkit-user-select:none;user-select:none;height:calc(100% + var(--border) * 2);margin-inline-end:1rem;margin-block:calc(var(--border) * -1);color:var(--btn-fg);border-width:var(--border);border-style:solid;border-color:var(--btn-border);background-color:var(--btn-bg);background-size:calc(var(--noise) * 100%);background-image:var(--fx-noise);text-shadow:0 .5px oklch(1 0 0 / calc(var(--depth) * .15));box-shadow:0 .5px 0 .5px white inset, var(--btn-shadow);border-start-start-radius:calc(var(--join-ss,var(--radius-field) - var(--border)));border-end-start-radius:calc(var(--join-es,var(--radius-field) - var(--border)));margin-inline-start:calc(var(--border) * -1);padding-inline:1rem;font-size:.875rem;font-weight:600}@supports (color:color-mix(in lab, red, red)){.moduswc\\:file-input::file-selector-button{box-shadow:0 .5px 0 .5px color-mix(in oklab, color-mix(in oklab, white 30%, var(--btn-bg)) calc(var(--depth) * 20%), #0000) inset, var(--btn-shadow)}}.moduswc\\:file-input::file-selector-button{--size:calc(var(--size-field,.25rem) * 10);--btn-bg:var(--btn-color,var(--color-base-200));--btn-fg:var(--color-base-content);--btn-border:var(--btn-bg)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:file-input::file-selector-button{--btn-border:color-mix(in oklab, var(--btn-bg), #000 5%)}}.moduswc\\:file-input::file-selector-button{--btn-shadow:0 3px 2px -2px var(--btn-bg), 0 4px 3px -2px var(--btn-bg)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:file-input::file-selector-button{--btn-shadow:0 3px 2px -2px color-mix(in oklab, var(--btn-bg) 30%, #0000), 0 4px 3px -2px color-mix(in oklab, var(--btn-bg) 30%, #0000)}}.moduswc\\:file-input:focus{--input-color:var(--color-base-content);box-shadow:0 1px var(--input-color)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:file-input:focus{box-shadow:0 1px color-mix(in oklab, var(--input-color) 10%, #0000)}}.moduswc\\:file-input:focus{outline:2px solid var(--input-color);outline-offset:2px;isolation:isolate}.moduswc\\:textarea{appearance:none;border-radius:var(--radius-field);background-color:var(--color-base-100);vertical-align:middle;--input-color:var(--color-base-content);flex-shrink:1;min-height:5rem;padding-block:.5rem;padding-inline:.75rem}@supports (color:color-mix(in lab, red, red)){.moduswc\\:textarea{--input-color:color-mix(in oklab, var(--color-base-content) 20%, #0000)}}.moduswc\\:textarea{width:clamp(3rem,20rem,100%);font-size:max(var(--font-size,0rem), var(--font-size-min,.875rem));touch-action:manipulation;border:var(--border) solid var(--input-color,#0000);box-shadow:0 1px var(--input-color) inset, 0 -1px oklch(100% 0 0 / calc(var(--depth) * .1)) inset}@supports (color:color-mix(in lab, red, red)){.moduswc\\:textarea{box-shadow:0 1px color-mix(in oklab, var(--input-color) calc(var(--depth) * 10%), #0000) inset, 0 -1px oklch(100% 0 0 / calc(var(--depth) * .1)) inset}}.moduswc\\:textarea textarea{appearance:none;background-color:#0000;border:none}.moduswc\\:textarea textarea::placeholder{color:var(--color-base-content);opacity:.5}.moduswc\\:textarea textarea:focus,.moduswc\\:textarea textarea:focus-within{--tw-outline-style:none;outline-style:none}@media (forced-colors:active){.moduswc\\:textarea textarea:focus,.moduswc\\:textarea textarea:focus-within{outline-offset:2px;outline:2px solid #0000}}.moduswc\\:textarea:focus{--input-color:var(--color-base-content);box-shadow:0 1px var(--input-color)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:textarea:focus{box-shadow:0 1px color-mix(in oklab, var(--input-color) calc(var(--depth) * 10%), #0000)}}.moduswc\\:textarea:focus{outline:2px solid var(--input-color);outline-offset:2px;isolation:isolate}@media (pointer:coarse){@supports (-webkit-touch-callout:none){.moduswc\\:textarea:focus{--font-size:1rem}}}.moduswc\\:textarea:focus-within{--input-color:var(--color-base-content);box-shadow:0 1px var(--input-color)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:textarea:focus-within{box-shadow:0 1px color-mix(in oklab, var(--input-color) calc(var(--depth) * 10%), #0000)}}.moduswc\\:textarea:focus-within{outline:2px solid var(--input-color);outline-offset:2px;isolation:isolate}@media (pointer:coarse){@supports (-webkit-touch-callout:none){.moduswc\\:textarea:focus-within{--font-size:1rem}}}.moduswc\\:modal-backdrop{color:#0000;z-index:-1;grid-row-start:1;grid-column-start:1;place-self:stretch stretch;display:grid}.moduswc\\:modal-backdrop button{cursor:pointer}.moduswc\\:modal-box{background-color:var(--color-base-100);border-top-left-radius:var(--modal-tl,var(--radius-box));border-top-right-radius:var(--modal-tr,var(--radius-box));border-bottom-left-radius:var(--modal-bl,var(--radius-box));border-bottom-right-radius:var(--modal-br,var(--radius-box));opacity:0;overscroll-behavior:contain;grid-row-start:1;grid-column-start:1;width:91.6667%;max-width:32rem;max-height:100vh;padding:1.5rem;transition:translate .3s ease-out,scale .3s ease-out,opacity .2s ease-out 50ms,box-shadow .3s ease-out;overflow-y:auto;scale:.95;box-shadow:0 25px 50px -12px oklch(0% 0 0/.25)}.moduswc\\:divider{white-space:nowrap;height:1rem;margin:var(--divider-m,1rem 0);--divider-color:var(--color-base-content);flex-direction:row;align-self:stretch;align-items:center;display:flex}@supports (color:color-mix(in lab, red, red)){.moduswc\\:divider{--divider-color:color-mix(in oklab, var(--color-base-content) 10%, transparent)}}.moduswc\\:divider:before{content:"";background-color:var(--divider-color);flex-grow:1;width:100%;height:.125rem}@media print,(forced-colors:active){.moduswc\\:divider:before{border:.5px solid}}.moduswc\\:divider:after{content:"";background-color:var(--divider-color);flex-grow:1;width:100%;height:.125rem}@media print,(forced-colors:active){.moduswc\\:divider:after{border:.5px solid}}.moduswc\\:divider:not(:empty){gap:1rem}.moduswc\\:breadcrumbs{max-width:100%;margin-inline-start:-.25rem;padding-block:.5rem;overflow-x:auto}.moduswc\\:breadcrumbs>menu{white-space:nowrap;align-items:center;min-height:min-content;padding-inline-start:.25rem;display:flex}.moduswc\\:breadcrumbs>menu>li{align-items:center;display:flex}.moduswc\\:breadcrumbs>menu>li>*{cursor:pointer;align-items:center;gap:.5rem;display:flex}@media (hover:hover){.moduswc\\:breadcrumbs>menu>li>:hover{text-decoration-line:underline}}.moduswc\\:breadcrumbs>menu>li>:focus{--tw-outline-style:none;outline-style:none}@media (forced-colors:active){.moduswc\\:breadcrumbs>menu>li>:focus{outline-offset:2px;outline:2px solid #0000}}.moduswc\\:breadcrumbs>menu>li>:focus-visible{outline-offset:2px;outline:2px solid}.moduswc\\:breadcrumbs>menu>li+:before{content:"";opacity:.4;background-color:#0000;border-top:1px solid;border-right:1px solid;width:.375rem;height:.375rem;margin-inline:.5rem .75rem;display:block;rotate:45deg}[dir=rtl] :is(.moduswc\\:breadcrumbs>menu>li)+:before{rotate:-135deg}.moduswc\\:breadcrumbs>ul{white-space:nowrap;align-items:center;min-height:min-content;padding-inline-start:.25rem;display:flex}.moduswc\\:breadcrumbs>ul>li{align-items:center;display:flex}.moduswc\\:breadcrumbs>ul>li>*{cursor:pointer;align-items:center;gap:.5rem;display:flex}@media (hover:hover){.moduswc\\:breadcrumbs>ul>li>:hover{text-decoration-line:underline}}.moduswc\\:breadcrumbs>ul>li>:focus{--tw-outline-style:none;outline-style:none}@media (forced-colors:active){.moduswc\\:breadcrumbs>ul>li>:focus{outline-offset:2px;outline:2px solid #0000}}.moduswc\\:breadcrumbs>ul>li>:focus-visible{outline-offset:2px;outline:2px solid}.moduswc\\:breadcrumbs>ul>li+:before{content:"";opacity:.4;background-color:#0000;border-top:1px solid;border-right:1px solid;width:.375rem;height:.375rem;margin-inline:.5rem .75rem;display:block;rotate:45deg}[dir=rtl] :is(.moduswc\\:breadcrumbs>ul>li)+:before{rotate:-135deg}.moduswc\\:breadcrumbs>ol{white-space:nowrap;align-items:center;min-height:min-content;padding-inline-start:.25rem;display:flex}.moduswc\\:breadcrumbs>ol>li{align-items:center;display:flex}.moduswc\\:breadcrumbs>ol>li>*{cursor:pointer;align-items:center;gap:.5rem;display:flex}@media (hover:hover){.moduswc\\:breadcrumbs>ol>li>:hover{text-decoration-line:underline}}.moduswc\\:breadcrumbs>ol>li>:focus{--tw-outline-style:none;outline-style:none}@media (forced-colors:active){.moduswc\\:breadcrumbs>ol>li>:focus{outline-offset:2px;outline:2px solid #0000}}.moduswc\\:breadcrumbs>ol>li>:focus-visible{outline-offset:2px;outline:2px solid}.moduswc\\:breadcrumbs>ol>li+:before{content:"";opacity:.4;background-color:#0000;border-top:1px solid;border-right:1px solid;width:.375rem;height:.375rem;margin-inline:.5rem .75rem;display:block;rotate:45deg}[dir=rtl] :is(.moduswc\\:breadcrumbs>ol>li)+:before{rotate:-135deg}@supports (color:color-mix(in lab, red, red)){.moduswc\\:label:is(.moduswc\\:input>*,.moduswc\\:select>*):first-child{border-inline-end:var(--border) solid color-mix(in oklab, currentColor 10%, #0000)}}@supports (color:color-mix(in lab, red, red)){.moduswc\\:label:is(.moduswc\\:input>*,.moduswc\\:select>*):last-child{border-inline-start:var(--border) solid color-mix(in oklab, currentColor 10%, #0000)}}.moduswc\\:label:is(.moduswc\\:input>*,.moduswc\\:select>*){white-space:nowrap;height:calc(100% - .5rem);font-size:inherit;align-items:center;padding-inline:.75rem;display:flex}.moduswc\\:label:is(.moduswc\\:input>*,.moduswc\\:select>*):first-child{border-inline-end:var(--border) solid currentColor;margin-inline:-.75rem .75rem}@supports (color:color-mix(in lab, red, red)){.moduswc\\:label:is(.moduswc\\:input>*,.moduswc\\:select>*):first-child{border-inline-end:var(--border) solid color-mix(in oklab, currentColor 10%, #0000)}}.moduswc\\:label:is(.moduswc\\:input>*,.moduswc\\:select>*):last-child{border-inline-start:var(--border) solid currentColor;margin-inline:.75rem -.75rem}@supports (color:color-mix(in lab, red, red)){.moduswc\\:label:is(.moduswc\\:input>*,.moduswc\\:select>*):last-child{border-inline-start:var(--border) solid color-mix(in oklab, currentColor 10%, #0000)}}.moduswc\\:modal-action{justify-content:flex-end;gap:.5rem;margin-top:1.5rem;display:flex}.moduswc\\:navbar-end{justify-content:flex-end;align-items:center;width:50%;display:inline-flex}.moduswc\\:navbar-start{justify-content:flex-start;align-items:center;width:50%;display:inline-flex}.moduswc\\:navbar-center{flex-shrink:0;align-items:center;display:inline-flex}.moduswc\\:mask{vertical-align:middle;display:inline-block;-webkit-mask-position:50%;mask-position:50%;-webkit-mask-size:contain;mask-size:contain;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}.moduswc\\:menu :where(li>.moduswc\\:menu-dropdown:not(.moduswc\\:menu-dropdown-show)){display:none}.moduswc\\:menu :where(li>.moduswc\\:menu-dropdown-toggle.moduswc\\:menu-dropdown-show):after{translate:0 1px;rotate:45deg}.moduswc\\:skeleton{border-radius:var(--radius-box);background-color:var(--color-base-300);will-change:background-position;background-image:linear-gradient(105deg, #0000 0% 40%, var(--color-base-100) 50%, #0000 60% 100%);background-position-x:-50%;background-size:200%}@media (prefers-reduced-motion:reduce){.moduswc\\:skeleton{transition-duration:15s}}@media (prefers-reduced-motion:no-preference){.moduswc\\:skeleton{animation:1.8s ease-in-out infinite skeleton}.moduswc\\:skeleton:dir(rtl){animation-direction:reverse}}.moduswc\\:menu :where(li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>:not(ul,menu,details,.moduswc\\:menu-title),li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>details>summary:not(.moduswc\\:menu-title)):not(.moduswc\\:menu-active,:active,.moduswc\\:btn,[aria-current]:not([aria-current=false],[aria-current=""])).moduswc\\:menu-focus{cursor:pointer;background-color:var(--color-base-content)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:menu :where(li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>:not(ul,menu,details,.moduswc\\:menu-title),li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>details>summary:not(.moduswc\\:menu-title)):not(.moduswc\\:menu-active,:active,.moduswc\\:btn,[aria-current]:not([aria-current=false],[aria-current=""])).moduswc\\:menu-focus{background-color:color-mix(in oklab, var(--color-base-content) 10%, transparent)}}.moduswc\\:menu :where(li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>:not(ul,menu,details,.moduswc\\:menu-title),li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>details>summary:not(.moduswc\\:menu-title)):not(.moduswc\\:menu-active,:active,.moduswc\\:btn,[aria-current]:not([aria-current=false],[aria-current=""])).moduswc\\:menu-focus{color:var(--color-base-content);--tw-outline-style:none;outline-style:none}@media (forced-colors:active){.moduswc\\:menu :where(li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>:not(ul,menu,details,.moduswc\\:menu-title),li:not(.moduswc\\:menu-title,.moduswc\\:disabled)>details>summary:not(.moduswc\\:menu-title)):not(.moduswc\\:menu-active,:active,.moduswc\\:btn,[aria-current]:not([aria-current=false],[aria-current=""])).moduswc\\:menu-focus{outline-offset:2px;outline:2px solid #0000}}.moduswc\\:link{cursor:pointer;text-decoration-line:underline}.moduswc\\:link:focus{--tw-outline-style:none;outline-style:none}@media (forced-colors:active){.moduswc\\:link:focus{outline-offset:2px;outline:2px solid #0000}}.moduswc\\:link:focus-visible{outline-offset:2px;outline:2px solid}.moduswc\\:btn-outline{--btn-bg:#0000;color:var(--btn-rest-fg,var(--btn-color,var(--color-base-content)));--btn-border:var(--btn-color,var(--color-base-content));--btn-border-style:solid;--btn-inset:0 0 0 0 oklch(0% 0 0/0);--btn-shadow:0 0 0 0 oklch(0% 0 0/0);background-image:none}.moduswc\\:aura:has(>.moduswc\\:btn,>.moduswc\\:input,>.moduswc\\:select){--aura-radius:var(--radius-field)}.moduswc\\:collapse:not(td,tr,colgroup){border-radius:var(--radius-box,1rem);isolation:isolate;grid-template-rows:max-content 0fr;grid-template-columns:minmax(0,1fr);width:100%;display:grid;position:relative}@media (prefers-reduced-motion:no-preference){.moduswc\\:collapse:not(td,tr,colgroup){transition:grid-template-rows .2s}}.moduswc\\:collapse:not(td,tr,colgroup)>input:is([type=checkbox],[type=radio]){appearance:none;opacity:0;z-index:1;grid-row-start:1;grid-column-start:1;width:100%;min-height:1lh;padding:1rem;padding-inline-end:3rem;transition:background-color .2s ease-out}.moduswc\\:collapse:not(td,tr,colgroup):is([open],[tabindex]:focus:not(.moduswc\\:collapse-close),[tabindex]:focus-within:not(.moduswc\\:collapse-close)),.moduswc\\:collapse:not(td,tr,colgroup):not(.moduswc\\:collapse-close):has(>input:is([type=checkbox],[type=radio]):checked){grid-template-rows:max-content 1fr}.moduswc\\:collapse:not(td,tr,colgroup):is([open],[tabindex]:focus:not(.moduswc\\:collapse-close),[tabindex]:focus-within:not(.moduswc\\:collapse-close))>.moduswc\\:collapse-content,.moduswc\\:collapse:not(td,tr,colgroup):not(.moduswc\\:collapse-close)>:where(input:is([type=checkbox],[type=radio]):checked~.moduswc\\:collapse-content){--overflow-delay:.2s;overflow:revert-layer;content-visibility:visible;min-height:fit-content}@supports not (content-visibility:visible){.moduswc\\:collapse:not(td,tr,colgroup):is([open],[tabindex]:focus:not(.moduswc\\:collapse-close),[tabindex]:focus-within:not(.moduswc\\:collapse-close))>.moduswc\\:collapse-content,.moduswc\\:collapse:not(td,tr,colgroup):not(.moduswc\\:collapse-close)>:where(input:is([type=checkbox],[type=radio]):checked~.moduswc\\:collapse-content){visibility:visible}}.moduswc\\:collapse:not(td,tr,colgroup):focus-visible,.moduswc\\:collapse:not(td,tr,colgroup):has(>input:is([type=checkbox],[type=radio]):focus-visible),.moduswc\\:collapse:not(td,tr,colgroup):has(summary:focus-visible){outline-color:var(--color-base-content);outline-offset:2px;outline-width:2px;outline-style:solid}.moduswc\\:collapse:not(td,tr,colgroup):not(.moduswc\\:collapse-close)>input[type=checkbox],.moduswc\\:collapse:not(td,tr,colgroup):not(.moduswc\\:collapse-close)>input[type=radio]:not(:checked),.moduswc\\:collapse:not(td,tr,colgroup):not(.moduswc\\:collapse-close)>.moduswc\\:collapse-title{cursor:pointer}:is(.moduswc\\:collapse:not(td,tr,colgroup)[tabindex]:focus:not(.moduswc\\:collapse-close,.moduswc\\:collapse[open]),.moduswc\\:collapse:not(td,tr,colgroup)[tabindex]:focus-within:not(.moduswc\\:collapse-close,.moduswc\\:collapse[open]))>.moduswc\\:collapse-title{cursor:unset}.moduswc\\:collapse:not(td,tr,colgroup):is([open],[tabindex]:focus:not(.moduswc\\:collapse-close),[tabindex]:focus-within:not(.moduswc\\:collapse-close))>:where(.moduswc\\:collapse-content),.moduswc\\:collapse:not(td,tr,colgroup):not(.moduswc\\:collapse-close)>:where(input:is([type=checkbox],[type=radio]):checked~.moduswc\\:collapse-content){padding-bottom:1rem}.moduswc\\:collapse:not(td,tr,colgroup):is(details){width:100%}.moduswc\\:collapse:not(td,tr,colgroup):is(details)::details-content{--overflow-delay:0s;height:0;overflow:clip}.moduswc\\:collapse:not(td,tr,colgroup):is(details):where([open])::details-content{overflow:revert-layer;height:auto}@media (prefers-reduced-motion:no-preference){.moduswc\\:collapse:not(td,tr,colgroup):is(details)::details-content{transition:overflow .2s allow-discrete var(--overflow-delay), content-visibility .2s allow-discrete, visibility .2s allow-discrete, min-height .2s ease-out allow-discrete, padding .1s ease-out 20ms, background-color .2s ease-out, height .2s;interpolate-size:allow-keywords}.moduswc\\:collapse:not(td,tr,colgroup):is(details):where([open])::details-content{--overflow-delay:.2s}}.moduswc\\:collapse:not(td,tr,colgroup):is(details)>summary{outline:none;display:block;position:relative}.moduswc\\:collapse:not(td,tr,colgroup):is(details)>summary::-webkit-details-marker{display:none}}@layer daisyui.l1.l2{.moduswc\\:modal.moduswc\\:modal-open{pointer-events:auto;visibility:visible;opacity:1;transition:visibility 0s allow-discrete, background-color .3s ease-out, opacity .1s ease-out;background-color:oklch(0% 0 0/.4)}.moduswc\\:modal.moduswc\\:modal-open>.moduswc\\:modal-box{opacity:1;translate:0;scale:1}:root:has(.moduswc\\:modal.moduswc\\:modal-open){--page-scroll-lock: }@starting-style{.moduswc\\:modal.moduswc\\:modal-open{opacity:0}}.moduswc\\:modal[open]{pointer-events:auto;visibility:visible;opacity:1;transition:visibility 0s allow-discrete, background-color .3s ease-out, opacity .1s ease-out;background-color:oklch(0% 0 0/.4)}.moduswc\\:modal[open]>.moduswc\\:modal-box{opacity:1;translate:0;scale:1}:root:has(.moduswc\\:modal[open]){--page-scroll-lock: }@starting-style{.moduswc\\:modal[open]{opacity:0}}.moduswc\\:modal:popover-open{pointer-events:auto;visibility:visible;opacity:1;transition:visibility 0s allow-discrete, background-color .3s ease-out, opacity .1s ease-out;background-color:oklch(0% 0 0/.4)}.moduswc\\:modal:popover-open>.moduswc\\:modal-box{opacity:1;translate:0;scale:1}:root:has(.moduswc\\:modal:popover-open){--page-scroll-lock: }@starting-style{.moduswc\\:modal:popover-open{opacity:0}}.moduswc\\:modal:target{pointer-events:auto;visibility:visible;opacity:1;transition:visibility 0s allow-discrete, background-color .3s ease-out, opacity .1s ease-out;background-color:oklch(0% 0 0/.4)}.moduswc\\:modal:target>.moduswc\\:modal-box{opacity:1;translate:0;scale:1}:root:has(.moduswc\\:modal:target){--page-scroll-lock: }@starting-style{.moduswc\\:modal:target{opacity:0}}.moduswc\\:modal-toggle:checked+.moduswc\\:modal{pointer-events:auto;visibility:visible;opacity:1;transition:visibility 0s allow-discrete, background-color .3s ease-out, opacity .1s ease-out;background-color:oklch(0% 0 0/.4)}.moduswc\\:modal-toggle:checked+.moduswc\\:modal>.moduswc\\:modal-box{opacity:1;translate:0;scale:1}:root:has(.moduswc\\:modal-toggle:checked+.moduswc\\:modal){--page-scroll-lock: }@starting-style{.moduswc\\:modal-toggle:checked+.moduswc\\:modal{opacity:0}}.moduswc\\:tabs-top>.moduswc\\:tab{--tab-order:0;--tab-border:0 0 var(--border) 0;--tab-radius-ss:var(--tab-radius-limit);--tab-radius-se:var(--tab-radius-limit);--tab-radius-es:0;--tab-radius-ee:0;--tab-paddings:var(--border) var(--tab-p) 0 var(--tab-p);--tab-border-colors:#0000 #0000 var(--tab-border-color) #0000;--tab-corner-width:calc(100% + var(--tab-radius-limit) * 2);--tab-corner-height:var(--tab-radius-limit);--tab-corner-position:top left, top right}.moduswc\\:tabs-top>.moduswc\\:tab:is(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]):not(.moduswc\\:tab-disabled,[disabled]),.moduswc\\:tabs-top>.moduswc\\:tab:is(input:checked),.moduswc\\:tabs-top>.moduswc\\:tab:is(label:has(:checked)){--tab-border:var(--border) var(--border) 0 var(--border);--tab-border-colors:var(--tab-border-color) var(--tab-border-color) #0000 var(--tab-border-color);--tab-paddings:0 calc(var(--tab-p) - var(--border)) var(--border) calc(var(--tab-p) - var(--border));--tab-inset:auto auto 0 auto;--radius-start:radial-gradient(circle at top left, var(--tab-radius-grad));--radius-end:radial-gradient(circle at top right, var(--tab-radius-grad))}.moduswc\\:tabs-top:has(>.moduswc\\:tab-content)>.moduswc\\:tab:first-child:not(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]){--tab-border-colors:var(--tab-border-color) var(--tab-border-color) #0000 var(--tab-border-color)}.moduswc\\:tabs-bottom>.moduswc\\:tab{--tab-order:1;--tab-border:var(--border) 0 0 0;--tab-radius-ss:0;--tab-radius-se:0;--tab-radius-es:var(--tab-radius-limit);--tab-radius-ee:var(--tab-radius-limit);--tab-border-colors:var(--tab-border-color) #0000 #0000 #0000;--tab-paddings:0 var(--tab-p) var(--border) var(--tab-p);--tab-corner-width:calc(100% + var(--tab-radius-limit) * 2);--tab-corner-height:var(--tab-radius-limit);--tab-corner-position:top left, top right}.moduswc\\:tabs-bottom>.moduswc\\:tab:is(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]):not(.moduswc\\:tab-disabled,[disabled]),.moduswc\\:tabs-bottom>.moduswc\\:tab:is(input:checked),.moduswc\\:tabs-bottom>.moduswc\\:tab:is(label:has(:checked)){--tab-border:0 var(--border) var(--border) var(--border);--tab-border-colors:#0000 var(--tab-border-color) var(--tab-border-color) var(--tab-border-color);--tab-paddings:var(--border) calc(var(--tab-p) - var(--border)) 0 calc(var(--tab-p) - var(--border));--tab-inset:0 auto auto auto;--radius-start:radial-gradient(circle at bottom left, var(--tab-radius-grad));--radius-end:radial-gradient(circle at bottom right, var(--tab-radius-grad))}.moduswc\\:tabs-bottom:has(>.moduswc\\:tab-content)>.moduswc\\:tab:first-child:not(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]){--tab-border-colors:#0000 var(--tab-border-color) var(--tab-border-color) var(--tab-border-color)}.moduswc\\:tabs-xl>.moduswc\\:tab{--tab-p:1.25rem;--tab-radius-min:calc(2rem - var(--border));font-size:1.125rem}.moduswc\\:btn:is([aria-pressed=true],[aria-checked=true],[aria-current]:not([aria-current=false],[aria-current=""])){--btn-bg:var(--btn-color,var(--color-base-200))}@supports (color:color-mix(in lab, red, red)){.moduswc\\:btn:is([aria-pressed=true],[aria-checked=true],[aria-current]:not([aria-current=false],[aria-current=""])){--btn-bg:color-mix(in oklab, var(--btn-color,var(--color-base-200)), #000 5%)}}.moduswc\\:btn:is([aria-pressed=true],[aria-checked=true],[aria-current]:not([aria-current=false],[aria-current=""])){color:var(--btn-fg,var(--color-base-content));--btn-border:var(--btn-color,var(--color-base-200))}@supports (color:color-mix(in lab, red, red)){.moduswc\\:btn:is([aria-pressed=true],[aria-checked=true],[aria-current]:not([aria-current=false],[aria-current=""])){--btn-border:color-mix(in oklab, var(--btn-color,var(--color-base-200)), #000 7%)}}.moduswc\\:btn:is([aria-pressed=true],[aria-checked=true],[aria-current]:not([aria-current=false],[aria-current=""])){--btn-border-style:solid;--btn-inset:0 0 0 0 oklch(0% 0 0/0);--btn-shadow:0 0 0 0 oklch(0% 0 0/0);isolation:isolate}.moduswc\\:tab-disabled{pointer-events:none;opacity:.4}.moduswc\\:collapse-open{grid-template-rows:max-content 1fr}.moduswc\\:collapse-open>.moduswc\\:collapse-content{--overflow-delay:.2s;overflow:revert-layer;content-visibility:visible;min-height:fit-content;padding-bottom:1rem}@supports not (content-visibility:visible){.moduswc\\:collapse-open>.moduswc\\:collapse-content{visibility:visible}}.moduswc\\:tabs-lift{--tabs-height:auto;--tabs-direction:row}.moduswc\\:tabs-lift>.moduswc\\:tab{--tab-border:0 0 var(--border) 0;--tab-radius-ss:var(--tab-radius-limit);--tab-radius-se:var(--tab-radius-limit);--tab-radius-es:0;--tab-radius-ee:0;--tab-paddings:var(--border) var(--tab-p) 0 var(--tab-p);--tab-border-colors:#0000 #0000 var(--tab-border-color) #0000;--tab-corner-width:calc(100% + var(--tab-radius-limit) * 2);--tab-corner-height:var(--tab-radius-limit);--tab-corner-position:top left, top right;border-width:var(--tab-border);padding:var(--tab-paddings);border-color:var(--tab-border-colors);border-start-start-radius:var(--tab-radius-ss);border-start-end-radius:var(--tab-radius-se);border-end-end-radius:var(--tab-radius-ee);border-end-start-radius:var(--tab-radius-es)}.moduswc\\:tabs-lift>.moduswc\\:tab:is(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]):not(.moduswc\\:tab-disabled,[disabled]),.moduswc\\:tabs-lift>.moduswc\\:tab:is(input:checked,label:has(:checked)){--tab-border:var(--border) var(--border) 0 var(--border);--tab-border-colors:var(--tab-border-color) var(--tab-border-color) #0000 var(--tab-border-color);--tab-paddings:0 calc(var(--tab-p) - var(--border)) var(--border) calc(var(--tab-p) - var(--border));--tab-inset:auto auto 0 auto;--radius-start:radial-gradient(circle at top left, var(--tab-radius-grad));--radius-end:radial-gradient(circle at top right, var(--tab-radius-grad));background-color:var(--tab-bg)}:is(.moduswc\\:tabs-lift>.moduswc\\:tab:is(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]):not(.moduswc\\:tab-disabled,[disabled]),.moduswc\\:tabs-lift>.moduswc\\:tab:is(input:checked,label:has(:checked))):before{z-index:1;content:"";width:var(--tab-corner-width);height:var(--tab-corner-height);background-position:var(--tab-corner-position);background-image:var(--radius-start), var(--radius-end);background-size:var(--tab-radius-limit) var(--tab-radius-limit);inset:var(--tab-inset);background-repeat:no-repeat;display:block;position:absolute}:is(.moduswc\\:tabs-lift>.moduswc\\:tab:is(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]):not(.moduswc\\:tab-disabled,[disabled]),.moduswc\\:tabs-lift>.moduswc\\:tab:is(input:checked,label:has(:checked))):first-child:before{--radius-start:none}[dir=rtl] :is(.moduswc\\:tabs-lift>.moduswc\\:tab:is(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]):not(.moduswc\\:tab-disabled,[disabled]),.moduswc\\:tabs-lift>.moduswc\\:tab:is(input:checked,label:has(:checked))):first-child:before{transform:rotateY(180deg)}:is(.moduswc\\:tabs-lift>.moduswc\\:tab:is(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]):not(.moduswc\\:tab-disabled,[disabled]),.moduswc\\:tabs-lift>.moduswc\\:tab:is(input:checked,label:has(:checked))):last-child:before{--radius-end:none}[dir=rtl] :is(.moduswc\\:tabs-lift>.moduswc\\:tab:is(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]):not(.moduswc\\:tab-disabled,[disabled]),.moduswc\\:tabs-lift>.moduswc\\:tab:is(input:checked,label:has(:checked))):last-child:before{transform:rotateY(180deg)}.moduswc\\:tabs-lift:has(>.moduswc\\:tab-content)>.moduswc\\:tab:first-child:not(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]){--tab-border-colors:var(--tab-border-color) var(--tab-border-color) #0000 var(--tab-border-color)}.moduswc\\:tabs-lift>.moduswc\\:tab-content{--tabcontent-margin:calc(-1 * var(--border)) 0 0 0;--tabcontent-radius-ss:0;--tabcontent-radius-se:var(--radius-box);--tabcontent-radius-es:var(--radius-box);--tabcontent-radius-ee:var(--radius-box)}:is(.moduswc\\:tabs-lift :checked,.moduswc\\:tabs-lift label:has(:checked),.moduswc\\:tabs-lift :is(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]))+.moduswc\\:tab-content:first-child,:is(.moduswc\\:tabs-lift :checked,.moduswc\\:tabs-lift label:has(:checked),.moduswc\\:tabs-lift :is(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]))+.moduswc\\:tab-content:nth-child(n+3){--tabcontent-radius-ss:var(--radius-box)}.moduswc\\:input:has(>input[disabled]){cursor:not-allowed;border-color:var(--color-base-200);background-color:var(--color-base-200)}.moduswc\\:input:has(>input[disabled]):is(input),.moduswc\\:input:has(>input[disabled]) :is(input){color:var(--color-base-content)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:input:has(>input[disabled]):is(input),.moduswc\\:input:has(>input[disabled]) :is(input){color:color-mix(in oklab, var(--color-base-content) 40%, transparent)}}.moduswc\\:input:has(>input[disabled]){box-shadow:none}.moduswc\\:input:has(>input[disabled])::placeholder,.moduswc\\:input:has(>input[disabled]) ::placeholder{color:var(--color-base-content);opacity:.2}.moduswc\\:input:is(:disabled,[disabled]){cursor:not-allowed;border-color:var(--color-base-200);background-color:var(--color-base-200)}.moduswc\\:input:is(:disabled,[disabled]):is(input),.moduswc\\:input:is(:disabled,[disabled]) :is(input){color:var(--color-base-content)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:input:is(:disabled,[disabled]):is(input),.moduswc\\:input:is(:disabled,[disabled]) :is(input){color:color-mix(in oklab, var(--color-base-content) 40%, transparent)}}.moduswc\\:input:is(:disabled,[disabled]){box-shadow:none}.moduswc\\:input:is(:disabled,[disabled])::placeholder,.moduswc\\:input:is(:disabled,[disabled]) ::placeholder{color:var(--color-base-content);opacity:.2}fieldset:disabled .moduswc\\:input{cursor:not-allowed;border-color:var(--color-base-200);background-color:var(--color-base-200)}fieldset:disabled .moduswc\\:input:is(input),fieldset:disabled .moduswc\\:input :is(input){color:var(--color-base-content)}@supports (color:color-mix(in lab, red, red)){fieldset:disabled .moduswc\\:input:is(input),fieldset:disabled .moduswc\\:input :is(input){color:color-mix(in oklab, var(--color-base-content) 40%, transparent)}}fieldset:disabled .moduswc\\:input{box-shadow:none}fieldset:disabled .moduswc\\:input::placeholder,fieldset:disabled .moduswc\\:input ::placeholder{color:var(--color-base-content);opacity:.2}.moduswc\\:input:has(>input[disabled])>input[disabled]{cursor:not-allowed}.moduswc\\:steps-horizontal .moduswc\\:step{text-align:center;grid-template-rows:40px 1fr;grid-template-columns:auto;place-items:center;min-width:4rem;display:grid}.moduswc\\:steps-horizontal .moduswc\\:step:before{width:100%;height:.5rem;margin-inline-start:-100%;translate:0}[dir=rtl] :is(.moduswc\\:steps-horizontal .moduswc\\:step):before{translate:0}.moduswc\\:tabs-border>.moduswc\\:tab{--tab-border-color:#0000 #0000 var(--tab-border-color) #0000;border-radius:var(--radius-field);position:relative}.moduswc\\:tabs-border>.moduswc\\:tab:before{content:"";background-color:var(--tab-border-color);width:calc(100% - var(--tab-p) * 2);border-radius:var(--radius-field);height:3px;bottom:0;left:var(--tab-p);transition:background-color .2s;position:absolute}:is(.moduswc\\:tabs-border>.moduswc\\:tab:is(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]):not(.moduswc\\:tab-disabled,[disabled]),.moduswc\\:tabs-border>.moduswc\\:tab:is(input:checked),.moduswc\\:tabs-border>.moduswc\\:tab:is(label:has(:checked))):before{--tab-border-color:currentColor;border-top:3px solid}.moduswc\\:image-full{display:grid}.moduswc\\:image-full>*{grid-row-start:1;grid-column-start:1}.moduswc\\:image-full>.moduswc\\:card-body{color:var(--color-neutral-content);position:relative}.moduswc\\:image-full :where(figure){border-radius:inherit;overflow:hidden}.moduswc\\:image-full>figure img{object-fit:cover;filter:brightness(28%);height:100%}.moduswc\\:select:has(>select[disabled]){cursor:not-allowed;border-color:var(--color-base-200);background-color:var(--color-base-200)}.moduswc\\:select:has(>select[disabled]):is(select),.moduswc\\:select:has(>select[disabled]) :is(select){color:var(--color-base-content)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:select:has(>select[disabled]):is(select),.moduswc\\:select:has(>select[disabled]) :is(select){color:color-mix(in oklab, var(--color-base-content) 40%, transparent)}}.moduswc\\:select:has(>select[disabled]){box-shadow:none}.moduswc\\:select:has(>select[disabled])::placeholder,.moduswc\\:select:has(>select[disabled]) ::placeholder{color:var(--color-base-content);opacity:.2}.moduswc\\:select:is(:disabled,[disabled]){cursor:not-allowed;border-color:var(--color-base-200);background-color:var(--color-base-200)}.moduswc\\:select:is(:disabled,[disabled]):is(select),.moduswc\\:select:is(:disabled,[disabled]) :is(select){color:var(--color-base-content)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:select:is(:disabled,[disabled]):is(select),.moduswc\\:select:is(:disabled,[disabled]) :is(select){color:color-mix(in oklab, var(--color-base-content) 40%, transparent)}}.moduswc\\:select:is(:disabled,[disabled]){box-shadow:none}.moduswc\\:select:is(:disabled,[disabled])::placeholder,.moduswc\\:select:is(:disabled,[disabled]) ::placeholder{color:var(--color-base-content);opacity:.2}fieldset:disabled .moduswc\\:select{cursor:not-allowed;border-color:var(--color-base-200);background-color:var(--color-base-200)}fieldset:disabled .moduswc\\:select:is(select),fieldset:disabled .moduswc\\:select :is(select){color:var(--color-base-content)}@supports (color:color-mix(in lab, red, red)){fieldset:disabled .moduswc\\:select:is(select),fieldset:disabled .moduswc\\:select :is(select){color:color-mix(in oklab, var(--color-base-content) 40%, transparent)}}fieldset:disabled .moduswc\\:select{box-shadow:none}fieldset:disabled .moduswc\\:select::placeholder,fieldset:disabled .moduswc\\:select ::placeholder{color:var(--color-base-content);opacity:.2}.moduswc\\:select:has(>select[disabled])>select[disabled]{cursor:not-allowed}.moduswc\\:menu-horizontal{flex-direction:row;align-items:flex-start;display:inline-flex}.moduswc\\:menu-horizontal>li:not(.moduswc\\:menu-title)>details>:is(ul,menu){transform-origin:top;border-radius:var(--radius-box);background-color:var(--color-base-100);opacity:0;margin-inline-start:0;margin-top:1rem;padding-block:.5rem;padding-inline-end:.5rem;position:absolute;scale:.95;box-shadow:0 1px 3px oklch(0% 0 0/.1),0 1px 2px -1px oklch(0% 0 0/.1)}@media (prefers-reduced-motion:no-preference){@starting-style{.moduswc\\:menu-horizontal>li:not(.moduswc\\:menu-title)>details>:is(ul,menu){opacity:0;scale:.95}}.moduswc\\:menu-horizontal>li:not(.moduswc\\:menu-title)>details>:is(ul,menu){transition-behavior:allow-discrete;transition-property:opacity,scale,display;transition-duration:.2s;transition-timing-function:cubic-bezier(.4,0,.2,1);animation:.2s menu}}.moduswc\\:menu-horizontal>li:not(.moduswc\\:menu-title)>details[open]>:is(ul,menu){opacity:1;scale:1}.moduswc\\:menu-horizontal>li>details>:is(ul,menu):before{--tw-content:none;content:var(--tw-content)}.moduswc\\:radio:disabled{cursor:not-allowed;opacity:.2}:where(.moduswc\\:navbar){position:relative}.moduswc\\:file-input:has(>input[disabled]){cursor:not-allowed;border-color:var(--color-base-200);background-color:var(--color-base-200)}.moduswc\\:file-input:has(>input[disabled])::placeholder{color:var(--color-base-content)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:file-input:has(>input[disabled])::placeholder{color:color-mix(in oklab, var(--color-base-content) 20%, transparent)}}.moduswc\\:file-input:has(>input[disabled]){box-shadow:none;color:var(--color-base-content)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:file-input:has(>input[disabled]){color:color-mix(in oklch, var(--color-base-content) 20%, #0000)}}.moduswc\\:file-input:has(>input[disabled])::file-selector-button{cursor:not-allowed;border-color:var(--color-base-200);background-color:var(--color-base-200);--btn-border:#0000;--btn-fg:var(--color-base-content);background-image:none}@supports (color:color-mix(in lab, red, red)){.moduswc\\:file-input:has(>input[disabled])::file-selector-button{--btn-fg:color-mix(in oklch, var(--color-base-content) 20%, #0000)}}.moduswc\\:file-input:is(:disabled,[disabled]){cursor:not-allowed;border-color:var(--color-base-200);background-color:var(--color-base-200)}.moduswc\\:file-input:is(:disabled,[disabled])::placeholder{color:var(--color-base-content)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:file-input:is(:disabled,[disabled])::placeholder{color:color-mix(in oklab, var(--color-base-content) 20%, transparent)}}.moduswc\\:file-input:is(:disabled,[disabled]){box-shadow:none;color:var(--color-base-content)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:file-input:is(:disabled,[disabled]){color:color-mix(in oklch, var(--color-base-content) 20%, #0000)}}.moduswc\\:file-input:is(:disabled,[disabled])::file-selector-button{cursor:not-allowed;border-color:var(--color-base-200);background-color:var(--color-base-200);--btn-border:#0000;--btn-fg:var(--color-base-content);background-image:none}@supports (color:color-mix(in lab, red, red)){.moduswc\\:file-input:is(:disabled,[disabled])::file-selector-button{--btn-fg:color-mix(in oklch, var(--color-base-content) 20%, #0000)}}.moduswc\\:textarea:has(>textarea[disabled]){cursor:not-allowed;border-color:var(--color-base-200);background-color:var(--color-base-200);color:var(--color-base-content)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:textarea:has(>textarea[disabled]){color:color-mix(in oklab, var(--color-base-content) 40%, transparent)}}.moduswc\\:textarea:has(>textarea[disabled]){box-shadow:none}.moduswc\\:textarea:has(>textarea[disabled])::placeholder,.moduswc\\:textarea:has(>textarea[disabled]) ::placeholder{color:var(--color-base-content);opacity:.2}.moduswc\\:textarea:is(:disabled,[disabled]){cursor:not-allowed;border-color:var(--color-base-200);background-color:var(--color-base-200);color:var(--color-base-content)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:textarea:is(:disabled,[disabled]){color:color-mix(in oklab, var(--color-base-content) 40%, transparent)}}.moduswc\\:textarea:is(:disabled,[disabled]){box-shadow:none}.moduswc\\:textarea:is(:disabled,[disabled])::placeholder,.moduswc\\:textarea:is(:disabled,[disabled]) ::placeholder{color:var(--color-base-content);opacity:.2}.moduswc\\:textarea:has(>textarea[disabled])>textarea[disabled]{cursor:not-allowed}.moduswc\\:btn-active{--btn-bg:var(--btn-color,var(--color-base-200))}@supports (color:color-mix(in lab, red, red)){.moduswc\\:btn-active{--btn-bg:color-mix(in oklab, var(--btn-color,var(--color-base-200)), #000 5%)}}.moduswc\\:btn-active{color:var(--btn-fg,var(--color-base-content));--btn-border:var(--btn-color,var(--color-base-200))}@supports (color:color-mix(in lab, red, red)){.moduswc\\:btn-active{--btn-border:color-mix(in oklab, var(--btn-color,var(--color-base-200)), #000 7%)}}.moduswc\\:btn-active{--btn-border-style:solid;--btn-inset:0 0 0 0 oklch(0% 0 0/0);--btn-shadow:0 0 0 0 oklch(0% 0 0/0);isolation:isolate}.moduswc\\:tabs-box{background-color:var(--color-base-200);--tabs-box-radius:calc(3 * var(--radius-field));border-radius:calc(min(var(--tab-height) / 2, var(--radius-field)) + min(.25rem, var(--tabs-box-radius)));box-shadow:0 -.5px oklch(100% 0 0 / calc(var(--depth) * .1)) inset, 0 .5px oklch(0% 0 0 / calc(var(--depth) * .05)) inset;padding:.25rem}.moduswc\\:tabs-box>.moduswc\\:tab{border-radius:var(--radius-field);border-style:none}.moduswc\\:tabs-box>.moduswc\\:tab:focus-visible,.moduswc\\:tabs-box>.moduswc\\:tab:is(label:has(:checked:focus-visible)){outline-offset:2px}.moduswc\\:tabs-box>.moduswc\\:tab:focus-visible{z-index:1}@supports (color:color-mix(in lab, red, red)){.moduswc\\:tabs-box>:is(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]):not(.moduswc\\:tab-disabled,[disabled]){box-shadow:0 1px oklch(100% 0 0 / calc(var(--depth) * .1)) inset, 0 1px 1px -1px color-mix(in oklab, var(--color-neutral) calc(var(--depth) * 50%), #0000), 0 1px 6px -4px color-mix(in oklab, var(--color-neutral) calc(var(--depth) * 100%), #0000)}}@media (forced-colors:active){.moduswc\\:tabs-box>:is(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]):not(.moduswc\\:tab-disabled,[disabled]){border:1px solid}}.moduswc\\:tabs-box>:is(input:checked){background-color:var(--tab-bg,var(--color-base-100));box-shadow:0 1px oklch(100% 0 0 / calc(var(--depth) * .1)) inset, 0 1px 1px -1px var(--color-neutral), 0 1px 6px -4px var(--color-neutral)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:tabs-box>:is(input:checked){box-shadow:0 1px oklch(100% 0 0 / calc(var(--depth) * .1)) inset, 0 1px 1px -1px color-mix(in oklab, var(--color-neutral) calc(var(--depth) * 50%), #0000), 0 1px 6px -4px color-mix(in oklab, var(--color-neutral) calc(var(--depth) * 100%), #0000)}}@media (forced-colors:active){.moduswc\\:tabs-box>:is(input:checked){border:1px solid}}.moduswc\\:tabs-box>:is(label:has(:checked)){background-color:var(--tab-bg,var(--color-base-100));box-shadow:0 1px oklch(100% 0 0 / calc(var(--depth) * .1)) inset, 0 1px 1px -1px var(--color-neutral), 0 1px 6px -4px var(--color-neutral)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:tabs-box>:is(label:has(:checked)){box-shadow:0 1px oklch(100% 0 0 / calc(var(--depth) * .1)) inset, 0 1px 1px -1px color-mix(in oklab, var(--color-neutral) calc(var(--depth) * 50%), #0000), 0 1px 6px -4px color-mix(in oklab, var(--color-neutral) calc(var(--depth) * 100%), #0000)}}@media (forced-colors:active){.moduswc\\:tabs-box>:is(label:has(:checked)){border:1px solid}}.moduswc\\:tabs-box>.moduswc\\:tab-content{height:calc(100% - var(--tab-height) + var(--border) - .5rem);border-radius:calc(min(var(--tab-height) / 2, var(--radius-field)) + min(.25rem, var(--tabs-box-radius)) - var(--border));margin-top:.25rem}.moduswc\\:modal-middle>.moduswc\\:modal-box{--modal-tl:var(--radius-box);--modal-tr:var(--radius-box);--modal-bl:var(--radius-box);--modal-br:var(--radius-box);width:91.6667%;max-width:32rem;height:auto;max-height:calc(100vh - 5em);translate:0 2%;scale:.98}.moduswc\\:modal-start>.moduswc\\:modal-box{--modal-tl:0;--modal-tr:var(--radius-box);--modal-bl:0;--modal-br:var(--radius-box);width:auto;max-width:none;height:100vh;max-height:none;translate:-100%;scale:1}[dir=rtl] :is(.moduswc\\:modal-start>.moduswc\\:modal-box){--modal-tl:var(--radius-box);--modal-tr:0;--modal-bl:var(--radius-box);--modal-br:0;translate:100%}.moduswc\\:modal-end>.moduswc\\:modal-box{--modal-tl:var(--radius-box);--modal-tr:0;--modal-bl:var(--radius-box);--modal-br:0;width:auto;max-width:none;height:100vh;max-height:none;translate:100%;scale:1}[dir=rtl] :is(.moduswc\\:modal-end>.moduswc\\:modal-box){--modal-tl:0;--modal-tr:var(--radius-box);--modal-bl:0;--modal-br:var(--radius-box);translate:-100%}.moduswc\\:steps-vertical{grid-auto-rows:1fr;grid-auto-flow:row}.moduswc\\:steps-vertical .moduswc\\:step{grid-template-rows:auto;grid-template-columns:40px 1fr;justify-items:start;gap:.5rem;min-height:4rem;display:grid}.moduswc\\:steps-vertical .moduswc\\:step:before{width:.5rem;height:100%;margin-inline-start:50%;translate:-50% -50%}[dir=rtl] :is(.moduswc\\:steps-vertical .moduswc\\:step):before{translate:50% -50%}.moduswc\\:divider-end:after,.moduswc\\:divider-start:before{display:none}.moduswc\\:modal-bottom{place-items:end}.moduswc\\:modal-bottom>.moduswc\\:modal-box{--modal-tl:var(--radius-box);--modal-tr:var(--radius-box);--modal-bl:0;--modal-br:0;width:100%;max-width:none;height:auto;max-height:calc(100vh - 5em);translate:0 100%;scale:1}.moduswc\\:modal-top{place-items:start}.moduswc\\:modal-top>.moduswc\\:modal-box{--modal-tl:0;--modal-tr:0;--modal-bl:var(--radius-box);--modal-br:var(--radius-box);width:100%;max-width:none;height:auto;max-height:calc(100vh - 5em);translate:0 -100%;scale:1}.moduswc\\:card-side{flex-direction:row;align-items:stretch}.moduswc\\:card-side :where(figure:first-child){border-start-start-radius:inherit;border-start-end-radius:unset;border-end-end-radius:unset;border-end-start-radius:inherit;overflow:hidden}.moduswc\\:card-side :where(figure:last-child){border-start-start-radius:unset;border-start-end-radius:inherit;border-end-end-radius:inherit;border-end-start-radius:unset;overflow:hidden}.moduswc\\:card-side figure>*{max-width:unset}.moduswc\\:card-side :where(figure>*){object-fit:cover;width:100%;height:100%}.moduswc\\:divider-horizontal{--divider-m:0 1rem}.moduswc\\:divider-horizontal.moduswc\\:divider{flex-direction:column;width:1rem;height:auto}.moduswc\\:divider-horizontal.moduswc\\:divider:before,.moduswc\\:divider-horizontal.moduswc\\:divider:after{width:.125rem;height:100%}.moduswc\\:divider-vertical{--divider-m:1rem 0}.moduswc\\:divider-vertical.moduswc\\:divider{flex-direction:row;width:auto;height:1rem}.moduswc\\:divider-vertical.moduswc\\:divider:before,.moduswc\\:divider-vertical.moduswc\\:divider:after{width:100%;height:.125rem}.moduswc\\:btn-circle{width:var(--size);height:var(--size);border-radius:3.40282e38px;padding-inline:0}.moduswc\\:btn-square{width:var(--size);height:var(--size);padding-inline:0}.moduswc\\:btn-block{width:100%}.moduswc\\:loading-lg{width:calc(var(--size-selector,.25rem) * 7)}.moduswc\\:loading-md{width:calc(var(--size-selector,.25rem) * 6)}.moduswc\\:loading-sm{width:calc(var(--size-selector,.25rem) * 5)}.moduswc\\:loading-xs{width:calc(var(--size-selector,.25rem) * 4)}.moduswc\\:menu-lg :where(li:not(.moduswc\\:menu-title)>:not(ul,menu,details,.moduswc\\:menu-title)),.moduswc\\:menu-lg :where(li:not(.moduswc\\:menu-title)>details>summary:not(.moduswc\\:menu-title)){border-radius:var(--radius-field);padding-block:.375rem;padding-inline:1rem;font-size:1.125rem}.moduswc\\:menu-lg details[open]>summary:before{font-size:1.125rem}.moduswc\\:menu-lg .moduswc\\:menu-title{padding-block:.75rem;padding-inline:1.5rem}.moduswc\\:menu-md :where(li:not(.moduswc\\:menu-title)>:not(ul,menu,details,.moduswc\\:menu-title)),.moduswc\\:menu-md :where(li:not(.moduswc\\:menu-title)>details>summary:not(.moduswc\\:menu-title)){border-radius:var(--radius-field);padding-block:.375rem;padding-inline:.75rem;font-size:.875rem}.moduswc\\:menu-md details[open]>summary:before{font-size:.875rem}.moduswc\\:menu-md .moduswc\\:menu-title{padding-block:.5rem;padding-inline:.75rem}.moduswc\\:menu-sm :where(li:not(.moduswc\\:menu-title)>:not(ul,menu,details,.moduswc\\:menu-title)),.moduswc\\:menu-sm :where(li:not(.moduswc\\:menu-title)>details>summary:not(.moduswc\\:menu-title)){border-radius:var(--radius-field);padding-block:.25rem;padding-inline:.625rem;font-size:.75rem}.moduswc\\:menu-sm details[open]>summary:before{font-size:.75rem}.moduswc\\:menu-sm .moduswc\\:menu-title{padding-block:.5rem;padding-inline:.75rem}.moduswc\\:menu-xs :where(li:not(.moduswc\\:menu-title)>:not(ul,menu,details,.moduswc\\:menu-title)),.moduswc\\:menu-xs :where(li:not(.moduswc\\:menu-title)>details>summary:not(.moduswc\\:menu-title)){border-radius:var(--radius-field);padding-block:.25rem;padding-inline:.5rem;font-size:.6875rem}.moduswc\\:menu-xs details[open]>summary:before{font-size:.6875rem}.moduswc\\:menu-xs .moduswc\\:menu-title{padding-block:.25rem;padding-inline:.5rem}.moduswc\\:select-ghost{box-shadow:none;background-color:#0000;border-color:#0000;transition:background-color .2s}.moduswc\\:select-ghost:focus,.moduswc\\:select-ghost:focus-within{background-color:var(--color-base-100);color:var(--color-base-content);box-shadow:none;border-color:#0000}.moduswc\\:select-ghost:open{background-color:var(--color-base-100);color:var(--color-base-content);box-shadow:none;border-color:#0000}.moduswc\\:select-ghost::picker(select){background-color:var(--color-base-100);color:var(--color-base-content)}.moduswc\\:input-ghost{box-shadow:none;background-color:#0000;border-color:#0000}.moduswc\\:input-ghost:focus,.moduswc\\:input-ghost:focus-within{background-color:var(--color-base-100);color:var(--color-base-content);box-shadow:none;border-color:#0000}.moduswc\\:textarea-ghost{box-shadow:none;background-color:#0000;border-color:#0000}.moduswc\\:textarea-ghost:focus,.moduswc\\:textarea-ghost:focus-within{background-color:var(--color-base-100);color:var(--color-base-content);box-shadow:none;border-color:#0000}:where(:not(ul,menu,details,.moduswc\\:menu-title,.moduswc\\:btn)).moduswc\\:menu-active{--tw-outline-style:none;color:var(--menu-active-fg);background-color:var(--menu-active-bg);background-size:auto, calc(var(--noise) * 100%);background-image:none, var(--fx-noise);outline-style:none}@media (forced-colors:active){:where(:not(ul,menu,details,.moduswc\\:menu-title,.moduswc\\:btn)).moduswc\\:menu-active{outline-offset:2px;outline:2px solid #0000}}:is(.moduswc\\:tabs-lift :checked,.moduswc\\:tabs-lift label:has(:checked),.moduswc\\:tabs-lift :is(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]))+.moduswc\\:tab-content:first-child,:is(.moduswc\\:tabs-lift :checked,.moduswc\\:tabs-lift label:has(:checked),.moduswc\\:tabs-lift :is(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]))+.moduswc\\:tab-content:nth-child(n+3),:is(.moduswc\\:tabs-top :checked,.moduswc\\:tabs-top label:has(:checked),.moduswc\\:tabs-top :is(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]))+.moduswc\\:tab-content:first-child,:is(.moduswc\\:tabs-top :checked,.moduswc\\:tabs-top label:has(:checked),.moduswc\\:tabs-top :is(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]))+.moduswc\\:tab-content:nth-child(n+3){--tabcontent-radius-ss:var(--radius-box)}:is(.moduswc\\:tabs-bottom>:checked,.moduswc\\:tabs-bottom>:is(label:has(:checked)),.moduswc\\:tabs-bottom>:is(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]))+.moduswc\\:tab-content:not(:nth-child(2)){--tabcontent-radius-es:var(--radius-box)}.moduswc\\:tabs-box>:is(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]):not(.moduswc\\:tab-disabled,[disabled]){background-color:var(--tab-bg,var(--color-base-100));box-shadow:0 1px oklch(100% 0 0 / calc(var(--depth) * .1)) inset, 0 1px 1px -1px var(--color-neutral), 0 1px 6px -4px var(--color-neutral)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:tabs-box>:is(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]):not(.moduswc\\:tab-disabled,[disabled]){box-shadow:0 1px oklch(100% 0 0 / calc(var(--depth) * .1)) inset, 0 1px 1px -1px color-mix(in oklab, var(--color-neutral) calc(var(--depth) * 50%), #0000), 0 1px 6px -4px color-mix(in oklab, var(--color-neutral) calc(var(--depth) * 100%), #0000)}}@media (forced-colors:active){.moduswc\\:tabs-box>:is(.moduswc\\:tab-active,[aria-selected=true],[aria-current=true],[aria-current=page]):not(.moduswc\\:tab-disabled,[disabled]){border:1px solid}}.moduswc\\:divider-accent:before,.moduswc\\:divider-accent:after{background-color:var(--color-accent)}.moduswc\\:divider-error:before,.moduswc\\:divider-error:after{background-color:var(--color-error)}.moduswc\\:divider-neutral:before,.moduswc\\:divider-neutral:after{background-color:var(--color-neutral)}.moduswc\\:divider-primary:before,.moduswc\\:divider-primary:after{background-color:var(--color-primary)}.moduswc\\:divider-secondary:before,.moduswc\\:divider-secondary:after{background-color:var(--color-secondary)}.moduswc\\:divider-success:before,.moduswc\\:divider-success:after{background-color:var(--color-success)}.moduswc\\:divider-warning:before,.moduswc\\:divider-warning:after{background-color:var(--color-warning)}@media (prefers-reduced-motion:no-preference){.moduswc\\:loading-ball{-webkit-mask-image:url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cellipse cx='12' cy='5' rx='4' ry='4'%3E%3Canimate attributeName='cy' values='5;20;20.5;20;5' keyTimes='0;0.469;0.5;0.531;1' dur='.8s' repeatCount='indefinite' keySplines='.33,0,.66,.33;.33,.66,.66,1'/%3E%3Canimate attributeName='rx' values='4;4;4.8;4;4' keyTimes='0;0.469;0.5;0.531;1' dur='.8s' repeatCount='indefinite'/%3E%3Canimate attributeName='ry' values='4;4;3;4;4' keyTimes='0;0.469;0.5;0.531;1' dur='.8s' repeatCount='indefinite'/%3E%3C/ellipse%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cellipse cx='12' cy='5' rx='4' ry='4'%3E%3Canimate attributeName='cy' values='5;20;20.5;20;5' keyTimes='0;0.469;0.5;0.531;1' dur='.8s' repeatCount='indefinite' keySplines='.33,0,.66,.33;.33,.66,.66,1'/%3E%3Canimate attributeName='rx' values='4;4;4.8;4;4' keyTimes='0;0.469;0.5;0.531;1' dur='.8s' repeatCount='indefinite'/%3E%3Canimate attributeName='ry' values='4;4;3;4;4' keyTimes='0;0.469;0.5;0.531;1' dur='.8s' repeatCount='indefinite'/%3E%3C/ellipse%3E%3C/svg%3E")}}.moduswc\\:loading-ball{-webkit-mask-image:url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cellipse cx='12' cy='5' rx='4' ry='4'%3E%3Canimate attributeName='cy' values='5;20;20.5;20;5' keyTimes='0;0.469;0.5;0.531;1' dur='2s' repeatCount='indefinite' keySplines='.33,0,.66,.33;.33,.66,.66,1'/%3E%3Canimate attributeName='rx' values='4;4;4.8;4;4' keyTimes='0;0.469;0.5;0.531;1' dur='2s' repeatCount='indefinite'/%3E%3Canimate attributeName='ry' values='4;4;3;4;4' keyTimes='0;0.469;0.5;0.531;1' dur='2s' repeatCount='indefinite'/%3E%3C/ellipse%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cellipse cx='12' cy='5' rx='4' ry='4'%3E%3Canimate attributeName='cy' values='5;20;20.5;20;5' keyTimes='0;0.469;0.5;0.531;1' dur='2s' repeatCount='indefinite' keySplines='.33,0,.66,.33;.33,.66,.66,1'/%3E%3Canimate attributeName='rx' values='4;4;4.8;4;4' keyTimes='0;0.469;0.5;0.531;1' dur='2s' repeatCount='indefinite'/%3E%3Canimate attributeName='ry' values='4;4;3;4;4' keyTimes='0;0.469;0.5;0.531;1' dur='2s' repeatCount='indefinite'/%3E%3C/ellipse%3E%3C/svg%3E")}@media (prefers-reduced-motion:no-preference){.moduswc\\:loading-bars{-webkit-mask-image:url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Crect x='1' y='1' width='6' height='22'%3E%3Canimate attributeName='y' values='1;5;1' keyTimes='0;0.938;1' dur='.8s' repeatCount='indefinite'/%3E%3Canimate attributeName='height' values='22;14;22' keyTimes='0;0.938;1' dur='.8s' repeatCount='indefinite'/%3E%3Canimate attributeName='opacity' values='1;0.2;1' keyTimes='0;0.938;1' dur='.8s' repeatCount='indefinite'/%3E%3C/rect%3E%3Crect x='9' y='1' width='6' height='22'%3E%3Canimate attributeName='y' values='1;5;1' keyTimes='0;0.938;1' dur='.8s' repeatCount='indefinite' begin='-0.65s'/%3E%3Canimate attributeName='height' values='22;14;22' keyTimes='0;0.938;1' dur='.8s' repeatCount='indefinite' begin='-0.65s'/%3E%3Canimate attributeName='opacity' values='1;0.2;1' keyTimes='0;0.938;1' dur='.8s' repeatCount='indefinite' begin='-0.65s'/%3E%3C/rect%3E%3Crect x='17' y='1' width='6' height='22'%3E%3Canimate attributeName='y' values='1;5;1' keyTimes='0;0.938;1' dur='.8s' repeatCount='indefinite' begin='-0.5s'/%3E%3Canimate attributeName='height' values='22;14;22' keyTimes='0;0.938;1' dur='.8s' repeatCount='indefinite' begin='-0.5s'/%3E%3Canimate attributeName='opacity' values='1;0.2;1' keyTimes='0;0.938;1' dur='.8s' repeatCount='indefinite' begin='-0.5s'/%3E%3C/rect%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Crect x='1' y='1' width='6' height='22'%3E%3Canimate attributeName='y' values='1;5;1' keyTimes='0;0.938;1' dur='.8s' repeatCount='indefinite'/%3E%3Canimate attributeName='height' values='22;14;22' keyTimes='0;0.938;1' dur='.8s' repeatCount='indefinite'/%3E%3Canimate attributeName='opacity' values='1;0.2;1' keyTimes='0;0.938;1' dur='.8s' repeatCount='indefinite'/%3E%3C/rect%3E%3Crect x='9' y='1' width='6' height='22'%3E%3Canimate attributeName='y' values='1;5;1' keyTimes='0;0.938;1' dur='.8s' repeatCount='indefinite' begin='-0.65s'/%3E%3Canimate attributeName='height' values='22;14;22' keyTimes='0;0.938;1' dur='.8s' repeatCount='indefinite' begin='-0.65s'/%3E%3Canimate attributeName='opacity' values='1;0.2;1' keyTimes='0;0.938;1' dur='.8s' repeatCount='indefinite' begin='-0.65s'/%3E%3C/rect%3E%3Crect x='17' y='1' width='6' height='22'%3E%3Canimate attributeName='y' values='1;5;1' keyTimes='0;0.938;1' dur='.8s' repeatCount='indefinite' begin='-0.5s'/%3E%3Canimate attributeName='height' values='22;14;22' keyTimes='0;0.938;1' dur='.8s' repeatCount='indefinite' begin='-0.5s'/%3E%3Canimate attributeName='opacity' values='1;0.2;1' keyTimes='0;0.938;1' dur='.8s' repeatCount='indefinite' begin='-0.5s'/%3E%3C/rect%3E%3C/svg%3E")}}.moduswc\\:loading-bars{-webkit-mask-image:url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Crect x='1' y='1' width='6' height='22'%3E%3Canimate attributeName='y' values='1;5;1' keyTimes='0;0.938;1' dur='2.4s' repeatCount='indefinite'/%3E%3Canimate attributeName='height' values='22;14;22' keyTimes='0;0.938;1' dur='2.4s' repeatCount='indefinite'/%3E%3Canimate attributeName='opacity' values='1;0.2;1' keyTimes='0;0.938;1' dur='2.4s' repeatCount='indefinite'/%3E%3C/rect%3E%3Crect x='9' y='1' width='6' height='22'%3E%3Canimate attributeName='y' values='1;5;1' keyTimes='0;0.938;1' dur='2.4s' repeatCount='indefinite' begin='-0.65s'/%3E%3Canimate attributeName='height' values='22;14;22' keyTimes='0;0.938;1' dur='2.4s' repeatCount='indefinite' begin='-0.65s'/%3E%3Canimate attributeName='opacity' values='1;0.2;1' keyTimes='0;0.938;1' dur='2.4s' repeatCount='indefinite' begin='-0.65s'/%3E%3C/rect%3E%3Crect x='17' y='1' width='6' height='22'%3E%3Canimate attributeName='y' values='1;5;1' keyTimes='0;0.938;1' dur='2.4s' repeatCount='indefinite' begin='-0.5s'/%3E%3Canimate attributeName='height' values='22;14;22' keyTimes='0;0.938;1' dur='2.4s' repeatCount='indefinite' begin='-0.5s'/%3E%3Canimate attributeName='opacity' values='1;0.2;1' keyTimes='0;0.938;1' dur='2.4s' repeatCount='indefinite' begin='-0.5s'/%3E%3C/rect%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Crect x='1' y='1' width='6' height='22'%3E%3Canimate attributeName='y' values='1;5;1' keyTimes='0;0.938;1' dur='2.4s' repeatCount='indefinite'/%3E%3Canimate attributeName='height' values='22;14;22' keyTimes='0;0.938;1' dur='2.4s' repeatCount='indefinite'/%3E%3Canimate attributeName='opacity' values='1;0.2;1' keyTimes='0;0.938;1' dur='2.4s' repeatCount='indefinite'/%3E%3C/rect%3E%3Crect x='9' y='1' width='6' height='22'%3E%3Canimate attributeName='y' values='1;5;1' keyTimes='0;0.938;1' dur='2.4s' repeatCount='indefinite' begin='-0.65s'/%3E%3Canimate attributeName='height' values='22;14;22' keyTimes='0;0.938;1' dur='2.4s' repeatCount='indefinite' begin='-0.65s'/%3E%3Canimate attributeName='opacity' values='1;0.2;1' keyTimes='0;0.938;1' dur='2.4s' repeatCount='indefinite' begin='-0.65s'/%3E%3C/rect%3E%3Crect x='17' y='1' width='6' height='22'%3E%3Canimate attributeName='y' values='1;5;1' keyTimes='0;0.938;1' dur='2.4s' repeatCount='indefinite' begin='-0.5s'/%3E%3Canimate attributeName='height' values='22;14;22' keyTimes='0;0.938;1' dur='2.4s' repeatCount='indefinite' begin='-0.5s'/%3E%3Canimate attributeName='opacity' values='1;0.2;1' keyTimes='0;0.938;1' dur='2.4s' repeatCount='indefinite' begin='-0.5s'/%3E%3C/rect%3E%3C/svg%3E")}@media (prefers-reduced-motion:no-preference){.moduswc\\:loading-dots{-webkit-mask-image:url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='4' cy='12' r='3'%3E%3Canimate attributeName='cy' values='12;6;12;12' keyTimes='0;0.286;0.571;1' dur='1.05s' repeatCount='indefinite' keySplines='.33,0,.66,.33;.33,.66,.66,1'/%3E%3C/circle%3E%3Ccircle cx='12' cy='12' r='3'%3E%3Canimate attributeName='cy' values='12;6;12;12' keyTimes='0;0.286;0.571;1' dur='1.05s' repeatCount='indefinite' keySplines='.33,0,.66,.33;.33,.66,.66,1' begin='0.1s'/%3E%3C/circle%3E%3Ccircle cx='20' cy='12' r='3'%3E%3Canimate attributeName='cy' values='12;6;12;12' keyTimes='0;0.286;0.571;1' dur='1.05s' repeatCount='indefinite' keySplines='.33,0,.66,.33;.33,.66,.66,1' begin='0.2s'/%3E%3C/circle%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='4' cy='12' r='3'%3E%3Canimate attributeName='cy' values='12;6;12;12' keyTimes='0;0.286;0.571;1' dur='1.05s' repeatCount='indefinite' keySplines='.33,0,.66,.33;.33,.66,.66,1'/%3E%3C/circle%3E%3Ccircle cx='12' cy='12' r='3'%3E%3Canimate attributeName='cy' values='12;6;12;12' keyTimes='0;0.286;0.571;1' dur='1.05s' repeatCount='indefinite' keySplines='.33,0,.66,.33;.33,.66,.66,1' begin='0.1s'/%3E%3C/circle%3E%3Ccircle cx='20' cy='12' r='3'%3E%3Canimate attributeName='cy' values='12;6;12;12' keyTimes='0;0.286;0.571;1' dur='1.05s' repeatCount='indefinite' keySplines='.33,0,.66,.33;.33,.66,.66,1' begin='0.2s'/%3E%3C/circle%3E%3C/svg%3E")}}.moduswc\\:loading-dots{-webkit-mask-image:url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='4' cy='12' r='3'%3E%3Canimate attributeName='cy' values='12;6;12;12' keyTimes='0;0.286;0.571;1' dur='3s' repeatCount='indefinite' keySplines='.33,0,.66,.33;.33,.66,.66,1'/%3E%3C/circle%3E%3Ccircle cx='12' cy='12' r='3'%3E%3Canimate attributeName='cy' values='12;6;12;12' keyTimes='0;0.286;0.571;1' dur='3s' repeatCount='indefinite' keySplines='.33,0,.66,.33;.33,.66,.66,1' begin='0.1s'/%3E%3C/circle%3E%3Ccircle cx='20' cy='12' r='3'%3E%3Canimate attributeName='cy' values='12;6;12;12' keyTimes='0;0.286;0.571;1' dur='3s' repeatCount='indefinite' keySplines='.33,0,.66,.33;.33,.66,.66,1' begin='0.2s'/%3E%3C/circle%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='4' cy='12' r='3'%3E%3Canimate attributeName='cy' values='12;6;12;12' keyTimes='0;0.286;0.571;1' dur='3s' repeatCount='indefinite' keySplines='.33,0,.66,.33;.33,.66,.66,1'/%3E%3C/circle%3E%3Ccircle cx='12' cy='12' r='3'%3E%3Canimate attributeName='cy' values='12;6;12;12' keyTimes='0;0.286;0.571;1' dur='3s' repeatCount='indefinite' keySplines='.33,0,.66,.33;.33,.66,.66,1' begin='0.1s'/%3E%3C/circle%3E%3Ccircle cx='20' cy='12' r='3'%3E%3Canimate attributeName='cy' values='12;6;12;12' keyTimes='0;0.286;0.571;1' dur='3s' repeatCount='indefinite' keySplines='.33,0,.66,.33;.33,.66,.66,1' begin='0.2s'/%3E%3C/circle%3E%3C/svg%3E")}@media (prefers-reduced-motion:no-preference){.moduswc\\:loading-infinity{-webkit-mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' style='shape-rendering:auto;' width='200px' height='200px' viewBox='0 0 100 100' preserveAspectRatio='xMidYMid'%3E%3Cpath fill='none' stroke='black' stroke-width='10' stroke-dasharray='205.271 51.318' d='M24.3 30C11.4 30 5 43.3 5 50s6.4 20 19.3 20c19.3 0 32.1-40 51.4-40C88.6 30 95 43.3 95 50s-6.4 20-19.3 20C56.4 70 43.6 30 24.3 30z' stroke-linecap='round' style='transform:scale(0.8);transform-origin:50px 50px'%3E%3Canimate attributeName='stroke-dashoffset' repeatCount='indefinite' dur='2s' keyTimes='0;1' values='0;256.589'/%3E%3C/path%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' style='shape-rendering:auto;' width='200px' height='200px' viewBox='0 0 100 100' preserveAspectRatio='xMidYMid'%3E%3Cpath fill='none' stroke='black' stroke-width='10' stroke-dasharray='205.271 51.318' d='M24.3 30C11.4 30 5 43.3 5 50s6.4 20 19.3 20c19.3 0 32.1-40 51.4-40C88.6 30 95 43.3 95 50s-6.4 20-19.3 20C56.4 70 43.6 30 24.3 30z' stroke-linecap='round' style='transform:scale(0.8);transform-origin:50px 50px'%3E%3Canimate attributeName='stroke-dashoffset' repeatCount='indefinite' dur='2s' keyTimes='0;1' values='0;256.589'/%3E%3C/path%3E%3C/svg%3E")}}.moduswc\\:loading-infinity{-webkit-mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' style='shape-rendering:auto;' width='200px' height='200px' viewBox='0 0 100 100' preserveAspectRatio='xMidYMid'%3E%3Cpath fill='none' stroke='black' stroke-width='10' stroke-dasharray='205.271 51.318' d='M24.3 30C11.4 30 5 43.3 5 50s6.4 20 19.3 20c19.3 0 32.1-40 51.4-40C88.6 30 95 43.3 95 50s-6.4 20-19.3 20C56.4 70 43.6 30 24.3 30z' stroke-linecap='round' style='transform:scale(0.8);transform-origin:50px 50px'%3E%3Canimate attributeName='stroke-dashoffset' repeatCount='indefinite' dur='6s' keyTimes='0;1' values='0;256.589'/%3E%3C/path%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' style='shape-rendering:auto;' width='200px' height='200px' viewBox='0 0 100 100' preserveAspectRatio='xMidYMid'%3E%3Cpath fill='none' stroke='black' stroke-width='10' stroke-dasharray='205.271 51.318' d='M24.3 30C11.4 30 5 43.3 5 50s6.4 20 19.3 20c19.3 0 32.1-40 51.4-40C88.6 30 95 43.3 95 50s-6.4 20-19.3 20C56.4 70 43.6 30 24.3 30z' stroke-linecap='round' style='transform:scale(0.8);transform-origin:50px 50px'%3E%3Canimate attributeName='stroke-dashoffset' repeatCount='indefinite' dur='6s' keyTimes='0;1' values='0;256.589'/%3E%3C/path%3E%3C/svg%3E")}@media (prefers-reduced-motion:no-preference){.moduswc\\:loading-ring{-webkit-mask-image:url("data:image/svg+xml,%3Csvg width='44' height='44' viewBox='0 0 44 44' xmlns='http://www.w3.org/2000/svg' stroke='white'%3E%3Cg fill='none' fill-rule='evenodd' stroke-width='2'%3E%3Ccircle cx='22' cy='22' r='1'%3E%3Canimate attributeName='r' begin='0s' dur='1.8s' values='1;20' calcMode='spline' keyTimes='0;1' keySplines='0.165,0.84,0.44,1' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-opacity' begin='0s' dur='1.8s' values='1;0' calcMode='spline' keyTimes='0;1' keySplines='0.3,0.61,0.355,1' repeatCount='indefinite'/%3E%3C/circle%3E%3Ccircle cx='22' cy='22' r='1'%3E%3Canimate attributeName='r' begin='-0.9s' dur='1.8s' values='1;20' calcMode='spline' keyTimes='0;1' keySplines='0.165,0.84,0.44,1' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-opacity' begin='-0.9s' dur='1.8s' values='1;0' calcMode='spline' keyTimes='0;1' keySplines='0.3,0.61,0.355,1' repeatCount='indefinite'/%3E%3C/circle%3E%3C/g%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg width='44' height='44' viewBox='0 0 44 44' xmlns='http://www.w3.org/2000/svg' stroke='white'%3E%3Cg fill='none' fill-rule='evenodd' stroke-width='2'%3E%3Ccircle cx='22' cy='22' r='1'%3E%3Canimate attributeName='r' begin='0s' dur='1.8s' values='1;20' calcMode='spline' keyTimes='0;1' keySplines='0.165,0.84,0.44,1' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-opacity' begin='0s' dur='1.8s' values='1;0' calcMode='spline' keyTimes='0;1' keySplines='0.3,0.61,0.355,1' repeatCount='indefinite'/%3E%3C/circle%3E%3Ccircle cx='22' cy='22' r='1'%3E%3Canimate attributeName='r' begin='-0.9s' dur='1.8s' values='1;20' calcMode='spline' keyTimes='0;1' keySplines='0.165,0.84,0.44,1' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-opacity' begin='-0.9s' dur='1.8s' values='1;0' calcMode='spline' keyTimes='0;1' keySplines='0.3,0.61,0.355,1' repeatCount='indefinite'/%3E%3C/circle%3E%3C/g%3E%3C/svg%3E")}}.moduswc\\:loading-ring{-webkit-mask-image:url("data:image/svg+xml,%3Csvg width='44' height='44' viewBox='0 0 44 44' xmlns='http://www.w3.org/2000/svg' stroke='white'%3E%3Cg fill='none' fill-rule='evenodd' stroke-width='2'%3E%3Ccircle cx='22' cy='22' r='1'%3E%3Canimate attributeName='r' begin='0s' dur='5.4s' values='1;20' calcMode='spline' keyTimes='0;1' keySplines='0.165,0.84,0.44,1' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-opacity' begin='0s' dur='5.4s' values='1;0' calcMode='spline' keyTimes='0;1' keySplines='0.3,0.61,0.355,1' repeatCount='indefinite'/%3E%3C/circle%3E%3Ccircle cx='22' cy='22' r='1'%3E%3Canimate attributeName='r' begin='-0.9s' dur='5.4s' values='1;20' calcMode='spline' keyTimes='0;1' keySplines='0.165,0.84,0.44,1' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-opacity' begin='-0.9s' dur='5.4s' values='1;0' calcMode='spline' keyTimes='0;1' keySplines='0.3,0.61,0.355,1' repeatCount='indefinite'/%3E%3C/circle%3E%3C/g%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg width='44' height='44' viewBox='0 0 44 44' xmlns='http://www.w3.org/2000/svg' stroke='white'%3E%3Cg fill='none' fill-rule='evenodd' stroke-width='2'%3E%3Ccircle cx='22' cy='22' r='1'%3E%3Canimate attributeName='r' begin='0s' dur='5.4s' values='1;20' calcMode='spline' keyTimes='0;1' keySplines='0.165,0.84,0.44,1' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-opacity' begin='0s' dur='5.4s' values='1;0' calcMode='spline' keyTimes='0;1' keySplines='0.3,0.61,0.355,1' repeatCount='indefinite'/%3E%3C/circle%3E%3Ccircle cx='22' cy='22' r='1'%3E%3Canimate attributeName='r' begin='-0.9s' dur='5.4s' values='1;20' calcMode='spline' keyTimes='0;1' keySplines='0.165,0.84,0.44,1' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-opacity' begin='-0.9s' dur='5.4s' values='1;0' calcMode='spline' keyTimes='0;1' keySplines='0.3,0.61,0.355,1' repeatCount='indefinite'/%3E%3C/circle%3E%3C/g%3E%3C/svg%3E")}.moduswc\\:loading-spinner{-webkit-mask-image:url("data:image/svg+xml,%3Csvg width='24' height='24' stroke='black' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cg transform-origin='center'%3E%3Ccircle cx='12' cy='12' r='9.5' fill='none' stroke-width='3' stroke-linecap='round'%3E%3CanimateTransform attributeName='transform' type='rotate' from='0 12 12' to='360 12 12' dur='8s' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-dasharray' values='0,150;42,150;42,150' keyTimes='0;0.475;1' dur='6s' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-dashoffset' values='0;-16;-59' keyTimes='0;0.475;1' dur='6s' repeatCount='indefinite'/%3E%3C/circle%3E%3C/g%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg width='24' height='24' stroke='black' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cg transform-origin='center'%3E%3Ccircle cx='12' cy='12' r='9.5' fill='none' stroke-width='3' stroke-linecap='round'%3E%3CanimateTransform attributeName='transform' type='rotate' from='0 12 12' to='360 12 12' dur='8s' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-dasharray' values='0,150;42,150;42,150' keyTimes='0;0.475;1' dur='6s' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-dashoffset' values='0;-16;-59' keyTimes='0;0.475;1' dur='6s' repeatCount='indefinite'/%3E%3C/circle%3E%3C/g%3E%3C/svg%3E")}@media (prefers-reduced-motion:no-preference){.moduswc\\:loading-spinner{-webkit-mask-image:url("data:image/svg+xml,%3Csvg width='24' height='24' stroke='black' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cg transform-origin='center'%3E%3Ccircle cx='12' cy='12' r='9.5' fill='none' stroke-width='3' stroke-linecap='round'%3E%3CanimateTransform attributeName='transform' type='rotate' from='0 12 12' to='360 12 12' dur='2s' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-dasharray' values='0,150;42,150;42,150' keyTimes='0;0.475;1' dur='1.5s' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-dashoffset' values='0;-16;-59' keyTimes='0;0.475;1' dur='1.5s' repeatCount='indefinite'/%3E%3C/circle%3E%3C/g%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg width='24' height='24' stroke='black' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cg transform-origin='center'%3E%3Ccircle cx='12' cy='12' r='9.5' fill='none' stroke-width='3' stroke-linecap='round'%3E%3CanimateTransform attributeName='transform' type='rotate' from='0 12 12' to='360 12 12' dur='2s' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-dasharray' values='0,150;42,150;42,150' keyTimes='0;0.475;1' dur='1.5s' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-dashoffset' values='0;-16;-59' keyTimes='0;0.475;1' dur='1.5s' repeatCount='indefinite'/%3E%3C/circle%3E%3C/g%3E%3C/svg%3E")}}.moduswc\\:mask-heart{-webkit-mask-image:url("data:image/svg+xml,%3csvg width='200' height='185' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M100 184.606a15.384 15.384 0 0 1-8.653-2.678C53.565 156.28 37.205 138.695 28.182 127.7 8.952 104.264-.254 80.202.005 54.146.308 24.287 24.264 0 53.406 0c21.192 0 35.869 11.937 44.416 21.879a2.884 2.884 0 0 0 4.356 0C110.725 11.927 125.402 0 146.594 0c29.142 0 53.098 24.287 53.4 54.151.26 26.061-8.956 50.122-28.176 73.554-9.023 10.994-25.383 28.58-63.165 54.228a15.384 15.384 0 0 1-8.653 2.673Z' fill='black' fill-rule='nonzero'/%3e%3c/svg%3e");mask-image:url("data:image/svg+xml,%3csvg width='200' height='185' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M100 184.606a15.384 15.384 0 0 1-8.653-2.678C53.565 156.28 37.205 138.695 28.182 127.7 8.952 104.264-.254 80.202.005 54.146.308 24.287 24.264 0 53.406 0c21.192 0 35.869 11.937 44.416 21.879a2.884 2.884 0 0 0 4.356 0C110.725 11.927 125.402 0 146.594 0c29.142 0 53.098 24.287 53.4 54.151.26 26.061-8.956 50.122-28.176 73.554-9.023 10.994-25.383 28.58-63.165 54.228a15.384 15.384 0 0 1-8.653 2.673Z' fill='black' fill-rule='nonzero'/%3e%3c/svg%3e")}.moduswc\\:mask-star-2{-webkit-mask-image:url("data:image/svg+xml,%3csvg width='192' height='180' xmlns='http://www.w3.org/2000/svg'%3e%3cpath fill='black' d='m96 153.044-58.779 26.243 7.02-63.513L.894 68.481l63.117-13.01L96 0l31.989 55.472 63.117 13.01-43.347 47.292 7.02 63.513z' fill-rule='evenodd'/%3e%3c/svg%3e");mask-image:url("data:image/svg+xml,%3csvg width='192' height='180' xmlns='http://www.w3.org/2000/svg'%3e%3cpath fill='black' d='m96 153.044-58.779 26.243 7.02-63.513L.894 68.481l63.117-13.01L96 0l31.989 55.472 63.117 13.01-43.347 47.292 7.02 63.513z' fill-rule='evenodd'/%3e%3c/svg%3e")}.moduswc\\:mask-half-1{-webkit-mask-position:0;mask-position:0;-webkit-mask-size:200%;mask-size:200%}.moduswc\\:mask-half-1:where(:dir(rtl),[dir=rtl],[dir=rtl] *){-webkit-mask-position:100%;mask-position:100%}.moduswc\\:mask-half-2{-webkit-mask-position:100%;mask-position:100%;-webkit-mask-size:200%;mask-size:200%}.moduswc\\:mask-half-2:where(:dir(rtl),[dir=rtl],[dir=rtl] *){-webkit-mask-position:0;mask-position:0}.moduswc\\:radio-lg{padding:.3125rem}.moduswc\\:radio-lg[type=radio]{--size:calc(var(--size-selector,.25rem) * 7)}.moduswc\\:radio-md{padding:.25rem}.moduswc\\:radio-md[type=radio]{--size:calc(var(--size-selector,.25rem) * 6)}.moduswc\\:radio-sm{padding:.1875rem}.moduswc\\:radio-sm[type=radio]{--size:calc(var(--size-selector,.25rem) * 5)}.moduswc\\:radio-xs{padding:.125rem}.moduswc\\:radio-xs[type=radio]{--size:calc(var(--size-selector,.25rem) * 4)}.moduswc\\:file-input-lg{--size:calc(var(--size-field,.25rem) * 12);font-size:1.125rem;line-height:2.5rem}.moduswc\\:file-input-lg::file-selector-button{font-size:1.125rem}.moduswc\\:file-input-md{--size:calc(var(--size-field,.25rem) * 10);font-size:.875rem;line-height:2}.moduswc\\:file-input-md::file-selector-button{font-size:.875rem}.moduswc\\:file-input-sm{--size:calc(var(--size-field,.25rem) * 8);font-size:.75rem;line-height:1.5rem}.moduswc\\:file-input-sm::file-selector-button{font-size:.75rem}.moduswc\\:file-input-xs{--size:calc(var(--size-field,.25rem) * 6);font-size:.6875rem;line-height:1rem}.moduswc\\:file-input-xs::file-selector-button{font-size:.6875rem}.moduswc\\:tabs-lg{--tab-height:calc(var(--size-field,.25rem) * 12)}.moduswc\\:tabs-lg>.moduswc\\:tab{--tab-p:1rem;--tab-radius-min:calc(1.5rem - var(--border));font-size:1.125rem}.moduswc\\:tabs-md{--tab-height:calc(var(--size-field,.25rem) * 10)}.moduswc\\:tabs-md>.moduswc\\:tab{--tab-p:.75rem;--tab-radius-min:calc(.75rem - var(--border));font-size:.875rem}.moduswc\\:tabs-sm{--tab-height:calc(var(--size-field,.25rem) * 8)}.moduswc\\:tabs-sm>.moduswc\\:tab{--tab-p:.5rem;--tab-radius-min:calc(.5rem - var(--border));font-size:.875rem}.moduswc\\:tabs-xs{--tab-height:calc(var(--size-field,.25rem) * 6)}.moduswc\\:tabs-xs>.moduswc\\:tab{--tab-p:.375rem;--tab-radius-min:calc(.5rem - var(--border));font-size:.75rem}@media (hover:hover){.moduswc\\:link-error:hover{color:var(--color-error)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:link-error:hover{color:color-mix(in oklab, var(--color-error) 80%, #000)}}}.moduswc\\:link-error{color:var(--color-error)}@media (hover:hover){.moduswc\\:link-info:hover{color:var(--color-info)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:link-info:hover{color:color-mix(in oklab, var(--color-info) 80%, #000)}}}.moduswc\\:link-info{color:var(--color-info)}@media (hover:hover){.moduswc\\:link-neutral:hover{color:var(--color-neutral)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:link-neutral:hover{color:color-mix(in oklab, var(--color-neutral) 80%, #000)}}}.moduswc\\:link-neutral{color:var(--color-neutral)}@media (hover:hover){.moduswc\\:link-primary:hover{color:var(--color-primary)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:link-primary:hover{color:color-mix(in oklab, var(--color-primary) 80%, #000)}}}.moduswc\\:link-primary{color:var(--color-primary)}@media (hover:hover){.moduswc\\:link-secondary:hover{color:var(--color-secondary)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:link-secondary:hover{color:color-mix(in oklab, var(--color-secondary) 80%, #000)}}}.moduswc\\:link-secondary{color:var(--color-secondary)}@media (hover:hover){.moduswc\\:link-success:hover{color:var(--color-success)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:link-success:hover{color:color-mix(in oklab, var(--color-success) 80%, #000)}}}.moduswc\\:link-success{color:var(--color-success)}@media (hover:hover){.moduswc\\:link-warning:hover{color:var(--color-warning)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:link-warning:hover{color:color-mix(in oklab, var(--color-warning) 80%, #000)}}}.moduswc\\:link-warning{color:var(--color-warning)}.moduswc\\:link-hover{text-decoration-line:none}@media (hover:hover){.moduswc\\:link-hover:hover{text-decoration-line:underline}}.moduswc\\:steps .moduswc\\:step-accent+.moduswc\\:step-accent:before,.moduswc\\:steps .moduswc\\:step-accent:after,.moduswc\\:steps .moduswc\\:step-accent>.moduswc\\:step-icon{--step-bg:var(--color-accent);--step-fg:var(--color-accent-content)}.moduswc\\:steps .moduswc\\:step-error+.moduswc\\:step-error:before,.moduswc\\:steps .moduswc\\:step-error:after,.moduswc\\:steps .moduswc\\:step-error>.moduswc\\:step-icon{--step-bg:var(--color-error);--step-fg:var(--color-error-content)}.moduswc\\:steps .moduswc\\:step-info+.moduswc\\:step-info:before,.moduswc\\:steps .moduswc\\:step-info:after,.moduswc\\:steps .moduswc\\:step-info>.moduswc\\:step-icon{--step-bg:var(--color-info);--step-fg:var(--color-info-content)}.moduswc\\:steps .moduswc\\:step-neutral+.moduswc\\:step-neutral:before,.moduswc\\:steps .moduswc\\:step-neutral:after,.moduswc\\:steps .moduswc\\:step-neutral>.moduswc\\:step-icon{--step-bg:var(--color-neutral);--step-fg:var(--color-neutral-content)}.moduswc\\:steps .moduswc\\:step-primary+.moduswc\\:step-primary:before,.moduswc\\:steps .moduswc\\:step-primary:after,.moduswc\\:steps .moduswc\\:step-primary>.moduswc\\:step-icon{--step-bg:var(--color-primary);--step-fg:var(--color-primary-content)}.moduswc\\:steps .moduswc\\:step-secondary+.moduswc\\:step-secondary:before,.moduswc\\:steps .moduswc\\:step-secondary:after,.moduswc\\:steps .moduswc\\:step-secondary>.moduswc\\:step-icon{--step-bg:var(--color-secondary);--step-fg:var(--color-secondary-content)}.moduswc\\:steps .moduswc\\:step-success+.moduswc\\:step-success:before,.moduswc\\:steps .moduswc\\:step-success:after,.moduswc\\:steps .moduswc\\:step-success>.moduswc\\:step-icon{--step-bg:var(--color-success);--step-fg:var(--color-success-content)}.moduswc\\:steps .moduswc\\:step-warning+.moduswc\\:step-warning:before,.moduswc\\:steps .moduswc\\:step-warning:after,.moduswc\\:steps .moduswc\\:step-warning>.moduswc\\:step-icon{--step-bg:var(--color-warning);--step-fg:var(--color-warning-content)}.moduswc\\:input-lg{--in-size-mul:12;--font-size-min:1.125rem;--spin-my:-3}.moduswc\\:floating-label:has(.moduswc\\:input-lg){--top-mul:6;--font-size:1.125rem}.moduswc\\:input-md{--in-size-mul:10;--font-size-min:.875rem;--spin-my:-3}.moduswc\\:floating-label:has(.moduswc\\:input-md){--top-mul:5;--font-size:.875rem}.moduswc\\:input-sm{--in-size-mul:8;--font-size-min:.75rem;--spin-my:-2}.moduswc\\:floating-label:has(.moduswc\\:input-sm){--top-mul:4;--font-size:.75rem}.moduswc\\:input-xl{--in-size-mul:14;--font-size-min:1.375rem;--spin-my:-4}.moduswc\\:floating-label:has(.moduswc\\:input-xl){--top-mul:7;--font-size:1.375rem}.moduswc\\:input-xs{--in-size-mul:6;--font-size-min:.6875rem;--spin-my:-1}.moduswc\\:floating-label:has(.moduswc\\:input-xs){--top-mul:3;--font-size:.6875rem}.moduswc\\:select-lg{--sl-size-mul:12;--font-size-min:1.125rem;--option-px:4}.moduswc\\:floating-label:has(.moduswc\\:select-lg){--top-mul:6;--font-size:1.125rem}.moduswc\\:select-md{--sl-size-mul:10;--font-size-min:.875rem;--option-px:3}.moduswc\\:floating-label:has(.moduswc\\:select-md){--top-mul:5;--font-size:.875rem}.moduswc\\:select-sm{--sl-size-mul:8;--font-size-min:.75rem;--option-px:2.5}.moduswc\\:floating-label:has(.moduswc\\:select-sm){--top-mul:4;--font-size:.75rem}.moduswc\\:select-xl{--sl-size-mul:14;--font-size-min:1.375rem;--option-px:5}.moduswc\\:floating-label:has(.moduswc\\:select-xl){--top-mul:7;--font-size:1.375rem}.moduswc\\:select-xs{--sl-size-mul:6;--font-size-min:.6875rem;--option-px:2}.moduswc\\:floating-label:has(.moduswc\\:select-xs){--top-mul:3;--font-size:.6875rem}.moduswc\\:btn-neutral{--btn-color:var(--color-neutral);--btn-fg:var(--color-neutral-content);--btn-soft-bg:var(--color-neutral-content) 80%;--btn-rest-fg:initial}.moduswc\\:btn-error{--btn-color:var(--color-error);--btn-fg:var(--color-error-content);--btn-soft-bg:initial}.moduswc\\:btn-lg{--fontsize:1.125rem;--btn-p:1.25rem;--size:calc(var(--size-field,.25rem) * 12)}.moduswc\\:btn-md{--fontsize:.875rem;--btn-p:1rem;--size:calc(var(--size-field,.25rem) * 10)}.moduswc\\:btn-primary{--btn-color:var(--color-primary);--btn-fg:var(--color-primary-content);--btn-soft-bg:initial}.moduswc\\:btn-secondary{--btn-color:var(--color-secondary);--btn-fg:var(--color-secondary-content);--btn-soft-bg:initial}.moduswc\\:btn-sm{--fontsize:.75rem;--btn-p:.75rem;--size:calc(var(--size-field,.25rem) * 8)}.moduswc\\:btn-success{--btn-color:var(--color-success);--btn-fg:var(--color-success-content);--btn-soft-bg:initial}.moduswc\\:btn-warning{--btn-color:var(--color-warning);--btn-fg:var(--color-warning-content);--btn-soft-bg:initial}.moduswc\\:btn-xl{--fontsize:1.375rem;--btn-p:1.5rem;--size:calc(var(--size-field,.25rem) * 14)}.moduswc\\:btn-xs{--fontsize:.6875rem;--btn-p:.5rem;--size:calc(var(--size-field,.25rem) * 6)}.moduswc\\:card-sm .moduswc\\:card-body{--card-p:1rem;--card-fs:.75rem}.moduswc\\:card-sm .moduswc\\:card-title{--cardtitle-fs:1rem}.moduswc\\:textarea-lg{--font-size-min:1.125rem}.moduswc\\:floating-label:has(.moduswc\\:textarea-lg){--top-mul:6;--font-size:1.125rem}.moduswc\\:textarea-md{--font-size-min:.875rem}.moduswc\\:floating-label:has(.moduswc\\:textarea-md){--top-mul:5;--font-size:.875rem}.moduswc\\:textarea-sm{--font-size-min:.75rem}.moduswc\\:floating-label:has(.moduswc\\:textarea-sm){--top-mul:4;--font-size:.75rem}.moduswc\\:textarea-xl{--font-size-min:1.375rem}.moduswc\\:floating-label:has(.moduswc\\:textarea-xl){--top-mul:7;--font-size:1.375rem}.moduswc\\:textarea-xs{--font-size-min:.6875rem}.moduswc\\:floating-label:has(.moduswc\\:textarea-xs){--top-mul:3;--font-size:.6875rem}.moduswc\\:card-border{border:var(--border) solid var(--color-base-200)}.moduswc\\:range-lg{--range-thumb-size:calc(var(--size-selector,.25rem) * 7)}.moduswc\\:range-md{--range-thumb-size:calc(var(--size-selector,.25rem) * 6)}.moduswc\\:range-sm{--range-thumb-size:calc(var(--size-selector,.25rem) * 5)}.moduswc\\:range-xs{--range-thumb-size:calc(var(--size-selector,.25rem) * 4)}@media (prefers-reduced-motion:no-preference){.moduswc\\:collapse:not(td,tr,colgroup)[open].moduswc\\:collapse-arrow>.moduswc\\:collapse-title:after,.moduswc\\:collapse:not(td,tr,colgroup).moduswc\\:collapse-open.moduswc\\:collapse-arrow>.moduswc\\:collapse-title:after{transform:translateY(-50%)rotate(225deg)}}.moduswc\\:collapse:not(td,tr,colgroup).moduswc\\:collapse-open.moduswc\\:collapse-plus>.moduswc\\:collapse-title:after{--tw-content:"−";content:var(--tw-content)}:is(.moduswc\\:collapse:not(td,tr,colgroup)[tabindex].moduswc\\:collapse-arrow:focus:not(.moduswc\\:collapse-close),.moduswc\\:collapse:not(td,tr,colgroup).moduswc\\:collapse-arrow[tabindex]:focus-within:not(.moduswc\\:collapse-close))>.moduswc\\:collapse-title:after,.moduswc\\:collapse:not(td,tr,colgroup).moduswc\\:collapse-arrow:not(.moduswc\\:collapse-close)>input:is([type=checkbox],[type=radio]):checked~.moduswc\\:collapse-title:after{transform:translateY(-50%)rotate(225deg)}.moduswc\\:collapse:not(td,tr,colgroup)[open].moduswc\\:collapse-plus>.moduswc\\:collapse-title:after,.moduswc\\:collapse:not(td,tr,colgroup)[tabindex].moduswc\\:collapse-plus:focus:not(.moduswc\\:collapse-close)>.moduswc\\:collapse-title:after,.moduswc\\:collapse:not(td,tr,colgroup).moduswc\\:collapse-plus:not(.moduswc\\:collapse-close)>input:is([type=checkbox],[type=radio]):checked~.moduswc\\:collapse-title:after{--tw-content:"−";content:var(--tw-content)}}.moduswc\\:prose :where(a.moduswc\\:btn:not(.moduswc\\:btn-link)):not(:where([class~=not-prose],[class~=not-prose] *)){text-decoration-line:none}@layer daisyui.l1{@media (hover:hover){.moduswc\\:btn:hover{--btn-bg:var(--btn-color,var(--color-base-200))}@supports (color:color-mix(in lab, red, red)){.moduswc\\:btn:hover{--btn-bg:color-mix(in oklab, var(--btn-color,var(--color-base-200)), #000 7%)}}.moduswc\\:btn:hover{color:var(--btn-fg);--btn-border:var(--btn-bg)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:btn:hover{--btn-border:color-mix(in oklab, var(--btn-bg), #000 calc(var(--depth) * 5%))}}.moduswc\\:btn:hover{--btn-border-style:solid;--btn-inset:0 .5px 0 .5px oklch(100% 0 0 / calc(var(--depth) * 6%));--btn-shadow:0 3px 2px -2px var(--btn-bg), 0 4px 3px -2px var(--btn-bg)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:btn:hover{--btn-shadow:0 3px 2px -2px color-mix(in oklab, var(--btn-bg) calc(var(--depth) * 30%), #0000), 0 4px 3px -2px color-mix(in oklab, var(--btn-bg) calc(var(--depth) * 30%), #0000)}}}.moduswc\\:btn:active:not(.moduswc\\:btn-active,[aria-pressed=true],[aria-checked=true],[aria-current]:not([aria-current=false],[aria-current=""])){--btn-bg:var(--btn-color,var(--color-base-200));translate:0 .5px}@supports (color:color-mix(in lab, red, red)){.moduswc\\:btn:active:not(.moduswc\\:btn-active,[aria-pressed=true],[aria-checked=true],[aria-current]:not([aria-current=false],[aria-current=""])){--btn-bg:color-mix(in oklab, var(--btn-color,var(--color-base-200)), #000 5%)}}.moduswc\\:btn:active:not(.moduswc\\:btn-active,[aria-pressed=true],[aria-checked=true],[aria-current]:not([aria-current=false],[aria-current=""])){color:var(--btn-fg,var(--color-base-content));--btn-border:var(--btn-color,var(--color-base-200))}@supports (color:color-mix(in lab, red, red)){.moduswc\\:btn:active:not(.moduswc\\:btn-active,[aria-pressed=true],[aria-checked=true],[aria-current]:not([aria-current=false],[aria-current=""])){--btn-border:color-mix(in oklab, var(--btn-color,var(--color-base-200)), #000 7%)}}.moduswc\\:btn:active:not(.moduswc\\:btn-active,[aria-pressed=true],[aria-checked=true],[aria-current]:not([aria-current=false],[aria-current=""])){--btn-border-style:solid;--btn-inset:0 0 0 0 oklch(0% 0 0/0);--btn-shadow:0 0 0 0 oklch(0% 0 0/0)}.moduswc\\:btn:where(:checked:not(.moduswc\\:filter [type=radio].moduswc\\:btn),:not([type=radio],[type=checkbox]):focus-visible){--btn-bg:var(--btn-color,var(--color-base-200));color:var(--btn-fg,var(--color-base-content));--btn-border:var(--btn-bg)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:btn:where(:checked:not(.moduswc\\:filter [type=radio].moduswc\\:btn),:not([type=radio],[type=checkbox]):focus-visible){--btn-border:color-mix(in oklab, var(--btn-bg), #000 calc(var(--depth) * 5%))}}.moduswc\\:btn:where(:checked:not(.moduswc\\:filter [type=radio].moduswc\\:btn),:not([type=radio],[type=checkbox]):focus-visible){--btn-border-style:solid;--btn-inset:0 .5px 0 .5px oklch(100% 0 0 / calc(var(--depth) * 6%));--btn-shadow:0 3px 2px -2px var(--btn-bg), 0 4px 3px -2px var(--btn-bg)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:btn:where(:checked:not(.moduswc\\:filter [type=radio].moduswc\\:btn),:not([type=radio],[type=checkbox]):focus-visible){--btn-shadow:0 3px 2px -2px color-mix(in oklab, var(--btn-bg) calc(var(--depth) * 30%), #0000), 0 4px 3px -2px color-mix(in oklab, var(--btn-bg) calc(var(--depth) * 30%), #0000)}}.moduswc\\:btn:where(:checked:not(.moduswc\\:filter [type=radio].moduswc\\:btn),:not([type=radio],[type=checkbox]):focus-visible){isolation:isolate}.moduswc\\:btn:focus-visible,.moduswc\\:btn:has(:focus-visible){isolation:isolate;outline-width:2px;outline-style:solid}}@layer daisyui{@supports (color:color-mix(in lab, red, red)){.moduswc\\:btn:is(.moduswc\\:btn-disabled,:disabled,[disabled],[aria-disabled=true]){color:color-mix(in oklch, var(--color-base-content) 20%, #0000)}}@supports (color:color-mix(in lab, red, red)){.moduswc\\:btn:is(.moduswc\\:btn-disabled,:disabled,[disabled],[aria-disabled=true]):not(.moduswc\\:btn-link,.moduswc\\:btn-ghost){background-color:color-mix(in oklab, var(--color-base-content) 10%, transparent)}}.moduswc\\:btn:is(.moduswc\\:btn-disabled,:disabled,[disabled],[aria-disabled=true]){pointer-events:none;color:var(--color-base-content)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:btn:is(.moduswc\\:btn-disabled,:disabled,[disabled],[aria-disabled=true]){color:color-mix(in oklch, var(--color-base-content) 20%, #0000)}}.moduswc\\:btn:is(.moduswc\\:btn-disabled,:disabled,[disabled],[aria-disabled=true]){--btn-bg:#0000;--btn-border:#0000;--btn-inset:0 0 0 0 oklch(0% 0 0/0);--btn-shadow:0 0 0 0 oklch(0% 0 0/0);background-image:none}.moduswc\\:btn:is(.moduswc\\:btn-disabled,:disabled,[disabled],[aria-disabled=true]):not(.moduswc\\:btn-link,.moduswc\\:btn-ghost){background-color:var(--color-base-content)}@supports (color:color-mix(in lab, red, red)){.moduswc\\:btn:is(.moduswc\\:btn-disabled,:disabled,[disabled],[aria-disabled=true]):not(.moduswc\\:btn-link,.moduswc\\:btn-ghost){background-color:color-mix(in oklab, var(--color-base-content) 10%, transparent)}}}.moduswc\\:collapse:not(td,tr,colgroup){visibility:revert-layer}.moduswc\\:collapse{visibility:collapse}.moduswc\\:visible{visibility:visible}:is(.moduswc\\:input[type=url],.moduswc\\:input[type=tel],.moduswc\\:input[type=email],.moduswc\\:input[type=number]):dir(rtl){border-start-start-radius:var(--join-se,var(--radius-field));border-start-end-radius:var(--join-ss,var(--radius-field));border-end-end-radius:var(--join-es,var(--radius-field));border-end-start-radius:var(--join-ee,var(--radius-field))}.moduswc\\:sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.moduswc\\:join{--join-ss:0;--join-se:0;--join-es:0;--join-ee:0;--join-ml:0;--join-mt:0;--join-v:0;--join-h:1;align-items:stretch;display:inline-flex}@scope(.moduswc\\:join){:scope>:where(:focus,:has(:focus)){z-index:2}@media (hover:hover){:scope>:where(.moduswc\\:btn:hover,:has(.moduswc\\:btn:hover)){z-index:1}}:scope :where(:scope>:first-child){--join-ss:var(--radius-field);--join-se:calc(var(--radius-field) * var(--join-v));--join-es:calc(var(--radius-field) * var(--join-h));--join-ee:0}:scope :where(:scope>:last-child){--join-ss:0;--join-se:calc(var(--radius-field) * var(--join-h));--join-es:calc(var(--radius-field) * var(--join-v));--join-ee:var(--radius-field)}:scope :where(:scope>:only-child){--join-ss:var(--radius-field);--join-se:var(--radius-field);--join-es:var(--radius-field);--join-ee:var(--radius-field)}:scope :where(:scope>:not(:first-child)){--join-ml:calc(var(--border,1px) * -1 * var(--join-h));--join-mt:calc(var(--border,1px) * -1 * var(--join-v))}}.moduswc\\:col-span-2{grid-column:span 2/span 2}.moduswc\\:col-start-1{grid-column-start:1}.moduswc\\:col-start-2{grid-column-start:2}.moduswc\\:row-start-1{grid-row-start:1}@layer daisyui.l1.l2.l3.l4{.moduswc\\:join-item>*{--join-ss:initial;--join-se:initial;--join-es:initial;--join-ee:initial}}.moduswc\\:join-item{border-style:solid;border-width:var(--border,1px);border-start-start-radius:var(--join-ss);border-start-end-radius:var(--join-se);border-end-end-radius:var(--join-ee);border-end-start-radius:var(--join-es)}.moduswc\\:join-item:not(:disabled,[disabled],.moduswc\\:btn-disabled){margin-block-start:var(--join-mt,0);margin-inline-start:var(--join-ml,0)}.moduswc\\:join-item:is(:disabled,[disabled],.moduswc\\:btn-disabled){border-width:var(--border,1px);border-inline-end-width:calc(var(--border,1px) * var(--join-v));border-block-end-width:calc(var(--border,1px) * var(--join-h))}.moduswc\\:ml-2{margin-left:calc(var(--moduswc-spacing) * 2)}.moduswc\\:flex{display:flex}.moduswc\\:hidden{display:none}.moduswc\\:inline-block{display:inline-block}.moduswc\\:inline-flex{display:inline-flex}.moduswc\\:min-h-4{min-height:calc(var(--moduswc-spacing) * 4)}.moduswc\\:w-8{width:calc(var(--moduswc-spacing) * 8)}.moduswc\\:w-12{width:calc(var(--moduswc-spacing) * 12)}.moduswc\\:w-16{width:calc(var(--moduswc-spacing) * 16)}.moduswc\\:w-20{width:calc(var(--moduswc-spacing) * 20)}.moduswc\\:w-24{width:calc(var(--moduswc-spacing) * 24)}.moduswc\\:w-full{width:100%}.moduswc\\:grow{flex-grow:1}.moduswc\\:cursor-pointer{cursor:pointer}.moduswc\\:join-horizontal{--join-v:0;--join-h:1;flex-direction:row}.moduswc\\:join-vertical{--join-v:1;--join-h:0;flex-direction:column}.moduswc\\:place-items-center{place-items:center}.moduswc\\:items-center{align-items:center}.moduswc\\:justify-between{justify-content:space-between}.moduswc\\:gap-1{gap:var(--moduswc-spacing)}.moduswc\\:overflow-x-auto{overflow-x:auto}.moduswc\\:rounded-box{border-radius:var(--radius-box)}.moduswc\\:rounded-full{border-radius:3.40282e38px}.moduswc\\:rounded-lg{border-radius:var(--moduswc-radius-lg)}.moduswc\\:border{border-style:var(--tw-border-style);border-width:1px}.moduswc\\:bg-base-content{background-color:var(--color-base-content)}.moduswc\\:fill-base-100{fill:var(--color-base-100)}.moduswc\\:stroke-base-100{stroke:var(--color-base-100)}.moduswc\\:py-4{padding-block:calc(var(--moduswc-spacing) * 4)}.moduswc\\:pt-2{padding-top:calc(var(--moduswc-spacing) * 2)}.moduswc\\:pt-3{padding-top:calc(var(--moduswc-spacing) * 3)}.moduswc\\:pt-4{padding-top:calc(var(--moduswc-spacing) * 4)}.moduswc\\:pt-5{padding-top:calc(var(--moduswc-spacing) * 5)}.moduswc\\:pb-2{padding-bottom:calc(var(--moduswc-spacing) * 2)}.moduswc\\:pb-3{padding-bottom:calc(var(--moduswc-spacing) * 3)}.moduswc\\:pb-4{padding-bottom:calc(var(--moduswc-spacing) * 4)}.moduswc\\:pb-5{padding-bottom:calc(var(--moduswc-spacing) * 5)}.moduswc\\:pl-2{padding-left:calc(var(--moduswc-spacing) * 2)}.moduswc\\:pl-3{padding-left:calc(var(--moduswc-spacing) * 3)}.moduswc\\:pl-4{padding-left:calc(var(--moduswc-spacing) * 4)}.moduswc\\:pl-5{padding-left:calc(var(--moduswc-spacing) * 5)}.moduswc\\:text-2xl{font-size:var(--moduswc-text-2xl);line-height:var(--tw-leading,var(--moduswc-text-2xl--line-height))}.moduswc\\:text-3xl{font-size:var(--moduswc-text-3xl);line-height:var(--tw-leading,var(--moduswc-text-3xl--line-height))}.moduswc\\:text-4xl{font-size:var(--moduswc-text-4xl);line-height:var(--tw-leading,var(--moduswc-text-4xl--line-height))}.moduswc\\:text-5xl{font-size:var(--moduswc-text-5xl);line-height:var(--tw-leading,var(--moduswc-text-5xl--line-height))}.moduswc\\:text-6xl{font-size:var(--moduswc-text-6xl);line-height:var(--tw-leading,var(--moduswc-text-6xl--line-height))}.moduswc\\:text-7xl{font-size:var(--moduswc-text-7xl);line-height:var(--tw-leading,var(--moduswc-text-7xl--line-height))}.moduswc\\:text-8xl{font-size:var(--moduswc-text-8xl);line-height:var(--tw-leading,var(--moduswc-text-8xl--line-height))}.moduswc\\:text-9xl{font-size:var(--moduswc-text-9xl);line-height:var(--tw-leading,var(--moduswc-text-9xl--line-height))}.moduswc\\:text-base{font-size:var(--moduswc-text-base);line-height:var(--tw-leading,var(--moduswc-text-base--line-height))}.moduswc\\:text-lg{font-size:var(--moduswc-text-lg);line-height:var(--tw-leading,var(--moduswc-text-lg--line-height))}.moduswc\\:text-sm{font-size:var(--moduswc-text-sm);line-height:var(--tw-leading,var(--moduswc-text-sm--line-height))}.moduswc\\:text-xl{font-size:var(--moduswc-text-xl);line-height:var(--tw-leading,var(--moduswc-text-xl--line-height))}.moduswc\\:text-xs{font-size:var(--moduswc-text-xs);line-height:var(--tw-leading,var(--moduswc-text-xs--line-height))}.moduswc\\:font-bold{--tw-font-weight:var(--moduswc-font-weight-bold);font-weight:var(--moduswc-font-weight-bold)}.moduswc\\:text-accent{color:var(--color-accent)}.moduswc\\:text-error{color:var(--color-error)}.moduswc\\:text-info{color:var(--color-info)}.moduswc\\:text-neutral{color:var(--color-neutral)}.moduswc\\:text-primary{color:var(--color-primary)}.moduswc\\:text-secondary{color:var(--color-secondary)}.moduswc\\:text-success{color:var(--color-success)}.moduswc\\:text-warning{color:var(--color-warning)}.moduswc\\:no-underline{text-decoration-line:none}}@keyframes rotator{89.9999%,to{--first-item-position:0 0%}90%,99.9999%{--first-item-position:0 calc(var(--items) * 100%)}to{translate:0 -100%}}@keyframes skeleton{0%{background-position:150%}to{background-position:-50%}}@keyframes menu{0%{opacity:0}}@keyframes dropdown{0%{opacity:0}}@keyframes toast{0%{opacity:0;scale:.9}to{opacity:1;scale:1}}@keyframes radio{0%{padding:5px}50%{padding:3px}}@keyframes rating{0%,40%{filter:brightness(1.05)contrast(1.05);scale:1.1}}@keyframes progress{50%{background-position-x:-115%}}@keyframes aura{to{--aura-angle:360deg;transform:translateZ(1px)}}@keyframes aura-glow{20%,80%{opacity:.7;filter:blur(.25rem)}50%{opacity:1;filter:blur(.75rem)}}@keyframes aura-glow-after{20%,80%{opacity:.3;filter:blur(1rem)}50%{opacity:.6;filter:blur(1.5rem)}}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}`,i=`/*
 * DaisyUI 5 theme colors are full colors (--color-primary), not OKLCH channels.
 * Per-theme --modus-wc-color-* aliases are below. Do not write
 * oklch(var(--p) / <alpha>). Use color-mix(), for example
 * color-mix(in oklab, var(--color-primary) 20%, transparent).
 */

/* Universal resets */
*,
*::before,
*::after {
  box-sizing: border-box;
  font-family: var(--modus-wc-font-family), sans-serif;
}

body {
  background-color: var(--modus-wc-color-base-page);
}

/*
  DaisyUI sets overflow: hidden and scrollbar-gutter: stable on :root while a modal is open,
  which reserves an empty gutter and can reflow on close. Default library behavior keeps page
  scroll available (overflow: auto) and normal gutter (scrollbar-gutter: auto). To hide page
  scroll behind the dialog, copy wireDialogScrollLockExample from modus-wc-modal.stories.ts.
*/
:root:has(
  :is(
    .modus-wc-modal-open,
    .modus-wc-modal:target,
    .modus-wc-modal-toggle:checked + .modus-wc-modal,
    .modus-wc-modal[open]
  )
) {
  overflow: auto !important;
  scrollbar-gutter: auto !important;
}

.modus-wc-border {
  border-color: var(--modus-wc-color-base-200);
  border-radius: 1px;
  border-style: solid;
}

modus-wc-text-input .modus-wc-text-input,
modus-wc-textarea .modus-wc-textarea,
modus-wc-time-input .modus-wc-time-input,
modus-wc-date .modus-wc-date {
  background: var(--modus-wc-color-base-page);
  padding: 0 var(--modus-wc-spacing-sm);
}

modus-wc-select {
  background-color: transparent;
}

modus-wc-number-input .modus-wc-number-input {
  background: var(--modus-wc-color-base-page);
}

/* Utility Panel Content Push Classes */
.modus-wc-utility-panel-push-target {
  transition: margin-inline-end
    var(--modus-wc-utility-panel-transition-duration, 0.3s) ease-out;
}

.modus-wc-utility-panel-push-target.modus-wc-utility-panel-pushed {
  margin-inline-end: var(--modus-wc-utility-panel-width, 312px);
}

/* Scope background overlay to targetElement (absolute within the target).
   z-index: 0 creates a stacking context so the backdrop's z-index stays
   local and cannot paint over siblings outside the target. */
.modus-wc-utility-panel-overlay-target {
  position: relative;
  z-index: 0;
}

.modus-wc-utility-panel-overlay-target > .modus-wc-utility-panel-backdrop {
  position: absolute;
}

/* Modus Modern Themes */
[data-theme='modus-modern-light']:root {
  color-scheme: light;

  --modus-wc-color-base-page: var(--modus-wc-color-white);
  --modus-wc-color-base-100: var(--modus-wc-color-gray-01);
  --modus-wc-color-base-200: var(--modus-wc-color-gray-02);
  --modus-wc-color-base-300: var(--modus-wc-color-gray-1);
  --modus-wc-color-base-content: var(--modus-wc-color-gray-10);
  --modus-wc-color-primary: var(--modus-wc-color-trimble-blue);
  --modus-wc-color-primary-content: var(--modus-wc-color-white);
  --modus-wc-color-info-blue-on-dark: var(--modus-wc-color-info-blue);
}

[data-theme='modus-modern-dark']:root {
  color-scheme: dark;

  --modus-wc-color-base-page: var(--modus-wc-color-gray-10);
  --modus-wc-color-base-100: var(--modus-wc-color-gray-9);
  --modus-wc-color-base-200: var(--modus-wc-color-gray-8);
  --modus-wc-color-base-300: var(--modus-wc-color-trimble-gray);
  --modus-wc-color-base-content: var(--modus-wc-color-gray-1);
  --modus-wc-color-primary: var(--modus-wc-color-highlight-blue);
  --modus-wc-color-primary-content: var(--modus-wc-color-black);
  --modus-wc-color-info-blue-on-dark: var(--modus-wc-color-white);
}

/* Modus Classic Themes */
[data-theme='modus-classic-light']:root {
  color-scheme: light;

  --modus-wc-color-base-page: var(--modus-wc-color-white);
  --modus-wc-color-base-100: var(--modus-wc-color-gray-light);
  --modus-wc-color-base-200: var(--modus-wc-color-gray-1);
  --modus-wc-color-base-300: var(--modus-wc-color-gray-2);
  --modus-wc-color-base-content: var(--modus-wc-color-gray-10);
  --modus-wc-color-info: var(--modus-wc-color-trimble-blue);
  --modus-wc-color-success: var(--modus-wc-color-green);
  --modus-wc-color-error: var(--modus-wc-color-red);
  --modus-wc-color-warning: var(--modus-wc-color-yellow);
  --modus-wc-color-info-blue-on-dark: var(--modus-wc-color-info-blue);
}

[data-theme='modus-classic-dark']:root {
  color-scheme: dark;

  --modus-wc-color-base-page: var(--modus-wc-color-black);
  --modus-wc-color-base-100: var(--modus-wc-color-trimble-gray);
  --modus-wc-color-base-200: var(--modus-wc-color-gray-8);
  --modus-wc-color-base-300: var(--modus-wc-color-gray-9);
  --modus-wc-color-base-content: var(--modus-wc-color-gray-1);
  --modus-wc-color-info: var(--modus-wc-color-trimble-blue);
  --modus-wc-color-success: var(--modus-wc-color-green);
  --modus-wc-color-error: var(--modus-wc-color-red);
  --modus-wc-color-warning: var(--modus-wc-color-yellow);
  --modus-wc-color-info-blue-on-dark: var(--modus-wc-color-white);
}

/* Connect Themes */
[data-theme='connect-light']:root {
  color-scheme: light;

  --modus-wc-color-base-page: var(--modus-wc-color-white);
  --modus-wc-color-base-100: var(--modus-wc-color-gray-light);
  --modus-wc-color-base-200: var(--modus-wc-color-gray-1);
  --modus-wc-color-base-300: var(--modus-wc-color-gray-2);
  --modus-wc-color-base-content: var(--modus-wc-color-gray-10);
  --modus-wc-color-info-blue-on-dark: var(--modus-wc-color-info-blue);
}

[data-theme='connect-dark']:root {
  color-scheme: dark;

  --modus-wc-color-base-page: var(--modus-wc-color-black);
  --modus-wc-color-base-100: var(--modus-wc-color-trimble-gray);
  --modus-wc-color-base-200: var(--modus-wc-color-gray-8);
  --modus-wc-color-base-300: var(--modus-wc-color-gray-9);
  --modus-wc-color-base-content: var(--modus-wc-color-gray-1);
  --modus-wc-color-info-blue-on-dark: var(--modus-wc-color-white);
}
`,l=`@font-face {
  font-family: 'modus-icons';
  src: url('https://cdn.jsdelivr.net/npm/@trimble-oss/modus-icons@1/dist/modus-outlined/fonts/modus-icons.woff2')
    format('woff2');
  font-style: normal;
  font-weight: normal;
  font-display: swap;
}

@font-face {
  font-family: 'modus-icons-outlined';
  src: url('https://cdn.jsdelivr.net/npm/@trimble-oss/modus-icons@1/dist/modus-outlined/fonts/modus-icons.woff2')
    format('woff2');
  font-style: normal;
  font-weight: normal;
  font-display: swap;
}

@font-face {
  font-family: 'modus-icons-solid';
  src: url('https://cdn.jsdelivr.net/npm/@trimble-oss/modus-icons@1/dist/modus-solid/fonts/modus-icons.woff2')
    format('woff2');
  font-style: normal;
  font-weight: normal;
  font-display: swap;
}

.modus-icons-outlined {
  font-family: 'modus-icons-outlined';
  font-style: normal;
  font-weight: normal;
}

.modus-icons-solid {
  font-family: 'modus-icons-solid';
  font-style: normal;
  font-weight: normal;
}

.modus-icons {
  font-family: 'modus-icons';
  font-style: normal;
  font-weight: normal;
}

/* Generated from @trimble-oss/modus-icons-css@0.11.0 — paint only. */
[class^="modus-icon-"] {
  aspect-ratio: 1/1;
  display: inline-block;
  height: 24px;
  width: 24px;
  background-color: currentColor;
  -webkit-mask-size: contain;
  -webkit-mask-position: center;
  -webkit-mask-repeat: no-repeat;
  mask-size: contain;
  mask-position: center;
  mask-repeat: no-repeat;
}
`,a=new WeakSet;let c=null;const r=new WeakSet;let s=null;const w="data-modus-wc-adopted-fallback";function b(){return typeof Document<"u"&&"adoptedStyleSheets"in Document.prototype&&typeof CSSStyleSheet<"u"}function p(o,t){var e;const n=o,m=(e=n.adoptedStyleSheets)!==null&&e!==void 0?e:[];m.includes(t)||(n.adoptedStyleSheets=[...m,t])}function d(o,t){if(o.querySelector(`style[${w}]`))return;const n=document.createElement("style");n.setAttribute(w,""),n.textContent=t,o.appendChild(n)}async function g(o,t=!1){if(o instanceof ShadowRoot)if(t){if(r.has(o))return;const e=u+`
`+i+`
`+l+`
`+h;if(!e.trim()){console.warn("No CSS content available for shadow DOM injection");return}if(b())try{s||(s=new CSSStyleSheet,await s.replace(e)),p(o,s)}catch(n){console.warn("adoptedStyleSheets failed, falling back to <style> element:",n),d(o,e)}else d(o,e);r.add(o),a.add(o)}else{if(r.has(o)||a.has(o))return;const e=u+`
`+i+`
`+l;if(!e.trim()){console.warn("No CSS content available for shadow DOM injection");return}if(b())try{c||(c=new CSSStyleSheet,await c.replace(e)),p(o,c)}catch(n){console.warn("adoptedStyleSheets failed, falling back to <style> element:",n),d(o,e)}else d(o,e);a.add(o)}}function v(o,t=!1){const e=o.getRootNode();e instanceof ShadowRoot&&g(e,t)}export{v as h};
