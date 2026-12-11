import{w as z}from"./decorator-Cv9na35H.js";import{b as u}from"./lit-element-DgBvYnzn.js";import{o as a}from"./if-defined-BnVFTJ4o.js";import{c as R}from"./shadow-host-helper-DX0JvItv.js";import"./chunk-4XZ63LWV-C_wAuwg_.js";import"./v4-C6aID195.js";const P=`
<modus-wc-date
  type="range"
  aria-label="Date range input"
  label="Select Date"
  value="2026-06-10"
  end-value="2026-07-08"
  bordered
  size="md"
  week-start-day="sunday"
></modus-wc-date>
`,J={title:"Components/Forms/Date",component:"modus-wc-date",args:{bordered:!0,"custom-class":"",disabled:!1,label:"Label","read-only":!1,required:!1,"show-week-numbers":!1,size:"md",value:"","week-start-day":"sunday"},argTypes:{"disabled-days":{control:{type:"object"}},"is-date-enabled":{control:!1},feedback:{table:{type:{detail:`
            Interface: IInputFeedbackProp
            Properties:
            - level ('error' | 'info' | 'success' | 'warning'): The feedback level
            - message (string, optional): The feedback message
          `}}},size:{control:{type:"select"},options:["sm","md","lg"]},type:{control:{type:"select"},options:["single","range"]},format:{control:{type:"select"},options:[void 0,"yyyy-mm-dd","dd-mm-yyyy","mm-dd-yyyy","yyyy/mm/dd","dd/mm/yyyy","mm/dd/yyyy","MMM DD, YYYY"]},"week-start-day":{control:{type:"select"},options:["sunday","monday","tuesday","wednesday","thursday","friday","saturday"]}},decorators:[z],parameters:{actions:{handles:["inputBlur","inputChange","inputFocus","calendarMonthChange","calendarYearChange","endCalendarMonthChange","endCalendarYearChange","rangeChange"]}}},p={render:e=>u`
      <style>
        div[id^='story--components-forms-date--default'] {
          min-height: 400px;
          width: 300px;
        }
      </style>
      <modus-wc-date
        ?bordered=${e.bordered}
        custom-class=${a(e["custom-class"])}
        ?disabled=${e.disabled}
        .disabledDays=${e["disabled-days"]}
        end-value=${a(e["end-value"])}
        .feedback=${e.feedback}
        format=${a(e.format)}
        .hideOverflowDates=${e["hide-overflow-dates"]}
        input-id=${a(e["input-id"])}
        input-tab-index=${a(e["input-tab-index"])}
        .isDateEnabled=${e["is-date-enabled"]}
        label=${a(e.label)}
        max=${a(e.max)}
        min=${a(e.min)}
        name=${a(e.name)}
        ?read-only=${e["read-only"]}
        ?required=${e.required}
        ?show-week-numbers=${e["show-week-numbers"]}
        size=${a(e.size)}
        type=${a(e.type)}
        .value=${e.value}
        week-start-day=${a(e["week-start-day"])}
      ></modus-wc-date>
    `},r={...p},o={...p,args:{label:"Date",value:"2026-10-19","disabled-days":["2026-10-20","2026-10-21"]},parameters:{docs:{description:{story:"Set `disabledDays` as a JavaScript property with ISO dates (`YYYY-MM-DD`). For computed availability, set `isDateEnabled` to a function. Both apply to calendar selection and typed dates."}}}},s={...p,args:{label:"Weekday appointment",value:"2026-10-19","is-date-enabled":e=>{const d=new Date(e).getDay();return d!==0&&d!==6}},parameters:{docs:{description:{story:"Use `isDateEnabled` to compute availability. This callback disables Saturdays and Sundays. Use `getDay()` to check the local calendar day."},source:{code:`<modus-wc-date label="Weekday appointment" value="2026-10-19"></modus-wc-date>
<script>
  document.querySelector('modus-wc-date').isDateEnabled = (isoDate) => {
    const weekday = new Date(isoDate).getDay();
    return weekday !== 0 && weekday !== 6;
  };
<\/script>`}}}},F={level:"error",message:"Value is required."},i={...p,args:{feedback:F,required:!0},parameters:{docs:{source:{transform:e=>`${e}
<script>
  const dateInputElement = document.querySelector('modus-wc-date');
  dateInputElement.feedback = {
    level: 'error',
    message: 'Value is required.'
  };
<\/script>`}}}},l={parameters:{layout:"fullscreen",docs:{source:{code:P},description:{story:"\nRange mode uses `value` as the **start date** and `end-value` as the **end date**. Both must match the `format` prop pattern (or the locale-derived format when unset) or ISO 8601 (`YYYY-MM-DD`).\n\n**Hover preview (anchor model):** After both dates are selected, the anchor defaults to the end date. Dashed hover preview only extends in the clickable direction — forward past the end requires clicking the start date to swap the anchor to `start`. Hovering inside the confirmed range shows no preview.\n\n**IDs and names:** `input-id` and `name` apply to the start input only. In range mode the end input uses `{input-id}-end` and `{name}-end` (or `{generated-id}-end` when `input-id` is omitted). There are no separate props for the end input id or name.\n\n**Events in range mode:** `inputChange`, `inputFocus`, and `inputBlur` include `detail.field` (`'start'` or `'end'`). End calendar navigation emits `endCalendarMonthChange` / `endCalendarYearChange`. Completing a range emits `rangeChange` with `{ startDate, endDate }`.\n        "}}},argTypes:{type:{control:!1,table:{disable:!0}}},render:e=>u`
      <div class="modus-wc-date-range-story-layout">
        <style>
          .modus-wc-date-range-story-layout {
            align-items: flex-start;
            display: flex;
            justify-content: center;
            min-height: 450px;
            padding-top: var(--modus-wc-spacing-xl, 2rem);
            width: 100%;
          }

          .modus-wc-date-range-story {
            width: 780px;
          }

          .modus-wc-date-range-story modus-wc-date {
            display: block;
            width: 100%;
          }
        </style>
        <div class="modus-wc-date-range-story">
          <modus-wc-date
            aria-label="Date range input"
            ?bordered=${e.bordered}
            custom-class=${a(e["custom-class"])}
            ?disabled=${e.disabled}
            .disabledDays=${e["disabled-days"]}
            end-value=${a(e["end-value"])}
            .feedback=${e.feedback}
            format=${a(e.format)}
            .hideOverflowDates=${e["hide-overflow-dates"]}
            input-id=${a(e["input-id"])}
            input-tab-index=${a(e["input-tab-index"])}
            .isDateEnabled=${e["is-date-enabled"]}
            label=${a(e.label)}
            max=${a(e.max)}
            min=${a(e.min)}
            name=${a(e.name)}
            ?read-only=${e["read-only"]}
            ?required=${e.required}
            ?show-week-numbers=${e["show-week-numbers"]}
            size=${a(e.size)}
            type="range"
            .value=${e.value}
            week-start-day=${a(e["week-start-day"])}
          ></modus-wc-date>
        </div>
      </div>
    `,args:{label:"Select Date",value:"2026-06-10","end-value":"2026-07-08"}},m={render:e=>{if(!customElements.get("date-shadow-host")){const d=R({componentTag:"modus-wc-date",propsMapper:(n,B)=>{const t=B;t.bordered=!!n.bordered,t.customClass=n["custom-class"]||"",t.disabled=!!n.disabled,t.disabledDays=n["disabled-days"],t.format=n.format,n["hide-overflow-dates"]!==void 0&&(t.hideOverflowDates=n["hide-overflow-dates"]),t.inputId=n["input-id"]??"",t.inputTabIndex=n["input-tab-index"]??0,t.isDateEnabled=n["is-date-enabled"],t.label=n.label??"",t.max=n.max??"",t.min=n.min??"",t.name=n.name??"",t.readOnly=!!n["read-only"],t.required=!!n.required,t.showWeekNumbers=!!n["show-week-numbers"],t.size=n.size??"",t.value=n.value??"",t.weekStartDay=n["week-start-day"]??""}});customElements.define("date-shadow-host",d)}return u`<date-shadow-host .props=${{...e}}></date-shadow-host>`}},c={parameters:{docs:{description:{story:"\n#### Breaking Changes\n\n  - In 1.0 input state was maintained by the component. 2.0 components encourage users to follow a controlled\n  input model. See the Form Inputs [documentation]([Angular](?path=/docs/documentation-form-inputs--docs) for\n  additional info and examples.\n  - Size values have changed from verbose names (`medium`, `large`) to abbreviations (`sm`, `md`, `lg`).\n  - The `value` and `end-value` props accept the `format` pattern (or locale-derived format when unset) or ISO 8601 (`YYYY-MM-DD`). User interactions and `inputChange` / `rangeChange` events still emit ISO 8601.\n  Previously, `value` matched only the display format (e.g. `dd-mm-yyyy`) and did not accept ISO.\n  - The `format` prop is now automatically derived from the user's locale when not explicitly set.\n  Previously, it defaulted to `dd-mm-yyyy`. The accepted values remain the same fixed union\n  (`'yyyy-mm-dd'`, `'dd-mm-yyyy'`, `'mm-dd-yyyy'`, `'yyyy/mm/dd'`, `'dd/mm/yyyy'`, `'mm/dd/yyyy'`, `'MMM DD, YYYY'`).\n\n#### Prop Mapping\n\n| 1.0 Prop           | 2.0 Prop         | Notes                                   |\n|--------------------|------------------|-----------------------------------------|\n| allow-chars-regex  |                  | Not carried over                        |\n| alt-formats        |                  | Not carried over                        |\n| aria-label         | aria-label       |                                         |\n| auto-focus-input   |                  | Not carried over                        |\n| disabled           | disabled         |                                         |\n| disable-validation |                  | Not carried over                        |\n| error-text         | feedback.message | Use `feedback` level                  |\n| filler-date        |                  | Not carried over                        |\n| format             | format           | Auto-derived from locale when not set; union type unchanged |\n| helper-text        |                  | Not carried over                        |\n| label              | label            |                                         |\n| max                | max              |                                         |\n| min                | min              |                                         |\n| placeholder        |                  | Not carried over                        |\n| read-only          | read-only        |                                         |\n| required           | required         |                                         |\n| show-calendar-icon |                  | Not carried over                        |\n| size               | size             | `medium` → `md`, `large` → `lg` |\n| type               |                  | Not carried over                        |\n| valid-text         | feedback.message | Use `feedback` level                  |\n| value              | value            | Accepts `format` pattern or ISO 8601; start date in range mode |\n|                    | end-value        | Accepts `format` pattern or ISO 8601; end date in range mode |\n|                    | input-id (end)   | Range mode only: `{input-id}-end`; no separate prop |\n|                    | name (end)       | Range mode only: `{name}-end`; no separate prop |\n|                    | type             | `'single'` (default) or `'range'` |\n|                    | hide-overflow-dates | Defaults to `true` in range mode |\n\n#### Event Mapping\n\n| 1.0 Event           | 2.0 Event   | Notes            |\n|---------------------|-------------|------------------|\n| calendarIconClicked |             | Not carried over |\n| dateInputBlur       | inputBlur   | Range mode: `detail.field` is `'start'` or `'end'` |\n| valueChange         | inputChange | Range mode: `detail.field` is `'start'` or `'end'` |\n| valueError          |             | Not carried over |\n|                     | rangeChange | Range mode only: `{ startDate, endDate }` |\n|                     | endCalendarMonthChange | Range mode: end calendar month nav |\n|                     | endCalendarYearChange  | Range mode: end calendar year nav |\n        "}},controls:{disable:!0},canvas:{disable:!0}},render:()=>u`<div></div>`};var y,h,b;r.parameters={...r.parameters,docs:{...(y=r.parameters)==null?void 0:y.docs,source:{originalSource:`{
  ...Template
}`,...(b=(h=r.parameters)==null?void 0:h.docs)==null?void 0:b.source}}};var v,g,f;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`{
  ...Template,
  args: {
    label: 'Date',
    value: '2026-10-19',
    'disabled-days': ['2026-10-20', '2026-10-21']
  },
  parameters: {
    docs: {
      description: {
        story: 'Set \`disabledDays\` as a JavaScript property with ISO dates (\`YYYY-MM-DD\`). For computed availability, set \`isDateEnabled\` to a function. Both apply to calendar selection and typed dates.'
      }
    }
  }
}`,...(f=(g=o.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};var w,D,k;s.parameters={...s.parameters,docs:{...(w=s.parameters)==null?void 0:w.docs,source:{originalSource:`{
  ...Template,
  args: {
    label: 'Weekday appointment',
    value: '2026-10-19',
    'is-date-enabled': isoDate => {
      const weekday = new Date(isoDate).getDay();
      return weekday !== 0 && weekday !== 6;
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'Use \`isDateEnabled\` to compute availability. This callback disables Saturdays and Sundays. Use \`getDay()\` to check the local calendar day.'
      },
      source: {
        code: \`<modus-wc-date label="Weekday appointment" value="2026-10-19"></modus-wc-date>
<script>
  document.querySelector('modus-wc-date').isDateEnabled = (isoDate) => {
    const weekday = new Date(isoDate).getDay();
    return weekday !== 0 && weekday !== 6;
  };
<\/script>\`
      }
    }
  }
}`,...(k=(D=s.parameters)==null?void 0:D.docs)==null?void 0:k.source}}};var $,E,x;i.parameters={...i.parameters,docs:{...($=i.parameters)==null?void 0:$.docs,source:{originalSource:`{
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
  const dateInputElement = document.querySelector('modus-wc-date');
  dateInputElement.feedback = {
    level: 'error',
    message: 'Value is required.'
  };
<\/script>\`
      }
    }
  }
}`,...(x=(E=i.parameters)==null?void 0:E.docs)==null?void 0:x.source}}};var C,S,Y;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
  parameters: {
    layout: 'fullscreen',
    docs: {
      source: {
        code: dateRangeSourceCode
      },
      description: {
        story: \`
Range mode uses \\\`value\\\` as the **start date** and \\\`end-value\\\` as the **end date**. Both must match the \\\`format\\\` prop pattern (or the locale-derived format when unset) or ISO 8601 (\\\`YYYY-MM-DD\\\`).

**Hover preview (anchor model):** After both dates are selected, the anchor defaults to the end date. Dashed hover preview only extends in the clickable direction — forward past the end requires clicking the start date to swap the anchor to \\\`start\\\`. Hovering inside the confirmed range shows no preview.

**IDs and names:** \\\`input-id\\\` and \\\`name\\\` apply to the start input only. In range mode the end input uses \\\`{input-id}-end\\\` and \\\`{name}-end\\\` (or \\\`{generated-id}-end\\\` when \\\`input-id\\\` is omitted). There are no separate props for the end input id or name.

**Events in range mode:** \\\`inputChange\\\`, \\\`inputFocus\\\`, and \\\`inputBlur\\\` include \\\`detail.field\\\` (\\\`'start'\\\` or \\\`'end'\\\`). End calendar navigation emits \\\`endCalendarMonthChange\\\` / \\\`endCalendarYearChange\\\`. Completing a range emits \\\`rangeChange\\\` with \\\`{ startDate, endDate }\\\`.
        \`
      }
    }
  },
  argTypes: {
    type: {
      control: false,
      table: {
        disable: true
      }
    }
  },
  render: args => {
    return html\`
      <div class="modus-wc-date-range-story-layout">
        <style>
          .modus-wc-date-range-story-layout {
            align-items: flex-start;
            display: flex;
            justify-content: center;
            min-height: 450px;
            padding-top: var(--modus-wc-spacing-xl, 2rem);
            width: 100%;
          }

          .modus-wc-date-range-story {
            width: 780px;
          }

          .modus-wc-date-range-story modus-wc-date {
            display: block;
            width: 100%;
          }
        </style>
        <div class="modus-wc-date-range-story">
          <modus-wc-date
            aria-label="Date range input"
            ?bordered=\${args.bordered}
            custom-class=\${ifDefined(args['custom-class'])}
            ?disabled=\${args.disabled}
            .disabledDays=\${args['disabled-days']}
            end-value=\${ifDefined(args['end-value'])}
            .feedback=\${args.feedback}
            format=\${ifDefined(args.format)}
            .hideOverflowDates=\${args['hide-overflow-dates']}
            input-id=\${ifDefined(args['input-id'])}
            input-tab-index=\${ifDefined(args['input-tab-index'])}
            .isDateEnabled=\${args['is-date-enabled']}
            label=\${ifDefined(args.label)}
            max=\${ifDefined(args.max)}
            min=\${ifDefined(args.min)}
            name=\${ifDefined(args.name)}
            ?read-only=\${args['read-only']}
            ?required=\${args.required}
            ?show-week-numbers=\${args['show-week-numbers']}
            size=\${ifDefined(args.size)}
            type="range"
            .value=\${args.value}
            week-start-day=\${ifDefined(args['week-start-day'])}
          ></modus-wc-date>
        </div>
      </div>
    \`;
  },
  args: {
    label: 'Select Date',
    value: '2026-06-10',
    'end-value': '2026-07-08'
  }
}`,...(Y=(S=l.parameters)==null?void 0:S.docs)==null?void 0:Y.source}}};var I,M,N;m.parameters={...m.parameters,docs:{...(I=m.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: args => {
    // Create a unique shadow host for date component
    if (!customElements.get('date-shadow-host')) {
      const DateShadowHost = createShadowHostClass<DateArgs>({
        componentTag: 'modus-wc-date',
        propsMapper: (v: DateArgs, el: HTMLElement) => {
          const dateEl = el as unknown as {
            bordered: boolean;
            customClass: string;
            disabled: boolean;
            disabledDays?: readonly string[];
            feedback: IInputFeedbackProp;
            format?: 'yyyy-mm-dd' | 'dd-mm-yyyy' | 'mm-dd-yyyy' | 'yyyy/mm/dd' | 'dd/mm/yyyy' | 'mm/dd/yyyy' | 'MMM DD, YYYY';
            hideOverflowDates: boolean;
            inputId: string;
            inputTabIndex: number;
            isDateEnabled?: ModusWcDate['isDateEnabled'];
            label: string;
            max: string;
            min: string;
            name: string;
            readOnly: boolean;
            required: boolean;
            showWeekNumbers: boolean;
            size: string;
            value: string;
            weekStartDay: string;
          };
          dateEl.bordered = Boolean(v.bordered);
          dateEl.customClass = v['custom-class'] || '';
          dateEl.disabled = Boolean(v.disabled);
          dateEl.disabledDays = v['disabled-days'];
          dateEl.format = v.format;
          if (v['hide-overflow-dates'] !== undefined) {
            dateEl.hideOverflowDates = v['hide-overflow-dates'];
          }
          dateEl.inputId = v['input-id'] ?? '';
          dateEl.inputTabIndex = v['input-tab-index'] ?? 0;
          dateEl.isDateEnabled = v['is-date-enabled'];
          dateEl.label = v.label ?? '';
          dateEl.max = v.max ?? '';
          dateEl.min = v.min ?? '';
          dateEl.name = v.name ?? '';
          dateEl.readOnly = Boolean(v['read-only']);
          dateEl.required = Boolean(v.required);
          dateEl.showWeekNumbers = Boolean(v['show-week-numbers']);
          dateEl.size = v.size ?? '';
          dateEl.value = v.value ?? '';
          dateEl.weekStartDay = v['week-start-day'] ?? '';
        }
      });
      customElements.define('date-shadow-host', DateShadowHost);
    }
    return html\`<date-shadow-host .props=\${{
      ...args
    }}></date-shadow-host>\`;
  }
}`,...(N=(M=m.parameters)==null?void 0:M.docs)==null?void 0:N.source}}};var q,T,O;c.parameters={...c.parameters,docs:{...(q=c.parameters)==null?void 0:q.docs,source:{originalSource:"{\n  parameters: {\n    docs: {\n      description: {\n        story: `\n#### Breaking Changes\n\n  - In 1.0 input state was maintained by the component. 2.0 components encourage users to follow a controlled\n  input model. See the Form Inputs [documentation]([Angular](?path=/docs/documentation-form-inputs--docs) for\n  additional info and examples.\n  - Size values have changed from verbose names (\\`medium\\`, \\`large\\`) to abbreviations (\\`sm\\`, \\`md\\`, \\`lg\\`).\n  - The \\`value\\` and \\`end-value\\` props accept the \\`format\\` pattern (or locale-derived format when unset) or ISO 8601 (\\`YYYY-MM-DD\\`). User interactions and \\`inputChange\\` / \\`rangeChange\\` events still emit ISO 8601.\n  Previously, \\`value\\` matched only the display format (e.g. \\`dd-mm-yyyy\\`) and did not accept ISO.\n  - The \\`format\\` prop is now automatically derived from the user's locale when not explicitly set.\n  Previously, it defaulted to \\`dd-mm-yyyy\\`. The accepted values remain the same fixed union\n  (\\`'yyyy-mm-dd'\\`, \\`'dd-mm-yyyy'\\`, \\`'mm-dd-yyyy'\\`, \\`'yyyy/mm/dd'\\`, \\`'dd/mm/yyyy'\\`, \\`'mm/dd/yyyy'\\`, \\`'MMM DD, YYYY'\\`).\n\n#### Prop Mapping\n\n| 1.0 Prop           | 2.0 Prop         | Notes                                   |\n|--------------------|------------------|-----------------------------------------|\n| allow-chars-regex  |                  | Not carried over                        |\n| alt-formats        |                  | Not carried over                        |\n| aria-label         | aria-label       |                                         |\n| auto-focus-input   |                  | Not carried over                        |\n| disabled           | disabled         |                                         |\n| disable-validation |                  | Not carried over                        |\n| error-text         | feedback.message | Use \\`feedback\\` level                  |\n| filler-date        |                  | Not carried over                        |\n| format             | format           | Auto-derived from locale when not set; union type unchanged |\n| helper-text        |                  | Not carried over                        |\n| label              | label            |                                         |\n| max                | max              |                                         |\n| min                | min              |                                         |\n| placeholder        |                  | Not carried over                        |\n| read-only          | read-only        |                                         |\n| required           | required         |                                         |\n| show-calendar-icon |                  | Not carried over                        |\n| size               | size             | \\`medium\\` → \\`md\\`, \\`large\\` → \\`lg\\` |\n| type               |                  | Not carried over                        |\n| valid-text         | feedback.message | Use \\`feedback\\` level                  |\n| value              | value            | Accepts \\`format\\` pattern or ISO 8601; start date in range mode |\n|                    | end-value        | Accepts \\`format\\` pattern or ISO 8601; end date in range mode |\n|                    | input-id (end)   | Range mode only: \\`{input-id}-end\\`; no separate prop |\n|                    | name (end)       | Range mode only: \\`{name}-end\\`; no separate prop |\n|                    | type             | \\`'single'\\` (default) or \\`'range'\\` |\n|                    | hide-overflow-dates | Defaults to \\`true\\` in range mode |\n\n#### Event Mapping\n\n| 1.0 Event           | 2.0 Event   | Notes            |\n|---------------------|-------------|------------------|\n| calendarIconClicked |             | Not carried over |\n| dateInputBlur       | inputBlur   | Range mode: \\`detail.field\\` is \\`'start'\\` or \\`'end'\\` |\n| valueChange         | inputChange | Range mode: \\`detail.field\\` is \\`'start'\\` or \\`'end'\\` |\n| valueError          |             | Not carried over |\n|                     | rangeChange | Range mode only: \\`{ startDate, endDate }\\` |\n|                     | endCalendarMonthChange | Range mode: end calendar month nav |\n|                     | endCalendarYearChange  | Range mode: end calendar year nav |\n        `\n      }\n    },\n    controls: {\n      disable: true\n    },\n    canvas: {\n      disable: true\n    }\n  },\n  render: () => html`<div></div>`\n}",...(O=(T=c.parameters)==null?void 0:T.docs)==null?void 0:O.source}}};const L=["Default","WithDisabledDays","WithIsDateEnabled","WithErrorFeedback","Range","ShadowDomParent","Migration"];export{r as Default,c as Migration,l as Range,m as ShadowDomParent,o as WithDisabledDays,i as WithErrorFeedback,s as WithIsDateEnabled,L as __namedExportsOrder,J as default};
