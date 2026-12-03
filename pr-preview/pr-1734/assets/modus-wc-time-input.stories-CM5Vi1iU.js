import{w as G}from"./decorator-Cv9na35H.js";import{b as o}from"./lit-element-DgBvYnzn.js";import{o as a}from"./if-defined-BnVFTJ4o.js";import{c as J}from"./shadow-host-helper-DX0JvItv.js";import"./chunk-4XZ63LWV-C_wAuwg_.js";import"./v4-C6aID195.js";var f=Object.freeze,K=Object.defineProperty,Q=(e,h)=>f(K(e,"raw",{value:f(e.slice())})),v;const ae={title:"Components/Forms/Time Input",component:"modus-wc-time-input",args:{disabled:!1,label:"Label",size:"md"},argTypes:{"auto-complete":{control:{type:"select"},options:["on","off"]},feedback:{description:"Feedback prop for input components",table:{type:{detail:`
            Interface: IInputFeedbackProp
            Properties:
            - level ('error' | 'info' | 'success' | 'warning'): The feedback level
            - message (string, optional): The feedback message
          `}}},size:{control:{type:"select"},options:["sm","md","lg"]}},decorators:[G],parameters:{actions:{handles:["inputBlur","inputChange","inputFocus"]}}},s={render:e=>o`
    <modus-wc-time-input
      .ampm=${e.ampm}
      auto-complete=${a(e["auto-complete"])}
      bordered=${a(e.bordered)}
      custom-class=${a(e["custom-class"])}
      datalist-id=${a(e["datalist-id"])}
      ?disabled=${e.disabled}
      .feedback=${e.feedback}
      input-id=${a(e["input-id"])}
      input-tab-index=${a(e["input-tab-index"])}
      label=${a(e.label)}
      max=${a(e.max)}
      min=${a(e.min)}
      name=${a(e.name)}
      ?read-only=${e["read-only"]}
      ?required=${e.required}
      show-seconds=${a(e["show-seconds"])}
      size=${a(e.size)}
      step=${a(e.step)}
      .datalistOptions=${e["datalist-options"]}
      .value=${e.value}
    ></modus-wc-time-input>
  `},i={...s},r={...s,args:{ampm:!1,value:"17:30"}},l={...s,args:{ampm:!0,value:"17:30"}},d={...s,args:{"show-seconds":!0}},p={render:()=>o`
<modus-wc-time-input
  label="Example time input"
  datalist-id="datalist-id-1"
></modus-wc-time-input>
<datalist id="datalist-id-1">
  <option value="06:00"></option>
  <option value="12:00"></option>
  <option value="17:00"></option>
</datalist>
    `},m={render:()=>o(v||(v=Q([`
<script>
  document.addEventListener('DOMContentLoaded', () => {
    // Example of programmatically adding 'datalistOptions'
    const preferredTimes = ['09:30', '12:00', '17:30'];
    document.querySelector('#time-input-with-options').datalistOptions = preferredTimes;
  });
<\/script>
<modus-wc-time-input
  label="Example time input"
  id="time-input-with-options"
></modus-wc-time-input>
    `])))},R={level:"error",message:"Value is required."},u={...s,args:{feedback:R,required:!0},parameters:{docs:{source:{transform:e=>`${e}
<script>
  const timeInputElement = document.querySelector('modus-wc-time-input');
  timeInputElement.feedback = {
    level: 'error',
    message: 'Value is required.'
  };
<\/script>`}}}},c={render:e=>{if(!customElements.get("time-input-shadow-host")){const h=J({componentTag:"modus-wc-time-input",propsMapper:(t,j)=>{const n=j;n.autoComplete=t["auto-complete"]??"",n.bordered=t.bordered??!0,n.customClass=t["custom-class"]||"",n.datalistId=t["datalist-id"]??"",t["datalist-options"]&&(n.datalistOptions=t["datalist-options"]),n.disabled=!!t.disabled,n.inputId=t["input-id"]??"",n.inputTabIndex=t["input-tab-index"]??0,n.label=t.label??"",n.max=t.max??"",n.min=t.min??"",n.name=t.name??"",n.readOnly=!!t["read-only"],n.required=!!t.required,n.showSeconds=!!t["show-seconds"],n.size=t.size??"md",t.step!==void 0&&(n.step=t.step),n.value=t.value??""}});customElements.define("time-input-shadow-host",h)}return o`<time-input-shadow-host
      .props=${{...e}}
    ></time-input-shadow-host>`}},b={parameters:{docs:{description:{story:"\n#### Breaking Changes\n\n  - In 1.0 input state was maintained by the component. 2.0 components encourage users to follow a controlled\n  input model. See the Form Inputs [documentation](/docs/documentation-form-inputs--docs) for\n  additional info and examples.\n  - Size values have changed from verbose names (`medium`, `large`) to abbreviations (`sm`, `md`, `lg`).\n\n#### Prop Mapping\n\n| 1.0 Prop                | 2.0 Prop            | Notes                                   |\n|-------------------------|---------------------|-----------------------------------------|\n| allowed-chars-regex     | allowed-chars-regex | Applies when `ampm` is set             |\n| ampm                    | ampm                | `false` forces 24-hour display; `true` forces 12-hour display. Omit for browser locale. |\n| aria-label              | aria-label          |                                         |\n| auto-focus-input        | auto-focus-input    |                                         |\n| auto-format             | auto-format         | Applies when `ampm` is set             |\n| disable-validation      | disable-validation  | Applies when `ampm` is set             |\n| disabled                | disabled            |                                         |\n| error-text              | feedback.message    | Use `feedback` level                  |\n| helper-text             | feedback.message    | Use `feedback` level `info`          |\n| label                   | label               |                                         |\n| max                     | max                 |                                         |\n| min                     | min                 |                                         |\n| placeholder             | placeholder         | Applies when `ampm` is set             |\n| read-only               | read-only           |                                         |\n| required                | required            |                                         |\n| size                    | size                | `medium` → `md`, `large` → `lg` |\n| valid-text              | feedback.message    | Use `feedback` level                  |\n| value                   | value               |                                         |\n\n#### Event Mapping\n\n| 1.0 Event      | 2.0 Event   | Notes                                                |\n|----------------|-------------|------------------------------------------------------|\n| timeInputBlur  | inputBlur   |                                                      |\n| valueChange    | inputChange |                                                      |\n        "}},controls:{disable:!0},canvas:{disable:!0}},render:()=>o`<div></div>`};var g,w,I;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`{
  ...Template
}`,...(I=(w=i.parameters)==null?void 0:w.docs)==null?void 0:I.source}}};var E,y,x;r.parameters={...r.parameters,docs:{...(E=r.parameters)==null?void 0:E.docs,source:{originalSource:`{
  ...Template,
  args: {
    ampm: false,
    value: '17:30'
  }
}`,...(x=(y=r.parameters)==null?void 0:y.docs)==null?void 0:x.source}}};var k,S,T;l.parameters={...l.parameters,docs:{...(k=l.parameters)==null?void 0:k.docs,source:{originalSource:`{
  ...Template,
  args: {
    ampm: true,
    value: '17:30'
  }
}`,...(T=(S=l.parameters)==null?void 0:S.docs)==null?void 0:T.source}}};var $,q,O;d.parameters={...d.parameters,docs:{...($=d.parameters)==null?void 0:$.docs,source:{originalSource:`{
  ...Template,
  args: {
    'show-seconds': true
  }
}`,...(O=(q=d.parameters)==null?void 0:q.docs)==null?void 0:O.source}}};var C,z,B;p.parameters={...p.parameters,docs:{...(C=p.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => {
    // prettier-ignore
    return html\`
<modus-wc-time-input
  label="Example time input"
  datalist-id="datalist-id-1"
></modus-wc-time-input>
<datalist id="datalist-id-1">
  <option value="06:00"></option>
  <option value="12:00"></option>
  <option value="17:00"></option>
</datalist>
    \`;
  }
}`,...(B=(z=p.parameters)==null?void 0:z.docs)==null?void 0:B.source}}};var D,P,W;m.parameters={...m.parameters,docs:{...(D=m.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: () => {
    // prettier-ignore
    return html\`
<script>
  document.addEventListener('DOMContentLoaded', () => {
    // Example of programmatically adding 'datalistOptions'
    const preferredTimes = ['09:30', '12:00', '17:30'];
    document.querySelector('#time-input-with-options').datalistOptions = preferredTimes;
  });
<\/script>
<modus-wc-time-input
  label="Example time input"
  id="time-input-with-options"
></modus-wc-time-input>
    \`;
  }
}`,...(W=(P=m.parameters)==null?void 0:P.docs)==null?void 0:W.source}}};var A,F,M;u.parameters={...u.parameters,docs:{...(A=u.parameters)==null?void 0:A.docs,source:{originalSource:`{
  ...Template,
  args: {
    feedback: errorFeedback,
    required: true
  },
  parameters: {
    docs: {
      source: {
        transform: src => \`\${src}
<script>
  const timeInputElement = document.querySelector('modus-wc-time-input');
  timeInputElement.feedback = {
    level: 'error',
    message: 'Value is required.'
  };
<\/script>\`
      }
    }
  }
}`,...(M=(F=u.parameters)==null?void 0:F.docs)==null?void 0:M.source}}};var H,_,L;c.parameters={...c.parameters,docs:{...(H=c.parameters)==null?void 0:H.docs,source:{originalSource:`{
  render: args => {
    // Create a unique shadow host for time-input component
    if (!customElements.get('time-input-shadow-host')) {
      const TimeInputShadowHost = createShadowHostClass<TimeInputArgs>({
        componentTag: 'modus-wc-time-input',
        propsMapper: (v: TimeInputArgs, el: HTMLElement) => {
          const timeInputEl = el as unknown as {
            autoComplete: string;
            bordered: boolean;
            customClass: string;
            datalistId: string;
            datalistOptions: string[];
            disabled: boolean;
            feedback: IInputFeedbackProp;
            inputId: string;
            inputTabIndex: number;
            label: string;
            max: string;
            min: string;
            name: string;
            readOnly: boolean;
            required: boolean;
            showSeconds: boolean;
            size: string;
            step: number;
            value: string;
          };
          timeInputEl.autoComplete = v['auto-complete'] ?? '';
          timeInputEl.bordered = v['bordered'] ?? true;
          timeInputEl.customClass = v['custom-class'] || '';
          timeInputEl.datalistId = v['datalist-id'] ?? '';
          if (v['datalist-options']) {
            timeInputEl.datalistOptions = v['datalist-options']; // Conditional assignment only if provided
          }
          timeInputEl.disabled = Boolean(v.disabled);
          timeInputEl.inputId = v['input-id'] ?? '';
          timeInputEl.inputTabIndex = v['input-tab-index'] ?? 0;
          timeInputEl.label = v.label ?? '';
          timeInputEl.max = v.max ?? '';
          timeInputEl.min = v.min ?? '';
          timeInputEl.name = v.name ?? '';
          timeInputEl.readOnly = Boolean(v['read-only']);
          timeInputEl.required = Boolean(v.required);
          timeInputEl.showSeconds = Boolean(v['show-seconds']);
          timeInputEl.size = v.size ?? 'md';
          // Only set step if explicitly provided, otherwise let component calculate from showSeconds
          if (v.step !== undefined) {
            timeInputEl.step = v.step;
          }
          timeInputEl.value = v.value ?? '';
        }
      });
      customElements.define('time-input-shadow-host', TimeInputShadowHost);
    }
    return html\`<time-input-shadow-host
      .props=\${{
      ...args
    }}
    ></time-input-shadow-host>\`;
  }
}`,...(L=(_=c.parameters)==null?void 0:_.docs)==null?void 0:L.source}}};var U,N,V;b.parameters={...b.parameters,docs:{...(U=b.parameters)==null?void 0:U.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: \`
#### Breaking Changes

  - In 1.0 input state was maintained by the component. 2.0 components encourage users to follow a controlled
  input model. See the Form Inputs [documentation](/docs/documentation-form-inputs--docs) for
  additional info and examples.
  - Size values have changed from verbose names (\\\`medium\\\`, \\\`large\\\`) to abbreviations (\\\`sm\\\`, \\\`md\\\`, \\\`lg\\\`).

#### Prop Mapping

| 1.0 Prop                | 2.0 Prop            | Notes                                   |
|-------------------------|---------------------|-----------------------------------------|
| allowed-chars-regex     | allowed-chars-regex | Applies when \\\`ampm\\\` is set             |
| ampm                    | ampm                | \\\`false\\\` forces 24-hour display; \\\`true\\\` forces 12-hour display. Omit for browser locale. |
| aria-label              | aria-label          |                                         |
| auto-focus-input        | auto-focus-input    |                                         |
| auto-format             | auto-format         | Applies when \\\`ampm\\\` is set             |
| disable-validation      | disable-validation  | Applies when \\\`ampm\\\` is set             |
| disabled                | disabled            |                                         |
| error-text              | feedback.message    | Use \\\`feedback\\\` level                  |
| helper-text             | feedback.message    | Use \\\`feedback\\\` level \\\`info\\\`          |
| label                   | label               |                                         |
| max                     | max                 |                                         |
| min                     | min                 |                                         |
| placeholder             | placeholder         | Applies when \\\`ampm\\\` is set             |
| read-only               | read-only           |                                         |
| required                | required            |                                         |
| size                    | size                | \\\`medium\\\` → \\\`md\\\`, \\\`large\\\` → \\\`lg\\\` |
| valid-text              | feedback.message    | Use \\\`feedback\\\` level                  |
| value                   | value               |                                         |

#### Event Mapping

| 1.0 Event      | 2.0 Event   | Notes                                                |
|----------------|-------------|------------------------------------------------------|
| timeInputBlur  | inputBlur   |                                                      |
| valueChange    | inputChange |                                                      |
        \`
      }
    },
    // To hide the actual story rendering and only show docs:
    controls: {
      disable: true
    },
    canvas: {
      disable: true
    }
  },
  // Simple render function or leave it empty
  render: () => html\`<div></div>\`
}`,...(V=(N=b.parameters)==null?void 0:N.docs)==null?void 0:V.source}}};const oe=["Default","With24HourDisplay","With12HourDisplay","WithSeconds","WithDatalist","WithDatalistOptions","WithErrorFeedback","ShadowDomParent","Migration"];export{i as Default,b as Migration,c as ShadowDomParent,l as With12HourDisplay,r as With24HourDisplay,p as WithDatalist,m as WithDatalistOptions,u as WithErrorFeedback,d as WithSeconds,oe as __namedExportsOrder,ae as default};
