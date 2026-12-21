import {
  Component,
  Element,
  Event,
  EventEmitter,
  h,
  Host,
  Prop,
} from '@stencil/core';
import { convertPropsToClasses } from './modus-wc-stepper.tailwind';
import { handleShadowDOMStyles } from '../base-component';
import { Orientation } from '../types';
import { Attributes, inheritAriaAttributes } from '../utils';

export interface IStepperItem {
  /** When false, hides the connector drawn after this step. Shown by default. */
  connector?: boolean;
  /** Custom content to display in the step indicator */
  content?: string;
  /** Custom CSS class to apply to the step */
  customClass?: string;
  /**
   * Color theme of the step indicator.
   * Used only when `state` is not set, so existing color names still work.
   * Not part of the default completed, active, and pending styling.
   */
  color?:
    | 'primary'
    | 'secondary'
    | 'accent'
    | 'info'
    | 'success'
    | 'warning'
    | 'error'
    | 'neutral';
  /** Text label for the step */
  label?: string;
  /**
   * Step progress. When set, controls the indicator and the connector after it.
   * Completed and active use primary. Pending uses gray.
   * The connector after an active step uses base 200.
   */
  state?: 'completed' | 'active' | 'pending';
  /** Secondary text rendered beneath the step label */
  subLabel?: string;
}

/**
 * Used to show a list of steps in a process.
 */
@Component({
  tag: 'modus-wc-stepper',
  styleUrl: 'modus-wc-stepper.scss',
  shadow: false,
})
export class ModusWcStepper {
  private inheritedAttributes: Attributes = {};

  /** Reference to the host element */
  @Element() el!: HTMLElement;

  /** Custom CSS class to apply to the steps element. */
  @Prop() customClass?: string = '';

  /** The orientation of the steps. */
  @Prop() orientation?: Orientation;

  /** The steps to display. */
  @Prop() steps: IStepperItem[] = [];

  /** If true, steps will be rendered as buttons and emit `stepClick` when activated. */
  @Prop() interactive?: boolean = false;

  /** Emitted with the 0-based step index when a step is activated and `interactive` is true. */
  @Event() stepClick!: EventEmitter<{ index: number }>;

  componentWillLoad() {
    handleShadowDOMStyles(this.el);
    this.inheritedAttributes = inheritAriaAttributes(this.el);
  }

  private getClasses(): string {
    const classList = ['modus-wc-steps', 'moduswc:steps'];

    const propClasses = convertPropsToClasses({
      interactive: this.interactive,
      orientation: this.orientation,
    });

    // The order CSS classes are added matters to CSS specificity
    if (propClasses) classList.push(propClasses);
    if (this.customClass) classList.push(this.customClass);

    return classList.join(' ');
  }

  private getStepLabel(step: IStepperItem): string {
    return step.label ?? step.content ?? '';
  }

  private getStepAriaLabel(step: IStepperItem, index: number): string {
    const stepLabel = this.getStepLabel(step);

    const name =
      stepLabel && step.subLabel
        ? `${stepLabel}, ${step.subLabel}`
        : stepLabel || step.subLabel || `Step ${index + 1}`;

    return step.state ? `${name}, ${step.state}` : name;
  }

  private getClassesForStep(step: IStepperItem): string {
    const classList = ['modus-wc-step', 'moduswc:step'];

    // State owns the indicator and the connector. Color is the override
    // only when state is omitted, so the two cannot paint different colors.
    if (step.state) {
      classList.push(
        `modus-wc-step-${step.state}`,
        `moduswc:step-${step.state}`
      );
    } else if (step.color) {
      classList.push(
        `modus-wc-step-${step.color}`,
        `moduswc:step-${step.color}`
      );
    }
    if (step.connector === false) classList.push('modus-wc-step-no-connector');
    if (step.customClass) classList.push(step.customClass);

    return classList.join(' ');
  }

  private handleStepActivate(index: number): void {
    if (!this.interactive) {
      return;
    }
    this.stepClick.emit({ index });
  }

  render() {
    const isInteractive = !!this.interactive;

    return (
      <Host>
        <ul class={this.getClasses()} {...this.inheritedAttributes}>
          {this.steps.map((step, index) => {
            const stepLabel = this.getStepLabel(step);
            const ariaCurrent = step.state === 'active' ? 'step' : undefined;
            const showCheck = step.state === 'completed' && !step.content;

            return (
              <li
                // Interactive steps mark the current step on the focusable button.
                aria-current={isInteractive ? undefined : ariaCurrent}
                aria-label={
                  isInteractive || !step.state
                    ? undefined
                    : this.getStepAriaLabel(step, index)
                }
                class={this.getClassesForStep(step)}
                key={index}
                // An empty value clears the step number behind the check icon.
                data-content={showCheck ? '' : step.content}
              >
                {showCheck && (
                  <modus-wc-icon
                    class="modus-wc-stepper-step-icon"
                    decorative
                    name="check"
                    size="xs"
                  ></modus-wc-icon>
                )}
                {isInteractive && (
                  <button
                    type="button"
                    class="modus-wc-stepper-step-button"
                    aria-current={ariaCurrent}
                    aria-label={this.getStepAriaLabel(step, index)}
                    onClick={() => this.handleStepActivate(index)}
                  ></button>
                )}
                {(stepLabel || step.subLabel) && (
                  <div class="modus-wc-stepper-step-text">
                    {stepLabel && (
                      <span class="modus-wc-stepper-step-label">
                        {stepLabel}
                      </span>
                    )}
                    {step.subLabel && (
                      <span class="modus-wc-stepper-step-sublabel">
                        {step.subLabel}
                      </span>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </Host>
    );
  }
}
