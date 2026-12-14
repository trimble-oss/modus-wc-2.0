import{w as U}from"./decorator-Cv9na35H.js";import{b as r}from"./lit-element-DgBvYnzn.js";import{o as i}from"./if-defined-BnVFTJ4o.js";import{c as R}from"./shadow-host-helper-DX0JvItv.js";import"./chunk-4XZ63LWV-C_wAuwg_.js";import"./v4-C6aID195.js";var d=Object.freeze,$=Object.defineProperty,T=(e,l)=>d($(e,"raw",{value:d(e.slice())})),u,b;const _=[{label:"Root",url:"#",underline:"hover"},{label:"Subpage",url:"#",underline:"hover"},{label:"Current Page",url:"#"}],A=[{label:"Unsafe URL fallback",url:"javascript:alert(1)"},{label:"Safe subpage",url:"#"},{label:"Current Page",url:"#"}],q={title:"Components/Breadcrumbs",component:"modus-wc-breadcrumbs",args:{items:_,size:"md"},argTypes:{items:{description:"Array of items for the breadcrumbs component",table:{type:{detail:`
            Interface: IBreadcrumb
            Properties:
            - label (string): The text to render in the breadcrumb
            - url (string, optional): The URL emitted when the breadcrumb is clicked
            - color (string, optional): The link color: primary, secondary, tertiary, inherit, success, info, warning, or danger. Omitted or inherit preserves the theme's original breadcrumb color.
            - underline (string, optional): The link underline behavior: always, hover, or none. Defaults to none.
          `}}},size:{control:{type:"select"},options:["xs","sm","md","lg"]}},decorators:[U],parameters:{actions:{handles:["breadcrumbClick"]}}},D={render:e=>r(u||(u=T([`
<modus-wc-breadcrumbs
  aria-label="Breadcrumbs"
  custom-class=`,`
  .items=`,`
  size=`,`
></modus-wc-breadcrumbs>
<script>
  const items = [
    {
      label: 'Root',
      url: '#',
      underline: 'hover',
    },
    {
      label: 'Subpage',
      url: '#',
      underline: 'hover',
    },
    {
      label: 'Current Page',
      url: '#',
    },
  ];
  // Adding this block to show how to set options via JS
  // const breadcrumbs = document.querySelector('modus-wc-breadcrumbs');
  // breadcrumbs.items = items;
<\/script>
    `])),i(e["custom-class"]),e.items,i(e.size))},n={...D},s={args:{items:_.map(e=>e.url?{...e,color:"primary",underline:"always"}:e)},render:e=>r(b||(b=T([`
<modus-wc-breadcrumbs
  .items=`,`
  size=`,`
></modus-wc-breadcrumbs>
<script>
  const items = [
    {
      label: 'Root',
      url: '#',
      color: 'primary',
      underline: 'always',
    },
    {
      label: 'Subpage',
      url: '#',
      color: 'primary',
      underline: 'always',
    },
    {
      label: 'Current Page',
      url: '#',
    },
  ];
  // Adding this block to show how to set options via JS
  // const breadcrumbs = document.querySelector('modus-wc-breadcrumbs');
  // breadcrumbs.items = items;
<\/script>
    `])),e.items,i(e.size))},a={args:{items:A},parameters:{docs:{description:{story:"Shows the fallback behavior when a breadcrumb item has an unsafe URL. The first item renders as a button instead of a navigable link, while still emitting the `breadcrumbClick` event."}}},render:e=>r`
<modus-wc-breadcrumbs
  aria-label="Breadcrumb fallback example"
  .items=${e.items}
  size=${i(e.size)}
></modus-wc-breadcrumbs>
    `},t={render:e=>{if(!customElements.get("breadcrumbs-shadow-host")){const l=R({componentTag:"modus-wc-breadcrumbs",propsMapper:(c,M)=>{const m=M;m.customClass=c["custom-class"]||"",m.items=c.items,m.size=c.size??"md"}});customElements.define("breadcrumbs-shadow-host",l)}return r`<breadcrumbs-shadow-host
      .props=${{...e}}
    ></breadcrumbs-shadow-host>`}},o={parameters:{docs:{description:{story:"\n#### Breaking Changes\n\n  - The structure of the breadcrumb `items` has changed from `Crumb` interface to `IBreadcrumb` interface.\n  - Navigable crumbs now render with `modus-wc-link`. Set `underline` on each item to `always`, `hover`, or `none` (default), rather than styling anchors with a custom class.\n  - Set `color` on each item to customize link colors. Omitted or `inherit` preserves the original breadcrumb colors for the active theme.\n\n#### Prop Mapping\n\n| 1.0 Prop        | 2.0 Prop      | Notes                                               |\n|-----------------|---------------|-----------------------------------------------------|\n| aria-label      | aria-label    |                                                     |\n| crumbs          | items         | Interface changed from `Crumb` to `IBreadcrumb` |\n| underline-links | items[].underline | Use `always` for underlined links               |\n\n#### Event Mapping\n\n| 1.0 Event  | 2.0 Event       | Notes                                             |\n|------------|-----------------|---------------------------------------------------|\n| crumbClick | breadcrumbClick | Payload changed from `Crumb` to `IBreadcrumb` |\n\n#### Interfaces\n\n##### 1.0:\n```typescript\ninterface Crumb {\n  display: string;\n  id: string;\n}\n```\n\n##### 2.0:\n```typescript\ninterface IBreadcrumb {\n  label: string;\n  url?: string;\n  color?: 'primary' | 'secondary' | 'tertiary' | 'inherit' | 'success' | 'info' | 'warning' | 'danger';\n  underline?: 'always' | 'hover' | 'none';\n}\n```\n        "}},controls:{disable:!0},canvas:{disable:!0}},render:()=>r`<div></div>`};var p,h,g;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`{
  ...Template
}`,...(g=(h=n.parameters)==null?void 0:h.docs)==null?void 0:g.source}}};var w,f,y;s.parameters={...s.parameters,docs:{...(w=s.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    items: items.map(item => item.url ? {
      ...item,
      color: 'primary',
      underline: 'always'
    } : item)
  },
  render: args => {
    // prettier-ignore
    return html\`
<modus-wc-breadcrumbs
  .items=\${args.items}
  size=\${ifDefined(args.size)}
></modus-wc-breadcrumbs>
<script>
  const items = [
    {
      label: 'Root',
      url: '#',
      color: 'primary',
      underline: 'always',
    },
    {
      label: 'Subpage',
      url: '#',
      color: 'primary',
      underline: 'always',
    },
    {
      label: 'Current Page',
      url: '#',
    },
  ];
  // Adding this block to show how to set options via JS
  // const breadcrumbs = document.querySelector('modus-wc-breadcrumbs');
  // breadcrumbs.items = items;
<\/script>
    \`;
  }
}`,...(y=(f=s.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};var v,k,S;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    items: fallbackItems
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows the fallback behavior when a breadcrumb item has an unsafe URL. The first item renders as a button instead of a navigable link, while still emitting the \`breadcrumbClick\` event.'
      }
    }
  },
  render: args => {
    // prettier-ignore
    return html\`
<modus-wc-breadcrumbs
  aria-label="Breadcrumb fallback example"
  .items=\${args.items}
  size=\${ifDefined(args.size)}
></modus-wc-breadcrumbs>
    \`;
  }
}`,...(S=(k=a.parameters)==null?void 0:k.docs)==null?void 0:S.source}}};var C,B,z;t.parameters={...t.parameters,docs:{...(C=t.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: args => {
    if (!customElements.get('breadcrumbs-shadow-host')) {
      const BreadcrumbsShadowHost = createShadowHostClass<BreadcrumbArgs>({
        componentTag: 'modus-wc-breadcrumbs',
        propsMapper: (v: BreadcrumbArgs, el: HTMLElement) => {
          const breadcrumbsEl = el as unknown as {
            customClass: string;
            items: IBreadcrumb[];
            size: string;
          };
          breadcrumbsEl.customClass = v['custom-class'] || '';
          breadcrumbsEl.items = v.items;
          breadcrumbsEl.size = v.size ?? 'md';
        }
      });
      customElements.define('breadcrumbs-shadow-host', BreadcrumbsShadowHost);
    }
    return html\`<breadcrumbs-shadow-host
      .props=\${{
      ...args
    }}
    ></breadcrumbs-shadow-host>\`;
  }
}`,...(z=(B=t.parameters)==null?void 0:B.docs)==null?void 0:z.source}}};var P,E,I;o.parameters={...o.parameters,docs:{...(P=o.parameters)==null?void 0:P.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: \`
#### Breaking Changes

  - The structure of the breadcrumb \\\`items\\\` has changed from \\\`Crumb\\\` interface to \\\`IBreadcrumb\\\` interface.
  - Navigable crumbs now render with \\\`modus-wc-link\\\`. Set \\\`underline\\\` on each item to \\\`always\\\`, \\\`hover\\\`, or \\\`none\\\` (default), rather than styling anchors with a custom class.
  - Set \\\`color\\\` on each item to customize link colors. Omitted or \\\`inherit\\\` preserves the original breadcrumb colors for the active theme.

#### Prop Mapping

| 1.0 Prop        | 2.0 Prop      | Notes                                               |
|-----------------|---------------|-----------------------------------------------------|
| aria-label      | aria-label    |                                                     |
| crumbs          | items         | Interface changed from \\\`Crumb\\\` to \\\`IBreadcrumb\\\` |
| underline-links | items[].underline | Use \\\`always\\\` for underlined links               |

#### Event Mapping

| 1.0 Event  | 2.0 Event       | Notes                                             |
|------------|-----------------|---------------------------------------------------|
| crumbClick | breadcrumbClick | Payload changed from \\\`Crumb\\\` to \\\`IBreadcrumb\\\` |

#### Interfaces

##### 1.0:
\\\`\\\`\\\`typescript
interface Crumb {
  display: string;
  id: string;
}
\\\`\\\`\\\`

##### 2.0:
\\\`\\\`\\\`typescript
interface IBreadcrumb {
  label: string;
  url?: string;
  color?: 'primary' | 'secondary' | 'tertiary' | 'inherit' | 'success' | 'info' | 'warning' | 'danger';
  underline?: 'always' | 'hover' | 'none';
}
\\\`\\\`\\\`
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
}`,...(I=(E=o.parameters)==null?void 0:E.docs)==null?void 0:I.source}}};const J=["Default","UnderlineLinks","FallbackButton","ShadowDomParent","Migration"];export{n as Default,a as FallbackButton,o as Migration,t as ShadowDomParent,s as UnderlineLinks,J as __namedExportsOrder,q as default};
