const m="modus-wc-tree-item-end-action",_="modus-wc-tree-item-end-action-dropdown",Y="modus-wc-tree-item-end-action-icon",a="data-flyout-dropdown",p=new Set(["connect-light","connect-dark"]),D=()=>{if(typeof document>"u")return null;const e=document.documentElement.getAttribute("data-theme");if(e&&p.has(e))return e;const o=document.querySelector('[data-theme="connect-light"], [data-theme="connect-dark"]');return(o==null?void 0:o.getAttribute("data-theme"))??null},x=e=>{const o=D();return o!==null&&p.has(o)},C="15rem",I=0,G=4,N=`
[data-theme='connect-light'] modus-wc-side-navigation,
[data-theme='connect-dark'] modus-wc-side-navigation`,r=e=>`
${N} {
${e}
}
`,k=e=>`
[data-theme='connect-light'] modus-wc-side-navigation {
${e}
}
`,J=r(`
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

  .${m} .${_} .modus-wc-btn {
    align-items: center;
    display: flex;
    gap: 2px;
    height: 100%;
    min-height: 100%;
    border-radius: 0;
    background-color: transparent;
  }
`),K=r(`
  modus-wc-tree-item[value='data'] .${a} {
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

  .${a} .modus-wc-btn.modus-wc-btn-disabled {
    background-color: transparent;
    border-radius: 0;
    color: var(--modus-wc-color-white);
    min-height: unset;
    padding: 0;
  }

  modus-wc-tree-item[value='data']
    .${a}
    .modus-wc-menu
    .modus-wc-menu-item-labels {
    display: block;
  }

  /* Hovering the open flyout panel — not the row icon; keep row neutral. */
  modus-wc-tree-item[value='data']
    > li.modus-wc-menu-item:not(.modus-wc-menu-item-active):has(
      .${a} .menu-wrapper:hover
    )
    > .modus-wc-menu-item-interactive {
    background: transparent !important;
  }
`),Q=r(`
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

`),X=k(`
  modus-wc-tree-item
    > li.modus-wc-menu-item.modus-wc-menu-item-active:has([slot='end'] :active)
    > .modus-wc-menu-item-interactive {
    background: var(--modus-wc-color-blue-light) !important;
    color: var(--modus-wc-color-white) !important;
  }
`),Z=r(`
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
`),ee=r(`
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
`),oe=r(`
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
`),te={avatarAlt:"User Avatar",avatarSrc:"https://i1.sndcdn.com/artworks-000405996468-wmh3uv-t500x500.jpg",email:"user@trimble.com",name:"Sonic the Hedgehog"},ne={ai:!0,apps:!0,help:!0,mainMenu:!0,notifications:!0,search:!0,searchInput:!1,user:!0},A=`
  /* Empty main-menu slot. Hide the panel so an open hamburger does not cover the page.
     aria-controls on the hamburger still names this panel, not the rail. */
  .layout-with-navbar .main-menu {
    display: none !important;
    pointer-events: none !important;
  }
`,ie=`
  .layout-with-navbar {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }

  .main-content-row {
    display: flex;
    flex: 1;
    overflow: hidden;
  }

  .panel-content {
    flex: 1;
    margin-left: ${C};
    padding: 10px;
  }

  .side-navigation {
    align-self: flex-start;
    height: 500px;
    position: relative;
  }

  .navbar {
    z-index: 2;
  }

  ${A}
`,M=220,v=e=>{var o;return e instanceof HTMLElement?((o=e.closest(".layout-with-navbar"))==null?void 0:o.querySelector("modus-wc-navbar"))??null:null},f=(e,o)=>{!e||!("mainMenuOpen"in e)||e.mainMenuOpen!==o&&(e.mainMenuOpen=o)},b=(e,o)=>{queueMicrotask(()=>f(e,o))},O=(e,o,t)=>{!e&&o&&"expanded"in o&&o.expanded&&f(t,!0)},g=e=>(e==null?void 0:e.mainMenuCloseOnClickOutside)!==!1;let d=[],w=!1;const h=e=>{d=e},L=e=>!!(e&&d.includes(e)),R=e=>!!(e instanceof Node&&d.some(o=>o===e||o instanceof Node&&e.contains(o))),q=e=>d.length===0?!0:e instanceof Element?R(e.querySelector('[aria-label="Main menu"]')):!1,F=e=>!(e&&"collapseOnClickOutside"in e&&e.collapseOnClickOutside===!1),W=(e,o,t)=>e?!0:L(o)?!1:F(o)?!0:q(t),$=()=>{w||typeof document>"u"||(w=!0,document.addEventListener("click",e=>{h(typeof e.composedPath=="function"?e.composedPath():e.target?[e.target]:[])},!0),document.addEventListener("keydown",()=>h([]),!0))};$();const y=e=>{e.flyoutOpenTimer&&(clearTimeout(e.flyoutOpenTimer),e.flyoutOpenTimer=null),e.collapseFlyoutTimer&&(clearTimeout(e.collapseFlyoutTimer),e.collapseFlyoutTimer=null)},E=e=>{y(e),e.dataIconDropdown&&(e.dataIconDropdown.menuVisible=!1)},l=(e,o)=>{e.dataIconDropdown&&(e.dataIconDropdown.disabled=o)},P=e=>{if(!e.dataIconDropdown)return;const o=e.dataIconDropdown.closest("modus-wc-side-navigation"),t=o==null?void 0:o.querySelector(".modus-wc-side-navigation"),n=e.dataIconDropdown.querySelector("modus-wc-button");if(!t||!n)return;const i=t.getBoundingClientRect(),c=n.getBoundingClientRect(),s=e.dataIconDropdown.getBoundingClientRect(),u=Math.max(c.right,s.right),S=Math.round(i.right-u+I);e.dataIconDropdown.menuOffset=S},U=(e,o=!1)=>{if(!x())return;y(e);const t=()=>{e.flyoutOpenTimer=null,e.dataIconDropdown&&(P(e),e.dataIconDropdown.menuVisible=!0)};o?e.flyoutOpenTimer=setTimeout(t,0):t()},V=e=>{const o=e.querySelector(".modus-wc-menu-dropdown"),t=e.querySelector(":scope > li");if(!o||!t)return;o.classList.remove("modus-wc-menu-dropdown-show"),t.classList.remove("modus-wc-menu-item-expanded"),t.classList.remove("modus-wc-menu-dropdown-show");const n=e;n&&"isExpanded"in n&&(n.isExpanded=!1)},B=e=>{const o=e.querySelector(".modus-wc-menu-dropdown"),t=e.querySelector(":scope > li");if(!o||!t||o.classList.contains("modus-wc-menu-dropdown-show"))return;o.classList.add("modus-wc-menu-dropdown-show"),t.classList.add("modus-wc-menu-item-expanded"),t.classList.add("modus-wc-menu-dropdown-show");const n=e;n&&"isExpanded"in n&&(n.isExpanded=!0)},T=e=>{const o=Array.from(e.querySelectorAll("modus-wc-tree-item"));for(const t of o)if(t.selected)return t;return null},H=e=>{const o=T(e);return o?o.getAttribute("value")==="data"?!0:!!o.closest('modus-wc-tree-item[value="data"] modus-wc-tree-menu'):!1},j=e=>{var o;return((o=T(e))==null?void 0:o.getAttribute("value"))==="data"},z=e=>{e.querySelectorAll("modus-wc-tree-item").forEach(o=>{const t=o;t.hasSubmenu&&typeof t.collapseSubmenu=="function"&&t.collapseSubmenu()})},ce=(e,o,t)=>{if(!e.detail){const n=v(o);b(n,!1),g(n)&&t.set(!0),z(o)}},se=(e,o,t,n)=>{E(t);const i=o.querySelectorAll("modus-wc-tree-item");if(e.detail){if(l(t,!0),i.forEach(c=>{const s=c;s.hasSubmenu&&(s.blockExpand=!1)}),H(o)){const c=o.querySelector('modus-wc-tree-item[value="data"]');c&&setTimeout(()=>B(c),0)}}else{const c=v(o);b(c,!1),g(c)&&n.set(!0),l(t,!1),i.forEach(s=>{const u=s;u.hasSubmenu&&(u.blockExpand=!0,V(s),typeof u.collapseSubmenu=="function"&&u.collapseSubmenu())}),j(o)&&(t.collapseFlyoutTimer=setTimeout(()=>{t.collapseFlyoutTimer=null,U(t)},M))}},ue=(e,o)=>{const t=e.target,n=t==null?void 0:t.closest(".layout-with-navbar"),i=n?n.querySelector("modus-wc-side-navigation"):document.querySelector("modus-wc-side-navigation");if(i&&!W(e.detail,i,t)){e.detail||(o.set(!1),O(e.detail,i,t));return}if(o.get()&&e.detail){o.set(!1);return}o.set(!1),i&&(i.expanded=e.detail)},me=e=>{E(e),l(e,!0),document.querySelectorAll("modus-wc-side-navigation.side-navigation modus-wc-tree-item").forEach(o=>{const t=o;t.hasSubmenu&&(t.blockExpand=!1)})};export{ce as A,U as B,E as C,A as S,M as W,b as a,Z as b,Q as c,X as d,J as e,v as f,K as g,oe as h,ee as i,G as j,O as k,a as l,m,_ as n,I as o,Y as p,te as q,ne as r,W as s,x as t,me as u,C as v,ie as w,ue as x,l as y,se as z};
