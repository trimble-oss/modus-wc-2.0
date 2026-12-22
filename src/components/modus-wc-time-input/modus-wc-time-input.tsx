import {
  Component,
  Element,
  EventEmitter,
  h,
  Host,
  Method,
  Prop,
  Event as StencilEvent,
} from '@stencil/core';
import { convertPropsToClasses } from './modus-wc-time-input.tailwind';
import { handleShadowDOMStyles } from '../base-component';
import { IInputFeedbackProp, ModusSize } from '../types';
import {
  applySpinbuttonFeedbackName,
  assignFeedbackAria,
  Attributes,
  createEffectiveIdResolver,
  generateRandomId,
  inheritAriaAttributes,
  resolveControlFeedbackAria,
} from '../utils';
import { autoFormatTime, formatTime, parseTime } from './time-format';

/**
 * A customizable input component used to create time inputs.
 *
 * @slot timeZone - A time zone control associated with the time input.
 */
@Component({
  tag: 'modus-wc-time-input',
  styleUrl: 'modus-wc-time-input.scss',
  shadow: false,
})
export class ModusWcTimeInput {
  private inheritedAttributes: Attributes = {};
  private readonly resolveEffectiveId = createEffectiveIdResolver();
  private inputRef!: HTMLInputElement;
  private formValueRef?: HTMLInputElement;
  private validator?: HTMLInputElement;
  private form?: HTMLFormElement | null;

  /** Reference to the host element */
  @Element() el!: HTMLElement;

  /** Force 12-hour (`true`) or 24-hour (`false`) display. When omitted, the browser renders a native time input using its locale. */
  @Prop() ampm?: boolean;

  /** Allowed characters when typing in an explicit `ampm` mode. */
  @Prop() allowedCharsRegex?: RegExp | string;

  /** Hint for form autofill feature. */
  @Prop() autoComplete?: 'on' | 'off';

  /** Focus the input when the page loads. */
  @Prop() autoFocusInput?: boolean;

  /** Insert separators while typing in an explicit `ampm` mode. */
  @Prop() autoFormat?: boolean;

  /** Indicates that the input should have a border. */
  @Prop() bordered?: boolean = true;

  /** Custom CSS class to apply to the input. */
  @Prop() customClass?: string = '';

  /** The options to display in the time input dropdown. Options must be in `HH:mm` or `HH:mm:ss` format. */
  @Prop() datalistOptions: string[] = [];

  /** Whether the form control is disabled. */
  @Prop() disabled?: boolean = false;

  /** Skip time validation in an explicit `ampm` mode. Unparseable text still has an empty time value. */
  @Prop() disableValidation?: boolean;

  /** Feedback to render below the input. */
  @Prop() feedback?: IInputFeedbackProp;

  /** The ID of the input element. */
  @Prop() inputId?: string;

  /** Determine the control's relative ordering for sequential focus navigation (typically with the Tab key). */
  @Prop() inputTabIndex?: number;

  /**
   * ID of a `<datalist>` element that contains pre-defined time options.
   * The value must be the ID of a `<datalist>` element in the same document.
   * When `ampm` is set, external options must use the visible time format.
   */
  @Prop({ mutable: true }) datalistId?: string;

  /** The text to display within the label. */
  @Prop() label?: string;

  /** Maximum value. Format: `HH:mm`, `HH:mm:ss`. */
  @Prop() max?: string;

  /** Minimum value. Format: `HH:mm`, `HH:mm:ss.`*/
  @Prop() min?: string;

  /** Name of the form control. Submitted with the form as part of a name/value pair. */
  @Prop() name?: string;

  /** Placeholder for the text field when `ampm` is explicitly set. */
  @Prop() placeholder?: string;

  /** Whether the value is editable. */
  @Prop() readOnly?: boolean = false;

  /** A value is required for the form to be submittable. */
  @Prop() required?: boolean = false;

  /**
   * Includes seconds in the time display when `true`.
   * Internally sets the `step` to 1 second.
   * If a `step` value is provided, it will override this attribute.
   */
  @Prop() showSeconds?: boolean = false;

  /** The size of the input. */
  @Prop() size?: ModusSize = 'md';

  /**
   * Specifies the granularity that the `value` must adhere to.
   * Value of step given in seconds. Default value is 60 seconds.
   * Overrides `showSeconds` if both are provided.
   */
  @Prop() step?: number;

  /**
   * The value of the time input.
   * Always in 24-hour format that includes leading zeros:
   * `HH:mm` or `HH:mm:ss`, regardless of input format which is likely
   * to be selected based on user's locale (or by the user agent).
   * If time includes seconds the format is always `HH:mm:ss`.
   */
  @Prop({ mutable: true, reflect: true }) value: string = '';

  /** Event emitted when the input loses focus. */
  @StencilEvent() inputBlur!: EventEmitter<FocusEvent>;

  /** Event emitted when the input value changes. */
  @StencilEvent() inputChange!: EventEmitter<Event>;

  /** Event emitted when the input gains focus. */
  @StencilEvent() inputFocus!: EventEmitter<FocusEvent>;

  /** Focus the time input. */
  @Method()
  focusInput(): Promise<void> {
    this.inputRef.focus();
    return Promise.resolve();
  }

  connectedCallback() {
    this.bindFormReset();
  }

  disconnectedCallback() {
    this.form?.removeEventListener('reset', this.handleFormReset);
    this.form = undefined;
  }

  componentWillLoad() {
    // Auto-inject CSS if component is used inside user's shadow DOM
    handleShadowDOMStyles(this.el);

    // if no datalistId value provided, use internal datalist id to enable time options
    if (!this.datalistId) {
      this.datalistId = this.internalDatalistId;
    }

    this.inheritedAttributes = inheritAriaAttributes(this.el);
  }

  componentDidRender() {
    if (this.ampm !== undefined && this.inputRef && this.formValueRef) {
      this.inputRef.defaultValue = this.displayValue;
      this.formValueRef.defaultValue = parseTime(this.displayValue, this.ampm);
      this.syncExplicitTime(this.inputRef, this.formValueRef, this.ampm);
    }
    this.bindFormReset();
  }

  private get effectiveStep(): number {
    return this.step ?? (this.showSeconds ? 1 : 60);
  }

  private get displaysSeconds(): boolean {
    return (
      this.effectiveStep % 60 !== 0 || Boolean(this.min && this.min.length > 5)
    );
  }

  private get displayValue(): string {
    return this.ampm === undefined
      ? this.value
      : formatTime(this.value, this.ampm, this.displaysSeconds);
  }

  private bindFormReset(): void {
    const form = this.formValueRef?.closest('form');
    if (form !== this.form) {
      this.form?.removeEventListener('reset', this.handleFormReset);
      form?.addEventListener('reset', this.handleFormReset);
      this.form = form;
    }
  }

  private handleFormReset = () => {
    queueMicrotask(() => {
      const { ampm, inputRef, formValueRef } = this;
      if (ampm !== undefined && formValueRef) {
        this.syncExplicitTime(inputRef, formValueRef, ampm);
      }
    });
  };

  private syncExplicitTime(
    input: HTMLInputElement,
    formValue: HTMLInputElement,
    ampm: boolean
  ): void {
    const value = parseTime(input.value, ampm);
    formValue.value = value;

    // Let the browser apply the same min, max and step rules as the native mode.
    if (!this.validator) {
      this.validator = this.el.ownerDocument.createElement('input');
      this.validator.type = 'time';
    }
    const validator = this.validator;
    validator.min = this.min ?? '';
    validator.max = this.max ?? '';
    validator.step = String(this.effectiveStep);
    validator.defaultValue = formValue.defaultValue;
    validator.value = value;

    const message =
      input.value && !value
        ? 'Enter a valid time.'
        : validator.validationMessage;
    input.setCustomValidity?.(this.disableValidation ? '' : message);
  }

  private getClasses(): string {
    const classList = [
      'modus-wc-time-input',
      'modus-wc-input',
      'modus-wc-w-full',
    ];

    const propClasses = convertPropsToClasses({
      bordered: this.bordered,
      feedback: this.feedback,
      readOnly: this.readOnly,
      size: this.size,
    });

    // The order CSS classes are added matters to CSS specificity
    if (propClasses) classList.push(propClasses);
    if (this.customClass) classList.push(this.customClass);

    return classList.join(' ');
  }

  private handleBlur = (event: FocusEvent) => {
    this.inputBlur.emit(event);
  };

  private handleFocus = (event: FocusEvent) => {
    this.inputFocus.emit(event);
  };

  private handleInput = (event: Event) => {
    const input = this.inputRef;
    if (this.ampm !== undefined && input && this.formValueRef) {
      if (
        this.autoFormat &&
        'inputType' in event &&
        event.inputType === 'insertText' &&
        input.selectionEnd === input.value.length
      ) {
        input.value = autoFormatTime(
          input.value,
          this.ampm,
          this.displaysSeconds
        );
      }
      this.syncExplicitTime(input, this.formValueRef, this.ampm);
      // Emit an input event whose target carries the canonical form value.
      this.formValueRef.dispatchEvent(new Event('input'));
      return;
    }
    this.inputChange.emit(event);
  };

  private handleKeyDown = (event: KeyboardEvent) => {
    if (
      this.ampm === undefined ||
      event.key.length !== 1 ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      event.isComposing
    ) {
      return;
    }
    const allowed =
      this.allowedCharsRegex ?? (this.ampm ? /[\d:.apm ]/i : /[\d:.]/);
    if (!new RegExp(allowed).test(event.key)) {
      event.preventDefault();
    }
  };

  /*
   * The ID of the internal <datalist> element. Unique to each instance of the time input component.
   * This is used as the `datalistId` id when `datalistOptions` are provided.
   */
  private readonly internalDatalistId = `modus-wc-datalist-${generateRandomId(10)}`;

  /*
   * Conditionally renders the datalist element with the time options.
   * If no time options are provided or the datalistId prop is not the default,
   * the datalist element will not be rendered (returns `null`).
   */
  private renderDatalist(): HTMLElement | null {
    if (
      this.datalistOptions.length === 0 ||
      this.datalistId !== this.internalDatalistId
    ) {
      return null;
    }

    return (
      <datalist id={this.internalDatalistId}>
        {this.datalistOptions.map((time) => (
          <option
            value={
              this.ampm === undefined
                ? time
                : formatTime(time, this.ampm, this.displaysSeconds)
            }
          />
        ))}
      </datalist>
    );
  }

  render() {
    const effectiveId = this.resolveEffectiveId(this.inputId);
    const explicitFormat = this.ampm !== undefined;
    const feedbackAria = resolveControlFeedbackAria(
      this.feedback,
      effectiveId,
      this.inheritedAttributes,
      { omitMessageFromDescribedBy: !explicitFormat }
    );
    const attributes = assignFeedbackAria(
      this.inheritedAttributes,
      feedbackAria.describedBy,
      feedbackAria.ariaInvalid
    );
    const feedbackName = explicitFormat
      ? undefined
      : applySpinbuttonFeedbackName(attributes, feedbackAria.messageId, {
          labelId: this.label ? `${effectiveId}-label` : undefined,
          nameId: `${effectiveId}-name`,
        });

    return (
      <Host>
        {this.label && (
          <modus-wc-input-label
            forId={effectiveId}
            labelId={feedbackName?.labelId}
            labelText={this.label}
            required={this.required}
            size={this.size}
          />
        )}
        {feedbackName?.hiddenName && (
          <span class="modus-wc-sr-only" id={feedbackName.hiddenName.id}>
            {feedbackName.hiddenName.text}
          </span>
        )}
        <input
          key={explicitFormat ? 'explicit' : 'native'}
          aria-required={this.required}
          autocomplete={this.autoComplete}
          autofocus={this.autoFocusInput}
          class={this.getClasses()}
          disabled={this.disabled}
          id={effectiveId}
          list={this.datalistId}
          max={explicitFormat ? undefined : this.max}
          min={explicitFormat ? undefined : this.min}
          name={explicitFormat ? undefined : this.name}
          onBlur={this.handleBlur}
          onFocus={this.handleFocus}
          onInput={this.handleInput}
          onKeyDown={explicitFormat ? this.handleKeyDown : undefined}
          placeholder={explicitFormat ? this.placeholder : undefined}
          readonly={this.readOnly}
          ref={(el) => {
            if (el) {
              this.inputRef = el;
            }
          }}
          required={
            this.required && !(explicitFormat && this.disableValidation)
          }
          step={explicitFormat ? undefined : this.effectiveStep}
          tabIndex={this.inputTabIndex}
          type={explicitFormat ? 'text' : 'time'}
          value={this.displayValue}
          {...(feedbackName?.attributes ?? attributes)}
        />
        {explicitFormat && (
          <input
            key="form-value"
            type="time"
            hidden
            readonly
            disabled={this.disabled}
            name={this.name}
            onInput={(event) => this.inputChange.emit(event)}
            ref={(el) => {
              this.formValueRef = el;
            }}
          />
        )}
        {this.renderDatalist()}
        <slot name="timeZone" />
        {this.feedback && (
          // Recreate when level changes. Inherited role is read once, in componentWillLoad.
          <modus-wc-input-feedback
            key={this.feedback.level}
            level={this.feedback.level}
            message={this.feedback.message}
            messageId={feedbackAria.messageId}
            role={this.feedback.level === 'error' ? 'alert' : undefined}
            size={this.size}
          />
        )}
      </Host>
    );
  }
}
