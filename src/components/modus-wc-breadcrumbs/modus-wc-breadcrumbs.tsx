import {
  Component,
  Element,
  Event,
  EventEmitter,
  h,
  Host,
  Prop,
} from '@stencil/core';
import { convertPropsToClasses } from './modus-wc-breadcrumbs.tailwind';
import { handleShadowDOMStyles } from '../base-component';
import type { ModusWcLink } from '../modus-wc-link/modus-wc-link';
import { ModusSize } from '../types';
import { Attributes, inheritAriaAttributes, sanitizeUrl } from '../utils';

export interface IBreadcrumb {
  /** The text to render in the breadcrumb. */
  label: string;
  /** The URL emitted when the breadcrumb is clicked. */
  url?: string;
  /** The color of the breadcrumb link. Defaults to inherit for theme styling. */
  color?: ModusWcLink['color'];
  /** The underline behavior of the breadcrumb link. Defaults to none. */
  underline?: ModusWcLink['underline'];
}

/**
 * A customizable breadcrumbs component used to help users navigate through a website.
 */
@Component({
  tag: 'modus-wc-breadcrumbs',
  styleUrl: 'modus-wc-breadcrumbs.scss',
  shadow: false,
})
export class ModusWcBreadcrumbs {
  private inheritedAttributes: Attributes = {};

  /** Reference to the host element */
  @Element() el!: HTMLElement;

  /** The breadcrumbs to render. */
  @Prop() items: IBreadcrumb[] = [];

  /** Custom CSS class to apply to the inner div. */
  @Prop() customClass?: string = '';

  /** The size of the breadcrumbs. */
  @Prop() size?: ModusSize = 'md';

  /** Event emitted when a breadcrumb is clicked. */
  @Event() breadcrumbClick!: EventEmitter<IBreadcrumb>;

  componentWillLoad() {
    handleShadowDOMStyles(this.el);
    if (!this.el.ariaLabel) {
      this.el.ariaLabel = 'Breadcrumbs';
    }

    if (!this.items || this.items.length === 0) {
      console.error('ModusWcBreadcrumbs: breadcrumb items data is required.');
    }

    this.inheritedAttributes = inheritAriaAttributes(this.el);
  }

  private getClasses(): string {
    const classList: string[] = ['modus-wc-breadcrumbs'];

    const propClasses = convertPropsToClasses({
      size: this.size,
    });

    // The order CSS classes are added matters to CSS specificity
    if (propClasses) classList.push(propClasses);
    if (this.customClass) classList.push(this.customClass);

    return classList.join(' ');
  }

  private getHref(url?: string): string | undefined {
    const trimmedUrl = url?.trim();

    if (!trimmedUrl || trimmedUrl === 'undefined' || trimmedUrl === 'null') {
      return undefined;
    }

    return sanitizeUrl(trimmedUrl);
  }

  private handleClick(event: MouseEvent, crumb: IBreadcrumb) {
    if (!this.getHref(crumb.url)) {
      event.preventDefault();
    }
    this.breadcrumbClick.emit(crumb);
  }

  render() {
    return (
      <Host>
        <nav class={this.getClasses()} {...this.inheritedAttributes}>
          <ol>
            {this.items.map((item, index) => {
              const isCurrentPage = index === this.items.length - 1;
              const sanitizedUrl = this.getHref(item.url);

              return (
                <li
                  key={item.label}
                  {...(isCurrentPage ? { 'aria-current': 'page' } : {})}
                >
                  {isCurrentPage ? (
                    <span>{item.label}</span>
                  ) : sanitizedUrl ? (
                    <modus-wc-link
                      color={item.color ?? 'inherit'}
                      href={sanitizedUrl}
                      underline={item.underline ?? 'none'}
                      onClick={(event) => this.handleClick(event, item)}
                    >
                      {item.label}
                    </modus-wc-link>
                  ) : (
                    <button
                      class="modus-wc-breadcrumb-button"
                      type="button"
                      onClick={(event) => this.handleClick(event, item)}
                    >
                      {item.label}
                    </button>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </Host>
    );
  }
}
