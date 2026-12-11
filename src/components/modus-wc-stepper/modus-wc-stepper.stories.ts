import { withActions } from '@storybook/addon-actions/decorator';
import { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { createShadowHostClass } from '../../providers/shadow-dom/shadow-host-helper';
import { Orientation } from '../types';

interface StepperArgs {
  'custom-class'?: string;
  interactive?: boolean;
  orientation: Orientation;
  steps?: IStepperItem[];
}

interface IStepperItem {
  connector?: boolean;
  content?: string;
  color?:
    | 'primary'
    | 'secondary'
    | 'accent'
    | 'info'
    | 'success'
    | 'warning'
    | 'error'
    | 'neutral';
  customClass?: string;
  label?: string;
  state?: 'completed' | 'active' | 'pending';
  subLabel?: string;
}

const meta: Meta<StepperArgs> = {
  title: 'Components/Stepper',
  component: 'modus-wc-stepper',
  args: {
    interactive: false,
    steps: [
      { label: 'Scale', color: 'primary', state: 'completed' },
      { label: 'Belong', color: 'primary', state: 'active' },
      { label: 'Grow', color: 'warning', state: 'pending' },
      { label: 'Innovate', content: '🚀' },
    ],
  },
  decorators: [withActions],
  argTypes: {
    'custom-class': {
      control: 'text',
    },
    interactive: {
      control: 'boolean',
    },
    orientation: {
      control: { type: 'select' },
      options: ['horizontal', 'vertical'],
    },
    steps: {
      description: 'Array of step objects defining the steps to display',
      table: {
        type: {
          detail: `
            Interface: IStepperItem
            Properties:
            - color ('primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error' | 'neutral', optional): Color theme of the step
            - connector (boolean, optional): Draws the line after this step. Defaults to true.
            - state ('completed' | 'active' | 'pending', optional): Step progress. Included in the accessible name when set.
            - content (string, optional): Custom content to display in the step indicator
            - customClass (string, optional): Custom CSS class to apply to the step
            - label (string, optional): Text label for the step
            - subLabel (string, optional): Secondary text rendered beneath the step label
          `,
        },
      },
    },
  },
  parameters: {
    actions: {
      handles: ['stepClick'],
    },
    layout: 'padded',
  },
};

export default meta;

type Story = StoryObj<StepperArgs>;

const Template: Story = {
  // prettier-ignore
  render: (args) => html`
<modus-wc-stepper
  custom-class="${ifDefined(args['custom-class'])}"
  orientation="${ifDefined(args.orientation)}"
  ?interactive="${args.interactive ?? false}"
  .steps="${args.steps}"
>
</modus-wc-stepper>
<script>
// Adding this block to show how to set stepper steps via JS.    
// const steps = [
//   { label: 'Scale', color: 'primary', state: 'completed' },
//   { label: 'Belong', color: 'primary', state: 'active' },
//   { label: 'Grow', color: 'warning', state: 'pending' },
//   { label: 'Innovate', content: '🚀' }
//   ];      
// const stepper = document.querySelector('modus-wc-stepper');  
// stepper.steps = steps;
</script>

  `,
};

export const Default: Story = { ...Template };

export const WithSubLabels: Story = {
  ...Template,
  args: {
    steps: [
      {
        label: 'Scale',
        subLabel: 'Team details',
        color: 'primary',
        state: 'completed',
      },
      {
        label: 'Belong',
        subLabel: 'Invite team members',
        color: 'primary',
        state: 'active',
      },
      {
        label: 'Grow',
        subLabel: 'Review progress',
        color: 'warning',
        state: 'pending',
      },
      { label: 'Innovate', subLabel: 'Share results', content: '🚀' },
    ],
  },
};

export const Interactive: Story = {
  args: {
    interactive: true,
  },
  parameters: {
    docs: {
      source: {
        code: `
<modus-wc-stepper
  id="interactive-stepper"
  orientation="horizontal"
  interactive
></modus-wc-stepper>
<script>
  const activeIndex = 1;
  const steps = [
    { label: 'Scale' },
    { label: 'Belong' },
    { label: 'Grow' },
    { label: 'Innovate', content: '🚀' },
  ];

  const getState = (index, selectedIndex) => {
    if (index < selectedIndex) return 'completed';
    if (index === selectedIndex) return 'active';
    return 'pending';
  };

  const getSteps = (selectedIndex) =>
    steps.map((step, index) => ({
      ...step,
      color: index <= selectedIndex ? 'primary' : undefined,
      state: getState(index, selectedIndex),
    }));

  const stepper = document.getElementById('interactive-stepper');
  stepper.steps = getSteps(activeIndex);

  stepper.addEventListener('stepClick', (event) => {
    stepper.steps = getSteps(event.detail.index);
  });
</script>
        `,
      },
    },
  },
  // prettier-ignore
  render: (args) => {
    const initialActiveIndex = 1;
    const interactiveSteps: IStepperItem[] = [
      { label: 'Scale' },
      { label: 'Belong' },
      { label: 'Grow' },
      { label: 'Innovate', content: '🚀' },
    ];

    const getState = (
      index: number,
      activeIndex: number
    ): IStepperItem['state'] => {
      if (index < activeIndex) return 'completed';
      if (index === activeIndex) return 'active';
      return 'pending';
    };

    const getInteractiveSteps = (activeIndex: number): IStepperItem[] =>
      interactiveSteps.map((step, index) => ({
        ...step,
        color: index <= activeIndex ? 'primary' : undefined,
        state: getState(index, activeIndex),
      }));

    const handleInteractiveStepClick = (
      event: CustomEvent<{ index: number }>,
    ) => {
      const stepper = event.target as HTMLElement & {
        steps: IStepperItem[];
      };
      stepper.steps = getInteractiveSteps(event.detail.index);
    };

    return html`
      <modus-wc-stepper
        id="interactive-stepper"
        orientation="horizontal"
        ?interactive="${args.interactive ?? false}"
        .steps="${getInteractiveSteps(initialActiveIndex)}"
        @stepClick=${handleInteractiveStepClick}
      ></modus-wc-stepper>
    `;
  },
};

export const StateAndColor: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div>
        <p>State only. Completed and active use primary. Pending uses gray.</p>
        <modus-wc-stepper
          .steps=${[
            { label: 'Scale', state: 'completed' },
            { label: 'Belong', state: 'active' },
            { label: 'Grow', state: 'pending' },
            { label: 'Innovate', state: 'pending' },
          ]}
        ></modus-wc-stepper>
      </div>
      <div>
        <p>Color only. Existing theme colors, including warning and success.</p>
        <modus-wc-stepper
          .steps=${[
            { label: 'Scale', color: 'primary' },
            { label: 'Belong', color: 'success' },
            { label: 'Grow', color: 'warning' },
            { label: 'Innovate', color: 'error' },
          ]}
        ></modus-wc-stepper>
      </div>
      <div>
        <p>
          Both set. Completed plus warning, and active plus success, so the two
          properties can disagree.
        </p>
        <modus-wc-stepper
          .steps=${[
            { label: 'Scale', state: 'completed', color: 'warning' },
            { label: 'Belong', state: 'active', color: 'success' },
            { label: 'Grow', state: 'pending', color: 'primary' },
          ]}
        ></modus-wc-stepper>
      </div>
    </div>
  `,
};

export const ShadowDomParent: Story = {
  render: (args) => {
    if (!customElements.get('stepper-shadow-host')) {
      const StepperShadowHost = createShadowHostClass<StepperArgs>({
        componentTag: 'modus-wc-stepper',
        propsMapper: (v: StepperArgs, el: HTMLElement) => {
          const stepperEl = el as unknown as {
            customClass: string;
            interactive: boolean;
            orientation: string;
            steps: IStepperItem[];
          };
          stepperEl.customClass = v['custom-class'] || '';
          stepperEl.interactive = v.interactive ?? false;
          stepperEl.orientation = v.orientation ?? 'horizontal';
          stepperEl.steps = v.steps ?? [];
        },
      });
      customElements.define('stepper-shadow-host', StepperShadowHost);
    }

    return html`<stepper-shadow-host
      .props=${{ ...args }}
    ></stepper-shadow-host>`;
  },
};
