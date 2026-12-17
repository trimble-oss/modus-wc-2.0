import { newSpecPage } from '@stencil/core/testing';
import { IStepperItem, ModusWcStepper } from './modus-wc-stepper';

type IPrivateStepperMethods = {
  handleStepActivate(index: number): void;
};

describe('modus-wc-stepper', () => {
  const defaultSteps: IStepperItem[] = [
    { label: 'Scale', subLabel: 'Confirm details', state: 'completed' },
    { label: 'Belong', state: 'active', customClass: 'custom-class' },
    { label: 'Grow', state: 'pending' },
    { label: 'Innovate', content: '🚀' },
  ];
  it('should render with default props', async () => {
    const page = await newSpecPage({
      components: [ModusWcStepper],
      html: '<modus-wc-stepper></modus-wc-stepper>',
    });

    const component = page.rootInstance as ModusWcStepper;
    component.steps = defaultSteps;

    await page.waitForChanges();

    expect(page.root).toMatchSnapshot();
  });

  it('should render with custom props', async () => {
    const page = await newSpecPage({
      components: [ModusWcStepper],
      html: '<modus-wc-stepper custom-class="custom-class" orientation="vertical"></modus-wc-stepper>',
    });

    const component = page.rootInstance as ModusWcStepper;
    component.steps = defaultSteps;

    await page.waitForChanges();

    expect(page.root).toMatchSnapshot();
  });

  it('should emit stepClick with index detail when interactive and a step button is clicked', async () => {
    const page = await newSpecPage({
      components: [ModusWcStepper],
      html: '<modus-wc-stepper interactive></modus-wc-stepper>',
    });

    const component = page.rootInstance as ModusWcStepper;
    component.steps = defaultSteps;
    await page.waitForChanges();

    const listener = jest.fn();
    page.root!.addEventListener('stepClick', listener);

    const buttons = page.root!.querySelectorAll(
      'button.modus-wc-stepper-step-button'
    );
    expect(buttons.length).toBe(4);

    (buttons[2] as HTMLButtonElement).click();
    await page.waitForChanges();

    expect(listener).toHaveBeenCalledTimes(1);
    expect(
      (listener.mock.calls[0][0] as CustomEvent<{ index: number }>).detail.index
    ).toBe(2);
  });

  it('should not emit stepClick when interactive is false and step text is present', async () => {
    const page = await newSpecPage({
      components: [ModusWcStepper],
      html: '<modus-wc-stepper></modus-wc-stepper>',
    });

    const component = page.rootInstance as ModusWcStepper;
    component.steps = defaultSteps;
    await page.waitForChanges();

    const listener = jest.fn();
    page.root!.addEventListener('stepClick', listener);

    const firstLi = page.root!.querySelector('li');
    firstLi?.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(listener).not.toHaveBeenCalled();
  });

  it('should not emit stepClick when handleStepActivate is called and interactive is false', async () => {
    const page = await newSpecPage({
      components: [ModusWcStepper],
      html: '<modus-wc-stepper></modus-wc-stepper>',
    });

    const component = page.rootInstance as ModusWcStepper;
    const listener = jest.fn();
    page.root!.addEventListener('stepClick', listener);

    const privateStepper = component as unknown as IPrivateStepperMethods;
    privateStepper.handleStepActivate(0);

    expect(listener).not.toHaveBeenCalled();
  });

  it('should derive step label and aria-label from label, content, or index', async () => {
    const steps: IStepperItem[] = [
      { label: 'Label only' },
      { content: 'Content only' },
      {},
    ];

    const page = await newSpecPage({
      components: [ModusWcStepper],
      html: '<modus-wc-stepper interactive></modus-wc-stepper>',
    });

    const component = page.rootInstance as ModusWcStepper;
    component.steps = steps;

    await page.waitForChanges();

    const lis = page.root!.querySelectorAll('li.modus-wc-step');
    const buttons = page.root!.querySelectorAll(
      'button.modus-wc-stepper-step-button'
    );

    expect(lis.length).toBe(steps.length);
    expect(buttons.length).toBe(steps.length);

    // Uses label when present
    expect(lis[0].textContent?.trim()).toBe('Label only');
    expect(buttons[0].getAttribute('aria-label')).toBe('Label only');

    // Falls back to content when label is missing
    expect(lis[1].textContent?.trim()).toBe('Content only');
    expect(buttons[1].getAttribute('aria-label')).toBe('Content only');

    // Falls back to "Step N" when both are missing
    expect(lis[2].textContent?.trim()).toBe('');
    expect(buttons[2].getAttribute('aria-label')).toBe('Step 3');
  });

  it('should render a sublabel when provided and omit it when missing', async () => {
    const steps: IStepperItem[] = [
      { label: 'Scale', subLabel: 'Confirm details' },
      { label: 'Belong' },
    ];

    const page = await newSpecPage({
      components: [ModusWcStepper],
      html: '<modus-wc-stepper></modus-wc-stepper>',
    });

    const component = page.rootInstance as ModusWcStepper;
    component.steps = steps;

    await page.waitForChanges();

    const sublabels = page.root!.querySelectorAll(
      '.modus-wc-stepper-step-sublabel'
    );

    expect(sublabels.length).toBe(1);
    expect(sublabels[0].textContent).toBe('Confirm details');

    const stepsWithoutSublabel =
      page.root!.querySelectorAll('li.modus-wc-step')[1];
    expect(stepsWithoutSublabel.textContent?.trim()).toBe('Belong');
  });

  it('should hide the connector after a step when connector is false', async () => {
    const page = await newSpecPage({
      components: [ModusWcStepper],
      html: '<modus-wc-stepper></modus-wc-stepper>',
    });

    const component = page.rootInstance as ModusWcStepper;
    component.steps = [
      { label: 'Scale', state: 'completed' },
      { label: 'Belong', state: 'active', connector: false },
    ];

    await page.waitForChanges();

    const steps = page.root!.querySelectorAll('li.modus-wc-step');
    expect(steps[0]).not.toHaveClass('modus-wc-step-no-connector');
    expect(steps[1]).toHaveClass('modus-wc-step-no-connector');
  });

  it('should set aria-current on the active step when not interactive', async () => {
    const page = await newSpecPage({
      components: [ModusWcStepper],
      html: '<modus-wc-stepper></modus-wc-stepper>',
    });

    const component = page.rootInstance as ModusWcStepper;
    component.steps = defaultSteps;

    await page.waitForChanges();

    const steps = page.root!.querySelectorAll('li.modus-wc-step');
    expect(steps[0].hasAttribute('aria-current')).toBe(false);
    expect(steps[1].getAttribute('aria-current')).toBe('step');
    expect(steps[2].hasAttribute('aria-current')).toBe(false);
  });

  it('should set aria-current on the active step button when interactive', async () => {
    const page = await newSpecPage({
      components: [ModusWcStepper],
      html: '<modus-wc-stepper interactive></modus-wc-stepper>',
    });

    const component = page.rootInstance as ModusWcStepper;
    component.steps = defaultSteps;

    await page.waitForChanges();

    const steps = page.root!.querySelectorAll('li.modus-wc-step');
    const buttons = page.root!.querySelectorAll(
      'button.modus-wc-stepper-step-button'
    );

    expect(steps[1].hasAttribute('aria-current')).toBe(false);
    expect(buttons[0].hasAttribute('aria-current')).toBe(false);
    expect(buttons[1].getAttribute('aria-current')).toBe('step');
  });

  it('should render a check icon when a completed step has no content', async () => {
    const page = await newSpecPage({
      components: [ModusWcStepper],
      html: '<modus-wc-stepper></modus-wc-stepper>',
    });

    const component = page.rootInstance as ModusWcStepper;
    component.steps = [
      { label: 'Scale', state: 'completed' },
      { label: 'Belong', state: 'completed', content: 'A' },
      { label: 'Grow', state: 'active' },
    ];

    await page.waitForChanges();

    const steps = page.root!.querySelectorAll('li.modus-wc-step');
    const icon = steps[0].querySelector('modus-wc-icon');

    expect(icon?.getAttribute('name')).toBe('check');
    expect(steps[0].getAttribute('data-content')).toBe('');

    // Custom content replaces the check
    expect(steps[1].querySelector('modus-wc-icon')).toBeNull();
    expect(steps[1].getAttribute('data-content')).toBe('A');

    expect(steps[2].querySelector('modus-wc-icon')).toBeNull();
    expect(steps[2].hasAttribute('data-content')).toBe(false);
  });

  it('should include the sublabel in the interactive step aria-label', async () => {
    const steps: IStepperItem[] = [
      { label: 'Scale', subLabel: 'Confirm details' },
      { subLabel: 'Invite your team' },
    ];

    const page = await newSpecPage({
      components: [ModusWcStepper],
      html: '<modus-wc-stepper interactive></modus-wc-stepper>',
    });

    const component = page.rootInstance as ModusWcStepper;
    component.steps = steps;

    await page.waitForChanges();

    const buttons = page.root!.querySelectorAll(
      'button.modus-wc-stepper-step-button'
    );

    expect(buttons[0].getAttribute('aria-label')).toBe(
      'Scale, Confirm details'
    );
    expect(buttons[1].getAttribute('aria-label')).toBe('Invite your team');
  });

  it('should include the step state in the accessible name', async () => {
    const page = await newSpecPage({
      components: [ModusWcStepper],
      html: '<modus-wc-stepper interactive></modus-wc-stepper>',
    });

    const component = page.rootInstance as ModusWcStepper;
    component.steps = [
      { label: 'Scale', subLabel: 'Confirm details', state: 'completed' },
      { label: 'Grow', state: 'pending' },
    ];

    await page.waitForChanges();

    const buttons = page.root!.querySelectorAll(
      'button.modus-wc-stepper-step-button'
    );

    expect(buttons[0].getAttribute('aria-label')).toBe(
      'Scale, Confirm details, completed'
    );
    expect(buttons[1].getAttribute('aria-label')).toBe('Grow, pending');
  });

  it('should keep the color class when state is not set', async () => {
    const page = await newSpecPage({
      components: [ModusWcStepper],
      html: '<modus-wc-stepper></modus-wc-stepper>',
    });

    const component = page.rootInstance as ModusWcStepper;
    component.steps = [{ label: 'Grow', color: 'warning' }];

    await page.waitForChanges();

    const step = page.root!.querySelector('li.modus-wc-step');
    expect(step).toHaveClass('modus-wc-step-warning');
    expect(step).not.toHaveClass('modus-wc-step-pending');
    expect(step?.hasAttribute('aria-label')).toBe(false);
  });

  it('should let state control the step when color is also set', async () => {
    const page = await newSpecPage({
      components: [ModusWcStepper],
      html: '<modus-wc-stepper></modus-wc-stepper>',
    });

    const component = page.rootInstance as ModusWcStepper;
    component.steps = [
      { label: 'Scale', state: 'completed', color: 'warning' },
      { label: 'Belong', state: 'active', color: 'success' },
      { label: 'Grow', state: 'pending', color: 'primary' },
    ];

    await page.waitForChanges();

    const steps = page.root!.querySelectorAll('li.modus-wc-step');

    expect(steps[0]).toHaveClass('modus-wc-step-completed');
    expect(steps[0]).not.toHaveClass('modus-wc-step-warning');
    expect(steps[1]).toHaveClass('modus-wc-step-active');
    expect(steps[1]).not.toHaveClass('modus-wc-step-success');
    expect(steps[2]).toHaveClass('modus-wc-step-pending');
    expect(steps[2]).not.toHaveClass('modus-wc-step-primary');
  });
});
