import {
  Component,
  Element,
  EventEmitter,
  h,
  Host,
  Listen,
  Prop,
  Event as StencilEvent,
  Watch,
} from '@stencil/core';
import { convertPropsToClasses } from './modus-wc-menu.tailwind';
import { handleShadowDOMStyles } from '../base-component';
import { ModusSize, Orientation, SelectionMode } from '../types';
import { Attributes, inheritAriaAttributes } from '../utils';

/**
 * A customizable menu component used to display a list of li elements vertically or horizontally.
 *
 * The component supports a `<slot>` for injecting custom li elements inside the ul element.
 */
@Component({
  tag: 'modus-wc-menu',
  styleUrl: 'modus-wc-menu.scss',
  shadow: false,
})
export class ModusWcMenu {
  private inheritedAttributes: Attributes = {};
  private selectedItems: HTMLElement[] = [];

  /** Reference to the host element */
  @Element() el!: HTMLElement;

  /** Indicates that the menu should have a border. */
  @Prop() bordered?: boolean;

  /** Custom CSS class to apply to the ul element. */
  @Prop() customClass?: string = '';

  /** The orientation of the menu. */
  @Prop() orientation?: Orientation = 'vertical';

  /** The selection mode of the menu. */
  @Prop({ reflect: true }) selectionMode?: SelectionMode = 'single';

  @Watch('selectionMode')
  onSelectionModeChange() {
    this.selectedItems = [];
  }

  /** The size of the menu. */
  @Prop() size?: ModusSize = 'md';

  /** Indicates that this menu is a submenu (dropdown). */
  @Prop() isSubMenu?: boolean;

  /** Id applied to the list element when `popupRole` is `listbox`. */
  @Prop() listboxId?: string;

  /** Sets `aria-multiselectable` when `popupRole` is `listbox`. */
  @Prop() multiselectable?: boolean = false;

  /**
   * `menu` keeps menubar/menu semantics. `listbox` is the autocomplete popup.
   * Host `role` is inherited, but this prop also skips menu arrow-key focus
   * moves and `aria-orientation`, which a host role alone does not.
   */
  @Prop() popupRole?: 'menu' | 'listbox' = 'menu';

  /** Event emitted when the menu loses focus. */
  @StencilEvent() menuFocusout!: EventEmitter<FocusEvent>;

  /** Event emitted when the selection changes in multiple selection mode. Emits the array of currently selected menu item elements. */
  @StencilEvent() menuSelectionChange!: EventEmitter<{
    selectedItems: HTMLElement[];
  }>;

  componentWillLoad() {
    handleShadowDOMStyles(this.el);

    if (!this.el.ariaLabel && this.popupRole !== 'listbox') {
      this.el.ariaLabel = 'Menu';
    }
    this.inheritedAttributes = inheritAriaAttributes(this.el);
  }

  private getClasses(): string {
    // For submenus, only add the dropdown class
    if (this.isSubMenu) {
      const classList: string[] = [
        'moduswc:menu-dropdown',
        'modus-wc-menu-dropdown',
      ];
      if (this.customClass) classList.push(this.customClass);
      return classList.join(' ');
    }

    // For regular menus, add all the standard classes
    const classList: string[] = [
      'modus-wc-menu',
      'moduswc:menu',
      'moduswc:w-full',
    ];

    const propClasses = convertPropsToClasses({
      bordered: this.bordered,
      orientation: this.orientation,
      size: this.size,
    });

    // The order CSS classes are added matters to CSS specificity
    if (propClasses) classList.push(propClasses);
    if (this.customClass) classList.push(this.customClass);

    return classList.join(' ');
  }

  private getMenuItems(): HTMLElement[] {
    return Array.from(
      this.el.querySelectorAll<HTMLElement>('modus-wc-menu-item')
    ).filter((item) => item.closest('modus-wc-menu') === this.el);
  }

  @Listen('itemSelect')
  handleItemSelect(e: CustomEvent<{ value: string; selected?: boolean }>) {
    if (this.selectionMode !== 'multiple') return;

    const item = e.target as HTMLElement;
    const isCurrentlySelected = this.selectedItems.includes(item);

    if (e.detail.selected && !isCurrentlySelected) {
      this.selectedItems = [...this.selectedItems, item];
    } else if (!e.detail.selected && isCurrentlySelected) {
      this.selectedItems = this.selectedItems.filter((i) => i !== item);
    }

    this.menuSelectionChange.emit({ selectedItems: this.selectedItems });
  }

  @Listen('keydown')
  handleKeyDown(e: KeyboardEvent) {
    // Combobox listboxes keep DOM focus on the input and move the highlight
    // with aria-activedescendant. Do not move focus into the options.
    if (this.popupRole === 'listbox') return;

    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;

    e.preventDefault();

    const items = this.getMenuItems();
    const focusableItems = items.filter(
      (item) => !(item as HTMLElement & { disabled?: boolean }).disabled
    );

    if (focusableItems.length === 0) return;

    const activeEl = document.activeElement as HTMLElement;
    const currentMenuItem = activeEl?.closest('modus-wc-menu-item');
    const currentIndex = focusableItems.indexOf(currentMenuItem as HTMLElement);

    let nextIndex: number;
    if (e.key === 'ArrowDown') {
      nextIndex =
        currentIndex < focusableItems.length - 1 ? currentIndex + 1 : 0;
    } else {
      nextIndex =
        currentIndex > 0 ? currentIndex - 1 : focusableItems.length - 1;
    }

    const nextLi = focusableItems[nextIndex].querySelector('li');
    if (nextLi) {
      nextLi.focus();
    }
  }

  @Listen('focusout')
  handleFocusout(e: FocusEvent) {
    if (!this.el.contains(e.relatedTarget as Node)) {
      this.menuFocusout.emit(e);

      if (this.isSubMenu) {
        e.stopPropagation();
      }
    }
  }

  private getMenuRole = (): string =>
    this.orientation === 'horizontal' ? 'menubar' : 'menu';

  render() {
    return (
      <Host class={this.isSubMenu ? 'modus-wc-menu-submenu' : undefined}>
        <ul
          aria-multiselectable={
            this.popupRole === 'listbox' && this.multiselectable
              ? 'true'
              : undefined
          }
          aria-orientation={
            this.popupRole === 'listbox' ? undefined : this.orientation
          }
          class={this.getClasses()}
          id={this.popupRole === 'listbox' ? this.listboxId : undefined}
          {...this.inheritedAttributes}
          // After the spread so listbox is not replaced by an inherited menu role.
          role={this.popupRole === 'listbox' ? 'listbox' : this.getMenuRole()}
          // A scrollable listbox is sequentially focusable in Chromium. APG
          // combobox keeps the popup out of the Tab order; highlight stays on
          // aria-activedescendant while DOM focus remains on the input.
          tabIndex={this.popupRole === 'listbox' ? -1 : undefined}
        >
          <slot />
        </ul>
      </Host>
    );
  }
}
