import{w as z}from"./decorator-Cv9na35H.js";import{b as d}from"./lit-element-DgBvYnzn.js";import{o as m}from"./if-defined-BnVFTJ4o.js";import{c as A}from"./shadow-host-helper-DX0JvItv.js";import"./chunk-4XZ63LWV-C_wAuwg_.js";import"./v4-C6aID195.js";var u=Object.freeze,_=Object.defineProperty,G=(e,c)=>u(_(e,"raw",{value:u(e.slice())})),v;const O={title:"Components/Stepper",component:"modus-wc-stepper",args:{interactive:!1,steps:[{label:"Scale",state:"completed"},{label:"Belong",state:"active"},{label:"Grow",state:"pending"},{label:"Innovate",content:"🚀"}]},decorators:[z],argTypes:{"custom-class":{control:"text"},interactive:{control:"boolean"},orientation:{control:{type:"select"},options:["horizontal","vertical"]},steps:{description:"Array of step objects defining the steps to display",table:{type:{detail:`
            Interface: IStepperItem
            Properties:
            - color ('primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error' | 'neutral', optional): Color theme when state is not set. Not part of the default state styling.
            - connector (boolean, optional): Draws the line after this step. Defaults to true.
            - state ('completed' | 'active' | 'pending', optional): Step progress. When set, controls the indicator and the connector. Included in the accessible name.
            - content (string, optional): Custom content to display in the step indicator
            - customClass (string, optional): Custom CSS class to apply to the step
            - label (string, optional): Text label for the step
            - subLabel (string, optional): Secondary text rendered beneath the step label
          `}}}},parameters:{actions:{handles:["stepClick"]},layout:"padded"}},T={render:e=>d(v||(v=G([`
<modus-wc-stepper
  custom-class="`,`"
  orientation="`,`"
  ?interactive="`,`"
  .steps="`,`"
>
</modus-wc-stepper>
<script>
// Adding this block to show how to set stepper steps via JS.    
// const steps = [
//   { label: 'Scale', state: 'completed' },
//   { label: 'Belong', state: 'active' },
//   { label: 'Grow', state: 'pending' },
//   { label: 'Innovate', content: '🚀' }
//   ];      
// const stepper = document.querySelector('modus-wc-stepper');  
// stepper.steps = steps;
<\/script>

  `])),m(e["custom-class"]),m(e.orientation),e.interactive??!1,e.steps)},r={...T},o={...T,args:{steps:[{label:"Scale",subLabel:"Team details",state:"completed"},{label:"Belong",subLabel:"Invite team members",state:"active"},{label:"Grow",subLabel:"Review progress",state:"pending"},{label:"Innovate",subLabel:"Share results",content:"🚀"}]}},p={args:{interactive:!0},parameters:{docs:{source:{code:`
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
      state: getState(index, selectedIndex),
    }));

  const stepper = document.getElementById('interactive-stepper');
  stepper.steps = getSteps(activeIndex);

  stepper.addEventListener('stepClick', (event) => {
    stepper.steps = getSteps(event.detail.index);
  });
<\/script>
        `}}},render:e=>{const n=[{label:"Scale"},{label:"Belong"},{label:"Grow"},{label:"Innovate",content:"🚀"}],l=(s,a)=>s<a?"completed":s===a?"active":"pending",t=s=>n.map((a,k)=>({...a,state:l(k,s)})),B=s=>{const a=s.target;a.steps=t(s.detail.index)};return d`
      <modus-wc-stepper
        id="interactive-stepper"
        orientation="horizontal"
        ?interactive="${e.interactive??!1}"
        .steps="${t(1)}"
        @stepClick=${B}
      ></modus-wc-stepper>
    `}},i={render:e=>{if(!customElements.get("stepper-shadow-host")){const c=A({componentTag:"modus-wc-stepper",propsMapper:(n,l)=>{const t=l;t.customClass=n["custom-class"]||"",t.interactive=n.interactive??!1,t.orientation=n.orientation??"horizontal",t.steps=n.steps??[]}});customElements.define("stepper-shadow-host",c)}return d`<stepper-shadow-host
      .props=${{...e}}
    ></stepper-shadow-host>`}};var b,g,S;r.parameters={...r.parameters,docs:{...(b=r.parameters)==null?void 0:b.docs,source:{originalSource:`{
  ...Template
}`,...(S=(g=r.parameters)==null?void 0:g.docs)==null?void 0:S.source}}};var h,I,w;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  ...Template,
  args: {
    steps: [{
      label: 'Scale',
      subLabel: 'Team details',
      state: 'completed'
    }, {
      label: 'Belong',
      subLabel: 'Invite team members',
      state: 'active'
    }, {
      label: 'Grow',
      subLabel: 'Review progress',
      state: 'pending'
    }, {
      label: 'Innovate',
      subLabel: 'Share results',
      content: '🚀'
    }]
  }
}`,...(w=(I=o.parameters)==null?void 0:I.docs)==null?void 0:w.source}}};var x,f,C;p.parameters={...p.parameters,docs:{...(x=p.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    interactive: true
  },
  parameters: {
    docs: {
      source: {
        code: \`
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
      state: getState(index, selectedIndex),
    }));

  const stepper = document.getElementById('interactive-stepper');
  stepper.steps = getSteps(activeIndex);

  stepper.addEventListener('stepClick', (event) => {
    stepper.steps = getSteps(event.detail.index);
  });
<\/script>
        \`
      }
    }
  },
  // prettier-ignore
  render: args => {
    const initialActiveIndex = 1;
    const interactiveSteps: IStepperItem[] = [{
      label: 'Scale'
    }, {
      label: 'Belong'
    }, {
      label: 'Grow'
    }, {
      label: 'Innovate',
      content: '🚀'
    }];
    const getState = (index: number, activeIndex: number): IStepperItem['state'] => {
      if (index < activeIndex) return 'completed';
      if (index === activeIndex) return 'active';
      return 'pending';
    };
    const getInteractiveSteps = (activeIndex: number): IStepperItem[] => interactiveSteps.map((step, index) => ({
      ...step,
      state: getState(index, activeIndex)
    }));
    const handleInteractiveStepClick = (event: CustomEvent<{
      index: number;
    }>) => {
      const stepper = event.target as HTMLElement & {
        steps: IStepperItem[];
      };
      stepper.steps = getInteractiveSteps(event.detail.index);
    };
    return html\`
      <modus-wc-stepper
        id="interactive-stepper"
        orientation="horizontal"
        ?interactive="\${args.interactive ?? false}"
        .steps="\${getInteractiveSteps(initialActiveIndex)}"
        @stepClick=\${handleInteractiveStepClick}
      ></modus-wc-stepper>
    \`;
  }
}`,...(C=(f=p.parameters)==null?void 0:f.docs)==null?void 0:C.source}}};var E,y,L;i.parameters={...i.parameters,docs:{...(E=i.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: args => {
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
        }
      });
      customElements.define('stepper-shadow-host', StepperShadowHost);
    }
    return html\`<stepper-shadow-host
      .props=\${{
      ...args
    }}
    ></stepper-shadow-host>\`;
  }
}`,...(L=(y=i.parameters)==null?void 0:y.docs)==null?void 0:L.source}}};const W=["Default","WithSubLabels","Interactive","ShadowDomParent"];export{r as Default,p as Interactive,i as ShadowDomParent,o as WithSubLabels,W as __namedExportsOrder,O as default};
