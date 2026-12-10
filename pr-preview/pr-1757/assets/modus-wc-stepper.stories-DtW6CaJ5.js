import{w as k}from"./decorator-Cv9na35H.js";import{b as d}from"./lit-element-DgBvYnzn.js";import{o as v}from"./if-defined-BnVFTJ4o.js";import{c as z}from"./shadow-host-helper-DX0JvItv.js";import"./chunk-4XZ63LWV-C_wAuwg_.js";import"./v4-C6aID195.js";var u=Object.freeze,A=Object.defineProperty,_=(e,l)=>u(A(e,"raw",{value:u(e.slice())})),b;const j={title:"Components/Stepper",component:"modus-wc-stepper",args:{interactive:!1,steps:[{label:"Scale",state:"completed"},{label:"Belong",state:"active"},{label:"Grow",state:"pending"},{label:"Innovate",content:"🚀",connector:!1}]},decorators:[k],argTypes:{"custom-class":{control:"text"},interactive:{control:"boolean"},orientation:{control:{type:"select"},options:["horizontal","vertical"]},steps:{description:"Array of step objects defining the steps to display",table:{type:{detail:`
            Interface: IStepperItem
            Properties:
            - connector (boolean, optional): Draws the line after this step. Defaults to true.
            - state ('completed' | 'active' | 'pending', optional): Step progress. Defaults to pending.
            - content (string, optional): Custom content to display in the step indicator
            - customClass (string, optional): Custom CSS class to apply to the step
            - label (string, optional): Text label for the step
            - subLabel (string, optional): Secondary text rendered beneath the step label
          `}}}},parameters:{actions:{handles:["stepClick"]},layout:"padded"}},B={render:e=>d(b||(b=_([`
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

  `])),v(e["custom-class"]),v(e.orientation),e.interactive??!1,e.steps)},o={...B},p={...B,args:{steps:[{label:"Scale",subLabel:"Team details",state:"completed"},{label:"Belong",subLabel:"Invite team members",state:"active"},{label:"Grow",subLabel:"Review progress",state:"pending"},{label:"Innovate",subLabel:"Share results",content:"🚀"}]}},i={args:{interactive:!0},parameters:{docs:{source:{code:`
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

  const getSteps = (selectedIndex) =>
    steps.map((step, index) =>
      index < selectedIndex
        ? { ...step, state: 'completed' }
        : index === selectedIndex
          ? { ...step, state: 'active' }
          : { ...step, state: 'pending' }
    );

  const stepper = document.getElementById('interactive-stepper');
  stepper.steps = getSteps(activeIndex);

  stepper.addEventListener('stepClick', (event) => {
    stepper.steps = getSteps(event.detail.index);
  });
<\/script>
        `}}},render:e=>{const t=[{label:"Scale"},{label:"Belong"},{label:"Grow"},{label:"Innovate",content:"🚀"}],r=n=>t.map((a,m)=>m<n?{...a,state:"completed"}:m===n?{...a,state:"active"}:{...a,state:"pending"}),s=n=>{const a=n.target;a.steps=r(n.detail.index)};return d`
      <modus-wc-stepper
        id="interactive-stepper"
        orientation="horizontal"
        ?interactive="${e.interactive??!1}"
        .steps="${r(1)}"
        @stepClick=${s}
      ></modus-wc-stepper>
    `}},c={render:e=>{if(!customElements.get("stepper-shadow-host")){const l=z({componentTag:"modus-wc-stepper",propsMapper:(t,r)=>{const s=r;s.customClass=t["custom-class"]||"",s.interactive=t.interactive??!1,s.orientation=t.orientation??"horizontal",s.steps=t.steps??[]}});customElements.define("stepper-shadow-host",l)}return d`<stepper-shadow-host
      .props=${{...e}}
    ></stepper-shadow-host>`}};var g,S,h;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  ...Template
}`,...(h=(S=o.parameters)==null?void 0:S.docs)==null?void 0:h.source}}};var I,w,x;p.parameters={...p.parameters,docs:{...(I=p.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
}`,...(x=(w=p.parameters)==null?void 0:w.docs)==null?void 0:x.source}}};var f,C,E;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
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

  const getSteps = (selectedIndex) =>
    steps.map((step, index) =>
      index < selectedIndex
        ? { ...step, state: 'completed' }
        : index === selectedIndex
          ? { ...step, state: 'active' }
          : { ...step, state: 'pending' }
    );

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
    const getInteractiveSteps = (activeIndex: number): IStepperItem[] => interactiveSteps.map((step, index) => index < activeIndex ? {
      ...step,
      state: 'completed'
    } : index === activeIndex ? {
      ...step,
      state: 'active'
    } : {
      ...step,
      state: 'pending'
    });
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
}`,...(E=(C=i.parameters)==null?void 0:C.docs)==null?void 0:E.source}}};var L,y,T;c.parameters={...c.parameters,docs:{...(L=c.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
}`,...(T=(y=c.parameters)==null?void 0:y.docs)==null?void 0:T.source}}};const O=["Default","WithSubLabels","Interactive","ShadowDomParent"];export{o as Default,i as Interactive,c as ShadowDomParent,p as WithSubLabels,O as __namedExportsOrder,j as default};
