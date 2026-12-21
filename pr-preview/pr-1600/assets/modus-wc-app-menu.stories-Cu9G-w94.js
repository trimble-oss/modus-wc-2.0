import{w as M}from"./decorator-Cv9na35H.js";import{b as A}from"./lit-element-DgBvYnzn.js";import{o as m}from"./if-defined-BnVFTJ4o.js";import{c as C}from"./shadow-host-helper-DX0JvItv.js";import"./chunk-4XZ63LWV-C_wAuwg_.js";import"./v4-C6aID195.js";const f=[{appName:"trimble"},{appName:"siteworks"},{appName:"earthworks"},{appName:"worksmanager"},{appName:"connect"},{appName:"unity"},{appName:"trade_service_live"},{appName:"livecount"},{appName:"supplier_xchange"},{appName:"projectsight"},{appName:"app_xchange"},{appName:"sketchup"},{appName:"pay"},{appName:"copilot"},{appName:"stabicad"}],x={title:"Components/App Menu",component:"modus-wc-app-menu",args:{layout:"list",apps:f},argTypes:{"custom-class":{control:"text"},layout:{control:{type:"select"},options:["list","grid"]},apps:{control:"object"},draggedItemPos:{table:{disable:!0}},grabbedItemPos:{table:{disable:!0}},isEditMode:{table:{disable:!0}}},decorators:[M],parameters:{actions:{handles:["layoutChange","itemsOrderChange","itemClick"]},docs:{description:{component:`
A customizable app menu component that displays application links in list or grid layout.

The component uses the modus-wc-panel component for layout , supports dual viewing (List and Grid) modes and allows reordering via drag-and-drop and keyboard in edit mode.
        `}}}},r=e=>`<modus-wc-app-menu></modus-wc-app-menu>

<script>
  ${`const apps = ${JSON.stringify(e.apps,null,2)};`}

  const element = document.querySelector('modus-wc-app-menu');
  element.apps = apps;${e.layout?`
  element.layout = '${e.layout}';`:""}

  element.addEventListener('layoutChange', (event) => {
    console.log('Layout changed:', event.detail);
  });
  element.addEventListener('itemsOrderChange', (event) => {
    console.log('Items order changed:', event.detail);
  });
  element.addEventListener('itemClick', (event) => {
    console.log('Item clicked:', event.detail);
  });
<\/script>
`,b={parameters:{docs:{source:{transform:(e,{args:a})=>r(a)}}},render:e=>A`
      <div style="min-height: 400px;">
        <modus-wc-app-menu
          custom-class=${m(e["custom-class"])}
          layout=${m(e.layout)}
          .apps=${e.apps}
        ></modus-wc-app-menu>
      </div>
    `},s={...b,parameters:{docs:{description:{story:"App menu displayed in list layout."},source:{transform:(e,{args:a})=>r(a)}}}},t={...b,args:{layout:"grid"},parameters:{docs:{description:{story:"App menu in grid layout showing all app emblems."},source:{transform:(e,{args:a})=>r(a)}}}},o={render:e=>{if(!customElements.get("app-menu-shadow-host")){const a=C({componentTag:"modus-wc-app-menu",propsMapper:(n,v)=>{const p=v;p.apps=n.apps??f,p.customClass=n["custom-class"]||"",p.layout=n.layout||"list"}});customElements.define("app-menu-shadow-host",a)}return A`<app-menu-shadow-host
      style="display: block; min-height: 400px;"
      .props=${{...e}}
    ></app-menu-shadow-host>`}};var c,l,u;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...Template,
  parameters: {
    docs: {
      description: {
        story: 'App menu displayed in list layout.'
      },
      source: {
        transform: (_src, {
          args
        }: {
          args: AppMenuArgs;
        }) => getSourceCode(args)
      }
    }
  }
}`,...(u=(l=s.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,i,g;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...Template,
  args: {
    layout: 'grid'
  },
  parameters: {
    docs: {
      description: {
        story: 'App menu in grid layout showing all app emblems.'
      },
      source: {
        transform: (_src, {
          args
        }: {
          args: AppMenuArgs;
        }) => getSourceCode(args)
      }
    }
  }
}`,...(g=(i=t.parameters)==null?void 0:i.docs)==null?void 0:g.source}}};var h,y,w;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: args => {
    if (!customElements.get('app-menu-shadow-host')) {
      const AppMenuShadowHost = createShadowHostClass<AppMenuArgs>({
        componentTag: 'modus-wc-app-menu',
        propsMapper: (v: AppMenuArgs, el: HTMLElement) => {
          const appMenuEl = el as unknown as {
            apps: IAppMenuItem[];
            customClass: string;
            layout: string;
          };
          appMenuEl.apps = v.apps ?? defaultApps;
          appMenuEl.customClass = v['custom-class'] || '';
          appMenuEl.layout = v.layout || 'list';
        }
      });
      customElements.define('app-menu-shadow-host', AppMenuShadowHost);
    }
    return html\`<app-menu-shadow-host
      style="display: block; min-height: 400px;"
      .props=\${{
      ...args
    }}
    ></app-menu-shadow-host>\`;
  }
}`,...(w=(y=o.parameters)==null?void 0:y.docs)==null?void 0:w.source}}};const L=["Default","GridLayout","ShadowDomParent"];export{s as Default,t as GridLayout,o as ShadowDomParent,L as __namedExportsOrder,x as default};
