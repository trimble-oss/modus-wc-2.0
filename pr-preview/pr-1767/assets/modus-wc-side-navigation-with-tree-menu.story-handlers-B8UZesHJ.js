const m="modus-wc-tree-item-end-action",y="modus-wc-tree-item-end-action-dropdown",$="modus-wc-tree-item-end-action-icon",d="data-flyout-dropdown",h=new Set(["connect-light","connect-dark"]),E=()=>{if(typeof document>"u")return null;const e=document.documentElement.getAttribute("data-theme");if(e&&h.has(e))return e;const o=document.querySelector('[data-theme="connect-light"], [data-theme="connect-dark"]');return(o==null?void 0:o.getAttribute("data-theme"))??null},T=e=>{const o=E();return o!==null&&h.has(o)},V="15rem",S=0,U=4,_=`
[data-theme='connect-light'] modus-wc-side-navigation,
[data-theme='connect-dark'] modus-wc-side-navigation`,u=e=>`
${_} {
${e}
}
`,D=e=>`
[data-theme='connect-light'] modus-wc-side-navigation {
${e}
}
`,j=u(`
  .${m} .modus-wc-menu-item-interactive {
    align-items: stretch;
    height: 52px;
    padding-block: 0;
    padding-inline-end: 0 !important;
  }

  .${m} .modus-wc-menu-item-content {
    align-self: stretch;
  }

  .${m} [slot='end'] {
    align-self: stretch;
    display: flex;
    padding-inline-start: 0;
  }

  .${m} [slot='end'] modus-wc-dropdown-menu {
    align-self: stretch;
    height: 100%;
  }

  .${m} [slot='end'] modus-wc-dropdown-menu .modus-wc-btn {
    height: 100%;
  }

  .${m} .${y} .modus-wc-btn {
    align-items: center;
    display: flex;
    gap: 2px;
    height: 100%;
    min-height: 100%;
    border-radius: 0;
    background-color: transparent;
  }
`),B=u(`
  modus-wc-tree-item[value='data'] .${d} {
    modus-wc-button .modus-wc-btn.modus-wc-btn-borderless {
      background-color: transparent;
      border-radius: 0;
      box-shadow: none;
      color: var(--modus-wc-color-white);
      min-height: unset;
      padding: 0;

      &:hover,
      &:focus,
      &:focus-visible,
      &:active {
        background-color: transparent !important;
        box-shadow: none;
        color: var(--modus-wc-color-white) !important;
      }
    }

    > modus-wc-button modus-wc-icon .icon-font,
    > modus-wc-button modus-wc-icon i.modus-wc-icon {
      color: var(--modus-wc-color-white);
    }

    > modus-wc-button .modus-wc-btn.modus-wc-btn-borderless:hover modus-wc-icon .icon-font,
    > modus-wc-button .modus-wc-btn.modus-wc-btn-borderless:focus modus-wc-icon .icon-font,
    > modus-wc-button .modus-wc-btn.modus-wc-btn-borderless:active modus-wc-icon .icon-font {
      color: var(--modus-wc-color-white) !important;
    }

    .menu-wrapper
      modus-wc-menu-item
      .modus-wc-menu-item
      button
      modus-wc-icon
      .icon-font,
    .menu-wrapper
      modus-wc-menu-item
      .modus-wc-menu-item
      button
      modus-wc-icon
      i.modus-wc-icon {
      color: var(--modus-wc-color-base-content);
    }

    .menu-wrapper
      modus-wc-menu-item
      .modus-wc-menu-item:hover
      button
      modus-wc-icon
      .icon-font,
    .menu-wrapper
      modus-wc-menu-item
      .modus-wc-menu-item:hover
      button
      modus-wc-icon
      i.modus-wc-icon,
    .menu-wrapper
      modus-wc-menu-item
      .modus-wc-menu-item.modus-wc-menu-item-active
      button
      modus-wc-icon
      .icon-font,
    .menu-wrapper
      modus-wc-menu-item
      .modus-wc-menu-item.modus-wc-menu-item-active
      button
      modus-wc-icon
      i.modus-wc-icon {
      color: var(--modus-wc-color-white);
    }
  }

  .${d} .modus-wc-btn.modus-wc-btn-disabled {
    background-color: transparent;
    border-radius: 0;
    color: var(--modus-wc-color-white);
    min-height: unset;
    padding: 0;
  }

  modus-wc-tree-item[value='data']
    .${d}
    .modus-wc-menu
    .modus-wc-menu-item-labels {
    display: block;
  }

  /* Hovering the open flyout panel — not the row icon; keep row neutral. */
  modus-wc-tree-item[value='data']
    > li.modus-wc-menu-item:not(.modus-wc-menu-item-active):has(
      .${d} .menu-wrapper:hover
    )
    > .modus-wc-menu-item-interactive {
    background: transparent !important;
  }
`),H=u(`
  modus-wc-tree-menu .modus-wc-menu {
    background: transparent;
    color: var(--modus-wc-color-white);
  }

  modus-wc-tree-item {
    max-width: 100%;
  }

  modus-wc-tree-item > li.modus-wc-menu-item {
    color: var(--modus-wc-color-white);
  }

  /* Suppress component li:hover base-100 and DaisyUI .modus-wc-menu li>*:hover flash. */
  modus-wc-tree-menu .modus-wc-menu li.modus-wc-menu-item:hover,
  modus-wc-tree-item > li.modus-wc-menu-item:hover {
    background-color: transparent !important;
  }

  /* Direct row only — avoid matching nested submenu items via ancestor li. */
  modus-wc-tree-item > li.modus-wc-menu-item > .modus-wc-menu-item-interactive {
    background-color: transparent;

    /* Hover highlight only when cursor is NOT over the end/start slot content. */
    &:hover:not(:has([slot='end'] :hover)):not(
        :has([slot='start'] .menu-wrapper:hover)
      ) {
      background: var(--modus-wc-color-trimble-blue) !important;
      color: var(--modus-wc-color-white) !important;
    }

    &:focus {
      color: var(--modus-wc-color-white);
    }
  }

  modus-wc-tree-item
    > li.modus-wc-menu-item.modus-wc-menu-item-active
    > .modus-wc-menu-item-interactive {
    background: var(--modus-wc-color-blue-light);
    color: var(--modus-wc-color-white);
    font-weight: var(--modus-wc-font-weight-semibold);

    &:hover:not(:has([slot='end'] :hover)):not(
        :has([slot='start'] .menu-wrapper:hover)
      ) {
      background: var(--modus-wc-color-primary);
      color: var(--modus-wc-color-white);
    }
  }

  modus-wc-tree-item
    > li.modus-wc-menu-item.modus-wc-menu-item-active
    > .modus-wc-menu-item-interactive
    .modus-wc-menu-item-content
    .icon-font,
  modus-wc-tree-item
    > li.modus-wc-menu-item.modus-wc-menu-item-active
    > .modus-wc-menu-item-interactive
    .modus-wc-menu-item-content
    i.modus-wc-icon {
    color: var(--modus-wc-color-white);
  }

  modus-wc-tree-item > li.modus-wc-menu-item [slot='end'] modus-wc-button i.modus-wc-icon {
    color: var(--modus-wc-color-white);
  }

  modus-wc-tree-item
    > li.modus-wc-menu-item
    [slot='end']
    modus-wc-button:hover
    i.modus-wc-icon {
    color: var(--modus-wc-color-blue-light);
  }

  modus-wc-tree-item
    > li.modus-wc-menu-item
    > .modus-wc-menu-item-interactive
    .modus-wc-menu-submenu-chevron {
    color: var(--modus-wc-color-white);
  }

  modus-wc-tree-item > li.modus-wc-menu-item:not(.modus-wc-menu-item-active) {
    color: var(--modus-wc-color-white);
  }

  modus-wc-tree-item
    > li.modus-wc-menu-item.modus-wc-menu-item-active
    > .modus-wc-menu-item-interactive {
    color: var(--modus-wc-color-white);
  }

  /* Parent row stays neutral when hovering an open submenu child. */
  modus-wc-tree-item > li.modus-wc-menu-item:has(modus-wc-tree-menu):hover {
    background-color: transparent;
  }

  /* End-slot click: neutralize DaisyUI's :active flash on the interactive div.
     Uses !important because DaisyUI's rule specificity can vary across themes.

     Non-active rows: div stays transparent (it never carries the background). */
  modus-wc-tree-item
    > li.modus-wc-menu-item:not(.modus-wc-menu-item-active):has([slot='end'] :active)
    > .modus-wc-menu-item-interactive {
    background-color: transparent !important;
    color: var(--modus-wc-color-white) !important;
  }

`),z=D(`
  modus-wc-tree-item
    > li.modus-wc-menu-item.modus-wc-menu-item-active:has([slot='end'] :active)
    > .modus-wc-menu-item-interactive {
    background: var(--modus-wc-color-blue-light) !important;
    color: var(--modus-wc-color-white) !important;
  }
`),Y=u(`
  .modus-wc-side-navigation:not(.modus-wc-side-navigation-expanded)
    modus-wc-tree-item
    > li.modus-wc-menu-item
    > .modus-wc-menu-item-interactive {
    [slot='end'] {
      display: none;
    }
  }

  .modus-wc-side-navigation:not(.modus-wc-side-navigation-expanded)
    modus-wc-tree-item
    > li.modus-wc-menu-item
    > .modus-wc-menu-item-interactive
    > .modus-wc-menu-item-content
    > .modus-wc-menu-item-labels {
    display: none;
  }

  /* 1fr | icon | 1fr — icon centered; caret centered in the right half. */
  .modus-wc-side-navigation:not(.modus-wc-side-navigation-expanded)
    modus-wc-tree-item
    > li.modus-wc-menu-item
    > .modus-wc-menu-item-interactive {
    align-items: center;
    box-sizing: border-box;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    min-height: 3.25rem;
    padding-inline: var(--modus-wc-spacing-sm);
    width: 100%;
  }

  .modus-wc-side-navigation:not(.modus-wc-side-navigation-expanded)
    modus-wc-tree-item
    > li.modus-wc-menu-item
    > .modus-wc-menu-item-interactive
    > .modus-wc-menu-item-content {
    grid-column: 2;
    justify-content: center;
    justify-self: center;
    width: auto;
  }

  .modus-wc-side-navigation:not(.modus-wc-side-navigation-expanded)
    modus-wc-tree-item
    > li.modus-wc-menu-item
    > .modus-wc-menu-item-interactive
    > .modus-wc-menu-submenu-chevron {
    align-self: center;
    color: var(--modus-wc-color-white);
    display: inline-flex;
    grid-column: 3;
    justify-self: center;
    margin: 0;
  }

  .modus-wc-side-navigation:not(.modus-wc-side-navigation-expanded)
    modus-wc-tree-item
    > li.modus-wc-menu-item
    > .modus-wc-menu-item-interactive
    > .modus-wc-menu-item-content
    [slot='start'] {
    align-items: center;
    display: flex;
    justify-content: center;
    padding-inline-end: 0;
    width: auto;
  }

  .modus-wc-side-navigation:not(.modus-wc-side-navigation-expanded)
    modus-wc-tree-item
    > li.modus-wc-menu-item
    > .modus-wc-menu-item-interactive
    > .modus-wc-menu-item-content
    [slot='start']
    modus-wc-dropdown-menu {
    align-items: center;
    display: flex;
    justify-content: center;
    width: auto;
  }
`),G=u(`
  modus-wc-tree-menu .modus-wc-menu :where(li ul) {
    margin-inline-start: 0;
    padding-inline-start: 0;
  }

  modus-wc-tree-menu .modus-wc-menu-dropdown .modus-wc-menu-item-content {
    padding-inline-start: 1.5rem;
  }

  .modus-wc-tree-item-end-action-dropdown
    li
    button
    .modus-wc-menu-item-content {
    padding-inline-start: 0;
  }

  modus-wc-tree-item > li.modus-wc-menu-item.modus-wc-menu-item-active {
    position: relative;
    overflow: visible;
  }

  modus-wc-tree-item > li.modus-wc-menu-item.modus-wc-menu-item-active::before {
    content: '';
    position: absolute;
    inset-block: 0;
    inset-inline-start: 0;
    width: 3px;
    background: white;
    z-index: 10;
  }

  modus-wc-tree-item[value='data']
    > li.modus-wc-menu-item.modus-wc-menu-item-active {
    background: transparent;
    box-shadow: none;
  }

  modus-wc-tree-item[value='data']
    > li.modus-wc-menu-item.modus-wc-menu-item-active::before {
    content: none;
  }

  modus-wc-tree-item[value='data']
    > li.modus-wc-menu-item.modus-wc-menu-item-active
    > .modus-wc-menu-item-interactive {
    box-shadow: inset 3px 0 0 0 var(--modus-wc-color-white);
  }
`),J=u(`
  modus-wc-tree-item {
    display: block;
  }

  modus-wc-dropdown-menu.modus-wc-dropdown-menu {
    background-color: transparent;

    modus-wc-menu .modus-wc-menu {
      background-color: var(--modus-wc-color-base-page);

      modus-wc-menu-item .modus-wc-menu-item {
        color: var(--modus-wc-color-base-content);

        button {
          color: var(--modus-wc-color-base-content);
        }

        &:hover button,
        button:hover {
          background-color: var(--modus-wc-color-trimble-blue);
          color: var(--modus-wc-color-white);
        }

        &.modus-wc-menu-item-active button,
        &.modus-wc-menu-item-active {
          background-color: var(--modus-wc-color-trimble-blue);
          color: var(--modus-wc-color-white);
        }

        &:hover button .icon-font,
        &:hover button i.modus-wc-icon,
        button:hover .icon-font,
        button:hover i.modus-wc-icon,
        &.modus-wc-menu-item-active button .icon-font,
        &.modus-wc-menu-item-active button i.modus-wc-icon {
          color: var(--modus-wc-color-white);
        }
      }
    }
  }
`),k=220;let r=[],l=!1;const w=e=>{r=e},C=e=>!!(e&&r.includes(e)),I=e=>!!(e instanceof Node&&r.some(o=>o===e||o instanceof Node&&e.contains(o))),N=e=>r.length===0?!0:e instanceof Element?I(e.querySelector('[aria-label="Main menu"]')):!1,x=e=>!(e&&"collapseOnClickOutside"in e&&e.collapseOnClickOutside===!1),A=(e,o,t)=>e?!0:C(o)?!1:x(o)?!0:N(t),O=()=>{l||typeof document>"u"||(l=!0,document.addEventListener("click",e=>{w(typeof e.composedPath=="function"?e.composedPath():e.target?[e.target]:[])},!0),document.addEventListener("keydown",()=>w([]),!0))};O();const v=e=>{e.flyoutOpenTimer&&(clearTimeout(e.flyoutOpenTimer),e.flyoutOpenTimer=null),e.collapseFlyoutTimer&&(clearTimeout(e.collapseFlyoutTimer),e.collapseFlyoutTimer=null)},p=e=>{v(e),e.dataIconDropdown&&(e.dataIconDropdown.menuVisible=!1)},a=(e,o)=>{e.dataIconDropdown&&(e.dataIconDropdown.disabled=o)},M=e=>{if(!e.dataIconDropdown)return;const o=e.dataIconDropdown.closest("modus-wc-side-navigation"),t=o==null?void 0:o.querySelector(".modus-wc-side-navigation"),n=e.dataIconDropdown.querySelector("modus-wc-button");if(!t||!n)return;const c=t.getBoundingClientRect(),i=n.getBoundingClientRect(),s=e.dataIconDropdown.getBoundingClientRect(),g=Math.max(i.right,s.right),f=Math.round(c.right-g+S);e.dataIconDropdown.menuOffset=f},L=(e,o=!1)=>{if(!T())return;v(e);const t=()=>{e.flyoutOpenTimer=null,e.dataIconDropdown&&(M(e),e.dataIconDropdown.menuVisible=!0)};o?e.flyoutOpenTimer=setTimeout(t,0):t()},F=e=>{const o=e.querySelector(".modus-wc-menu-dropdown"),t=e.querySelector(":scope > li");if(!o||!t)return;o.classList.remove("modus-wc-menu-dropdown-show"),t.classList.remove("modus-wc-menu-item-expanded"),t.classList.remove("modus-wc-menu-dropdown-show");const n=e;n&&"isExpanded"in n&&(n.isExpanded=!1)},q=e=>{const o=e.querySelector(".modus-wc-menu-dropdown"),t=e.querySelector(":scope > li");if(!o||!t||o.classList.contains("modus-wc-menu-dropdown-show"))return;o.classList.add("modus-wc-menu-dropdown-show"),t.classList.add("modus-wc-menu-item-expanded"),t.classList.add("modus-wc-menu-dropdown-show");const n=e;n&&"isExpanded"in n&&(n.isExpanded=!0)},b=e=>{const o=Array.from(e.querySelectorAll("modus-wc-tree-item"));for(const t of o)if(t.selected)return t;return null},R=e=>{const o=b(e);return o?o.getAttribute("value")==="data"?!0:!!o.closest('modus-wc-tree-item[value="data"] modus-wc-tree-menu'):!1},P=e=>{var o;return((o=b(e))==null?void 0:o.getAttribute("value"))==="data"},W=e=>{e.querySelectorAll("modus-wc-tree-item").forEach(o=>{const t=o;t.hasSubmenu&&typeof t.collapseSubmenu=="function"&&t.collapseSubmenu()})},K=(e,o,t)=>{e.detail||(t.set(!0),W(o))},Q=(e,o,t,n)=>{p(t);const c=o.querySelectorAll("modus-wc-tree-item");if(e.detail){if(a(t,!0),c.forEach(i=>{const s=i;s.hasSubmenu&&(s.blockExpand=!1)}),R(o)){const i=o.querySelector('modus-wc-tree-item[value="data"]');i&&setTimeout(()=>q(i),0)}}else n.set(!0),a(t,!1),c.forEach(i=>{const s=i;s.hasSubmenu&&(s.blockExpand=!0,F(i),typeof s.collapseSubmenu=="function"&&s.collapseSubmenu())}),P(o)&&(t.collapseFlyoutTimer=setTimeout(()=>{t.collapseFlyoutTimer=null,L(t)},k))},X=(e,o)=>{const t=e.target,n=t==null?void 0:t.closest(".layout-with-navbar"),c=n?n.querySelector("modus-wc-side-navigation"):document.querySelector("modus-wc-side-navigation");if(c&&!A(e.detail,c,t)){e.detail||o.set(!1);return}if(o.get()&&e.detail){o.set(!1);return}o.set(!1),c&&(c.expanded=e.detail)},Z=e=>{p(e),a(e,!0),document.querySelectorAll("modus-wc-side-navigation.side-navigation modus-wc-tree-item").forEach(o=>{const t=o;t.hasSubmenu&&(t.blockExpand=!1)})};export{V as S,k as W,Y as a,H as b,z as c,j as d,B as e,J as f,G as g,U as h,d as i,m as j,y as k,S as l,$ as m,T as n,X as o,a as p,Q as q,Z as r,A as s,K as t,L as u,p as v};
