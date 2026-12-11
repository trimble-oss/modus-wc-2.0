import{w as Q}from"./decorator-Cv9na35H.js";import{b as u}from"./lit-element-DgBvYnzn.js";import{o as a}from"./if-defined-BnVFTJ4o.js";import{c as V}from"./shadow-host-helper-DX0JvItv.js";import"./chunk-4XZ63LWV-C_wAuwg_.js";import"./v4-C6aID195.js";const X=["center","top","bottom","left","right","top left","top right","bottom left","bottom right"],f="https://images.pexels.com/photos/5146774/pexels-photo-5146774.jpeg",ae={title:"Components/Image",component:"modus-wc-image",args:{src:f,alt:"A zebra drinks from a pond",fit:"default",shape:"square",size:"md","crop-position":"center"},argTypes:{"crop-position":{control:{type:"select"},options:X},fit:{control:{type:"select"},options:["default","contain","scale-down","none"]},shape:{control:{type:"select"},options:["square","rounded"]},size:{control:{type:"select"},options:["sm","md","lg","xl"]}},decorators:[Q],parameters:{actions:{handles:["imageLoad","imageError"]},docs:{description:{component:"\nA resilient atomic image component wrapping the native `<img>` tag with consistent sizing tokens,\naspect-ratio control, an accessible error fallback, and WCAG 2.2 compliance."}}}},t={render:e=>u`
    <modus-wc-image
      src=${e.src}
      alt=${a(e.alt)}
      size=${a(e.size)}
      shape=${a(e.shape)}
      fit=${a(e.fit)}
      crop-position=${a(e["crop-position"])}
      custom-class=${a(e["custom-class"])}
    ></modus-wc-image>
  `},i={...t,parameters:{docs:{description:{story:'Default rendering with `fit="default"` and `size="md"` (288×192 px). The image fills the fixed box completely — non-matching aspect ratios are **cropped** equally from the center edges with no distortion.'}}}},n={...t,args:{fit:"contain"},parameters:{docs:{description:{story:'`fit="contain"` — the image scales down to fit **entirely** inside the hard-locked box while preserving its original aspect ratio. Areas not covered by the image show the background (letterbox/pillarbox effect).'}}}},r={...t,args:{fit:"scale-down"},parameters:{docs:{description:{story:'`fit="scale-down"` — the container uses `max-width / max-height` from the `size` token instead of hard-locked dimensions. If the image is larger than the target it is scaled down proportionally; if smaller it renders at its intrinsic size. The box shrinks to fit the image.'}}}},c={...t,args:{fit:"none"},parameters:{docs:{description:{story:'`fit="none"` — the image renders at its **intrinsic pixel size** with no scaling applied. The container is still hard-locked to the `size` token dimensions, so any part of the image that exceeds the box is clipped by `overflow: hidden`.'}}}},p={...t,args:{shape:"rounded"},parameters:{docs:{description:{story:'Applies a `16 px` border-radius to the image container via `shape="rounded"`. All size variants use the same radius value.'}}}},d={render:()=>u`
    <div
      style="display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-end;"
    >
      <div>
        <p style="margin: 0 0 8px; font-size: 12px; font-weight: 600;">
          sm — 128×128 px
        </p>
        <modus-wc-image
          src=${f}
          alt="Small"
          size="sm"
          fit="default"
        ></modus-wc-image>
      </div>
      <div>
        <p style="margin: 0 0 8px; font-size: 12px; font-weight: 600;">
          md — 288×192 px (default)
        </p>
        <modus-wc-image
          src=${f}
          alt="Medium"
          size="md"
          fit="default"
        ></modus-wc-image>
      </div>
      <div>
        <p style="margin: 0 0 8px; font-size: 12px; font-weight: 600;">
          lg — 384×256 px
        </p>
        <modus-wc-image
          src=${f}
          alt="Large"
          size="lg"
          fit="default"
        ></modus-wc-image>
      </div>
    </div>
  `,parameters:{docs:{description:{story:'\nAll available size tokens side by side (xl omitted for layout reasons — it is 1486×384 px).\nFor `fit="scale-down"` these values act as `max-width / max-height` constraints rather than fixed dimensions.\n\n| `size` | Width | Height |\n|---------|-------|--------|\n| `sm` | 128 px | 128 px |\n| `md` *(default)* | 288 px | 192 px |\n| `lg` | 384 px | 256 px |\n| `xl` | 1486 px | 384 px |\n        '}}}},m={...t,args:{alt:""},parameters:{docs:{description:{story:"When `alt` is empty or whitespace-only the image is treated as decorative: an empty `alt` attribute is set so screen readers skip it."}}}},l={...t,args:{"crop-position":"top"},parameters:{docs:{description:{story:'`crop-position` maps to CSS `object-position` and controls which part of the image stays visible when it is cropped (`fit="default"`) or letterboxed (`fit="contain"`). Defaults to `center` for backward compatibility. Use the **crop-position** control to try `top`, `bottom`, `left`, `right`, and compound values such as `top left`.\n\n**Note:** For custom offsets (e.g. percentage values), set `custom-class` and target `.modus-wc-image-img` with `object-position` in your stylesheet.'}}}},g={...t,args:{src:"https://example.com/this-image-does-not-exist.png",alt:"A missing image"},parameters:{docs:{description:{story:"When the image URL fails to load the broken image icon is hidden and a `modus-wc-icon` fallback (`image_disabled`) is rendered; the container keeps the accessible name from `alt`."}}}},h={render:e=>{if(!customElements.get("image-shadow-host")){const J=V({componentTag:"modus-wc-image",propsMapper:(s,K)=>{const o=K;o.src=s.src,o.alt=s.alt||"",o.size=s.size||"md",o.shape=s.shape||"square",o.fit=s.fit||"default",o.cropPosition=s["crop-position"]||"center",o.customClass=s["custom-class"]||""}});customElements.define("image-shadow-host",J)}return u`<image-shadow-host .props=${{...e}}></image-shadow-host>`}};var x,w,y;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
  ...Template,
  parameters: {
    docs: {
      description: {
        story: 'Default rendering with \`fit="default"\` and \`size="md"\` (288×192 px). The image fills the fixed box completely — non-matching aspect ratios are **cropped** equally from the center edges with no distortion.'
      }
    }
  }
}`,...(y=(w=i.parameters)==null?void 0:w.docs)==null?void 0:y.source}}};var b,v,z;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  ...Template,
  args: {
    fit: 'contain'
  },
  parameters: {
    docs: {
      description: {
        story: '\`fit="contain"\` — the image scales down to fit **entirely** inside the hard-locked box while preserving its original aspect ratio. Areas not covered by the image show the background (letterbox/pillarbox effect).'
      }
    }
  }
}`,...(z=(v=n.parameters)==null?void 0:v.docs)==null?void 0:z.source}}};var S,k,A;r.parameters={...r.parameters,docs:{...(S=r.parameters)==null?void 0:S.docs,source:{originalSource:`{
  ...Template,
  args: {
    fit: 'scale-down'
  },
  parameters: {
    docs: {
      description: {
        story: '\`fit="scale-down"\` — the container uses \`max-width / max-height\` from the \`size\` token instead of hard-locked dimensions. If the image is larger than the target it is scaled down proportionally; if smaller it renders at its intrinsic size. The box shrinks to fit the image.'
      }
    }
  }
}`,...(A=(k=r.parameters)==null?void 0:k.docs)==null?void 0:A.source}}};var E,T,I;c.parameters={...c.parameters,docs:{...(E=c.parameters)==null?void 0:E.docs,source:{originalSource:`{
  ...Template,
  args: {
    fit: 'none'
  },
  parameters: {
    docs: {
      description: {
        story: '\`fit="none"\` — the image renders at its **intrinsic pixel size** with no scaling applied. The container is still hard-locked to the \`size\` token dimensions, so any part of the image that exceeds the box is clipped by \`overflow: hidden\`.'
      }
    }
  }
}`,...(I=(T=c.parameters)==null?void 0:T.docs)==null?void 0:I.source}}};var $,C,P;p.parameters={...p.parameters,docs:{...($=p.parameters)==null?void 0:$.docs,source:{originalSource:`{
  ...Template,
  args: {
    shape: 'rounded'
  },
  parameters: {
    docs: {
      description: {
        story: 'Applies a \`16 px\` border-radius to the image container via \`shape="rounded"\`. All size variants use the same radius value.'
      }
    }
  }
}`,...(P=(C=p.parameters)==null?void 0:C.docs)==null?void 0:P.source}}};var M,D,F;d.parameters={...d.parameters,docs:{...(M=d.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: () => html\`
    <div
      style="display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-end;"
    >
      <div>
        <p style="margin: 0 0 8px; font-size: 12px; font-weight: 600;">
          sm — 128×128 px
        </p>
        <modus-wc-image
          src=\${SAMPLE_IMAGE}
          alt="Small"
          size="sm"
          fit="default"
        ></modus-wc-image>
      </div>
      <div>
        <p style="margin: 0 0 8px; font-size: 12px; font-weight: 600;">
          md — 288×192 px (default)
        </p>
        <modus-wc-image
          src=\${SAMPLE_IMAGE}
          alt="Medium"
          size="md"
          fit="default"
        ></modus-wc-image>
      </div>
      <div>
        <p style="margin: 0 0 8px; font-size: 12px; font-weight: 600;">
          lg — 384×256 px
        </p>
        <modus-wc-image
          src=\${SAMPLE_IMAGE}
          alt="Large"
          size="lg"
          fit="default"
        ></modus-wc-image>
      </div>
    </div>
  \`,
  parameters: {
    docs: {
      description: {
        story: \`
All available size tokens side by side (xl omitted for layout reasons — it is 1486×384 px).
For \\\`fit="scale-down"\\\` these values act as \\\`max-width / max-height\\\` constraints rather than fixed dimensions.

| \\\`size\\\` | Width | Height |
|---------|-------|--------|
| \\\`sm\\\` | 128 px | 128 px |
| \\\`md\\\` *(default)* | 288 px | 192 px |
| \\\`lg\\\` | 384 px | 256 px |
| \\\`xl\\\` | 1486 px | 384 px |
        \`
      }
    }
  }
}`,...(F=(D=d.parameters)==null?void 0:D.docs)==null?void 0:F.source}}};var L,_,H;m.parameters={...m.parameters,docs:{...(L=m.parameters)==null?void 0:L.docs,source:{originalSource:`{
  ...Template,
  args: {
    alt: ''
  },
  parameters: {
    docs: {
      description: {
        story: 'When \`alt\` is empty or whitespace-only the image is treated as decorative: an empty \`alt\` attribute is set so screen readers skip it.'
      }
    }
  }
}`,...(H=(_=m.parameters)==null?void 0:_.docs)==null?void 0:H.source}}};var W,q,N;l.parameters={...l.parameters,docs:{...(W=l.parameters)==null?void 0:W.docs,source:{originalSource:"{\n  ...Template,\n  args: {\n    'crop-position': 'top'\n  },\n  parameters: {\n    docs: {\n      description: {\n        story: '`crop-position` maps to CSS `object-position` and controls which part of the image stays visible when it is cropped (`fit=\"default\"`) or letterboxed (`fit=\"contain\"`). Defaults to `center` for backward compatibility. Use the **crop-position** control to try `top`, `bottom`, `left`, `right`, and compound values such as `top left`.\\n\\n**Note:** For custom offsets (e.g. percentage values), set `custom-class` and target `.modus-wc-image-img` with `object-position` in your stylesheet.'\n      }\n    }\n  }\n}",...(N=(q=l.parameters)==null?void 0:q.docs)==null?void 0:N.source}}};var O,j,G;g.parameters={...g.parameters,docs:{...(O=g.parameters)==null?void 0:O.docs,source:{originalSource:`{
  ...Template,
  args: {
    src: 'https://example.com/this-image-does-not-exist.png',
    alt: 'A missing image'
  },
  parameters: {
    docs: {
      description: {
        story: 'When the image URL fails to load the broken image icon is hidden and a \`modus-wc-icon\` fallback (\`image_disabled\`) is rendered; the container keeps the accessible name from \`alt\`.'
      }
    }
  }
}`,...(G=(j=g.parameters)==null?void 0:j.docs)==null?void 0:G.source}}};var R,U,B;h.parameters={...h.parameters,docs:{...(R=h.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: args => {
    if (!customElements.get('image-shadow-host')) {
      const ImageShadowHost = createShadowHostClass<ImageArgs>({
        componentTag: 'modus-wc-image',
        propsMapper: (v: ImageArgs, el: HTMLElement) => {
          const imageEl = el as unknown as {
            alt: string;
            cropPosition: string;
            customClass: string;
            fit: string;
            shape: string;
            size: string;
            src: string;
          };
          imageEl.src = v.src;
          imageEl.alt = v.alt || '';
          imageEl.size = v.size || 'md';
          imageEl.shape = v.shape || 'square';
          imageEl.fit = v.fit || 'default';
          imageEl.cropPosition = v['crop-position'] || 'center';
          imageEl.customClass = v['custom-class'] || '';
        }
      });
      customElements.define('image-shadow-host', ImageShadowHost);
    }
    return html\`<image-shadow-host .props=\${{
      ...args
    }}></image-shadow-host>\`;
  }
}`,...(B=(U=h.parameters)==null?void 0:U.docs)==null?void 0:B.source}}};const ie=["Default","FitContain","FitScaleDown","FitNone","Rounded","AllSizes","DecorativeImage","CropPosition","ErrorFallback","ShadowDomParent"];export{d as AllSizes,l as CropPosition,m as DecorativeImage,i as Default,g as ErrorFallback,n as FitContain,c as FitNone,r as FitScaleDown,p as Rounded,h as ShadowDomParent,ie as __namedExportsOrder,ae as default};
