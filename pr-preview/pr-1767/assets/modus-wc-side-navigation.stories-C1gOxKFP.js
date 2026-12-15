import{w as ge}from"./decorator-Cv9na35H.js";import{b as g,A as fe}from"./lit-element-DgBvYnzn.js";import{o as w}from"./if-defined-BnVFTJ4o.js";import{n as L}from"./ref-Bw8asrgi.js";import{S as ne,a as ae,b as oe,c as se,d as ie,e as re,f as le,g as ce,h as de,i as ue,j as me,k as pe,l as ye,W as Se,m as _,n as b,r as Ce,s as $,o as xe,p as O,q as Ee,t as Ne,u as k,v as q}from"./modus-wc-side-navigation-with-tree-menu.story-handlers-B8UZesHJ.js";import{c as Te}from"./shadow-host-helper-DX0JvItv.js";import"./chunk-4XZ63LWV-C_wAuwg_.js";import"./v4-C6aID195.js";import"./directive-helpers-BZ4DLK7w.js";import"./directive-C_Rw-dL6.js";const Ie="1.15.0",he=`https://resources.connect.trimble.com/${Ie}/fonts/icon-font.min.css`,o=(t,p="",l="")=>["icon-font",t,l,p].filter(Boolean).join(" "),s={allProjects:"tc-icon-arrow-line-back",data:"tc-icon-layers",explorer:"tc-icon-explorer",folder:"tc-icon-folder",chevronRight:"tc-icon-chevron-right",views:"tc-icon-views",releases:"tc-icon-release",activity:"tc-icon-activity",bcfTopics:"tc-icon-bcf",fieldData:"tc-icon-fixed-point"},ve={avatarAlt:"User Avatar",avatarSrc:"https://i1.sndcdn.com/artworks-000405996468-wmh3uv-t500x500.jpg",email:"user@trimble.com",name:"Sonic the Hedgehog"},we={ai:!0,apps:!0,help:!0,mainMenu:!0,notifications:!0,search:!0,searchInput:!1,user:!0},Me=`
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
    margin-left: ${ne};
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
`,De=JSON.stringify(ve),Ae=JSON.stringify(we),_e=()=>`
<link rel="stylesheet" href="${he}" />

<style>
  ${Me}
  ${ae}
  ${oe}
  ${se}
  ${ie}
  ${re}
  ${le}
  ${ce}
</style>

<div class="layout-with-navbar">
  <modus-wc-navbar
    app-title="Modus App"
    class="navbar"
    id="connect-navbar"
    style="z-index: 2;"
  ></modus-wc-navbar>

  <div class="main-content-row">
    <!-- Optional Connect collapsed rail: custom-class="min-width: 15rem !important;" on side-navigation -->
    <modus-wc-side-navigation
      class="side-navigation"
      id="connect-side-nav"
      expanded="true"
      collapse-on-click-outside="true"
      mode="push"
      max-width="256px"
      target-content=".panel-content"
    >
      <modus-wc-tree-menu size="lg" aria-label="Project navigation">
        <modus-wc-tree-item label="All Projects" value="all-projects">
          <modus-wc-icon
            slot="start"
            aria-label="All Projects icon"
            name=""
            custom-class="${o(s.allProjects)}"
          ></modus-wc-icon>
        </modus-wc-tree-item>

        <!-- Data start slot: Connect uses flyout dropdown below.
             Modern/Classic: use <modus-wc-icon slot="start" name="master_data" size="sm" aria-label="Data icon"></modus-wc-icon> (no dropdown). -->
        <modus-wc-tree-item
          id="data-tree-item"
          label="Data"
          value="data"
          has-submenu="true"
        >
          <modus-wc-dropdown-menu
            slot="start"
            id="data-flyout-dropdown"
            menu-placement="right-start"
            menu-strategy="fixed"
            menu-offset="${de}"
            menu-size="lg"
            button-variant="borderless"
            custom-class="${ue}"
          >
            <modus-wc-icon
              slot="button"
              aria-label="Data icon"
              name=""
              custom-class="${o(s.data)}"
            ></modus-wc-icon>
            <modus-wc-menu-item slot="menu" label="Explorer" value="explorer" size="lg">
              <modus-wc-icon
                slot="start-icon"
                name=""
                custom-class="${o(s.explorer)}"
              ></modus-wc-icon>
            </modus-wc-menu-item>
            <modus-wc-menu-item slot="menu" label="Views" value="views" size="lg">
              <modus-wc-icon
                slot="start-icon"
                name=""
                custom-class="${o(s.views)}"
              ></modus-wc-icon>
            </modus-wc-menu-item>
            <modus-wc-menu-item slot="menu" label="Releases" value="releases" size="lg">
              <modus-wc-icon
                slot="start-icon"
                name=""
                custom-class="${o(s.releases)}"
              ></modus-wc-icon>
            </modus-wc-menu-item>
          </modus-wc-dropdown-menu>
          <modus-wc-tree-menu is-sub-menu="true">
            <modus-wc-tree-item
              label="Explorer"
              value="explorer"
              custom-class="${me}"
            >
              <modus-wc-icon
                slot="start"
                aria-label="Explorer icon"
                name=""
                custom-class="${o(s.explorer)}"
              ></modus-wc-icon>
              <!-- Explorer end-slot action: Connect only. Omit this block on Modern/Classic. -->
              <div slot="end" style="display: flex; align-items: stretch;">
                <div style="width: 1px; background: currentColor; opacity: 0.3;"></div>
                <modus-wc-dropdown-menu
                  button-variant="borderless"
                  button-size="sm"
                  menu-size="sm"
                  menu-placement="right-start"
                  menu-strategy="fixed"
                  menu-offset="0"
                  button-aria-label="Open folder"
                  custom-class="${pe}"
                >
                  <div slot="button" style="display: flex; align-items: center; gap: 2px;">
                    <modus-wc-icon
                      aria-label="Folder icon"
                      name=""
                      size="sm"
                      custom-class="${o(s.folder,_,"i16")}"
                    ></modus-wc-icon>
                    <modus-wc-icon
                      aria-label="Open submenu icon"
                      name=""
                      size="sm"
                      custom-class="${o(s.chevronRight,_,"i16")}"
                    ></modus-wc-icon>
                  </div>
                  <modus-wc-menu-item slot="menu" label="Rename" value="rename"></modus-wc-menu-item>
                  <modus-wc-menu-item slot="menu" label="Duplicate" value="duplicate"></modus-wc-menu-item>
                  <modus-wc-menu-item slot="menu" label="Delete" value="delete"></modus-wc-menu-item>
                </modus-wc-dropdown-menu>
              </div>
            </modus-wc-tree-item>
            <modus-wc-tree-item label="Views" value="views">
              <modus-wc-icon
                slot="start"
                aria-label="Views icon"
                name=""
                custom-class="${o(s.views)}"
              ></modus-wc-icon>
            </modus-wc-tree-item>
            <modus-wc-tree-item label="Releases" value="releases">
              <modus-wc-icon
                slot="start"
                aria-label="Releases icon"
                name=""
                custom-class="${o(s.releases)}"
              ></modus-wc-icon>
            </modus-wc-tree-item>
          </modus-wc-tree-menu>
        </modus-wc-tree-item>

        <modus-wc-tree-item label="Activity" value="activity">
          <modus-wc-icon
            slot="start"
            aria-label="Activity icon"
            name=""
            custom-class="${o(s.activity)}"
          ></modus-wc-icon>
        </modus-wc-tree-item>
        <modus-wc-tree-item label="BCF Topics" value="bcf-topics">
          <modus-wc-icon
            slot="start"
            aria-label="BCF Topics icon"
            name=""
            custom-class="${o(s.bcfTopics)}"
          ></modus-wc-icon>
        </modus-wc-tree-item>
        <modus-wc-tree-item label="Field Data" value="field-data">
          <modus-wc-icon
            slot="start"
            aria-label="Field Data icon"
            name=""
            custom-class="${o(s.fieldData)}"
          ></modus-wc-icon>
        </modus-wc-tree-item>
      </modus-wc-tree-menu>
    </modus-wc-side-navigation>

    <div class="panel-content">
      <h3>Side Navigation with Tree Menu</h3>
      <p>
        Connect theme demo: expand the side nav with the navbar hamburger.
        Data uses a flyout when collapsed and an inline submenu when expanded.
      </p>
    </div>
  </div>
</div>

<script>
  const SIDE_NAV_DATA_FLYOUT_MENU_GAP = ${ye};
  const SIDE_NAV_COLLAPSE_MS = ${Se};
  const WITH_TREE_MENU_NAVBAR_USER_CARD = ${De};
  const WITH_TREE_MENU_NAVBAR_VISIBILITY = ${Ae};

  const isConnectSideNavTheme = () => {
    const theme = document.documentElement.getAttribute('data-theme') ?? '';
    return theme === 'connect-light' || theme === 'connect-dark';
  };

  const sideNav = document.getElementById('connect-side-nav');
  const dataFlyoutDropdown = document.getElementById('data-flyout-dropdown');
  const dataTreeItem = document.getElementById('data-tree-item');

  let flyoutOpenTimer = null;
  let collapseFlyoutTimer = null;
  let expandedChangeReady = false;
  let suppressNextMenuOpen = false;
  let navbarClickPath = [];

  document.addEventListener(
    'click',
    (event) => {
      navbarClickPath =
        typeof event.composedPath === 'function'
          ? event.composedPath()
          : event.target
            ? [event.target]
            : [];
    },
    true
  );
  document.addEventListener(
    'keydown',
    () => {
      navbarClickPath = [];
    },
    true
  );

  const pathIncludesNode = (node) =>
    Boolean(
      node &&
        navbarClickPath.some(
          (target) =>
            target === node ||
            (target instanceof Node && node.contains(target))
        )
    );

  const shouldApplyMainMenuToSideNav = (detail) => {
    if (detail) return true;
    if (sideNav && navbarClickPath.includes(sideNav)) return false;
    if (sideNav?.collapseOnClickOutside !== false) return true;
    if (navbarClickPath.length === 0) return true;
    const navbar = document.getElementById('connect-navbar');
    return pathIncludesNode(
      navbar?.querySelector('[aria-label="Main menu"]') ?? null
    );
  };

  const cancelPendingFlyoutOpen = () => {
    if (flyoutOpenTimer) {
      clearTimeout(flyoutOpenTimer);
      flyoutOpenTimer = null;
    }
    if (collapseFlyoutTimer) {
      clearTimeout(collapseFlyoutTimer);
      collapseFlyoutTimer = null;
    }
  };

  const hideFlyout = () => {
    if (!isConnectSideNavTheme()) return;
    cancelPendingFlyoutOpen();
    if (dataFlyoutDropdown) {
      dataFlyoutDropdown.menuVisible = false;
    }
  };

  const setDataFlyoutDisabled = (disabled) => {
    if (!dataFlyoutDropdown) return;
    dataFlyoutDropdown.disabled = disabled;
  };

  const syncDataFlyoutMenuOffset = () => {
    if (!dataFlyoutDropdown) return;

    const sideNavHost = dataFlyoutDropdown.closest('modus-wc-side-navigation');
    const navPanel = sideNavHost?.querySelector('.modus-wc-side-navigation');
    const button = dataFlyoutDropdown.querySelector('modus-wc-button');

    if (!navPanel || !button) return;

    const navRect = navPanel.getBoundingClientRect();
    const btnRect = button.getBoundingClientRect();
    const triggerRect = dataFlyoutDropdown.getBoundingClientRect();
    const anchorRight = Math.max(btnRect.right, triggerRect.right);
    const offset = Math.round(
      navRect.right - anchorRight + SIDE_NAV_DATA_FLYOUT_MENU_GAP
    );

    dataFlyoutDropdown.menuOffset = offset;
  };

  const openDataFlyout = (defer = false) => {
    if (!isConnectSideNavTheme()) return;

    cancelPendingFlyoutOpen();

    const open = () => {
      flyoutOpenTimer = null;
      if (dataFlyoutDropdown) {
        syncDataFlyoutMenuOffset();
        dataFlyoutDropdown.menuVisible = true;
      }
    };

    if (defer) {
      flyoutOpenTimer = setTimeout(open, 0);
    } else {
      open();
    }
  };

  const initConnectNavbar = () => {
    const navbar = document.getElementById('connect-navbar');
    if (!navbar) return;

    navbar.userCard = WITH_TREE_MENU_NAVBAR_USER_CARD;
    navbar.visibility = WITH_TREE_MENU_NAVBAR_VISIBILITY;
  };

  const initDataFlyoutDisabled = () => {
    if (!dataFlyoutDropdown) return;
    if (!isConnectSideNavTheme()) {
      setDataFlyoutDisabled(true);
      return;
    }
    setDataFlyoutDisabled(Boolean(sideNav?.expanded));
  };

  const resetForNonConnectTheme = () => {
    hideFlyout();
    setDataFlyoutDisabled(true);
    sideNav?.querySelectorAll('modus-wc-tree-item').forEach((treeItem) => {
      if (treeItem.hasSubmenu) {
        treeItem.blockExpand = false;
      }
    });
  };

  new MutationObserver(() => {
    if (!isConnectSideNavTheme()) {
      resetForNonConnectTheme();
    }
  }).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });

  const getSelectedTreeItem = () => {
    const items = sideNav.querySelectorAll('modus-wc-tree-item');
    for (const item of items) {
      if (item.selected) return item;
    }
    return null;
  };

  const selectionInDataSection = () => {
    const selected = getSelectedTreeItem();
    if (!selected) return false;
    if (selected.getAttribute('value') === 'data') return true;
    return Boolean(
      selected.closest('modus-wc-tree-item[value="data"] modus-wc-tree-menu')
    );
  };

  const shouldOpenDataFlyoutOnCollapse = () =>
    getSelectedTreeItem()?.getAttribute('value') === 'data';

  const selectSubmenuParent = (dataItem) => {
    dataItem.selected = true;
    sideNav.querySelectorAll('modus-wc-tree-item').forEach((item) => {
      if (item !== dataItem) {
        item.selected = false;
      }
    });
  };

  const collapseSubmenuInline = (treeItem) => {
    const submenu = treeItem.querySelector('.modus-wc-menu-dropdown');
    const liElement = treeItem.querySelector(':scope > li');

    if (!submenu || !liElement) return;

    submenu.classList.remove('modus-wc-menu-dropdown-show');
    liElement.classList.remove('modus-wc-menu-item-expanded');
    liElement.classList.remove('modus-wc-menu-dropdown-show');

    if ('isExpanded' in treeItem) {
      treeItem.isExpanded = false;
    }
  };

  const openDataSubmenuInline = (dataItem) => {
    const submenu = dataItem.querySelector('.modus-wc-menu-dropdown');
    const liElement = dataItem.querySelector(':scope > li');

    if (
      !submenu ||
      !liElement ||
      submenu.classList.contains('modus-wc-menu-dropdown-show')
    ) {
      return;
    }

    submenu.classList.add('modus-wc-menu-dropdown-show');
    liElement.classList.add('modus-wc-menu-item-expanded');
    liElement.classList.add('modus-wc-menu-dropdown-show');

    if ('isExpanded' in dataItem) {
      dataItem.isExpanded = true;
    }
  };

  const collapseTreeSubmenus = () => {
    sideNav.querySelectorAll('modus-wc-tree-item').forEach((treeItem) => {
      if (treeItem.hasSubmenu && typeof treeItem.collapseSubmenu === 'function') {
        treeItem.collapseSubmenu();
      }
    });
  };

  const handleExpandedChangeConnect = (expanded) => {
    hideFlyout();

    const treeItems = sideNav.querySelectorAll('modus-wc-tree-item');

    if (expanded) {
      setDataFlyoutDisabled(true);
      treeItems.forEach((treeItem) => {
        if (treeItem.hasSubmenu) {
          treeItem.blockExpand = false;
        }
      });

      if (selectionInDataSection()) {
        const dataItem = sideNav.querySelector('modus-wc-tree-item[value="data"]');
        if (dataItem) {
          setTimeout(() => openDataSubmenuInline(dataItem), 0);
        }
      }
    } else {
      suppressNextMenuOpen = true;
      setDataFlyoutDisabled(false);

      treeItems.forEach((treeItem) => {
        if (treeItem.hasSubmenu) {
          treeItem.blockExpand = true;
          collapseSubmenuInline(treeItem);

          if (typeof treeItem.collapseSubmenu === 'function') {
            treeItem.collapseSubmenu();
          }
        }
      });

      if (shouldOpenDataFlyoutOnCollapse()) {
        collapseFlyoutTimer = setTimeout(() => {
          collapseFlyoutTimer = null;
          openDataFlyout();
        }, SIDE_NAV_COLLAPSE_MS);
      }
    }
  };

  const wireConnectSideNavDemo = () => {
    initConnectNavbar();
    initDataFlyoutDisabled();

    document
      .getElementById('connect-navbar')
      ?.addEventListener('mainMenuOpenChange', (e) => {
        if (sideNav && !shouldApplyMainMenuToSideNav(e.detail)) {
          if (!e.detail) {
            suppressNextMenuOpen = false;
          }
          return;
        }
        if (suppressNextMenuOpen && e.detail) {
          suppressNextMenuOpen = false;
          return;
        }
        suppressNextMenuOpen = false;
        sideNav.expanded = e.detail;
      });

    sideNav.addEventListener('expandedChange', (e) => {
      const connectTheme = isConnectSideNavTheme();

      if (!expandedChangeReady) {
        expandedChangeReady = true;
        if (connectTheme) {
          setDataFlyoutDisabled(Boolean(e.detail));
          if (!e.detail) {
            handleExpandedChangeConnect(false);
          }
        } else if (!e.detail) {
          suppressNextMenuOpen = true;
          collapseTreeSubmenus();
        }
        return;
      }

      if (!connectTheme) {
        if (!e.detail) {
          suppressNextMenuOpen = true;
          collapseTreeSubmenus();
        }
        return;
      }

      handleExpandedChangeConnect(e.detail);
    });

    if (!expandedChangeReady) {
      expandedChangeReady = true;
      if (isConnectSideNavTheme()) {
        setDataFlyoutDisabled(Boolean(sideNav.expanded));
        if (!sideNav.expanded) {
          handleExpandedChangeConnect(false);
        }
      }
    }

    dataTreeItem?.addEventListener('itemSelect', (e) => {
      if (e.target !== dataTreeItem) return;

      if (sideNav.expanded) {
        selectSubmenuParent(dataTreeItem);
        return;
      }

      if (isConnectSideNavTheme()) {
        openDataFlyout(true);
      }
    });

    sideNav.addEventListener('itemSelect', (e) => {
      const treeItem = e.target.closest('modus-wc-tree-item');
      if (!treeItem) return;

      const value = treeItem.getAttribute('value');
      if (value === 'data' && sideNav.expanded) {
        const dataItem = sideNav.querySelector(
          'modus-wc-tree-item[value="data"]'
        );
        if (dataItem) {
          selectSubmenuParent(dataItem);
        }
      }

      if (
        isConnectSideNavTheme() &&
        !sideNav.expanded &&
        treeItem.querySelector('modus-wc-tree-menu')
      ) {
        openDataFlyout(true);
      }
    });

    dataFlyoutDropdown?.addEventListener('itemSelect', (e) => {
      if (!isConnectSideNavTheme()) return;
      const value = e.detail?.value;
      if (!value) return;

      hideFlyout();

      const realItem = sideNav.querySelector(
        \`modus-wc-tree-item[value="\${value}"]\`
      );
      realItem
        ?.querySelector(':scope > li > .modus-wc-menu-item-interactive')
        ?.click();

      dataFlyoutDropdown
        ?.querySelector('modus-wc-button .modus-wc-btn')
        ?.blur();

      setTimeout(() => hideFlyout(), 0);
    });

    sideNav.querySelectorAll('modus-wc-dropdown-menu').forEach((dropdown) => {
      if (dropdown.id === 'data-flyout-dropdown') return;
      dropdown.addEventListener('itemSelect', () => {
        dropdown.menuVisible = false;
      });
    });
  };

  Promise.all([
    customElements.whenDefined('modus-wc-navbar'),
    customElements.whenDefined('modus-wc-side-navigation'),
  ]).then(wireConnectSideNavDemo);
<\/script>
`;var z=Object.freeze,Oe=Object.defineProperty,be=(t,p)=>z(Oe(t,"raw",{value:z(t.slice())})),P,B;const We={title:"Components/Side Navigation",component:"modus-wc-side-navigation",args:{"collapse-on-click-outside":!0,expanded:!1,"max-width":"256px",mode:"push","target-content":".panel-content"},argTypes:{"max-width":{control:{type:"text"},description:"Maximum width of the side navigation panel in an expanded state."},mode:{control:{type:"select"},options:["overlay","push"],description:"Display mode of the side navigation (overlay or push)."}},decorators:[ge],parameters:{layout:"padded",actions:{handles:["expandedChange","itemSelect"]}}},I={render:t=>{const p=l=>{const n=l.target,i=n==null?void 0:n.closest(".layout-with-navbar");let c;i?c=i.querySelector("modus-wc-side-navigation"):c=document.querySelector("modus-wc-side-navigation"),c&&$(!!l.detail,c,n)&&(c.expanded=!!l.detail)};return g(P||(P=be([`
      <style>
        .layout-with-navbar {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .main-content-row {
          display: flex;
          flex: 1;
          overflow: hidden;
        }
        .modus-wc-menu-item-labels {
          padding: 0 16px;
        }
        .navbar {
          box-shadow: none;
        }
        .panel-content {
          margin-left: 4rem;
          padding: 10px;
        }
        .side-navigation {
          height: 500px;
          align-self: flex-start;
          position: relative;
        }
      </style>
      <div class="layout-with-navbar">
        <modus-wc-navbar
          app-title="Modus App"
          class="navbar"
          @mainMenuOpenChange=`,`
          .userCard=`,`
          .visibility=`,`
          style="z-index: 2;"
        ></modus-wc-navbar>
        <div class="main-content-row">
          <modus-wc-side-navigation
            class="side-navigation"
            collapse-on-click-outside=`,`
            custom-class=`,`
            expanded=`,`
            max-width=`,`
            mode=`,`
            target-content=`,`
          >
            <modus-wc-menu size="lg">
              <modus-wc-menu-item label="home" selected>
                <modus-wc-icon slot="start-icon" name="home"></modus-wc-icon>
              </modus-wc-menu-item>
              <modus-wc-menu-item label="profile">
                <modus-wc-icon slot="start-icon" name="person"></modus-wc-icon>
              </modus-wc-menu-item>
              <modus-wc-menu-item label="settings">
                <modus-wc-icon slot="start-icon" name="gears"></modus-wc-icon>
              </modus-wc-menu-item>
            </modus-wc-menu>
          </modus-wc-side-navigation>
          <div class="panel-content">
            <div id="overview">
              <p>
                The side navigation of an application provides context through
                accessible menu options and positions a consistent component to
                connect to various pages in the application.
              </p>
              <p>
                The side navigation is a collapsible side content of the site’s
                pages. It is located alongside the page’s primary content. The
                component is designed to add side content to a fullscreen
                application. It is activated through the “hamburger” menu in the
                Navbar.
              </p>
            </div>
          </div>
        </div>
      </div>
      <script>
        // Added this block to demonstrate how to handle menu selection, side navigation toggle, and navbar visibility settings using JavaScript.
        // const menuItems = document.querySelectorAll('modus-wc-menu-item');
        // menuItems.forEach((item) => {
        //   item.addEventListener('itemSelect', () => {
        //     menuItems.forEach((i) => i.removeAttribute('selected'));
        //     item.setAttribute('selected', '');
        //   });
        // });
        // const handleMenuOpenChange = (e) => {
        //   const eventSource = e.target;
        //   const storyContainer = eventSource?.closest('.layout-with-navbar');

        //   let sideNav;

        //   if (storyContainer) {
        //     sideNav = storyContainer.querySelector('modus-wc-side-navigation');
        //   } else {
        //     sideNav = document.querySelector('modus-wc-side-navigation');
        //   }

        //   if (sideNav) {
        //     sideNav.expanded = e.detail;
        //   }
        // };

        // const visibility = {
        //   ai: true,
        //   apps: true,
        //   help: true,
        //   mainMenu: true,
        //   notifications: true,
        //   search: true,
        //   searchInput: false,
        //   user: true,
        // };

        // const userCard = {
        //   avatarAlt: 'User Avatar',
        //   avatarSrc:
        //     'https://i1.sndcdn.com/artworks-000405996468-wmh3uv-t500x500.jpg',
        //   email: 'user@trimble.com',
        //   name: 'Sonic the Hedgehog',
        // };

        // const navbar = document.querySelector('modus-wc-navbar');
        // const sideNav = document.querySelector('modus-wc-side-navigation');
        // navbar.visibility = visibility;
        // navbar.userCard = userCard;
        // navbar.addEventListener('mainMenuOpenChange', handleMenuOpenChange);
      <\/script>
    `])),p,{avatarAlt:"User Avatar",avatarSrc:"https://i1.sndcdn.com/artworks-000405996468-wmh3uv-t500x500.jpg",email:"user@trimble.com",name:"Sonic the Hedgehog"},{ai:!0,apps:!0,help:!0,mainMenu:!0,notifications:!0,search:!0,searchInput:!1,user:!0},t["collapse-on-click-outside"],w(t["custom-class"]),t.expanded,t["max-width"],w(t.mode),w(t["target-content"]))}},M={render:t=>{const p=n=>{const i=n.target,c=i==null?void 0:i.closest(".layout-with-navbar");let m;c&&(m=c.querySelector("modus-wc-side-navigation"),m&&$(!!n.detail,m,i)&&(m.expanded=!!n.detail))},l=n=>{n.detail||n.target.querySelectorAll("modus-wc-menu-item").forEach(m=>{const u=m;u.hasSubmenu&&typeof u.collapseSubmenu=="function"&&u.collapseSubmenu()})};return g(B||(B=be([`
      <style>
        .layout-with-navbar {
          box-shadow: rgba(36, 35, 45, 0.3) 1px 0 4px;
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .main-content-row {
          display: flex;
          flex: 1;
          overflow: hidden;
        }

        .panel-content {
          margin-left: 4rem;
          padding: 10px;
        }

        .side-navigation {
          align-self: flex-start;
          height: 500px;
          position: relative;
        }
        .flex-right {
          float: right;
          display: flex;
          margin-left: 50px;
        }

        .flex-right:hover {
          background-color: unset;
        }
        .flex-right:active {
          background-color: unset;
        }
      </style>

      <div class="layout-with-navbar">
        <modus-wc-navbar
          app-title="Modus App"
          class="navbar"
          id="main-navbar"
          @mainMenuOpenChange=`,`
          .userCard=`,`
          .visibility=`,`
          style="z-index: 2;"
        ></modus-wc-navbar>
        <div class="main-content-row">
          <modus-wc-side-navigation
            class="side-navigation"
            collapse-on-click-outside=`,`
            custom-class=`,`
            expanded=`,`
            id="main-side-nav"
            max-width=`,`
            mode=`,`
            target-content=`,`
            @expandedChange=`,`
          >
            <modus-wc-menu>
              <li>
                <div class="flex-right">
                  <modus-wc-button custom-class="menu-icon" color="tertiary">
                    <modus-wc-icon
                      name="filter"
                      size="xs"
                      variant="solid"
                    ></modus-wc-icon>
                  </modus-wc-button>
                  <modus-wc-button custom-class="menu-icon" color="tertiary">
                    <modus-wc-icon
                      name="settings"
                      size="xs"
                      variant="solid"
                    ></modus-wc-icon>
                  </modus-wc-button>
                  <modus-wc-button custom-class="menu-icon" color="tertiary">
                    <modus-wc-icon
                      name="more_vertical"
                      size="xs"
                      variant="solid"
                    ></modus-wc-icon>
                  </modus-wc-button>
                </div>
              </li>
              <modus-wc-menu-item
                label="Charts"
                id="charts-menu"
                .hasSubmenu=`,`
                value="charts"
              >
                <modus-wc-icon
                  slot="start-icon"
                  decorative="true"
                  name="bar_graph"
                ></modus-wc-icon>
                <modus-wc-menu .isSubMenu=`,` id="charts-submenu">
                  <modus-wc-menu-item label="Bar Chart" value="bar-chart">
                  </modus-wc-menu-item>
                  <modus-wc-menu-item label="Line Chart" value="line-chart">
                  </modus-wc-menu-item>
                </modus-wc-menu>
              </modus-wc-menu-item>

              <modus-wc-menu-item label="Calendar" value="calendar">
                <modus-wc-icon
                  slot="start-icon"
                  decorative="true"
                  name="calendar"
                ></modus-wc-icon>
              </modus-wc-menu-item>

              <modus-wc-menu-item
                label="Reports"
                .hasSubmenu=`,`
                id="reports-menu"
                value="reports"
              >
                <modus-wc-icon
                  slot="start-icon"
                  decorative="true"
                  name="master_data"
                ></modus-wc-icon>
                <modus-wc-menu .isSubMenu=`,` id="reports-submenu">
                  <modus-wc-menu-item
                    label="Monthly Report"
                    value="monthly-report"
                  >
                  </modus-wc-menu-item>
                  <modus-wc-menu-item
                    label="Annual Report"
                    value="annual-report"
                  >
                  </modus-wc-menu-item>
                </modus-wc-menu>
              </modus-wc-menu-item>
            </modus-wc-menu>
          </modus-wc-side-navigation>
          <div class="panel-content">
            <div id="overview">
              <h3>Side Navigation with Submenu</h3>
              <p>
                This example demonstrates the side navigation component with
                submenus, allowing for a more organized and hierarchical
                navigation structure.
              </p>
              <p>
                When the side navigation closes, the expandedChange event is
                used to call the collapseSubmenu() method on each menu item.
                This keeps the side navigation component generic while allowing
                the story to coordinate behavior between components.
              </p>
              <p>
                Menu items inside a collapsed side nav cannot expand their
                submenus, ensuring a consistent user experience.
              </p>
            </div>
          </div>
        </div>
      </div>
      <script>
        // const handleMenuOpenChange = (e) => {
        //   const eventSource = e.target;
        //   const storyContainer = eventSource?.closest('.layout-with-navbar');
        //   let sideNav;

        //   if (storyContainer) {
        //     sideNav = storyContainer.querySelector('modus-wc-side-navigation');
        //   } else {
        //     sideNav = document.querySelector('modus-wc-side-navigation');
        //   }

        //   if (sideNav) {
        //     sideNav.expanded = e.detail;
        //   }
        // };

        // const handleExpandedChange = (e) => {
        //   // Collapse all menu items when side nav closes
        //   if (!e.detail) {
        //     const eventSource = e.target;
        //     const menuItems =
        //       eventSource.querySelectorAll('modus-wc-menu-item');
        //     menuItems.forEach((menuItem) => {
        //       if (
        //         menuItem.hasSubmenu &&
        //         typeof menuItem.collapseSubmenu === 'function'
        //       ) {
        //         menuItem.collapseSubmenu();
        //       }
        //     });
        //   }
        // };
        //  // Adding event listeners and setting properties here as the storybook initially does not load them
        //  document.addEventListener('DOMContentLoaded', () => {
        //     const navbar = document.querySelector('#main-navbar');
        //     const sideNav = document.querySelector('#main-side-nav');
        //     const chartsMenu = document.querySelector('#charts-menu');
        //     const reportsMenu = document.querySelector('#reports-menu');
        //     const chartsSubMenu = document.querySelector('#charts-submenu');
        //     const reportsSubMenu = document.querySelector('#reports-submenu');

        //     if (navbar) {
        //       // Set navbar properties
        //       navbar.userCard = {
        //         avatarAlt: 'User Avatar',
        //         avatarSrc:
        //           'https://i1.sndcdn.com/artworks-000405996468-wmh3uv-t500x500.jpg',
        //         email: 'user@trimble.com',
        //         name: 'Sonic the Hedgehog',
        //       };

        //       navbar.visibility = {
        //         ai: true,
        //         apps: true,
        //         help: true,
        //         mainMenu: true,
        //         notifications: true,
        //         search: true,
        //         searchInput: false,
        //         user: true,
        //       };

        //       navbar.addEventListener('mainMenuOpenChange', handleMenuOpenChange);
        //     }

        //     if (sideNav) {
        //       sideNav.addEventListener('expandedChange', handleExpandedChange);
        //     }

        //     // Set hasSubmenu property for menu items with submenus
        //     [chartsMenu, reportsMenu].forEach((menuItem) => {
        //       if (menuItem) {
        //         menuItem.hasSubmenu = true;
        //       }
        //     });

        //     // Set isSubMenu for all submenu elements
        //     [chartsSubMenu, reportsSubMenu].forEach((submenu) => {
        //       if (submenu) {
        //         submenu.isSubMenu = true;
        //       }
        //     });
        //   });
        //
      <\/script>
    `])),p,{avatarAlt:"User Avatar",avatarSrc:"https://i1.sndcdn.com/artworks-000405996468-wmh3uv-t500x500.jpg",email:"user@trimble.com",name:"Sonic the Hedgehog"},{ai:!0,apps:!0,help:!0,mainMenu:!0,notifications:!0,search:!0,searchInput:!1,user:!0},t["collapse-on-click-outside"],w(t["custom-class"]),t.expanded,t["max-width"],w(t.mode),w(t["target-content"]),l,!0,!0,!0,!0)}};let H=!1;const d={dataIconDropdown:null,flyoutOpenTimer:null,collapseFlyoutTimer:null};let W=!1;const D={args:{expanded:!0},parameters:{docs:{description:{story:"This story is theme-specific: markup and styles differ between Connect and Modern/Classic. After changing the theme in the Storybook toolbar, re-render the story so it re-renders with the correct layout. Show code is a self-contained Connect copy-paste snippet (navbar, layout, and wiring included)."},source:{code:_e()}}},render:(t,p)=>{var x;let l=!1;const n={get:()=>l,set:e=>{l=e}},i=(x=p.globals)==null?void 0:x.theme,c=i?i==="connect-light"||i==="connect-dark":b();!W&&typeof document<"u"&&(W=!0,new MutationObserver(()=>{b()||Ce(d)}).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}));const m=(e,a)=>{a.selected=!0,e.querySelectorAll("modus-wc-tree-item").forEach(r=>{r!==a&&(r.selected=!1)})},u=e=>{xe(e,n)},C=e=>{const a=e.target;if(!H){H=!0,b()&&O(d,!!e.detail);return}b()?Ee(e,a,d,n):Ne(e,a,n)},f=e=>{const a=e.target.closest("modus-wc-tree-item");if(!a)return;const r=a.closest("modus-wc-side-navigation");if(!r)return;const h=a.getAttribute("value"),v=r.expanded;if(h==="data"){const E=r.querySelector('modus-wc-tree-item[value="data"]');E&&v&&m(r,E)}b()&&!v&&a.querySelector("modus-wc-tree-menu")&&k(d,!0)},N=e=>{var v,E,F,R;if(!b())return;const a=(v=e.detail)==null?void 0:v.value;if(!a||!d.dataIconDropdown)return;q(d);const r=d.dataIconDropdown.closest("modus-wc-side-navigation"),h=r==null?void 0:r.querySelector(`modus-wc-tree-item[value="${a}"]`);h&&((E=h.querySelector(":scope > li > .modus-wc-menu-item-interactive"))==null||E.click()),(R=(F=d.dataIconDropdown)==null?void 0:F.querySelector("modus-wc-button .modus-wc-btn"))==null||R.blur(),setTimeout(()=>q(d),0)},T=e=>{console.log("Action:",e.detail.value);const a=e.target.closest("modus-wc-dropdown-menu");a&&(a.menuVisible=!1)},y=e=>{e&&(e.hasAttribute("data-flyout-wired")||(e.setAttribute("data-flyout-wired",""),e.addEventListener("itemSelect",a=>{if(a.target!==e)return;const r=e.closest("modus-wc-side-navigation");if(r){if(r.expanded){m(r,e);return}b()&&k(d,!0)}})))},S=e=>{if(!e){d.dataIconDropdown=null;return}if(d.dataIconDropdown=e,!b()){O(d,!0);return}const a=d.dataIconDropdown.closest("modus-wc-side-navigation"),r=a==null?void 0:a.expanded;O(d,!!r)};return g`
      <link rel="stylesheet" href=${he} />
      <style>
        .layout-with-navbar {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .main-content-row {
          display: flex;
          flex: 1;
          overflow: hidden;
        }
        .panel-content {
          margin-left: ${c?ne:"4rem"};
          padding: 10px;
        }
        .side-navigation {
          height: 500px;
          align-self: flex-start;
          position: relative;
        }
        ${ae}
        ${oe}
        ${se}
        ${ie}
        ${re}
        ${le}
        ${ce}
      </style>
      <div class="layout-with-navbar">
        <modus-wc-navbar
          app-title="Modus App"
          class="navbar"
          @mainMenuOpenChange=${u}
          .userCard=${ve}
          .visibility=${we}
          style="z-index: 2;"
        ></modus-wc-navbar>
        <div class="main-content-row">
          <modus-wc-side-navigation
            class="side-navigation"
            collapse-on-click-outside=${t["collapse-on-click-outside"]}
            custom-class=${w(t["custom-class"])}
            expanded=${t.expanded}
            max-width=${t["max-width"]}
            mode=${w(t.mode)}
            target-content=${w(t["target-content"])}
            @expandedChange=${C}
            @itemSelect=${f}
          >
            <modus-wc-tree-menu size="lg" aria-label="Project navigation">
              <modus-wc-tree-item label="All Projects" value="all-projects">
                <modus-wc-icon
                  slot="start"
                  aria-label="All Projects icon"
                  name=""
                  custom-class=${o(s.allProjects)}
                ></modus-wc-icon>
              </modus-wc-tree-item>
              <modus-wc-tree-item
                ${L(y)}
                label="Data"
                value="data"
                has-submenu="true"
              >
                ${c?g`
                      <modus-wc-dropdown-menu
                        slot="start"
                        ${L(S)}
                        menu-placement="right-start"
                        menu-strategy="fixed"
                        menu-offset=${de}
                        menu-size="lg"
                        button-variant="borderless"
                        custom-class=${ue}
                        @itemSelect=${N}
                      >
                        <modus-wc-icon
                          aria-label="Data icon"
                          name=""
                          slot="button"
                          custom-class=${o(s.data)}
                        ></modus-wc-icon>
                        <modus-wc-menu-item
                          slot="menu"
                          label="Explorer"
                          value="explorer"
                          size="lg"
                        >
                          <modus-wc-icon
                            slot="start-icon"
                            name=""
                            custom-class=${o(s.explorer)}
                          ></modus-wc-icon>
                        </modus-wc-menu-item>
                        <modus-wc-menu-item
                          slot="menu"
                          label="Views"
                          value="views"
                          size="lg"
                        >
                          <modus-wc-icon
                            slot="start-icon"
                            name=""
                            custom-class=${o(s.views)}
                          ></modus-wc-icon>
                        </modus-wc-menu-item>
                        <modus-wc-menu-item
                          slot="menu"
                          label="Releases"
                          value="releases"
                          size="lg"
                        >
                          <modus-wc-icon
                            slot="start-icon"
                            name=""
                            custom-class=${o(s.releases)}
                          ></modus-wc-icon>
                        </modus-wc-menu-item>
                      </modus-wc-dropdown-menu>
                    `:g`
                      <modus-wc-icon
                        slot="start"
                        aria-label="Data icon"
                        name="master_data"
                        size="sm"
                      ></modus-wc-icon>
                    `}
                <modus-wc-tree-menu is-sub-menu="true">
                  <modus-wc-tree-item
                    label="Explorer"
                    value="explorer"
                    custom-class=${me}
                  >
                    <modus-wc-icon
                      slot="start"
                      aria-label="Explorer icon"
                      name=""
                      custom-class=${o(s.explorer)}
                    ></modus-wc-icon>
                    ${c?g`
                          <div
                            slot="end"
                            style="display: flex; align-items: stretch;"
                          >
                            <div
                              style="width: 1px; background: currentColor; opacity: 0.3;"
                            ></div>
                            <modus-wc-dropdown-menu
                              button-variant="borderless"
                              button-size="sm"
                              menu-size="sm"
                              menu-placement="right-start"
                              menu-strategy="fixed"
                              menu-offset="0"
                              button-aria-label="Open folder"
                              custom-class=${pe}
                              @itemSelect=${T}
                            >
                              <div
                                slot="button"
                                style="display: flex; align-items: center; gap: 2px;"
                              >
                                <modus-wc-icon
                                  aria-label="Folder icon"
                                  name=""
                                  size="sm"
                                  custom-class=${o(s.folder,_,"i16")}
                                ></modus-wc-icon>
                                <modus-wc-icon
                                  aria-label="Open submenu icon"
                                  name=""
                                  size="sm"
                                  custom-class=${o(s.chevronRight,_,"i16")}
                                ></modus-wc-icon>
                              </div>
                              <modus-wc-menu-item
                                slot="menu"
                                label="Rename"
                                value="rename"
                              ></modus-wc-menu-item>
                              <modus-wc-menu-item
                                slot="menu"
                                label="Duplicate"
                                value="duplicate"
                              ></modus-wc-menu-item>
                              <modus-wc-menu-item
                                slot="menu"
                                label="Delete"
                                value="delete"
                              ></modus-wc-menu-item>
                            </modus-wc-dropdown-menu>
                          </div>
                        `:fe}
                  </modus-wc-tree-item>
                  <modus-wc-tree-item label="Views" value="views">
                    <modus-wc-icon
                      slot="start"
                      aria-label="Views icon"
                      name=""
                      custom-class=${o(s.views)}
                    ></modus-wc-icon>
                  </modus-wc-tree-item>
                  <modus-wc-tree-item label="Releases" value="releases">
                    <modus-wc-icon
                      slot="start"
                      aria-label="Releases icon"
                      name=""
                      custom-class=${o(s.releases)}
                    ></modus-wc-icon>
                  </modus-wc-tree-item>
                </modus-wc-tree-menu>
              </modus-wc-tree-item>
              <modus-wc-tree-item label="Activity" value="activity">
                <modus-wc-icon
                  slot="start"
                  aria-label="Activity icon"
                  name=""
                  custom-class=${o(s.activity)}
                ></modus-wc-icon>
              </modus-wc-tree-item>
              <modus-wc-tree-item label="BCF Topics" value="bcf-topics">
                <modus-wc-icon
                  slot="start"
                  aria-label="BCF Topics icon"
                  name=""
                  custom-class=${o(s.bcfTopics)}
                ></modus-wc-icon>
              </modus-wc-tree-item>
              <modus-wc-tree-item label="Field Data" value="field-data">
                <modus-wc-icon
                  slot="start"
                  aria-label="Field Data icon"
                  name=""
                  custom-class=${o(s.fieldData)}
                ></modus-wc-icon>
              </modus-wc-tree-item>
            </modus-wc-tree-menu>
          </modus-wc-side-navigation>
          <div class="panel-content">
            <h3>Side Navigation with Tree Menu</h3>
            <p>
              <strong>Theme switch:</strong> This story renders different markup
              and CSS per theme (Connect vs Modern/Classic). After you change
              the theme in the Storybook toolbar, refresh or re-open this story
              so it re-renders; otherwise layout and behavior may not match the
              selected theme.
            </p>
            <p>
              This example replicates Trimble project navigation using
              modus-wc-tree-menu and modus-wc-tree-item. Switch the Storybook
              theme toolbar to compare behavior: <strong>Connect</strong> uses a
              collapsed-rail flyout for the Data row;
              <strong>Modern</strong> and <strong>Classic</strong> use the
              built-in inline collapsible submenu (no flyout).
            </p>
            <p>
              On Connect, when the side nav is collapsed, Data uses
              <code>block-expand</code> and a start-slot flyout dropdown. On
              Modern/Classic, Data uses a standard start icon and expands or
              collapses its submenu inline when the side nav is expanded.
            </p>
            <p>
              The Explorer end-slot action uses modus-wc-dropdown-menu (Connect
              themes only for layout styling). Expand the side nav with the
              navbar hamburger to reveal labels and that action.
            </p>
          </div>
        </div>
      </div>
    `}},A={render:t=>{if(!customElements.get("side-navigation-shadow-host")){const p=Te({componentTag:"modus-wc-side-navigation",propsMapper:(l,n)=>{const i=n;if(i.customClass=l["custom-class"]||"",i.expanded=!!l.expanded,i.maxWidth=l["max-width"]||"256px",i.collapseOnClickOutside=!!l["collapse-on-click-outside"],i.mode=l.mode||"overlay",i.targetContent=l["target-content"]||"",!n.hasAttribute("data-layout-built")){n.setAttribute("data-layout-built","");const c=n.getRootNode(),m=n.parentElement;n.className="side-navigation",n.style.cssText="height: 500px; align-self: flex-start; position: relative;";const u=document.createElement("modus-wc-navbar");u.setAttribute("style","z-index: 2;"),u.className="navbar",u.userCard={avatarAlt:"User Avatar",avatarSrc:"https://i1.sndcdn.com/artworks-000405996468-wmh3uv-t500x500.jpg",email:"user@trimble.com",name:"Sonic the Hedgehog"},u.visibility={ai:!0,apps:!0,help:!0,mainMenu:!0,notifications:!0,search:!0,searchInput:!1,user:!0};const C=document.createElement("modus-wc-menu");C.setAttribute("size","lg"),[{label:"home",icon:"home",selected:!0},{label:"profile",icon:"person",selected:!1},{label:"settings",icon:"gears",selected:!1}].forEach(({label:e,icon:a,selected:r})=>{const h=document.createElement("modus-wc-menu-item");h.setAttribute("label",e),r&&h.setAttribute("selected","");const v=document.createElement("modus-wc-icon");v.setAttribute("slot","start-icon"),v.setAttribute("name",a),h.appendChild(v),C.appendChild(h)}),n.appendChild(C),u.addEventListener("mainMenuOpenChange",e=>{const a=e;$(a.detail,n,u)&&(n.expanded=a.detail)});const f=document.createElement("div");f.className="panel-content";const N=document.createElement("p");N.textContent="The side navigation of an application provides context through accessible menu options and positions a consistent component to connect to various pages in the application.";const T=document.createElement("p");T.textContent=`The side navigation is a collapsible side content of the site's pages. It is located alongside the page's primary content. The component is designed to add side content to a fullscreen application. It is activated through the "hamburger" menu in the Navbar.`,f.appendChild(N),f.appendChild(T);const y=document.createElement("div");y.className="main-content-row",y.appendChild(n),y.appendChild(f);const S=document.createElement("div");S.className="layout-with-navbar",S.appendChild(u),S.appendChild(y),m.appendChild(S);const x=document.createElement("style");x.textContent=`
                .layout-with-navbar {
                  display: flex;
                  flex-direction: column;
                  height: 100%;
                }
                .main-content-row {
                  display: flex;
                  flex: 1;
                  overflow: hidden;
                }
                .navbar {
                  box-shadow: none;
                }
                .panel-content {
                  margin-left: 4rem;
                  padding: 10px;
                }
                .side-navigation {
                  height: 500px;
                  align-self: flex-start;
                  position: relative;
                }
              `,c.appendChild(x)}}});customElements.define("side-navigation-shadow-host",p)}return g`<side-navigation-shadow-host
      .props=${{...t}}
    ></side-navigation-shadow-host>`}};var V,U,j;I.parameters={...I.parameters,docs:{...(V=I.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: args => {
    const handleMenuOpenChange = (e: CustomEvent) => {
      const eventSource = e.target as HTMLElement;
      const storyContainer = eventSource?.closest('.layout-with-navbar');
      let sideNav: Element | null;
      if (storyContainer) {
        sideNav = storyContainer.querySelector('modus-wc-side-navigation');
      } else {
        sideNav = document.querySelector('modus-wc-side-navigation');
      }
      if (sideNav && shouldApplyMainMenuToSideNav(Boolean(e.detail), sideNav, eventSource)) {
        (sideNav as HTMLElement & {
          expanded: boolean;
        }).expanded = Boolean(e.detail);
      }
    };
    return html\`
      <style>
        .layout-with-navbar {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .main-content-row {
          display: flex;
          flex: 1;
          overflow: hidden;
        }
        .modus-wc-menu-item-labels {
          padding: 0 16px;
        }
        .navbar {
          box-shadow: none;
        }
        .panel-content {
          margin-left: 4rem;
          padding: 10px;
        }
        .side-navigation {
          height: 500px;
          align-self: flex-start;
          position: relative;
        }
      </style>
      <div class="layout-with-navbar">
        <modus-wc-navbar
          app-title="Modus App"
          class="navbar"
          @mainMenuOpenChange=\${handleMenuOpenChange}
          .userCard=\${{
      avatarAlt: 'User Avatar',
      avatarSrc: 'https://i1.sndcdn.com/artworks-000405996468-wmh3uv-t500x500.jpg',
      email: 'user@trimble.com',
      name: 'Sonic the Hedgehog'
    }}
          .visibility=\${{
      ai: true,
      apps: true,
      help: true,
      mainMenu: true,
      notifications: true,
      search: true,
      searchInput: false,
      user: true
    }}
          style="z-index: 2;"
        ></modus-wc-navbar>
        <div class="main-content-row">
          <modus-wc-side-navigation
            class="side-navigation"
            collapse-on-click-outside=\${args['collapse-on-click-outside']}
            custom-class=\${ifDefined(args['custom-class'])}
            expanded=\${args.expanded}
            max-width=\${args['max-width']}
            mode=\${ifDefined(args.mode)}
            target-content=\${ifDefined(args['target-content'])}
          >
            <modus-wc-menu size="lg">
              <modus-wc-menu-item label="home" selected>
                <modus-wc-icon slot="start-icon" name="home"></modus-wc-icon>
              </modus-wc-menu-item>
              <modus-wc-menu-item label="profile">
                <modus-wc-icon slot="start-icon" name="person"></modus-wc-icon>
              </modus-wc-menu-item>
              <modus-wc-menu-item label="settings">
                <modus-wc-icon slot="start-icon" name="gears"></modus-wc-icon>
              </modus-wc-menu-item>
            </modus-wc-menu>
          </modus-wc-side-navigation>
          <div class="panel-content">
            <div id="overview">
              <p>
                The side navigation of an application provides context through
                accessible menu options and positions a consistent component to
                connect to various pages in the application.
              </p>
              <p>
                The side navigation is a collapsible side content of the site’s
                pages. It is located alongside the page’s primary content. The
                component is designed to add side content to a fullscreen
                application. It is activated through the “hamburger” menu in the
                Navbar.
              </p>
            </div>
          </div>
        </div>
      </div>
      <script>
        // Added this block to demonstrate how to handle menu selection, side navigation toggle, and navbar visibility settings using JavaScript.
        // const menuItems = document.querySelectorAll('modus-wc-menu-item');
        // menuItems.forEach((item) => {
        //   item.addEventListener('itemSelect', () => {
        //     menuItems.forEach((i) => i.removeAttribute('selected'));
        //     item.setAttribute('selected', '');
        //   });
        // });
        // const handleMenuOpenChange = (e) => {
        //   const eventSource = e.target;
        //   const storyContainer = eventSource?.closest('.layout-with-navbar');

        //   let sideNav;

        //   if (storyContainer) {
        //     sideNav = storyContainer.querySelector('modus-wc-side-navigation');
        //   } else {
        //     sideNav = document.querySelector('modus-wc-side-navigation');
        //   }

        //   if (sideNav) {
        //     sideNav.expanded = e.detail;
        //   }
        // };

        // const visibility = {
        //   ai: true,
        //   apps: true,
        //   help: true,
        //   mainMenu: true,
        //   notifications: true,
        //   search: true,
        //   searchInput: false,
        //   user: true,
        // };

        // const userCard = {
        //   avatarAlt: 'User Avatar',
        //   avatarSrc:
        //     'https://i1.sndcdn.com/artworks-000405996468-wmh3uv-t500x500.jpg',
        //   email: 'user@trimble.com',
        //   name: 'Sonic the Hedgehog',
        // };

        // const navbar = document.querySelector('modus-wc-navbar');
        // const sideNav = document.querySelector('modus-wc-side-navigation');
        // navbar.visibility = visibility;
        // navbar.userCard = userCard;
        // navbar.addEventListener('mainMenuOpenChange', handleMenuOpenChange);
      <\/script>
    \`;
  }
}`,...(j=(U=I.parameters)==null?void 0:U.docs)==null?void 0:j.source}}};var Y,J,G;M.parameters={...M.parameters,docs:{...(Y=M.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  render: args => {
    const handleMenuOpenChange = (e: CustomEvent) => {
      const eventSource = e.target as HTMLElement;
      const storyContainer = eventSource?.closest('.layout-with-navbar');
      let sideNav: HTMLElement | null;
      if (storyContainer) {
        sideNav = storyContainer.querySelector('modus-wc-side-navigation');
        if (sideNav && shouldApplyMainMenuToSideNav(Boolean(e.detail), sideNav, eventSource)) {
          // Toggle the side nav state (navbar and side nav can be out of sync)
          (sideNav as HTMLElement & {
            expanded: boolean;
          }).expanded = Boolean(e.detail);
        }
      }
    };
    const handleExpandedChange = (e: CustomEvent) => {
      // Collapse all menu items when side nav closes
      if (!e.detail) {
        const eventSource = e.target as HTMLElement;
        const menuItems = eventSource.querySelectorAll('modus-wc-menu-item');
        menuItems.forEach(menuItem => {
          const item = menuItem as unknown as {
            hasSubmenu?: boolean;
            collapseSubmenu?: () => Promise<void>;
          };
          if (item.hasSubmenu && typeof item.collapseSubmenu === 'function') {
            void item.collapseSubmenu();
          }
        });
      }
    };
    return html\`
      <style>
        .layout-with-navbar {
          box-shadow: rgba(36, 35, 45, 0.3) 1px 0 4px;
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .main-content-row {
          display: flex;
          flex: 1;
          overflow: hidden;
        }

        .panel-content {
          margin-left: 4rem;
          padding: 10px;
        }

        .side-navigation {
          align-self: flex-start;
          height: 500px;
          position: relative;
        }
        .flex-right {
          float: right;
          display: flex;
          margin-left: 50px;
        }

        .flex-right:hover {
          background-color: unset;
        }
        .flex-right:active {
          background-color: unset;
        }
      </style>

      <div class="layout-with-navbar">
        <modus-wc-navbar
          app-title="Modus App"
          class="navbar"
          id="main-navbar"
          @mainMenuOpenChange=\${handleMenuOpenChange}
          .userCard=\${{
      avatarAlt: 'User Avatar',
      avatarSrc: 'https://i1.sndcdn.com/artworks-000405996468-wmh3uv-t500x500.jpg',
      email: 'user@trimble.com',
      name: 'Sonic the Hedgehog'
    }}
          .visibility=\${{
      ai: true,
      apps: true,
      help: true,
      mainMenu: true,
      notifications: true,
      search: true,
      searchInput: false,
      user: true
    }}
          style="z-index: 2;"
        ></modus-wc-navbar>
        <div class="main-content-row">
          <modus-wc-side-navigation
            class="side-navigation"
            collapse-on-click-outside=\${args['collapse-on-click-outside']}
            custom-class=\${ifDefined(args['custom-class'])}
            expanded=\${args.expanded}
            id="main-side-nav"
            max-width=\${args['max-width']}
            mode=\${ifDefined(args.mode)}
            target-content=\${ifDefined(args['target-content'])}
            @expandedChange=\${handleExpandedChange}
          >
            <modus-wc-menu>
              <li>
                <div class="flex-right">
                  <modus-wc-button custom-class="menu-icon" color="tertiary">
                    <modus-wc-icon
                      name="filter"
                      size="xs"
                      variant="solid"
                    ></modus-wc-icon>
                  </modus-wc-button>
                  <modus-wc-button custom-class="menu-icon" color="tertiary">
                    <modus-wc-icon
                      name="settings"
                      size="xs"
                      variant="solid"
                    ></modus-wc-icon>
                  </modus-wc-button>
                  <modus-wc-button custom-class="menu-icon" color="tertiary">
                    <modus-wc-icon
                      name="more_vertical"
                      size="xs"
                      variant="solid"
                    ></modus-wc-icon>
                  </modus-wc-button>
                </div>
              </li>
              <modus-wc-menu-item
                label="Charts"
                id="charts-menu"
                .hasSubmenu=\${true}
                value="charts"
              >
                <modus-wc-icon
                  slot="start-icon"
                  decorative="true"
                  name="bar_graph"
                ></modus-wc-icon>
                <modus-wc-menu .isSubMenu=\${true} id="charts-submenu">
                  <modus-wc-menu-item label="Bar Chart" value="bar-chart">
                  </modus-wc-menu-item>
                  <modus-wc-menu-item label="Line Chart" value="line-chart">
                  </modus-wc-menu-item>
                </modus-wc-menu>
              </modus-wc-menu-item>

              <modus-wc-menu-item label="Calendar" value="calendar">
                <modus-wc-icon
                  slot="start-icon"
                  decorative="true"
                  name="calendar"
                ></modus-wc-icon>
              </modus-wc-menu-item>

              <modus-wc-menu-item
                label="Reports"
                .hasSubmenu=\${true}
                id="reports-menu"
                value="reports"
              >
                <modus-wc-icon
                  slot="start-icon"
                  decorative="true"
                  name="master_data"
                ></modus-wc-icon>
                <modus-wc-menu .isSubMenu=\${true} id="reports-submenu">
                  <modus-wc-menu-item
                    label="Monthly Report"
                    value="monthly-report"
                  >
                  </modus-wc-menu-item>
                  <modus-wc-menu-item
                    label="Annual Report"
                    value="annual-report"
                  >
                  </modus-wc-menu-item>
                </modus-wc-menu>
              </modus-wc-menu-item>
            </modus-wc-menu>
          </modus-wc-side-navigation>
          <div class="panel-content">
            <div id="overview">
              <h3>Side Navigation with Submenu</h3>
              <p>
                This example demonstrates the side navigation component with
                submenus, allowing for a more organized and hierarchical
                navigation structure.
              </p>
              <p>
                When the side navigation closes, the expandedChange event is
                used to call the collapseSubmenu() method on each menu item.
                This keeps the side navigation component generic while allowing
                the story to coordinate behavior between components.
              </p>
              <p>
                Menu items inside a collapsed side nav cannot expand their
                submenus, ensuring a consistent user experience.
              </p>
            </div>
          </div>
        </div>
      </div>
      <script>
        // const handleMenuOpenChange = (e) => {
        //   const eventSource = e.target;
        //   const storyContainer = eventSource?.closest('.layout-with-navbar');
        //   let sideNav;

        //   if (storyContainer) {
        //     sideNav = storyContainer.querySelector('modus-wc-side-navigation');
        //   } else {
        //     sideNav = document.querySelector('modus-wc-side-navigation');
        //   }

        //   if (sideNav) {
        //     sideNav.expanded = e.detail;
        //   }
        // };

        // const handleExpandedChange = (e) => {
        //   // Collapse all menu items when side nav closes
        //   if (!e.detail) {
        //     const eventSource = e.target;
        //     const menuItems =
        //       eventSource.querySelectorAll('modus-wc-menu-item');
        //     menuItems.forEach((menuItem) => {
        //       if (
        //         menuItem.hasSubmenu &&
        //         typeof menuItem.collapseSubmenu === 'function'
        //       ) {
        //         menuItem.collapseSubmenu();
        //       }
        //     });
        //   }
        // };
        //  // Adding event listeners and setting properties here as the storybook initially does not load them
        //  document.addEventListener('DOMContentLoaded', () => {
        //     const navbar = document.querySelector('#main-navbar');
        //     const sideNav = document.querySelector('#main-side-nav');
        //     const chartsMenu = document.querySelector('#charts-menu');
        //     const reportsMenu = document.querySelector('#reports-menu');
        //     const chartsSubMenu = document.querySelector('#charts-submenu');
        //     const reportsSubMenu = document.querySelector('#reports-submenu');

        //     if (navbar) {
        //       // Set navbar properties
        //       navbar.userCard = {
        //         avatarAlt: 'User Avatar',
        //         avatarSrc:
        //           'https://i1.sndcdn.com/artworks-000405996468-wmh3uv-t500x500.jpg',
        //         email: 'user@trimble.com',
        //         name: 'Sonic the Hedgehog',
        //       };

        //       navbar.visibility = {
        //         ai: true,
        //         apps: true,
        //         help: true,
        //         mainMenu: true,
        //         notifications: true,
        //         search: true,
        //         searchInput: false,
        //         user: true,
        //       };

        //       navbar.addEventListener('mainMenuOpenChange', handleMenuOpenChange);
        //     }

        //     if (sideNav) {
        //       sideNav.addEventListener('expandedChange', handleExpandedChange);
        //     }

        //     // Set hasSubmenu property for menu items with submenus
        //     [chartsMenu, reportsMenu].forEach((menuItem) => {
        //       if (menuItem) {
        //         menuItem.hasSubmenu = true;
        //       }
        //     });

        //     // Set isSubMenu for all submenu elements
        //     [chartsSubMenu, reportsSubMenu].forEach((submenu) => {
        //       if (submenu) {
        //         submenu.isSubMenu = true;
        //       }
        //     });
        //   });
        //
      <\/script>
    \`;
  }
}`,...(G=(J=M.parameters)==null?void 0:J.docs)==null?void 0:G.source}}};var K,Q,X;D.parameters={...D.parameters,docs:{...(K=D.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    expanded: true
  },
  parameters: {
    docs: {
      description: {
        story: 'This story is theme-specific: markup and styles differ between Connect and Modern/Classic. After changing the theme in the Storybook toolbar, re-render the story so it re-renders with the correct layout. Show code is a self-contained Connect copy-paste snippet (navbar, layout, and wiring included).'
      },
      source: {
        code: getWithTreeMenuSourceCode()
      }
    }
  },
  render: (args, context) => {
    let suppressNextMenuOpen = false;
    const menuOpenSuppress = {
      get: () => suppressNextMenuOpen,
      set: (value: boolean) => {
        suppressNextMenuOpen = value;
      }
    };
    const globalsTheme = (context as {
      globals?: {
        theme?: string;
      };
    }).globals?.theme;
    const connectTheme = globalsTheme ? globalsTheme === 'connect-light' || globalsTheme === 'connect-dark' : isConnectSideNavTheme();
    if (!withTreeMenuThemeObserverWired && typeof document !== 'undefined') {
      withTreeMenuThemeObserverWired = true;
      new MutationObserver(() => {
        if (!isConnectSideNavTheme()) {
          resetWithTreeMenuForNonConnectTheme(withTreeMenuFlyoutState);
        }
      }).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme']
      });
    }
    const selectSubmenuParent = (sideNav: HTMLElement, dataItem: HTMLElement & {
      selected?: boolean;
    }) => {
      dataItem.selected = true;
      sideNav.querySelectorAll('modus-wc-tree-item').forEach(item => {
        if (item !== dataItem) {
          (item as HTMLElement & {
            selected?: boolean;
          }).selected = false;
        }
      });
    };
    const handleMenuOpenChange = (e: CustomEvent<boolean>) => {
      handleWithTreeMenuMenuOpenChange(e, menuOpenSuppress);
    };
    const handleExpandedChange = (e: CustomEvent<boolean>) => {
      const eventSource = e.target as HTMLElement;
      if (!withTreeMenuExpandedChangeReady) {
        withTreeMenuExpandedChangeReady = true;
        if (isConnectSideNavTheme()) {
          setWithTreeMenuDataFlyoutDisabled(withTreeMenuFlyoutState, Boolean(e.detail));
        }
        return;
      }
      if (isConnectSideNavTheme()) {
        handleWithTreeMenuExpandedChangeConnect(e, eventSource, withTreeMenuFlyoutState, menuOpenSuppress);
      } else {
        handleWithTreeMenuExpandedChangeClassicModern(e, eventSource, menuOpenSuppress);
      }
    };
    const handleTreeItemSelect = (e: CustomEvent) => {
      const treeItem = (e.target as HTMLElement).closest('modus-wc-tree-item');
      if (!treeItem) return;
      const sideNav = treeItem.closest('modus-wc-side-navigation');
      if (!sideNav) return;
      const value = treeItem.getAttribute('value');
      const isExpanded = (sideNav as HTMLElement & {
        expanded: boolean;
      }).expanded;
      if (value === 'data') {
        const dataItem = sideNav.querySelector<HTMLElement & {
          selected?: boolean;
        }>('modus-wc-tree-item[value="data"]');
        if (dataItem && isExpanded) {
          selectSubmenuParent(sideNav, dataItem);
        }
      }
      if (isConnectSideNavTheme() && !isExpanded && treeItem.querySelector('modus-wc-tree-menu')) {
        openWithTreeMenuDataFlyout(withTreeMenuFlyoutState, true);
      }
    };
    const handleFlyoutItemSelect = (e: CustomEvent) => {
      if (!isConnectSideNavTheme()) return;
      const value = (e as CustomEvent<{
        value: string;
      }>).detail?.value;
      if (!value || !withTreeMenuFlyoutState.dataIconDropdown) return;
      hideWithTreeMenuFlyout(withTreeMenuFlyoutState);
      const sideNav = withTreeMenuFlyoutState.dataIconDropdown.closest('modus-wc-side-navigation');
      const realItem = sideNav?.querySelector(\`modus-wc-tree-item[value="\${value}"]\`);
      if (realItem) {
        realItem.querySelector<HTMLElement>(':scope > li > .modus-wc-menu-item-interactive')?.click();
      }

      // Drop focus from flyout trigger so borderless primary color does not stick.
      withTreeMenuFlyoutState.dataIconDropdown?.querySelector<HTMLElement>('modus-wc-button .modus-wc-btn')?.blur();

      // Close after the tree-item click; cancels any deferred flyout open too.
      setTimeout(() => hideWithTreeMenuFlyout(withTreeMenuFlyoutState), 0);
    };
    const handleContextItemSelect = (e: CustomEvent) => {
      console.log('Action:', (e as CustomEvent<{
        value: string;
      }>).detail.value);
      const dropdown = (e.target as HTMLElement).closest('modus-wc-dropdown-menu');
      if (dropdown) {
        (dropdown as HTMLElement & {
          menuVisible: boolean;
        }).menuVisible = false;
      }
    };
    const onDataItemRef = (el: Element | undefined) => {
      if (!el) return;
      if (!el.hasAttribute('data-flyout-wired')) {
        el.setAttribute('data-flyout-wired', '');
        el.addEventListener('itemSelect', (e: Event) => {
          // Child tree-items bubble itemSelect; only handle Data's own row.
          if (e.target !== el) return;
          const sideNav = el.closest('modus-wc-side-navigation');
          if (!sideNav) return;
          if ((sideNav as HTMLElement & {
            expanded: boolean;
          }).expanded) {
            selectSubmenuParent(sideNav, el as HTMLElement & {
              selected?: boolean;
            });
            return;
          }
          if (isConnectSideNavTheme()) {
            openWithTreeMenuDataFlyout(withTreeMenuFlyoutState, true);
          }
        });
      }
    };
    const onDataIconDropdownRef = (el: Element | undefined) => {
      if (!el) {
        withTreeMenuFlyoutState.dataIconDropdown = null;
        return;
      }
      withTreeMenuFlyoutState.dataIconDropdown = el as HTMLElement;
      if (!isConnectSideNavTheme()) {
        setWithTreeMenuDataFlyoutDisabled(withTreeMenuFlyoutState, true);
        return;
      }
      const sideNav = withTreeMenuFlyoutState.dataIconDropdown.closest('modus-wc-side-navigation');
      const isExpanded = (sideNav as HTMLElement & {
        expanded: boolean;
      })?.expanded;
      setWithTreeMenuDataFlyoutDisabled(withTreeMenuFlyoutState, Boolean(isExpanded));
    };
    return html\`
      <link rel="stylesheet" href=\${CONNECT_ICON_FONT_URL} />
      <style>
        .layout-with-navbar {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .main-content-row {
          display: flex;
          flex: 1;
          overflow: hidden;
        }
        .panel-content {
          margin-left: \${connectTheme ? SIDE_NAV_COLLAPSED_MIN_WIDTH : '4rem'};
          padding: 10px;
        }
        .side-navigation {
          height: 500px;
          align-self: flex-start;
          position: relative;
        }
        \${sideNavConnectCollapsedRailStyles}
        \${sideNavConnectTreeItemStyles}
        \${sideNavConnectLightTreeItemEndSlotActiveStyles}
        \${sideNavTreeItemEndActionDropdownStyles}
        \${sideNavDataFlyoutDropdownStyles}
        \${sideNavConnectStoryLayoutStyles}
        \${sideNavConnectWithTreeMenuStoryStyles}
      </style>
      <div class="layout-with-navbar">
        <modus-wc-navbar
          app-title="Modus App"
          class="navbar"
          @mainMenuOpenChange=\${handleMenuOpenChange}
          .userCard=\${WITH_TREE_MENU_NAVBAR_USER_CARD}
          .visibility=\${WITH_TREE_MENU_NAVBAR_VISIBILITY}
          style="z-index: 2;"
        ></modus-wc-navbar>
        <div class="main-content-row">
          <modus-wc-side-navigation
            class="side-navigation"
            collapse-on-click-outside=\${args['collapse-on-click-outside']}
            custom-class=\${ifDefined(args['custom-class'])}
            expanded=\${args.expanded}
            max-width=\${args['max-width']}
            mode=\${ifDefined(args.mode)}
            target-content=\${ifDefined(args['target-content'])}
            @expandedChange=\${handleExpandedChange}
            @itemSelect=\${handleTreeItemSelect}
          >
            <modus-wc-tree-menu size="lg" aria-label="Project navigation">
              <modus-wc-tree-item label="All Projects" value="all-projects">
                <modus-wc-icon
                  slot="start"
                  aria-label="All Projects icon"
                  name=""
                  custom-class=\${connectIconClass(CONNECT_ICONS.allProjects)}
                ></modus-wc-icon>
              </modus-wc-tree-item>
              <modus-wc-tree-item
                \${ref(onDataItemRef)}
                label="Data"
                value="data"
                has-submenu="true"
              >
                \${connectTheme ? html\`
                      <modus-wc-dropdown-menu
                        slot="start"
                        \${ref(onDataIconDropdownRef)}
                        menu-placement="right-start"
                        menu-strategy="fixed"
                        menu-offset=\${SIDE_NAV_DATA_FLYOUT_MENU_OFFSET}
                        menu-size="lg"
                        button-variant="borderless"
                        custom-class=\${SIDE_NAV_DATA_FLYOUT_DROPDOWN_CLASS}
                        @itemSelect=\${handleFlyoutItemSelect}
                      >
                        <modus-wc-icon
                          aria-label="Data icon"
                          name=""
                          slot="button"
                          custom-class=\${connectIconClass(CONNECT_ICONS.data)}
                        ></modus-wc-icon>
                        <modus-wc-menu-item
                          slot="menu"
                          label="Explorer"
                          value="explorer"
                          size="lg"
                        >
                          <modus-wc-icon
                            slot="start-icon"
                            name=""
                            custom-class=\${connectIconClass(CONNECT_ICONS.explorer)}
                          ></modus-wc-icon>
                        </modus-wc-menu-item>
                        <modus-wc-menu-item
                          slot="menu"
                          label="Views"
                          value="views"
                          size="lg"
                        >
                          <modus-wc-icon
                            slot="start-icon"
                            name=""
                            custom-class=\${connectIconClass(CONNECT_ICONS.views)}
                          ></modus-wc-icon>
                        </modus-wc-menu-item>
                        <modus-wc-menu-item
                          slot="menu"
                          label="Releases"
                          value="releases"
                          size="lg"
                        >
                          <modus-wc-icon
                            slot="start-icon"
                            name=""
                            custom-class=\${connectIconClass(CONNECT_ICONS.releases)}
                          ></modus-wc-icon>
                        </modus-wc-menu-item>
                      </modus-wc-dropdown-menu>
                    \` : html\`
                      <modus-wc-icon
                        slot="start"
                        aria-label="Data icon"
                        name="master_data"
                        size="sm"
                      ></modus-wc-icon>
                    \`}
                <modus-wc-tree-menu is-sub-menu="true">
                  <modus-wc-tree-item
                    label="Explorer"
                    value="explorer"
                    custom-class=\${SIDE_NAV_TREE_ITEM_END_ACTION_CLASS}
                  >
                    <modus-wc-icon
                      slot="start"
                      aria-label="Explorer icon"
                      name=""
                      custom-class=\${connectIconClass(CONNECT_ICONS.explorer)}
                    ></modus-wc-icon>
                    \${connectTheme ? html\`
                          <div
                            slot="end"
                            style="display: flex; align-items: stretch;"
                          >
                            <div
                              style="width: 1px; background: currentColor; opacity: 0.3;"
                            ></div>
                            <modus-wc-dropdown-menu
                              button-variant="borderless"
                              button-size="sm"
                              menu-size="sm"
                              menu-placement="right-start"
                              menu-strategy="fixed"
                              menu-offset="0"
                              button-aria-label="Open folder"
                              custom-class=\${SIDE_NAV_TREE_ITEM_END_ACTION_DROPDOWN_CLASS}
                              @itemSelect=\${handleContextItemSelect}
                            >
                              <div
                                slot="button"
                                style="display: flex; align-items: center; gap: 2px;"
                              >
                                <modus-wc-icon
                                  aria-label="Folder icon"
                                  name=""
                                  size="sm"
                                  custom-class=\${connectIconClass(CONNECT_ICONS.folder, SIDE_NAV_TREE_ITEM_END_ACTION_ICON_CLASS, 'i16')}
                                ></modus-wc-icon>
                                <modus-wc-icon
                                  aria-label="Open submenu icon"
                                  name=""
                                  size="sm"
                                  custom-class=\${connectIconClass(CONNECT_ICONS.chevronRight, SIDE_NAV_TREE_ITEM_END_ACTION_ICON_CLASS, 'i16')}
                                ></modus-wc-icon>
                              </div>
                              <modus-wc-menu-item
                                slot="menu"
                                label="Rename"
                                value="rename"
                              ></modus-wc-menu-item>
                              <modus-wc-menu-item
                                slot="menu"
                                label="Duplicate"
                                value="duplicate"
                              ></modus-wc-menu-item>
                              <modus-wc-menu-item
                                slot="menu"
                                label="Delete"
                                value="delete"
                              ></modus-wc-menu-item>
                            </modus-wc-dropdown-menu>
                          </div>
                        \` : nothing}
                  </modus-wc-tree-item>
                  <modus-wc-tree-item label="Views" value="views">
                    <modus-wc-icon
                      slot="start"
                      aria-label="Views icon"
                      name=""
                      custom-class=\${connectIconClass(CONNECT_ICONS.views)}
                    ></modus-wc-icon>
                  </modus-wc-tree-item>
                  <modus-wc-tree-item label="Releases" value="releases">
                    <modus-wc-icon
                      slot="start"
                      aria-label="Releases icon"
                      name=""
                      custom-class=\${connectIconClass(CONNECT_ICONS.releases)}
                    ></modus-wc-icon>
                  </modus-wc-tree-item>
                </modus-wc-tree-menu>
              </modus-wc-tree-item>
              <modus-wc-tree-item label="Activity" value="activity">
                <modus-wc-icon
                  slot="start"
                  aria-label="Activity icon"
                  name=""
                  custom-class=\${connectIconClass(CONNECT_ICONS.activity)}
                ></modus-wc-icon>
              </modus-wc-tree-item>
              <modus-wc-tree-item label="BCF Topics" value="bcf-topics">
                <modus-wc-icon
                  slot="start"
                  aria-label="BCF Topics icon"
                  name=""
                  custom-class=\${connectIconClass(CONNECT_ICONS.bcfTopics)}
                ></modus-wc-icon>
              </modus-wc-tree-item>
              <modus-wc-tree-item label="Field Data" value="field-data">
                <modus-wc-icon
                  slot="start"
                  aria-label="Field Data icon"
                  name=""
                  custom-class=\${connectIconClass(CONNECT_ICONS.fieldData)}
                ></modus-wc-icon>
              </modus-wc-tree-item>
            </modus-wc-tree-menu>
          </modus-wc-side-navigation>
          <div class="panel-content">
            <h3>Side Navigation with Tree Menu</h3>
            <p>
              <strong>Theme switch:</strong> This story renders different markup
              and CSS per theme (Connect vs Modern/Classic). After you change
              the theme in the Storybook toolbar, refresh or re-open this story
              so it re-renders; otherwise layout and behavior may not match the
              selected theme.
            </p>
            <p>
              This example replicates Trimble project navigation using
              modus-wc-tree-menu and modus-wc-tree-item. Switch the Storybook
              theme toolbar to compare behavior: <strong>Connect</strong> uses a
              collapsed-rail flyout for the Data row;
              <strong>Modern</strong> and <strong>Classic</strong> use the
              built-in inline collapsible submenu (no flyout).
            </p>
            <p>
              On Connect, when the side nav is collapsed, Data uses
              <code>block-expand</code> and a start-slot flyout dropdown. On
              Modern/Classic, Data uses a standard start icon and expands or
              collapses its submenu inline when the side nav is expanded.
            </p>
            <p>
              The Explorer end-slot action uses modus-wc-dropdown-menu (Connect
              themes only for layout styling). Expand the side nav with the
              navbar hamburger to reveal labels and that action.
            </p>
          </div>
        </div>
      </div>
    \`;
  }
}`,...(X=(Q=D.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Z,ee,te;A.parameters={...A.parameters,docs:{...(Z=A.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  render: args => {
    if (!customElements.get('side-navigation-shadow-host')) {
      const SideNavigationShadowHost = createShadowHostClass<SideNavigationArgs>({
        componentTag: 'modus-wc-side-navigation',
        propsMapper: (v: SideNavigationArgs, el: HTMLElement) => {
          const navEl = el as unknown as {
            customClass: string;
            expanded: boolean;
            maxWidth: string;
            collapseOnClickOutside: boolean;
            mode: string;
            targetContent: string;
          };
          navEl.customClass = v['custom-class'] || '';
          navEl.expanded = Boolean(v.expanded);
          navEl.maxWidth = v['max-width'] || '256px';
          navEl.collapseOnClickOutside = Boolean(v['collapse-on-click-outside']);
          navEl.mode = v.mode || 'overlay';
          navEl.targetContent = v['target-content'] || '';

          // Build full layout on first render: move el into a navbar + content
          // layout inside the wrapper. The helper's wrapper has display:contents
          // so the layout becomes a direct layout child of the shadow root.
          if (!el.hasAttribute('data-layout-built')) {
            el.setAttribute('data-layout-built', '');
            const shadowRoot = el.getRootNode() as ShadowRoot;
            const wrapper = el.parentElement!;
            el.className = 'side-navigation';
            el.style.cssText = 'height: 500px; align-self: flex-start; position: relative;';

            // Navbar
            const navbar = document.createElement('modus-wc-navbar');
            navbar.setAttribute('style', 'z-index: 2;');
            navbar.className = 'navbar';
            (navbar as unknown as {
              userCard: object;
            }).userCard = {
              avatarAlt: 'User Avatar',
              avatarSrc: 'https://i1.sndcdn.com/artworks-000405996468-wmh3uv-t500x500.jpg',
              email: 'user@trimble.com',
              name: 'Sonic the Hedgehog'
            };
            (navbar as unknown as {
              visibility: object;
            }).visibility = {
              ai: true,
              apps: true,
              help: true,
              mainMenu: true,
              notifications: true,
              search: true,
              searchInput: false,
              user: true
            };

            // Menu items
            const menu = document.createElement('modus-wc-menu');
            menu.setAttribute('size', 'lg');
            [{
              label: 'home',
              icon: 'home',
              selected: true
            }, {
              label: 'profile',
              icon: 'person',
              selected: false
            }, {
              label: 'settings',
              icon: 'gears',
              selected: false
            }].forEach(({
              label,
              icon,
              selected
            }) => {
              const item = document.createElement('modus-wc-menu-item');
              item.setAttribute('label', label);
              if (selected) item.setAttribute('selected', '');
              const ic = document.createElement('modus-wc-icon');
              ic.setAttribute('slot', 'start-icon');
              ic.setAttribute('name', icon);
              item.appendChild(ic);
              menu.appendChild(item);
            });
            el.appendChild(menu);

            // Wire navbar's mainMenuOpenChange to toggle side nav.
            // Ignore a navbar close from a click inside the rail, and a page
            // click when collapse-on-click-outside is false. Hamburger
            // pointer and keyboard toggles still apply.
            navbar.addEventListener('mainMenuOpenChange', (e: Event) => {
              const custom = e as CustomEvent<boolean>;
              if (!shouldApplyMainMenuToSideNav(custom.detail, el, navbar)) {
                return;
              }
              (el as unknown as {
                expanded: boolean;
              }).expanded = custom.detail;
            });

            // Panel content
            const panelContent = document.createElement('div');
            panelContent.className = 'panel-content';
            const po1 = document.createElement('p');
            po1.textContent = 'The side navigation of an application provides context through accessible menu options and positions a consistent component to connect to various pages in the application.';
            const po2 = document.createElement('p');
            po2.textContent = 'The side navigation is a collapsible side content of the site\\'s pages. It is located alongside the page\\'s primary content. The component is designed to add side content to a fullscreen application. It is activated through the "hamburger" menu in the Navbar.';
            panelContent.appendChild(po1);
            panelContent.appendChild(po2);

            // Move el into layout (appendChild moves an existing node)
            const mainContentRow = document.createElement('div');
            mainContentRow.className = 'main-content-row';
            mainContentRow.appendChild(el);
            mainContentRow.appendChild(panelContent);
            const layout = document.createElement('div');
            layout.className = 'layout-with-navbar';
            layout.appendChild(navbar);
            layout.appendChild(mainContentRow);
            wrapper.appendChild(layout);

            // Layout styles
            const styleEl = document.createElement('style');
            styleEl.textContent = \`
                .layout-with-navbar {
                  display: flex;
                  flex-direction: column;
                  height: 100%;
                }
                .main-content-row {
                  display: flex;
                  flex: 1;
                  overflow: hidden;
                }
                .navbar {
                  box-shadow: none;
                }
                .panel-content {
                  margin-left: 4rem;
                  padding: 10px;
                }
                .side-navigation {
                  height: 500px;
                  align-self: flex-start;
                  position: relative;
                }
              \`;
            shadowRoot.appendChild(styleEl);
          }
        }
      });
      customElements.define('side-navigation-shadow-host', SideNavigationShadowHost);
    }
    return html\`<side-navigation-shadow-host
      .props=\${{
      ...args
    }}
    ></side-navigation-shadow-host>\`;
  }
}`,...(te=(ee=A.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};const Ve=["Default","WithSubmenu","WithTreeMenu","ShadowDomParent"];export{I as Default,A as ShadowDomParent,M as WithSubmenu,D as WithTreeMenu,Ve as __namedExportsOrder,We as default};
