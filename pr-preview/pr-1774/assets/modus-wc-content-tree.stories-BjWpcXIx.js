import"./index-SE3If525.js";import{b as v}from"./lit-element-DgBvYnzn.js";import{o as f}from"./if-defined-BnVFTJ4o.js";import{n as b}from"./ref-Bw8asrgi.js";import{c as De}from"./shadow-host-helper-DX0JvItv.js";import{b as Te}from"./chunk-4XZ63LWV-C_wAuwg_.js";import"./directive-helpers-BZ4DLK7w.js";import"./directive-C_Rw-dL6.js";import"./v4-C6aID195.js";const ze=`
<modus-wc-content-tree id="content-tree" aria-label="Content tree"></modus-wc-content-tree>

<script type="module">
  const tree = document.getElementById('content-tree');

  // The application owns the data (the single source of truth).
  const nodes = [
    {
      id: '1',
      label: 'Project Files',
      icon: { name: 'folder_closed', variant: 'solid' },
      children: [
        { id: '1-1', label: 'Overview', icon: { name: 'info', variant: 'solid' } },
        {
          id: '1-2',
          label: 'Resources',
          icon: { name: 'folder_closed', variant: 'solid' },
          children: [
            { id: '1-2-1', label: 'Specifications', icon: { name: 'info', variant: 'solid' } },
            { id: '1-2-2', label: 'Search Index', icon: { name: 'search', variant: 'solid' } },
          ],
        },
        { id: '1-3', label: 'Archived', icon: { name: 'alert', variant: 'solid' } },
      ],
    },
    { id: '2', label: 'Settings', icon: { name: 'settings', variant: 'solid' } },
    { id: '3', label: 'Notifications', icon: { name: 'info', variant: 'solid' } },
  ];

  // Controlled state lives in the application.
  let selectedNodeId = '1-1';
  let expandedNodeIds = ['1'];

  const sync = () => {
    tree.nodes = nodes;
    tree.selectedNodeId = selectedNodeId;
    tree.expandedNodeIds = [...expandedNodeIds];
  };

  await customElements.whenDefined('modus-wc-content-tree');
  sync();

  tree.addEventListener('nodeSelect', (e) => {
    selectedNodeId = e.detail.id;
    sync();
  });

  tree.addEventListener('nodeExpandChange', (e) => {
    const { id, expanded } = e.detail;
    expandedNodeIds = expanded
      ? [...expandedNodeIds, id]
      : expandedNodeIds.filter((x) => x !== id);
    sync();
  });
<\/script>
`,Me=`
<modus-wc-content-tree
  id="content-tree"
  aria-label="Content tree"
  selection-mode="multiple"
></modus-wc-content-tree>

<script type="module">
  const tree = document.getElementById('content-tree');

  const nodes = [
    {
      id: '1',
      label: 'Project Files',
      icon: { name: 'folder_closed', variant: 'solid' },
      children: [
        { id: '1-1', label: 'Overview', icon: { name: 'info', variant: 'solid' } },
        {
          id: '1-2',
          label: 'Resources',
          icon: { name: 'folder_closed', variant: 'solid' },
          children: [
            { id: '1-2-1', label: 'Specifications', icon: { name: 'info', variant: 'solid' } },
            { id: '1-2-2', label: 'Search Index', icon: { name: 'search', variant: 'solid' } },
          ],
        },
        { id: '1-3', label: 'Archived', icon: { name: 'alert', variant: 'solid' } },
      ],
    },
    { id: '2', label: 'Settings', icon: { name: 'settings', variant: 'solid' } },
    { id: '3', label: 'Notifications', icon: { name: 'info', variant: 'solid' } },
  ];

  let selectedNodeId = '1-1';
  let expandedNodeIds = ['1', '1-2'];
  let checkedNodeIds = ['1-2-1'];

  const findNode = (list, id) => {
    for (const node of list) {
      if (node.id === id) return node;
      if (node.children?.length) {
        const found = findNode(node.children, id);
        if (found) return found;
      }
    }
    return undefined;
  };

  const collectLeafIds = (node) =>
    node.children?.length
      ? node.children.flatMap(collectLeafIds)
      : [node.id];

  const setNodeChecked = (list, checkedIds, id, checked) => {
    const node = findNode(list, id);
    if (!node) return checkedIds;

    const next = new Set(checkedIds);
    collectLeafIds(node).forEach((leafId) =>
      checked ? next.add(leafId) : next.delete(leafId)
    );
    return [...next];
  };

  const sync = () => {
    tree.nodes = nodes;
    tree.selectedNodeId = selectedNodeId;
    tree.expandedNodeIds = [...expandedNodeIds];
    tree.checkedNodeIds = [...checkedNodeIds];
  };

  await customElements.whenDefined('modus-wc-content-tree');
  sync();

  tree.addEventListener('nodeSelect', (e) => {
    selectedNodeId = e.detail.id;
    sync();
  });

  tree.addEventListener('nodeExpandChange', (e) => {
    const { id, expanded } = e.detail;
    expandedNodeIds = expanded
      ? [...expandedNodeIds, id]
      : expandedNodeIds.filter((x) => x !== id);
    sync();
  });

  tree.addEventListener('nodeCheckChange', (e) => {
    const { id, checked } = e.detail;
    checkedNodeIds = setNodeChecked(nodes, checkedNodeIds, id, checked);
    sync();
  });
<\/script>
`,Re=`
<!-- \`searchable\` renders the built-in search box; the toolbar's expand/collapse
     control stacks on its own row below it. Both are provided by the component. -->
<modus-wc-content-tree id="content-tree" aria-label="Content tree"></modus-wc-content-tree>

<script type="module">
  const tree = document.getElementById('content-tree');

  const nodes = [
    {
      id: '1',
      label: 'Project Files',
      icon: { name: 'folder_closed', variant: 'solid' },
      children: [
        { id: '1-1', label: 'Overview', icon: { name: 'info', variant: 'solid' } },
        {
          id: '1-2',
          label: 'Resources',
          icon: { name: 'folder_closed', variant: 'solid' },
          children: [
            { id: '1-2-1', label: 'Specifications', icon: { name: 'info', variant: 'solid' } },
            { id: '1-2-2', label: 'Search Index', icon: { name: 'search', variant: 'solid' } },
          ],
        },
        { id: '1-3', label: 'Archived', icon: { name: 'alert', variant: 'solid' } },
      ],
    },
    { id: '2', label: 'Settings', icon: { name: 'settings', variant: 'solid' } },
    { id: '3', label: 'Notifications', icon: { name: 'info', variant: 'solid' } },
  ];

  // Every node that has children — "expand all" opens all of them at once.
  const getExpandableNodeIds = (list) =>
    list.reduce((acc, node) => {
      const isLazyExpandable =
        !!node.hasChildren && node.children === undefined;
      const hasLoadedChildren = !!node.children?.length;

      if (hasLoadedChildren || isLazyExpandable) {
        acc.push(node.id);
        if (hasLoadedChildren) {
          acc.push(...getExpandableNodeIds(node.children));
        }
      }

      return acc;
    }, []);

  let selectedNodeId = '1-2-2';
  let expandedNodeIds = ['1', '1-2'];

  const sync = () => {
    tree.nodes = nodes;
    tree.selectedNodeId = selectedNodeId;
    tree.expandedNodeIds = [...expandedNodeIds];
    // The component owns the search query internally; the app just enables it.
    tree.searchable = true;
    tree.toolbar = { expandCollapse: true };
  };

  await customElements.whenDefined('modus-wc-content-tree');
  sync();

  tree.addEventListener('nodeSelect', (e) => {
    selectedNodeId = e.detail.id;
    sync();
  });

  tree.addEventListener('nodeExpandChange', (e) => {
    const { id, expanded } = e.detail;
    expandedNodeIds = expanded
      ? [...new Set([...expandedNodeIds, id])]
      : expandedNodeIds.filter((x) => x !== id);
    sync();
  });

  // The toolbar's single expand/collapse-all toggle emits \`expandAllChange\`.
  tree.addEventListener('expandAllChange', (e) => {
    expandedNodeIds = e.detail.expanded ? getExpandableNodeIds(nodes) : [];
    sync();
  });
<\/script>
`,_e=`
<modus-wc-content-tree id="content-tree" aria-label="Content tree"></modus-wc-content-tree>

<script type="module">
  const tree = document.getElementById('content-tree');

  // --- TreeStateManager-style immutable helpers (app owns the data) ---
  const findNode = (list, id) => {
    for (const node of list) {
      if (node.id === id) return node;
      if (node.children?.length) {
        const found = findNode(node.children, id);
        if (found) return found;
      }
    }
    return undefined;
  };

  const getNodeLocation = (list, id, parentId) => {
    const index = list.findIndex((n) => n.id === id);
    if (index !== -1) return { parentId, index };
    for (const node of list) {
      if (node.children?.length) {
        const found = getNodeLocation(node.children, id, node.id);
        if (found) return found;
      }
    }
    return undefined;
  };

  const addNode = (list, newNode, { parentId, index } = {}) => {
    if (!parentId) {
      const next = [...list];
      next.splice(index ?? next.length, 0, newNode);
      return next;
    }
    return list.map((node) => {
      if (node.id === parentId) {
        const children = node.children ? [...node.children] : [];
        children.splice(index ?? children.length, 0, newNode);
        return { ...node, children };
      }
      if (node.children?.length) {
        return { ...node, children: addNode(node.children, newNode, { parentId, index }) };
      }
      return node;
    });
  };

  const updateNode = (list, id, changes) =>
    list.map((node) => {
      if (node.id === id) return { ...node, ...changes };
      if (node.children?.length) {
        return { ...node, children: updateNode(node.children, id, changes) };
      }
      return node;
    });

  const deleteNode = (list, id) =>
    list
      .filter((node) => node.id !== id)
      .map((node) =>
        node.children?.length
          ? { ...node, children: deleteNode(node.children, id) }
          : node
      );

  const cloneSubtree = (node, makeId) => ({
    ...node,
    id: makeId(),
    children: node.children?.map((c) => cloneSubtree(c, makeId)),
  });

  const duplicateNode = (list, id, makeId) => {
    const original = findNode(list, id);
    const location = getNodeLocation(list, id);
    if (!original || !location) return { nodes: list };
    const clone = cloneSubtree(original, makeId);
    return {
      nodes: addNode(list, clone, {
        parentId: location.parentId,
        index: location.index + 1,
      }),
      newId: clone.id,
    };
  };

  // Set a single node's OWN lock state (no data cascade). A locked parent
  // disables its subtree via the component's effective-disabled inheritance,
  // while each node keeps its own state — so unlocking a parent restores the
  // children to whatever they were before.
  const setNodeDisabled = (list, id, disabled) =>
    list.map((node) => {
      if (node.id === id) return { ...node, disabled };
      if (node.children?.length) {
        return { ...node, children: setNodeDisabled(node.children, id, disabled) };
      }
      return node;
    });

  // --- Controlled state, owned by the application ---
  let nodes = [
    {
      id: '1',
      label: 'Project Files',
      icon: { name: 'folder_closed', variant: 'solid' },
      children: [
        { id: '1-1', label: 'Overview', icon: { name: 'info', variant: 'solid' } },
        {
          id: '1-2',
          label: 'Resources',
          icon: { name: 'folder_closed', variant: 'solid' },
          children: [
            { id: '1-2-1', label: 'Specifications', icon: { name: 'info', variant: 'solid' } },
            { id: '1-2-2', label: 'Search Index', icon: { name: 'search', variant: 'solid' } },
          ],
        },
        { id: '1-3', label: 'Archived', icon: { name: 'alert', variant: 'solid' } },
      ],
    },
    { id: '2', label: 'Settings', icon: { name: 'settings', variant: 'solid' } },
    { id: '3', label: 'Notifications', icon: { name: 'info', variant: 'solid' } },
  ];
  let selectedNodeId = '1-1';
  let expandedNodeIds = ['1', '1-2'];
  let editingNodeId = null;
  const freshIds = new Set();
  let idCounter = 0;
  const makeId = () => \`new-\${Date.now()}-\${idCounter++}\`;

  // Push every controlled prop from app state. Use \`null\` (not \`undefined\`) when
  // clearing \`editingNodeId\` — vanilla property assignment of \`undefined\` often
  // leaves the previous id on the host, so autofocus never re-arms.
  const sync = () => {
    tree.nodes = nodes;
    tree.selectedNodeId = selectedNodeId;
    tree.expandedNodeIds = [...expandedNodeIds];
    tree.editingNodeId = editingNodeId;
  };

  const startEditing = (id, fresh) => {
    editingNodeId = id;
    if (fresh) freshIds.add(id);
    sync();
  };

  // Wait until the custom element is upgraded so the first prop assignments stick
  // (Storybook already has components defined; a standalone app may not).
  await customElements.whenDefined('modus-wc-content-tree');
  sync();

  tree.addEventListener('nodeSelect', (e) => {
    selectedNodeId = e.detail.id;
    sync();
  });

  tree.addEventListener('nodeExpandChange', (e) => {
    const { id, expanded } = e.detail;
    expandedNodeIds = expanded
      ? [...expandedNodeIds, id]
      : expandedNodeIds.filter((x) => x !== id);
    sync();
  });

  tree.addEventListener('nodeEdit', (e) => {
    startEditing(e.detail.id, false);
  });

  tree.addEventListener('nodeDuplicate', (e) => {
    const result = duplicateNode(nodes, e.detail.id, makeId);
    nodes = result.nodes;
    if (result.newId) startEditing(result.newId, false);
    else sync();
  });

  tree.addEventListener('nodeAdd', (e) => {
    const { referenceId, position } = e.detail;
    const newId = makeId();
    const newNode = { id: newId, label: '' };
    if (position === 'child') {
      nodes = addNode(nodes, newNode, { parentId: referenceId });
      if (!expandedNodeIds.includes(referenceId)) {
        expandedNodeIds = [...expandedNodeIds, referenceId];
      }
    } else {
      const loc = getNodeLocation(nodes, referenceId);
      const index = (loc?.index ?? 0) + (position === 'below' ? 1 : 0);
      nodes = addNode(nodes, newNode, { parentId: loc?.parentId, index });
    }
    startEditing(newId, true);
  });

  tree.addEventListener('nodeDelete', (e) => {
    nodes = deleteNode(nodes, e.detail.id);
    sync();
  });

  tree.addEventListener('nodeRename', (e) => {
    const { id, label } = e.detail;
    nodes = updateNode(nodes, id, { label: label || 'Untitled' });
    freshIds.delete(id);
    editingNodeId = null;
    sync();
  });

  tree.addEventListener('nodeEditCancel', (e) => {
    const { id } = e.detail;
    if (freshIds.has(id)) nodes = deleteNode(nodes, id);
    freshIds.delete(id);
    editingNodeId = null;
    sync();
  });

  // The eye toggle flips a node's disabled state (cascading to descendants).
  tree.addEventListener('nodeVisibilityChange', (e) => {
    const { id, disabled } = e.detail;
    nodes = setNodeDisabled(nodes, id, disabled);
    sync();
  });
<\/script>
`,Pe=`
<modus-wc-content-tree
  id="content-tree"
  aria-label="Content tree"
></modus-wc-content-tree>

<script type="module">
  const tree = document.getElementById('content-tree');

  // --- TreeStateManager-style immutable helpers (app owns the data) ---
  const findNode = (list, id) => {
    for (const node of list) {
      if (node.id === id) return node;
      if (node.children?.length) {
        const found = findNode(node.children, id);
        if (found) return found;
      }
    }
    return undefined;
  };

  const getNodeLocation = (list, id, parentId) => {
    const index = list.findIndex((n) => n.id === id);
    if (index !== -1) return { parentId, index };
    for (const node of list) {
      if (node.children?.length) {
        const found = getNodeLocation(node.children, id, node.id);
        if (found) return found;
      }
    }
    return undefined;
  };

  const addNode = (list, newNode, { parentId, index } = {}) => {
    if (!parentId) {
      const next = [...list];
      next.splice(index ?? next.length, 0, newNode);
      return next;
    }
    return list.map((node) => {
      if (node.id === parentId) {
        const children = node.children ? [...node.children] : [];
        children.splice(index ?? children.length, 0, newNode);
        return { ...node, children };
      }
      if (node.children?.length) {
        return { ...node, children: addNode(node.children, newNode, { parentId, index }) };
      }
      return node;
    });
  };

  const deleteNode = (list, id) =>
    list
      .filter((node) => node.id !== id)
      .map((node) =>
        node.children?.length
          ? { ...node, children: deleteNode(node.children, id) }
          : node
      );

  const moveNode = (list, id, target = {}) => {
    const node = findNode(list, id);
    if (!node) return list;
    return addNode(deleteNode(list, id), node, target);
  };

  // A node cannot be dropped into its own subtree (that would orphan it).
  const isDescendant = (list, ancestorId, nodeId) => {
    if (ancestorId === nodeId) return true;
    const ancestor = findNode(list, ancestorId);
    if (!ancestor?.children?.length) return false;
    return !!findNode(ancestor.children, nodeId);
  };

  // Resolve a relative drop (before/after = reorder siblings, inside = nest as
  // first child) into a new tree. Invalid moves return the input unchanged.
  const moveNodeRelative = (list, id, targetId, position) => {
    if (id === targetId) return list;
    const node = findNode(list, id);
    if (!node || !findNode(list, targetId)) return list;
    if (isDescendant(list, id, targetId)) return list;

    if (position === 'inside') {
      return moveNode(list, id, { parentId: targetId, index: 0 });
    }
    const without = deleteNode(list, id);
    const loc = getNodeLocation(without, targetId);
    if (!loc) return list;
    const index = loc.index + (position === 'after' ? 1 : 0);
    return addNode(without, node, { parentId: loc.parentId, index });
  };

  // --- Controlled state, owned by the application ---
  let nodes = [
    {
      id: '1',
      label: 'Project Files',
      icon: { name: 'folder_closed', variant: 'solid' },
      children: [
        { id: '1-1', label: 'Overview', icon: { name: 'info', variant: 'solid' } },
        {
          id: '1-2',
          label: 'Resources',
          icon: { name: 'folder_closed', variant: 'solid' },
          children: [
            { id: '1-2-1', label: 'Specifications', icon: { name: 'info', variant: 'solid' } },
            { id: '1-2-2', label: 'Search Index', icon: { name: 'search', variant: 'solid' } },
          ],
        },
        { id: '1-3', label: 'Archived', icon: { name: 'alert', variant: 'solid' } },
      ],
    },
    { id: '2', label: 'Settings', icon: { name: 'settings', variant: 'solid' } },
    { id: '3', label: 'Notifications', icon: { name: 'info', variant: 'solid' } },
  ];
  let selectedNodeId = '1-1';
  let expandedNodeIds = ['1', '1-2'];

  // Keyboard: focus a reorder handle, then Space or Enter to grab. Arrow keys
  // move the drop indicator (Right nests, Left promotes). Space or Enter drops
  // and emits \`nodeMove\`. Escape cancels; Tab cancels and continues tab order.
  //
  // Push every controlled prop from app state on each update (including
  // \`allowDragDrop\`, so it is not lost if sync runs before upgrade completes).
  const sync = () => {
    tree.nodes = nodes;
    tree.selectedNodeId = selectedNodeId;
    tree.expandedNodeIds = [...expandedNodeIds];
    tree.allowDragDrop = true;
  };

  await customElements.whenDefined('modus-wc-content-tree');
  sync();

  tree.addEventListener('nodeSelect', (e) => {
    selectedNodeId = e.detail.id;
    sync();
  });

  tree.addEventListener('nodeExpandChange', (e) => {
    const { id, expanded } = e.detail;
    expandedNodeIds = expanded
      ? [...new Set([...expandedNodeIds, id])]
      : expandedNodeIds.filter((x) => x !== id);
    sync();
  });

  // Apply the drop, then keep a reparented target open so the moved node shows.
  tree.addEventListener('nodeMove', (e) => {
    const { id, targetId, position } = e.detail;
    nodes = moveNodeRelative(nodes, id, targetId, position);
    if (position === 'inside' && !expandedNodeIds.includes(targetId)) {
      expandedNodeIds = [...expandedNodeIds, targetId];
    }
    sync();
  });
<\/script>
`,Be=`
<modus-wc-content-tree
  id="content-tree"
  aria-label="Content tree"
></modus-wc-content-tree>

<script type="module">
  const tree = document.getElementById('content-tree');

  // Immutably set a node's children (marks lazy loading as complete). The app
  // owns the data; assign the result back to \`tree.nodes\`.
  const updateNode = (list, id, changes) =>
    list.map((node) => {
      if (node.id === id) return { ...node, ...changes };
      if (node.children?.length) {
        return { ...node, children: updateNode(node.children, id, changes) };
      }
      return node;
    });

  // --- Controlled state, owned by the application ---
  // Lazy nodes declare \`hasChildren: true\` but ship no \`children\` yet, so each
  // shows an expand chevron and defers its content until first opened.
  let nodes = [
    { id: 'documents', label: 'Documents', icon: { name: 'folder_closed', variant: 'solid' }, hasChildren: true },
    { id: 'media', label: 'Media', icon: { name: 'folder_closed', variant: 'solid' }, hasChildren: true },
    { id: 'empty', label: 'Empty Folder', icon: { name: 'folder_closed', variant: 'solid' }, hasChildren: true },
    { id: 'readme', label: 'Read Me', icon: { name: 'info', variant: 'solid' } },
  ];
  let selectedNodeId = 'readme';
  let expandedNodeIds = [];

  // Children returned by the mock "server". The nested subfolder is itself lazy;
  // 'empty' resolves to [] and becomes a plain leaf once loaded.
  const loadChildren = (id) =>
    id === 'empty'
      ? []
      : [
          { id: id + '-1', label: 'First item', icon: { name: 'info', variant: 'solid' } },
          { id: id + '-2', label: 'Subfolder', icon: { name: 'folder_closed', variant: 'solid' }, hasChildren: true },
          { id: id + '-3', label: 'Last item', icon: { name: 'info', variant: 'solid' } },
        ];

  const sync = () => {
    tree.nodes = nodes;
    tree.selectedNodeId = selectedNodeId;
    tree.expandedNodeIds = [...expandedNodeIds];
  };

  await customElements.whenDefined('modus-wc-content-tree');
  sync();

  tree.addEventListener('nodeSelect', (e) => {
    selectedNodeId = e.detail.id;
    sync();
  });

  tree.addEventListener('nodeExpandChange', (e) => {
    const { id, expanded } = e.detail;
    expandedNodeIds = expanded
      ? [...new Set([...expandedNodeIds, id])]
      : expandedNodeIds.filter((x) => x !== id);
    sync();
  });

  // Fetch children on first expand, with a deliberate delay so the spinner is
  // visible. Assigning \`children\` (even []) ends the loading state.
  tree.addEventListener('nodeLoadChildren', (e) => {
    const { id } = e.detail;
    window.setTimeout(() => {
      nodes = updateNode(nodes, id, { children: loadChildren(id) });
      sync();
    }, 1200);
  });
<\/script>
`,Fe=`
<modus-wc-content-tree
  id="content-tree"
  aria-label="Content tree"
  selection-mode="multiple"
  searchable
></modus-wc-content-tree>

<script type="module">
  const tree = document.getElementById('content-tree');

  let nodes = [
    {
      id: '1',
      label: 'Project Files',
      icon: { name: 'folder_closed', variant: 'solid' },
      children: [
        { id: '1-1', label: 'Overview', icon: { name: 'info', variant: 'solid' } },
        {
          id: '1-2',
          label: 'Resources',
          icon: { name: 'folder_closed', variant: 'solid' },
          children: [
            { id: '1-2-1', label: 'Specifications', icon: { name: 'info', variant: 'solid' } },
            { id: '1-2-2', label: 'Search Index', icon: { name: 'search', variant: 'solid' } },
          ],
        },
        { id: '1-3', label: 'Archived', icon: { name: 'alert', variant: 'solid' } },
      ],
    },
    { id: '2', label: 'Settings', icon: { name: 'settings', variant: 'solid' } },
    { id: '3', label: 'Notifications', icon: { name: 'info', variant: 'solid' } },
  ];

  let expandedNodeIds = ['1', '1-2'];
  let selectedNodeId = '1-1';
  let checkedNodeIds = ['1-2-1'];

  // --- State Manager helpers (owned by the application) ---
  const findNode = (list, id) => {
    for (const node of list) {
      if (node.id === id) return node;
      if (node.children?.length) {
        const found = findNode(node.children, id);
        if (found) return found;
      }
    }
    return undefined;
  };

  const collectLeafIds = (node) =>
    node.children?.length ? node.children.flatMap(collectLeafIds) : [node.id];

  const setNodeChecked = (list, checkedIds, id, checked) => {
    const node = findNode(list, id);
    if (!node) return checkedIds;
    const next = new Set(checkedIds);
    collectLeafIds(node).forEach((leafId) =>
      checked ? next.add(leafId) : next.delete(leafId)
    );
    return [...next];
  };

  const getExpandableNodeIds = (list) =>
    list.reduce((acc, node) => {
      const isLazyExpandable =
        !!node.hasChildren && node.children === undefined;
      const hasLoadedChildren = !!node.children?.length;

      if (hasLoadedChildren || isLazyExpandable) {
        acc.push(node.id);
        if (hasLoadedChildren) {
          acc.push(...getExpandableNodeIds(node.children));
        }
      }

      return acc;
    }, []);

  const deleteNode = (list, id) =>
    list
      .filter((node) => node.id !== id)
      .map((node) =>
        node.children?.length
          ? { ...node, children: deleteNode(node.children, id) }
          : node
      );

  const deleteNodes = (list, ids) =>
    ids.reduce((acc, id) => deleteNode(acc, id), list);

  const sync = () => {
    tree.nodes = nodes;
    tree.selectedNodeId = selectedNodeId;
    tree.expandedNodeIds = [...expandedNodeIds];
    tree.checkedNodeIds = [...checkedNodeIds];
    // Toolbar config: toggle each control on/off.
    tree.toolbar = { expandCollapse: true, delete: true };
    // Built-in search box that filters the tree internally.
    tree.searchable = true;
  };

  await customElements.whenDefined('modus-wc-content-tree');
  sync();

  tree.addEventListener('nodeSelect', (e) => {
    selectedNodeId = e.detail.id;
    sync();
  });

  tree.addEventListener('nodeExpandChange', (e) => {
    const { id, expanded } = e.detail;
    expandedNodeIds = expanded
      ? [...new Set([...expandedNodeIds, id])]
      : expandedNodeIds.filter((x) => x !== id);
    sync();
  });

  tree.addEventListener('nodeCheckChange', (e) => {
    const { id, checked } = e.detail;
    checkedNodeIds = setNodeChecked(nodes, checkedNodeIds, id, checked);
    sync();
  });

  // Expand-all / collapse-all from the toolbar toggle.
  tree.addEventListener('expandAllChange', (e) => {
    expandedNodeIds = e.detail.expanded ? getExpandableNodeIds(nodes) : [];
    sync();
  });

  // Bulk delete of the checked nodes from the toolbar.
  tree.addEventListener('nodesDelete', (e) => {
    nodes = deleteNodes(nodes, e.detail.ids);
    checkedNodeIds = checkedNodeIds.filter((id) => !!findNode(nodes, id));
    sync();
  });
<\/script>
`,Ve=`
<style>
  .modus-wc-content-tree-empty-story {
    background-color: var(--modus-wc-color-base-page);
    display: flex;
    flex-direction: column;
    min-height: 24rem;
    width: 18rem;
  }

  .modus-wc-content-tree-empty-story.is-empty modus-wc-content-tree > modus-wc-tree-menu {
    display: none;
  }

  .modus-wc-content-tree-empty-story.is-empty modus-wc-content-tree {
    flex: 0 0 auto;
  }

  .modus-wc-content-tree-empty-story.is-empty .modus-wc-content-tree-empty-story-panel {
    align-items: center;
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    gap: var(--modus-wc-spacing-md);
    justify-content: center;
    padding: var(--modus-wc-spacing-lg);
  }

  .modus-wc-content-tree-empty-story:not(.is-empty) .modus-wc-content-tree-empty-story-panel {
    display: none;
  }

  .modus-wc-content-tree-empty-story-icon {
    color: var(--modus-wc-color-base-content-low-contrast);
    font-size: 4rem;
    line-height: 1;
    opacity: 0.6;
  }

  .modus-wc-content-tree-empty-story-title {
    color: var(--modus-wc-color-base-content-low-contrast);
    margin: 0;
    text-align: center;
  }
</style>

<div id="content-tree-shell" class="modus-wc-content-tree-empty-story is-empty">
  <modus-wc-content-tree id="content-tree" aria-label="Content tree" searchable></modus-wc-content-tree>
  <div id="content-tree-empty" class="modus-wc-content-tree-empty-story-panel">
    <modus-wc-icon
      custom-class="modus-wc-content-tree-empty-story-icon"
      decorative
      name="box_select"
      size="lg"
    ></modus-wc-icon>
    <modus-wc-typography
      custom-class="modus-wc-content-tree-empty-story-title"
      hierarchy="p"
      label="Empty content tree"
      size="lg"
    ></modus-wc-typography>
    <modus-wc-button id="create-node" color="primary" size="sm" variant="filled">
      <modus-wc-icon decorative name="add" size="xs"></modus-wc-icon>
      Create node
    </modus-wc-button>
  </div>
</div>

<script type="module">
  const tree = document.getElementById('content-tree');
  const shell = document.getElementById('content-tree-shell');
  const emptyPanel = document.getElementById('content-tree-empty');
  const createNodeButton = document.getElementById('create-node');

  // --- TreeStateManager-style immutable helpers (app owns the data) ---
  const findNode = (list, id) => {
    for (const node of list) {
      if (node.id === id) return node;
      if (node.children?.length) {
        const found = findNode(node.children, id);
        if (found) return found;
      }
    }
    return undefined;
  };

  const getNodeLocation = (list, id, parentId) => {
    const index = list.findIndex((n) => n.id === id);
    if (index !== -1) return { parentId, index };
    for (const node of list) {
      if (node.children?.length) {
        const found = getNodeLocation(node.children, id, node.id);
        if (found) return found;
      }
    }
    return undefined;
  };

  const getExpandableNodeIds = (list) =>
    list.reduce((acc, node) => {
      const isLazyExpandable =
        !!node.hasChildren && node.children === undefined;
      const hasLoadedChildren = !!node.children?.length;

      if (hasLoadedChildren || isLazyExpandable) {
        acc.push(node.id);
        if (hasLoadedChildren) {
          acc.push(...getExpandableNodeIds(node.children));
        }
      }

      return acc;
    }, []);

  const addNode = (list, newNode, { parentId, index } = {}) => {
    if (!parentId) {
      const next = [...list];
      next.splice(index ?? next.length, 0, newNode);
      return next;
    }
    return list.map((node) => {
      if (node.id === parentId) {
        const children = node.children ? [...node.children] : [];
        children.splice(index ?? children.length, 0, newNode);
        return { ...node, children };
      }
      if (node.children?.length) {
        return { ...node, children: addNode(node.children, newNode, { parentId, index }) };
      }
      return node;
    });
  };

  const updateNode = (list, id, changes) =>
    list.map((node) => {
      if (node.id === id) return { ...node, ...changes };
      if (node.children?.length) {
        return { ...node, children: updateNode(node.children, id, changes) };
      }
      return node;
    });

  const deleteNode = (list, id) =>
    list
      .filter((node) => node.id !== id)
      .map((node) =>
        node.children?.length
          ? { ...node, children: deleteNode(node.children, id) }
          : node
      );

  const cloneSubtree = (node, makeId) => ({
    ...node,
    id: makeId(),
    children: node.children?.map((c) => cloneSubtree(c, makeId)),
  });

  const duplicateNode = (list, id, makeId) => {
    const original = findNode(list, id);
    const location = getNodeLocation(list, id);
    if (!original || !location) return { nodes: list };
    const clone = cloneSubtree(original, makeId);
    return {
      nodes: addNode(list, clone, {
        parentId: location.parentId,
        index: location.index + 1,
      }),
      newId: clone.id,
    };
  };

  const setNodeDisabled = (list, id, disabled) =>
    list.map((node) => {
      if (node.id === id) return { ...node, disabled };
      if (node.children?.length) {
        return { ...node, children: setNodeDisabled(node.children, id, disabled) };
      }
      return node;
    });

  // --- Controlled state, owned by the application ---
  let nodes = [];
  let selectedNodeId = null;
  let expandedNodeIds = [];
  let editingNodeId = null;
  const freshIds = new Set();
  let idCounter = 0;
  const makeId = () => \`new-\${Date.now()}-\${idCounter++}\`;

  const sync = () => {
    tree.nodes = nodes;
    tree.selectedNodeId = selectedNodeId;
    tree.expandedNodeIds = [...expandedNodeIds];
    tree.editingNodeId = editingNodeId;
    tree.toolbar = { expandCollapse: true };
    shell.classList.toggle('is-empty', nodes.length === 0);
    emptyPanel.hidden = nodes.length > 0;
  };

  const startEditing = (id, fresh) => {
    editingNodeId = id;
    if (fresh) freshIds.add(id);
    sync();
  };

  const createFirstNode = () => {
    const newId = makeId();
    nodes = [
      {
        id: newId,
        label: '',
        icon: { name: 'folder_closed', variant: 'solid' },
      },
    ];
    selectedNodeId = newId;
    startEditing(newId, true);
  };

  await customElements.whenDefined('modus-wc-content-tree');
  sync();

  createNodeButton.addEventListener('buttonClick', createFirstNode);

  tree.addEventListener('nodeSelect', (e) => {
    selectedNodeId = e.detail.id;
    sync();
  });

  tree.addEventListener('nodeExpandChange', (e) => {
    const { id, expanded } = e.detail;
    expandedNodeIds = expanded
      ? [...expandedNodeIds, id]
      : expandedNodeIds.filter((x) => x !== id);
    sync();
  });

  tree.addEventListener('expandAllChange', (e) => {
    expandedNodeIds = e.detail.expanded ? getExpandableNodeIds(nodes) : [];
    sync();
  });

  tree.addEventListener('nodeEdit', (e) => {
    startEditing(e.detail.id, false);
  });

  tree.addEventListener('nodeDuplicate', (e) => {
    const result = duplicateNode(nodes, e.detail.id, makeId);
    nodes = result.nodes;
    if (result.newId) startEditing(result.newId, false);
    else sync();
  });

  tree.addEventListener('nodeAdd', (e) => {
    const { referenceId, position } = e.detail;
    const newId = makeId();
    const newNode = { id: newId, label: '' };
    if (position === 'child') {
      nodes = addNode(nodes, newNode, { parentId: referenceId });
      if (!expandedNodeIds.includes(referenceId)) {
        expandedNodeIds = [...expandedNodeIds, referenceId];
      }
    } else {
      const loc = getNodeLocation(nodes, referenceId);
      const index = (loc?.index ?? 0) + (position === 'below' ? 1 : 0);
      nodes = addNode(nodes, newNode, { parentId: loc?.parentId, index });
    }
    startEditing(newId, true);
  });

  tree.addEventListener('nodeDelete', (e) => {
    nodes = deleteNode(nodes, e.detail.id);
    freshIds.delete(e.detail.id);
    if (!findNode(nodes, selectedNodeId)) selectedNodeId = nodes[0]?.id ?? null;
    sync();
  });

  tree.addEventListener('nodeRename', (e) => {
    const { id, label } = e.detail;
    nodes = updateNode(nodes, id, { label: label || 'Untitled' });
    freshIds.delete(id);
    editingNodeId = null;
    sync();
  });

  tree.addEventListener('nodeEditCancel', (e) => {
    const { id } = e.detail;
    if (freshIds.has(id)) nodes = deleteNode(nodes, id);
    freshIds.delete(id);
    editingNodeId = null;
    if (!findNode(nodes, selectedNodeId)) selectedNodeId = nodes[0]?.id ?? null;
    sync();
  });

  tree.addEventListener('nodeVisibilityChange', (e) => {
    const { id, disabled } = e.detail;
    nodes = setNodeDisabled(nodes, id, disabled);
    sync();
  });
<\/script>
`,y=(d,e)=>{var t;for(const i of d){if(i.id===e)return i;if((t=i.children)!=null&&t.length){const n=y(i.children,e);if(n)return n}}},k=(d,e,t={})=>{const{parentId:i,index:n}=t;if(!i){const o=[...d];return o.splice(n??o.length,0,e),o}return d.map(o=>{var s;if(o.id===i){const a=o.children?[...o.children]:[];return a.splice(n??a.length,0,e),{...o,children:a}}if((s=o.children)!=null&&s.length){const a=k(o.children,e,t);return a===o.children?o:{...o,children:a}}return o})},W=(d,e,t)=>{let i=!1;const n=d.map(o=>{var s;if(o.id===e)return i=!0,{...o,...t};if((s=o.children)!=null&&s.length){const a=W(o.children,e,t);return a===o.children?o:(i=!0,{...o,children:a})}return o});return i?n:d},A=(d,e)=>d.filter(t=>t.id!==e).map(t=>{var n;if(!((n=t.children)!=null&&n.length))return t;const i=A(t.children,e);return i===t.children?t:{...t,children:i}}),Ce=(d,e)=>e.reduce((t,i)=>A(t,i),d),je=(d,e,t={})=>{const i=y(d,e);if(!i)return d;const n=A(d,e);return k(n,i,t)},z=(d,e,t)=>{var n;const i=d.findIndex(o=>o.id===e);if(i!==-1)return{parentId:t,index:i};for(const o of d)if((n=o.children)!=null&&n.length){const s=z(o.children,e,o.id);if(s)return s}},He=(d,e,t)=>{var n;if(e===t)return!0;const i=y(d,e);return(n=i==null?void 0:i.children)!=null&&n.length?!!y(i.children,t):!1},ve=(d,e,t,i)=>{if(e===t)return d;const n=y(d,e);if(!n||!y(d,t)||He(d,e,t))return d;if(i==="inside")return ke(y(d,t))?d:je(d,e,{parentId:t,index:0});const o=A(d,e),s=z(o,t);if(!s)return d;const a=s.index+(i==="after"?1:0);return k(o,n,{parentId:s.parentId,index:a})},Se=(d,e)=>{var t;return{...d,id:e(),children:(t=d.children)==null?void 0:t.map(i=>Se(i,e))}},$e=(d,e,t)=>{const i=y(d,e),n=z(d,e);if(!i||!n)return{nodes:d};const o=Se(i,t);return{nodes:k(d,o,{parentId:n.parentId,index:n.index+1}),newId:o.id}},ke=d=>!!d.hasChildren&&d.children===void 0,Ae=d=>{var e;return ke(d)?[]:(e=d.children)!=null&&e.length?d.children.flatMap(Ae):[d.id]},M=d=>d.reduce((e,t)=>{var o;const i=!!t.hasChildren&&t.children===void 0,n=!!((o=t.children)!=null&&o.length);return(n||i)&&(e.push(t.id),n&&e.push(...M(t.children))),e},[]),J=(d,e,t,i)=>{const n=y(d,t);if(!n)return e;const o=new Set(e);return Ae(n).forEach(s=>i?o.add(s):o.delete(s)),[...o]},Q=(d,e,t)=>{let i=!1;const n=d.map(o=>{var s;if(o.id===e)return o.disabled===t?o:(i=!0,{...o,disabled:t});if((s=o.children)!=null&&s.length){const a=Q(o.children,e,t);return a===o.children?o:(i=!0,{...o,children:a})}return o});return i?n:d},h=(d,e)=>t=>{Te(d)(t),e(t)},Oe=(d,e)=>{if(d.length!==e.length)return!1;const t=new Set(e);return d.every(i=>t.has(i))},S=(d,e)=>{const t=d.expandedNodeIds;Array.isArray(t)&&Oe(t,e)||(d.expandedNodeIds=[...e])},R=(d,e)=>{e.searchable!==void 0&&(d.searchable=e.searchable),e.toolbar!==void 0&&(d.toolbar=e.toolbar),e.filter!==void 0&&(d.filter=e.filter),e["allow-drag-drop"]!==void 0&&(d.allowDragDrop=e["allow-drag-drop"])},N=(d,e="solid")=>({name:d,variant:e}),C=[{id:"1",label:"Project Files",icon:N("folder_closed"),children:[{id:"1-1",label:"Overview",icon:N("info")},{id:"1-2",label:"Resources",icon:N("folder_closed"),children:[{id:"1-2-1",label:"Specifications",icon:N("info")},{id:"1-2-2",label:"Search Index",icon:N("search")}]},{id:"1-3",label:"Archived",icon:N("alert")}]},{id:"2",label:"Settings",icon:N("settings")},{id:"3",label:"Notifications",icon:N("info")}],tn={title:"Components/Content Tree",component:"modus-wc-content-tree",args:{"selection-mode":"single",size:"md"},argTypes:{"selection-mode":{control:{type:"select"},options:["single","multiple"]},size:{control:{type:"select"},options:["sm","md","lg"]},bordered:{control:"boolean"},searchable:{control:"boolean"},filter:{control:"text"},toolbar:{description:"Configures the optional toolbar rendered above the tree.",table:{type:{detail:`
            Interface: IContentTreeToolbar
            Properties:
            - expandCollapse (boolean, optional): Show the expand-all / collapse-all toggle button
            - delete (boolean, optional): Show the delete button (enabled only when nodes are checked in multi-select)
          `}}},"allow-drag-drop":{control:"boolean"}}},_={parameters:{docs:{source:{code:ze}}},render:d=>{let e,t="1-1",i=["1"];const n=()=>{e&&(e.nodes=C,e.selectedNodeId=t,S(e,i))},o=h("nodeSelect",a=>{t=a.detail.id,n()}),s=h("nodeExpandChange",a=>{const{id:l,expanded:c}=a.detail;i=c?[...i,l]:i.filter(m=>m!==l),n()});return v`
    <modus-wc-content-tree
      ${b(a=>{e=a??void 0,n()})}
      aria-label="Content tree"
      ?bordered=${d.bordered}
      custom-class=${f(d["custom-class"])}
      selection-mode=${f(d["selection-mode"])}
      size=${f(d.size)}
      @nodeSelect=${o}
      @nodeExpandChange=${s}
    ></modus-wc-content-tree>`}},Ue={nodes:[],selectedNodeId:void 0,expandedNodeIds:[],editingNodeId:void 0,freshIds:new Set,idCounter:0},P={args:{searchable:!0,toolbar:{expandCollapse:!0}},parameters:{docs:{source:{code:Ve}}},render:d=>{let e,t,i;const n=Ue,o=()=>`new-${Date.now()}-${n.idCounter++}`,s=()=>{const p=n.nodes.length===0;t==null||t.classList.toggle("is-empty",p),i&&(i.hidden=!p),e&&(e.nodes=n.nodes,e.selectedNodeId=n.selectedNodeId,S(e,n.expandedNodeIds),e.editingNodeId=n.editingNodeId,R(e,d))},a=(p,r)=>{n.editingNodeId=p,r&&n.freshIds.add(p),s()},l=()=>{const p=o();n.nodes=[{id:p,label:"",icon:N("folder_closed")}],n.selectedNodeId=p,a(p,!0)},c=h("nodeSelect",p=>{n.selectedNodeId=p.detail.id,s()}),m=h("nodeExpandChange",p=>{const{id:r,expanded:u}=p.detail;n.expandedNodeIds=u?[...new Set([...n.expandedNodeIds,r])]:n.expandedNodeIds.filter(x=>x!==r),s()}),g=h("expandAllChange",p=>{n.expandedNodeIds=p.detail.expanded?M(n.nodes):[],s()}),I=h("nodeEdit",p=>{a(p.detail.id,!1)}),w=h("nodeDuplicate",p=>{const r=$e(n.nodes,p.detail.id,o);n.nodes=r.nodes,r.newId?a(r.newId,!1):s()}),L=h("nodeAdd",p=>{const{referenceId:r,position:u}=p.detail,x=o(),D={id:x,label:""};if(u==="child")n.nodes=k(n.nodes,D,{parentId:r}),n.expandedNodeIds.includes(r)||(n.expandedNodeIds=[...n.expandedNodeIds,r]);else{const E=z(n.nodes,r),$=((E==null?void 0:E.index)??0)+(u==="below"?1:0);n.nodes=k(n.nodes,D,{parentId:E==null?void 0:E.parentId,index:$})}a(x,!0)}),T=h("nodeDelete",p=>{var r;n.nodes=A(n.nodes,p.detail.id),n.freshIds.delete(p.detail.id),y(n.nodes,n.selectedNodeId??"")||(n.selectedNodeId=(r=n.nodes[0])==null?void 0:r.id),s()}),K=h("nodeRename",p=>{const{id:r,label:u}=p.detail;n.nodes=W(n.nodes,r,{label:u||"Untitled"}),n.freshIds.delete(r),n.editingNodeId=void 0,s()}),q=h("nodeEditCancel",p=>{var u;const{id:r}=p.detail;n.freshIds.has(r)&&(n.nodes=A(n.nodes,r)),n.freshIds.delete(r),n.editingNodeId=void 0,y(n.nodes,n.selectedNodeId??"")||(n.selectedNodeId=(u=n.nodes[0])==null?void 0:u.id),s()}),G=h("nodeVisibilityChange",p=>{const{id:r,disabled:u}=p.detail;n.nodes=Q(n.nodes,r,u),s()});return v`
    <style>
      .modus-wc-content-tree-empty-story {
        background-color: var(--modus-wc-color-base-page);
        display: flex;
        flex-direction: column;
        min-height: 24rem;
        width: 18rem;
      }

      .modus-wc-content-tree-empty-story.is-empty modus-wc-content-tree > modus-wc-tree-menu {
        display: none;
      }

      .modus-wc-content-tree-empty-story.is-empty modus-wc-content-tree {
        flex: 0 0 auto;
      }

      .modus-wc-content-tree-empty-story.is-empty .modus-wc-content-tree-empty-story-panel {
        align-items: center;
        display: flex;
        flex: 1 1 auto;
        flex-direction: column;
        gap: var(--modus-wc-spacing-md);
        justify-content: center;
        padding: var(--modus-wc-spacing-lg);
      }

      .modus-wc-content-tree-empty-story:not(.is-empty) .modus-wc-content-tree-empty-story-panel {
        display: none;
      }

      .modus-wc-content-tree-empty-story-icon {
        color: var(--modus-wc-color-base-content-low-contrast);
        font-size: 4rem;
        line-height: 1;
        opacity: 0.6;
      }

      .modus-wc-content-tree-empty-story-title {
        color: var(--modus-wc-color-base-content-low-contrast);
        margin: 0;
        text-align: center;
      }
    </style>
    <div
      class="modus-wc-content-tree-empty-story is-empty"
      ${b(p=>{t=p??void 0,s()})}
    >
      <modus-wc-content-tree
        ${b(p=>{e=p??void 0,s()})}
        aria-label="Content tree"
        ?bordered=${d.bordered}
        custom-class=${f(d["custom-class"])}
        selection-mode=${f(d["selection-mode"])}
        size=${f(d.size)}
        @nodeSelect=${c}
        @nodeExpandChange=${m}
        @expandAllChange=${g}
        @nodeEdit=${I}
        @nodeDuplicate=${w}
        @nodeAdd=${L}
        @nodeDelete=${T}
        @nodeRename=${K}
        @nodeEditCancel=${q}
        @nodeVisibilityChange=${G}
      ></modus-wc-content-tree>
      <div
        class="modus-wc-content-tree-empty-story-panel"
        ${b(p=>{i=p??void 0,s()})}
      >
        <modus-wc-icon
          custom-class="modus-wc-content-tree-empty-story-icon"
          decorative
          name="box_select"
          size="lg"
        ></modus-wc-icon>
        <modus-wc-typography
          custom-class="modus-wc-content-tree-empty-story-title"
          hierarchy="p"
          label="Empty content tree"
          size="lg"
        ></modus-wc-typography>
        <modus-wc-button
          color="primary"
          size="sm"
          variant="filled"
          @buttonClick=${l}
        >
          <modus-wc-icon decorative name="add" size="xs"></modus-wc-icon>
          Create node
        </modus-wc-button>
      </div>
    </div>`}},B={args:{"selection-mode":"multiple"},parameters:{docs:{source:{code:Me}}},render:d=>{let e,t="1-1",i=["1","1-2"],n=["1-2-1"];const o=()=>{e&&(e.nodes=C,e.selectedNodeId=t,S(e,i),e.checkedNodeIds=[...n])},s=h("nodeSelect",c=>{t=c.detail.id,o()}),a=h("nodeExpandChange",c=>{const{id:m,expanded:g}=c.detail;i=g?[...i,m]:i.filter(I=>I!==m),o()}),l=h("nodeCheckChange",c=>{const{id:m,checked:g}=c.detail;n=J(C,n,m,g),o()});return v`
    <modus-wc-content-tree
      ${b(c=>{e=c??void 0,o()})}
      aria-label="Content tree"
      ?bordered=${d.bordered}
      custom-class=${f(d["custom-class"])}
      selection-mode=${f(d["selection-mode"])}
      size=${f(d.size)}
      @nodeSelect=${s}
      @nodeExpandChange=${a}
      @nodeCheckChange=${l}
    ></modus-wc-content-tree>`}},F={args:{"selection-mode":"multiple",searchable:!0,toolbar:{expandCollapse:!0,delete:!0}},parameters:{docs:{source:{code:Fe}}},render:d=>{let e,t=structuredClone(C),i="1-1",n=["1","1-2"],o=["1-2-1"];const s=()=>{e&&(e.nodes=t,e.selectedNodeId=i,S(e,n),e.checkedNodeIds=[...o],R(e,d))},a=h("nodeSelect",I=>{i=I.detail.id,s()}),l=h("nodeExpandChange",I=>{const{id:w,expanded:L}=I.detail;n=L?[...new Set([...n,w])]:n.filter(T=>T!==w),s()}),c=h("nodeCheckChange",I=>{const{id:w,checked:L}=I.detail;o=J(t,o,w,L),s()}),m=h("expandAllChange",I=>{n=I.detail.expanded?M(t):[],s()}),g=h("nodesDelete",I=>{t=Ce(t,I.detail.ids),o=o.filter(w=>!!y(t,w)),s()});return v`
    <modus-wc-content-tree
      ${b(I=>{e=I??void 0,s()})}
      aria-label="Content tree"
      ?bordered=${d.bordered}
      custom-class=${f(d["custom-class"])}
      selection-mode=${f(d["selection-mode"])}
      size=${f(d.size)}
      @nodeSelect=${a}
      @nodeExpandChange=${l}
      @nodeCheckChange=${c}
      @expandAllChange=${m}
      @nodesDelete=${g}
    ></modus-wc-content-tree>`}},V={args:{searchable:!0,toolbar:{expandCollapse:!0}},parameters:{docs:{source:{code:Re}}},render:d=>{let e,t="1-2-2",i=["1","1-2"];const n=()=>{e&&(e.nodes=C,e.selectedNodeId=t,S(e,i),R(e,d))},o=h("nodeSelect",l=>{t=l.detail.id,n()}),s=h("nodeExpandChange",l=>{const{id:c,expanded:m}=l.detail;i=m?[...new Set([...i,c])]:i.filter(g=>g!==c),n()}),a=h("expandAllChange",l=>{i=l.detail.expanded?M(C):[],n()});return v`
    <modus-wc-content-tree
      ${b(l=>{e=l??void 0,n()})}
      aria-label="Content tree"
      ?bordered=${d.bordered}
      selection-mode=${f(d["selection-mode"])}
      size=${f(d.size)}
      @nodeSelect=${o}
      @nodeExpandChange=${s}
      @expandAllChange=${a}
    ></modus-wc-content-tree>`}},j={parameters:{docs:{source:{code:_e}}},render:d=>{let e,t=structuredClone(C),i="1-1",n=["1","1-2"],o;const s=new Set;let a=0;const l=()=>`new-${Date.now()}-${a++}`,c=()=>{e&&(e.nodes=t,e.selectedNodeId=i,S(e,n),e.editingNodeId=o)},m=(r,u)=>{o=r,u&&s.add(r),c()},g=h("nodeSelect",r=>{i=r.detail.id,c()}),I=h("nodeExpandChange",r=>{const{id:u,expanded:x}=r.detail;n=x?[...n,u]:n.filter(D=>D!==u),c()}),w=h("nodeEdit",r=>{m(r.detail.id,!1)}),L=h("nodeDuplicate",r=>{const u=$e(t,r.detail.id,l);t=u.nodes,u.newId?m(u.newId,!1):c()}),T=h("nodeAdd",r=>{const{referenceId:u,position:x}=r.detail,D=l(),E={id:D,label:""};if(x==="child")t=k(t,E,{parentId:u}),n.includes(u)||(n=[...n,u]);else{const $=z(t,u),Le=(($==null?void 0:$.index)??0)+(x==="below"?1:0);t=k(t,E,{parentId:$==null?void 0:$.parentId,index:Le})}m(D,!0)}),K=h("nodeDelete",r=>{t=A(t,r.detail.id),s.delete(r.detail.id),c()}),q=h("nodeRename",r=>{const{id:u,label:x}=r.detail;t=W(t,u,{label:x||"Untitled"}),s.delete(u),o=void 0,c()}),G=h("nodeEditCancel",r=>{const{id:u}=r.detail;s.has(u)&&(t=A(t,u)),s.delete(u),o=void 0,c()}),p=h("nodeVisibilityChange",r=>{const{id:u,disabled:x}=r.detail;t=Q(t,u,x),c()});return v`
    <modus-wc-content-tree
      ${b(r=>{e=r??void 0,c()})}
      aria-label="Content tree"
      ?bordered=${d.bordered}
      custom-class=${f(d["custom-class"])}
      selection-mode=${f(d["selection-mode"])}
      size=${f(d.size)}
      @nodeSelect=${g}
      @nodeExpandChange=${I}
      @nodeEdit=${w}
      @nodeDuplicate=${L}
      @nodeAdd=${T}
      @nodeDelete=${K}
      @nodeRename=${q}
      @nodeEditCancel=${G}
      @nodeVisibilityChange=${p}
    ></modus-wc-content-tree>`}},H={args:{"allow-drag-drop":!0},parameters:{docs:{description:{story:`
Keyboard reordering uses the same drop rules as pointer drag.

1. Tab to a row's reorder handle.
2. Press Space or Enter to grab. The row fades, as with pointer drag, and the indicator starts at its original position.
3. Arrow Up and Arrow Down move the indicator. Arrow Right nests into the row above the indicator. Arrow Left moves the indicator out one level.
4. Press Space or Enter to drop. The tree emits \`nodeMove\` (nothing moves when dropped on the original position).
5. Press Escape to cancel, or Tab to cancel and move focus on.

When a parent row has focus (not grabbed), Arrow Right expands it and Arrow Left collapses it.
        `},source:{code:Pe}}},render:d=>{let e,t=structuredClone(C),i="1-1",n=["1","1-2"];const o=()=>{e&&(e.nodes=t,e.selectedNodeId=i,S(e,n),R(e,d))},s=h("nodeSelect",c=>{i=c.detail.id,o()}),a=h("nodeExpandChange",c=>{const{id:m,expanded:g}=c.detail;n=g?[...new Set([...n,m])]:n.filter(I=>I!==m),o()}),l=h("nodeMove",c=>{const{id:m,targetId:g,position:I}=c.detail;t=ve(t,m,g,I),I==="inside"&&!n.includes(g)&&(n=[...n,g]),o()});return v`
    <modus-wc-content-tree
      ${b(c=>{e=c??void 0,o()})}
      aria-label="Content tree"
      ?bordered=${d.bordered}
      custom-class=${f(d["custom-class"])}
      selection-mode=${f(d["selection-mode"])}
      size=${f(d.size)}
      @nodeSelect=${s}
      @nodeExpandChange=${a}
      @nodeMove=${l}
    ></modus-wc-content-tree>`}},We=()=>[{id:"documents",label:"Documents",icon:N("folder_closed"),hasChildren:!0},{id:"media",label:"Media",icon:N("folder_closed"),hasChildren:!0},{id:"empty",label:"Empty Folder",icon:N("folder_closed"),hasChildren:!0},{id:"readme",label:"Read Me",icon:N("info")}],Ke={nodes:We(),selectedNodeId:"readme",expandedNodeIds:[],pendingLoadIds:new Set},qe=d=>d==="empty"?[]:[{id:`${d}-1`,label:"First item",icon:N("info")},{id:`${d}-2`,label:"Subfolder",icon:N("folder_closed"),hasChildren:!0},{id:`${d}-3`,label:"Last item",icon:N("info")}],O={parameters:{docs:{source:{code:Be}}},render:d=>{let e;const t=Ke,i=()=>{e&&(e.nodes=t.nodes,e.selectedNodeId=t.selectedNodeId,S(e,t.expandedNodeIds))},n=h("nodeSelect",a=>{t.selectedNodeId=a.detail.id,i()}),o=h("nodeExpandChange",a=>{const{id:l,expanded:c}=a.detail;t.expandedNodeIds=c?[...new Set([...t.expandedNodeIds,l])]:t.expandedNodeIds.filter(m=>m!==l),i()}),s=h("nodeLoadChildren",a=>{const{id:l}=a.detail;t.pendingLoadIds.has(l)||(t.pendingLoadIds.add(l),window.setTimeout(()=>{t.nodes=W(t.nodes,l,{children:qe(l)}),t.pendingLoadIds.delete(l),i()},1200))});return v`
    <modus-wc-content-tree
      ${b(a=>{if(!a){e=void 0;return}const l=a;e!==l&&(e=l,i())})}
      aria-label="Content tree"
      ?bordered=${d.bordered}
      custom-class=${f(d["custom-class"])}
      selection-mode=${f(d["selection-mode"])}
      size=${f(d.size)}
      @nodeSelect=${n}
      @nodeExpandChange=${o}
      @nodeLoadChildren=${s}
    ></modus-wc-content-tree>`}},U={render:d=>{if(!customElements.get("content-tree-shadow-host")){const e=new WeakMap,t=(o,s)=>{o.nodes=s.nodes,o.selectedNodeId=s.selectedNodeId,S(o,s.expandedNodeIds),o.checkedNodeIds=[...s.checkedNodeIds]},i=o=>{const s={checkedNodeIds:[],expandedNodeIds:["1"],nodes:structuredClone(C),selectedNodeId:"1-1"};e.set(o,s),o.setAttribute("aria-label","Content tree");const a=(l,c)=>{o.addEventListener(l,h(l,m=>{c(m.detail),t(o,s)}))};return a("nodeSelect",({id:l})=>{s.selectedNodeId=l}),a("nodeExpandChange",({expanded:l,id:c})=>{s.expandedNodeIds=l?[...new Set([...s.expandedNodeIds,c])]:s.expandedNodeIds.filter(m=>m!==c)}),a("nodeCheckChange",({checked:l,id:c})=>{s.checkedNodeIds=J(s.nodes,s.checkedNodeIds,c,l)}),a("expandAllChange",({expanded:l})=>{s.expandedNodeIds=l?M(s.nodes):[]}),a("nodesDelete",({ids:l})=>{s.nodes=Ce(s.nodes,l),s.checkedNodeIds=s.checkedNodeIds.filter(c=>!!y(s.nodes,c))}),a("nodeMove",({id:l,position:c,targetId:m})=>{s.nodes=ve(s.nodes,l,m,c),c==="inside"&&!s.expandedNodeIds.includes(m)&&(s.expandedNodeIds=[...s.expandedNodeIds,m])}),s},n=De({componentTag:"modus-wc-content-tree",propsMapper:(o,s)=>{const a=s;a.bordered=!!o.bordered,a.customClass=o["custom-class"]||"",a.selectionMode=o["selection-mode"]||"single",a.size=o.size||"md",R(a,o),t(a,e.get(s)??i(a))}});customElements.define("content-tree-shadow-host",n)}return v`<content-tree-shadow-host
      .props=${{...d}}
    ></content-tree-shadow-host>`}};var X,Y,Z;_.parameters={..._.parameters,docs:{...(X=_.parameters)==null?void 0:X.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: contentTreeDefaultSourceCode
      }
    }
  },
  render: args => {
    let treeEl: ContentTreeElement | undefined;
    let selectedNodeId = '1-1';
    let expandedNodeIds: string[] = ['1'];
    const sync = () => {
      if (!treeEl) return;
      treeEl.nodes = sampleNodes;
      treeEl.selectedNodeId = selectedNodeId;
      syncExpandedNodeIds(treeEl, expandedNodeIds);
    };
    const handleSelect = withStoryAction('nodeSelect', (e: CustomEvent<{
      id: string;
    }>) => {
      selectedNodeId = e.detail.id;
      sync();
    });
    const handleExpandChange = withStoryAction('nodeExpandChange', (e: CustomEvent<{
      id: string;
      expanded: boolean;
    }>) => {
      const {
        id,
        expanded
      } = e.detail;
      expandedNodeIds = expanded ? [...expandedNodeIds, id] : expandedNodeIds.filter(x => x !== id);
      sync();
    });

    // prettier-ignore
    return html\`
    <modus-wc-content-tree
      \${ref(el => {
      treeEl = el as ContentTreeElement ?? undefined;
      sync();
    })}
      aria-label="Content tree"
      ?bordered=\${args.bordered}
      custom-class=\${ifDefined(args['custom-class'])}
      selection-mode=\${ifDefined(args['selection-mode'])}
      size=\${ifDefined(args.size)}
      @nodeSelect=\${handleSelect}
      @nodeExpandChange=\${handleExpandChange}
    ></modus-wc-content-tree>\`;
  }
}`,...(Z=(Y=_.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var ee,ne,de;P.parameters={...P.parameters,docs:{...(ee=P.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  args: {
    searchable: true,
    toolbar: {
      expandCollapse: true
    }
  },
  parameters: {
    docs: {
      source: {
        code: contentTreeBuildSourceCode
      }
    }
  },
  render: args => {
    let treeEl: ContentTreeElement | undefined;
    let shellEl: HTMLElement | undefined;
    let emptyPanelEl: HTMLElement | undefined;
    const state = buildTreeStoryState;
    const makeId = () => \`new-\${Date.now()}-\${state.idCounter++}\`;
    const sync = () => {
      const isEmpty = state.nodes.length === 0;
      shellEl?.classList.toggle('is-empty', isEmpty);
      if (emptyPanelEl) emptyPanelEl.hidden = !isEmpty;
      if (!treeEl) return;
      treeEl.nodes = state.nodes;
      treeEl.selectedNodeId = state.selectedNodeId;
      syncExpandedNodeIds(treeEl, state.expandedNodeIds);
      treeEl.editingNodeId = state.editingNodeId;
      applyControlArgs(treeEl, args);
    };
    const startEditing = (id: string, fresh: boolean) => {
      state.editingNodeId = id;
      if (fresh) state.freshIds.add(id);
      sync();
    };
    const createFirstNode = () => {
      const newId = makeId();
      state.nodes = [{
        id: newId,
        label: '',
        icon: treeIcon('folder_closed')
      }];
      state.selectedNodeId = newId;
      startEditing(newId, true);
    };
    const handleSelect = withStoryAction('nodeSelect', (e: CustomEvent<{
      id: string;
    }>) => {
      state.selectedNodeId = e.detail.id;
      sync();
    });
    const handleExpandChange = withStoryAction('nodeExpandChange', (e: CustomEvent<{
      id: string;
      expanded: boolean;
    }>) => {
      const {
        id,
        expanded
      } = e.detail;
      state.expandedNodeIds = expanded ? [...new Set([...state.expandedNodeIds, id])] : state.expandedNodeIds.filter(x => x !== id);
      sync();
    });
    const handleExpandAll = withStoryAction('expandAllChange', (e: CustomEvent<{
      expanded: boolean;
    }>) => {
      state.expandedNodeIds = e.detail.expanded ? getExpandableNodeIds(state.nodes) : [];
      sync();
    });
    const handleEdit = withStoryAction('nodeEdit', (e: CustomEvent<{
      id: string;
    }>) => {
      startEditing(e.detail.id, false);
    });
    const handleDuplicate = withStoryAction('nodeDuplicate', (e: CustomEvent<{
      id: string;
    }>) => {
      const result = duplicateNode(state.nodes, e.detail.id, makeId);
      state.nodes = result.nodes;
      if (result.newId) startEditing(result.newId, false);else sync();
    });
    const handleAdd = withStoryAction('nodeAdd', (e: CustomEvent<{
      referenceId: string;
      position: 'above' | 'below' | 'child';
    }>) => {
      const {
        referenceId,
        position
      } = e.detail;
      const newId = makeId();
      const newNode: ITreeNode = {
        id: newId,
        label: ''
      };
      if (position === 'child') {
        state.nodes = addNode(state.nodes, newNode, {
          parentId: referenceId
        });
        if (!state.expandedNodeIds.includes(referenceId)) {
          state.expandedNodeIds = [...state.expandedNodeIds, referenceId];
        }
      } else {
        const loc = getNodeLocation(state.nodes, referenceId);
        const index = (loc?.index ?? 0) + (position === 'below' ? 1 : 0);
        state.nodes = addNode(state.nodes, newNode, {
          parentId: loc?.parentId,
          index
        });
      }
      startEditing(newId, true);
    });
    const handleDelete = withStoryAction('nodeDelete', (e: CustomEvent<{
      id: string;
    }>) => {
      state.nodes = deleteNode(state.nodes, e.detail.id);
      state.freshIds.delete(e.detail.id);
      if (!findNode(state.nodes, state.selectedNodeId ?? '')) {
        state.selectedNodeId = state.nodes[0]?.id;
      }
      sync();
    });
    const handleRename = withStoryAction('nodeRename', (e: CustomEvent<{
      id: string;
      label: string;
    }>) => {
      const {
        id,
        label
      } = e.detail;
      state.nodes = updateNode(state.nodes, id, {
        label: label || 'Untitled'
      });
      state.freshIds.delete(id);
      state.editingNodeId = undefined;
      sync();
    });
    const handleEditCancel = withStoryAction('nodeEditCancel', (e: CustomEvent<{
      id: string;
    }>) => {
      const {
        id
      } = e.detail;
      if (state.freshIds.has(id)) state.nodes = deleteNode(state.nodes, id);
      state.freshIds.delete(id);
      state.editingNodeId = undefined;
      if (!findNode(state.nodes, state.selectedNodeId ?? '')) {
        state.selectedNodeId = state.nodes[0]?.id;
      }
      sync();
    });
    const handleVisibilityChange = withStoryAction('nodeVisibilityChange', (e: CustomEvent<{
      id: string;
      disabled: boolean;
    }>) => {
      const {
        id,
        disabled
      } = e.detail;
      state.nodes = setNodeDisabled(state.nodes, id, disabled);
      sync();
    });

    // prettier-ignore
    return html\`
    <style>
      .modus-wc-content-tree-empty-story {
        background-color: var(--modus-wc-color-base-page);
        display: flex;
        flex-direction: column;
        min-height: 24rem;
        width: 18rem;
      }

      .modus-wc-content-tree-empty-story.is-empty modus-wc-content-tree > modus-wc-tree-menu {
        display: none;
      }

      .modus-wc-content-tree-empty-story.is-empty modus-wc-content-tree {
        flex: 0 0 auto;
      }

      .modus-wc-content-tree-empty-story.is-empty .modus-wc-content-tree-empty-story-panel {
        align-items: center;
        display: flex;
        flex: 1 1 auto;
        flex-direction: column;
        gap: var(--modus-wc-spacing-md);
        justify-content: center;
        padding: var(--modus-wc-spacing-lg);
      }

      .modus-wc-content-tree-empty-story:not(.is-empty) .modus-wc-content-tree-empty-story-panel {
        display: none;
      }

      .modus-wc-content-tree-empty-story-icon {
        color: var(--modus-wc-color-base-content-low-contrast);
        font-size: 4rem;
        line-height: 1;
        opacity: 0.6;
      }

      .modus-wc-content-tree-empty-story-title {
        color: var(--modus-wc-color-base-content-low-contrast);
        margin: 0;
        text-align: center;
      }
    </style>
    <div
      class="modus-wc-content-tree-empty-story is-empty"
      \${ref(el => {
      shellEl = el as HTMLElement | undefined ?? undefined;
      sync();
    })}
    >
      <modus-wc-content-tree
        \${ref(el => {
      treeEl = el as ContentTreeElement ?? undefined;
      sync();
    })}
        aria-label="Content tree"
        ?bordered=\${args.bordered}
        custom-class=\${ifDefined(args['custom-class'])}
        selection-mode=\${ifDefined(args['selection-mode'])}
        size=\${ifDefined(args.size)}
        @nodeSelect=\${handleSelect}
        @nodeExpandChange=\${handleExpandChange}
        @expandAllChange=\${handleExpandAll}
        @nodeEdit=\${handleEdit}
        @nodeDuplicate=\${handleDuplicate}
        @nodeAdd=\${handleAdd}
        @nodeDelete=\${handleDelete}
        @nodeRename=\${handleRename}
        @nodeEditCancel=\${handleEditCancel}
        @nodeVisibilityChange=\${handleVisibilityChange}
      ></modus-wc-content-tree>
      <div
        class="modus-wc-content-tree-empty-story-panel"
        \${ref(el => {
      emptyPanelEl = el as HTMLElement | undefined ?? undefined;
      sync();
    })}
      >
        <modus-wc-icon
          custom-class="modus-wc-content-tree-empty-story-icon"
          decorative
          name="box_select"
          size="lg"
        ></modus-wc-icon>
        <modus-wc-typography
          custom-class="modus-wc-content-tree-empty-story-title"
          hierarchy="p"
          label="Empty content tree"
          size="lg"
        ></modus-wc-typography>
        <modus-wc-button
          color="primary"
          size="sm"
          variant="filled"
          @buttonClick=\${createFirstNode}
        >
          <modus-wc-icon decorative name="add" size="xs"></modus-wc-icon>
          Create node
        </modus-wc-button>
      </div>
    </div>\`;
  }
}`,...(de=(ne=P.parameters)==null?void 0:ne.docs)==null?void 0:de.source}}};var te,oe,se;B.parameters={...B.parameters,docs:{...(te=B.parameters)==null?void 0:te.docs,source:{originalSource:`{
  args: {
    'selection-mode': 'multiple'
  },
  parameters: {
    docs: {
      source: {
        code: contentTreeMultiSelectSourceCode
      }
    }
  },
  render: args => {
    let treeEl: ContentTreeElement | undefined;
    let selectedNodeId = '1-1';
    let expandedNodeIds: string[] = ['1', '1-2'];
    let checkedNodeIds: string[] = ['1-2-1'];
    const sync = () => {
      if (!treeEl) return;
      treeEl.nodes = sampleNodes;
      treeEl.selectedNodeId = selectedNodeId;
      syncExpandedNodeIds(treeEl, expandedNodeIds);
      treeEl.checkedNodeIds = [...checkedNodeIds];
    };
    const handleSelect = withStoryAction('nodeSelect', (e: CustomEvent<{
      id: string;
    }>) => {
      selectedNodeId = e.detail.id;
      sync();
    });
    const handleExpandChange = withStoryAction('nodeExpandChange', (e: CustomEvent<{
      id: string;
      expanded: boolean;
    }>) => {
      const {
        id,
        expanded
      } = e.detail;
      expandedNodeIds = expanded ? [...expandedNodeIds, id] : expandedNodeIds.filter(x => x !== id);
      sync();
    });
    const handleCheckChange = withStoryAction('nodeCheckChange', (e: CustomEvent<{
      id: string;
      checked: boolean;
    }>) => {
      const {
        id,
        checked
      } = e.detail;
      checkedNodeIds = setNodeChecked(sampleNodes, checkedNodeIds, id, checked);
      sync();
    });

    // prettier-ignore
    return html\`
    <modus-wc-content-tree
      \${ref(el => {
      treeEl = el as ContentTreeElement ?? undefined;
      sync();
    })}
      aria-label="Content tree"
      ?bordered=\${args.bordered}
      custom-class=\${ifDefined(args['custom-class'])}
      selection-mode=\${ifDefined(args['selection-mode'])}
      size=\${ifDefined(args.size)}
      @nodeSelect=\${handleSelect}
      @nodeExpandChange=\${handleExpandChange}
      @nodeCheckChange=\${handleCheckChange}
    ></modus-wc-content-tree>\`;
  }
}`,...(se=(oe=B.parameters)==null?void 0:oe.docs)==null?void 0:se.source}}};var ie,ae,re;F.parameters={...F.parameters,docs:{...(ie=F.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  args: {
    'selection-mode': 'multiple',
    searchable: true,
    toolbar: {
      expandCollapse: true,
      delete: true
    }
  },
  parameters: {
    docs: {
      source: {
        code: contentTreeToolbarSourceCode
      }
    }
  },
  render: args => {
    let treeEl: ContentTreeElement | undefined;
    // A private copy so bulk deletes never mutate the shared sampleNodes.
    let nodes: ITreeNode[] = structuredClone(sampleNodes);
    let selectedNodeId = '1-1';
    let expandedNodeIds: string[] = ['1', '1-2'];
    let checkedNodeIds: string[] = ['1-2-1'];
    const sync = () => {
      if (!treeEl) return;
      treeEl.nodes = nodes;
      treeEl.selectedNodeId = selectedNodeId;
      syncExpandedNodeIds(treeEl, expandedNodeIds);
      treeEl.checkedNodeIds = [...checkedNodeIds];
      applyControlArgs(treeEl, args);
    };
    const handleSelect = withStoryAction('nodeSelect', (e: CustomEvent<{
      id: string;
    }>) => {
      selectedNodeId = e.detail.id;
      sync();
    });
    const handleExpandChange = withStoryAction('nodeExpandChange', (e: CustomEvent<{
      id: string;
      expanded: boolean;
    }>) => {
      const {
        id,
        expanded
      } = e.detail;
      expandedNodeIds = expanded ? [...new Set([...expandedNodeIds, id])] : expandedNodeIds.filter(x => x !== id);
      sync();
    });
    const handleCheckChange = withStoryAction('nodeCheckChange', (e: CustomEvent<{
      id: string;
      checked: boolean;
    }>) => {
      const {
        id,
        checked
      } = e.detail;
      checkedNodeIds = setNodeChecked(nodes, checkedNodeIds, id, checked);
      sync();
    });

    // Expand-all / collapse-all: set every expandable id, or clear to collapse.
    const handleExpandAll = withStoryAction('expandAllChange', (e: CustomEvent<{
      expanded: boolean;
    }>) => {
      expandedNodeIds = e.detail.expanded ? getExpandableNodeIds(nodes) : [];
      sync();
    });

    // Bulk delete: remove the checked branches, then drop any now-missing ids
    // from the checked set so the selection stays consistent.
    const handleNodesDelete = withStoryAction('nodesDelete', (e: CustomEvent<{
      ids: string[];
    }>) => {
      nodes = deleteNodes(nodes, e.detail.ids);
      checkedNodeIds = checkedNodeIds.filter(id => !!findNode(nodes, id));
      sync();
    });

    // prettier-ignore
    return html\`
    <modus-wc-content-tree
      \${ref(el => {
      treeEl = el as ContentTreeElement ?? undefined;
      sync();
    })}
      aria-label="Content tree"
      ?bordered=\${args.bordered}
      custom-class=\${ifDefined(args['custom-class'])}
      selection-mode=\${ifDefined(args['selection-mode'])}
      size=\${ifDefined(args.size)}
      @nodeSelect=\${handleSelect}
      @nodeExpandChange=\${handleExpandChange}
      @nodeCheckChange=\${handleCheckChange}
      @expandAllChange=\${handleExpandAll}
      @nodesDelete=\${handleNodesDelete}
    ></modus-wc-content-tree>\`;
  }
}`,...(re=(ae=F.parameters)==null?void 0:ae.docs)==null?void 0:re.source}}};var le,ce,he;V.parameters={...V.parameters,docs:{...(le=V.parameters)==null?void 0:le.docs,source:{originalSource:`{
  args: {
    searchable: true,
    toolbar: {
      expandCollapse: true
    }
  },
  parameters: {
    docs: {
      source: {
        code: contentTreeSearchFilterSourceCode
      }
    }
  },
  render: args => {
    let treeEl: ContentTreeElement | undefined;
    let selectedNodeId = '1-2-2';
    let expandedNodeIds: string[] = ['1', '1-2'];

    // Search is handled by the component itself (\`searchable\`); the app only
    // owns node/selection/expansion state. The toolbar's expand/collapse toggle
    // renders on its own row below the search box.
    const sync = () => {
      if (!treeEl) return;
      treeEl.nodes = sampleNodes;
      treeEl.selectedNodeId = selectedNodeId;
      syncExpandedNodeIds(treeEl, expandedNodeIds);
      applyControlArgs(treeEl, args);
    };
    const handleSelect = withStoryAction('nodeSelect', (e: CustomEvent<{
      id: string;
    }>) => {
      selectedNodeId = e.detail.id;
      sync();
    });
    const handleExpandChange = withStoryAction('nodeExpandChange', (e: CustomEvent<{
      id: string;
      expanded: boolean;
    }>) => {
      const {
        id,
        expanded
      } = e.detail;
      expandedNodeIds = expanded ? [...new Set([...expandedNodeIds, id])] : expandedNodeIds.filter(x => x !== id);
      sync();
    });

    // The toolbar's single expand/collapse-all toggle emits \`expandAllChange\`;
    // the app applies it to its own expansion state.
    const handleExpandAll = withStoryAction('expandAllChange', (e: CustomEvent<{
      expanded: boolean;
    }>) => {
      expandedNodeIds = e.detail.expanded ? getExpandableNodeIds(sampleNodes) : [];
      sync();
    });

    // prettier-ignore
    return html\`
    <modus-wc-content-tree
      \${ref(el => {
      treeEl = el as ContentTreeElement ?? undefined;
      sync();
    })}
      aria-label="Content tree"
      ?bordered=\${args.bordered}
      selection-mode=\${ifDefined(args['selection-mode'])}
      size=\${ifDefined(args.size)}
      @nodeSelect=\${handleSelect}
      @nodeExpandChange=\${handleExpandChange}
      @expandAllChange=\${handleExpandAll}
    ></modus-wc-content-tree>\`;
  }
}`,...(he=(ce=V.parameters)==null?void 0:ce.docs)==null?void 0:he.source}}};var pe,ue,me;j.parameters={...j.parameters,docs:{...(pe=j.parameters)==null?void 0:pe.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: contentTreeTransactionalMenuSourceCode
      }
    }
  },
  render: args => {
    let treeEl: ContentTreeElement | undefined;
    // A private copy so the shared sampleNodes stays untouched across stories.
    let nodes: ITreeNode[] = structuredClone(sampleNodes);
    let selectedNodeId = '1-1';
    let expandedNodeIds: string[] = ['1', '1-2'];
    let editingNodeId: string | undefined;
    // Ids assigned to nodes created via the menu; used to discard empty cancels.
    const freshIds = new Set<string>();
    let idCounter = 0;
    const makeId = () => \`new-\${Date.now()}-\${idCounter++}\`;
    const sync = () => {
      if (!treeEl) return;
      treeEl.nodes = nodes;
      treeEl.selectedNodeId = selectedNodeId;
      syncExpandedNodeIds(treeEl, expandedNodeIds);
      treeEl.editingNodeId = editingNodeId;
    };
    const startEditing = (id: string, fresh: boolean) => {
      editingNodeId = id;
      if (fresh) freshIds.add(id);
      sync();
    };
    const handleSelect = withStoryAction('nodeSelect', (e: CustomEvent<{
      id: string;
    }>) => {
      selectedNodeId = e.detail.id;
      sync();
    });
    const handleExpandChange = withStoryAction('nodeExpandChange', (e: CustomEvent<{
      id: string;
      expanded: boolean;
    }>) => {
      const {
        id,
        expanded
      } = e.detail;
      expandedNodeIds = expanded ? [...expandedNodeIds, id] : expandedNodeIds.filter(x => x !== id);
      sync();
    });
    const handleEdit = withStoryAction('nodeEdit', (e: CustomEvent<{
      id: string;
    }>) => {
      startEditing(e.detail.id, false);
    });
    const handleDuplicate = withStoryAction('nodeDuplicate', (e: CustomEvent<{
      id: string;
    }>) => {
      const result = duplicateNode(nodes, e.detail.id, makeId);
      nodes = result.nodes;
      if (result.newId) startEditing(result.newId, false);else sync();
    });
    const handleAdd = withStoryAction('nodeAdd', (e: CustomEvent<{
      referenceId: string;
      position: 'above' | 'below' | 'child';
    }>) => {
      const {
        referenceId,
        position
      } = e.detail;
      const newId = makeId();
      const newNode: ITreeNode = {
        id: newId,
        label: ''
      };
      if (position === 'child') {
        nodes = addNode(nodes, newNode, {
          parentId: referenceId
        });
        if (!expandedNodeIds.includes(referenceId)) {
          expandedNodeIds = [...expandedNodeIds, referenceId];
        }
      } else {
        const loc = getNodeLocation(nodes, referenceId);
        const index = (loc?.index ?? 0) + (position === 'below' ? 1 : 0);
        nodes = addNode(nodes, newNode, {
          parentId: loc?.parentId,
          index
        });
      }
      startEditing(newId, true);
    });
    const handleDelete = withStoryAction('nodeDelete', (e: CustomEvent<{
      id: string;
    }>) => {
      nodes = deleteNode(nodes, e.detail.id);
      freshIds.delete(e.detail.id);
      sync();
    });
    const handleRename = withStoryAction('nodeRename', (e: CustomEvent<{
      id: string;
      label: string;
    }>) => {
      const {
        id,
        label
      } = e.detail;
      nodes = updateNode(nodes, id, {
        label: label || 'Untitled'
      });
      freshIds.delete(id);
      editingNodeId = undefined;
      sync();
    });
    const handleEditCancel = withStoryAction('nodeEditCancel', (e: CustomEvent<{
      id: string;
    }>) => {
      const {
        id
      } = e.detail;
      // Discard a freshly added node that was never named.
      if (freshIds.has(id)) nodes = deleteNode(nodes, id);
      freshIds.delete(id);
      editingNodeId = undefined;
      sync();
    });

    // The eye toggle flips the node's OWN lock state; a locked parent disables
    // its subtree via the component's effective-disabled inheritance, while each
    // node keeps its own state (so unlocking a parent restores the children).
    const handleVisibilityChange = withStoryAction('nodeVisibilityChange', (e: CustomEvent<{
      id: string;
      disabled: boolean;
    }>) => {
      const {
        id,
        disabled
      } = e.detail;
      nodes = setNodeDisabled(nodes, id, disabled);
      sync();
    });

    // prettier-ignore
    return html\`
    <modus-wc-content-tree
      \${ref(el => {
      treeEl = el as ContentTreeElement ?? undefined;
      sync();
    })}
      aria-label="Content tree"
      ?bordered=\${args.bordered}
      custom-class=\${ifDefined(args['custom-class'])}
      selection-mode=\${ifDefined(args['selection-mode'])}
      size=\${ifDefined(args.size)}
      @nodeSelect=\${handleSelect}
      @nodeExpandChange=\${handleExpandChange}
      @nodeEdit=\${handleEdit}
      @nodeDuplicate=\${handleDuplicate}
      @nodeAdd=\${handleAdd}
      @nodeDelete=\${handleDelete}
      @nodeRename=\${handleRename}
      @nodeEditCancel=\${handleEditCancel}
      @nodeVisibilityChange=\${handleVisibilityChange}
    ></modus-wc-content-tree>\`;
  }
}`,...(me=(ue=j.parameters)==null?void 0:ue.docs)==null?void 0:me.source}}};var fe,Ie,ge;H.parameters={...H.parameters,docs:{...(fe=H.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  args: {
    'allow-drag-drop': true
  },
  parameters: {
    docs: {
      description: {
        story: \`
Keyboard reordering uses the same drop rules as pointer drag.

1. Tab to a row's reorder handle.
2. Press Space or Enter to grab. The row fades, as with pointer drag, and the indicator starts at its original position.
3. Arrow Up and Arrow Down move the indicator. Arrow Right nests into the row above the indicator. Arrow Left moves the indicator out one level.
4. Press Space or Enter to drop. The tree emits \\\`nodeMove\\\` (nothing moves when dropped on the original position).
5. Press Escape to cancel, or Tab to cancel and move focus on.

When a parent row has focus (not grabbed), Arrow Right expands it and Arrow Left collapses it.
        \`
      },
      source: {
        code: contentTreeDragAndDropSourceCode
      }
    }
  },
  render: args => {
    let treeEl: ContentTreeElement | undefined;
    // A private copy so the shared sampleNodes stays untouched across stories.
    let nodes: ITreeNode[] = structuredClone(sampleNodes);
    let selectedNodeId = '1-1';
    let expandedNodeIds: string[] = ['1', '1-2'];
    const sync = () => {
      if (!treeEl) return;
      treeEl.nodes = nodes;
      treeEl.selectedNodeId = selectedNodeId;
      syncExpandedNodeIds(treeEl, expandedNodeIds);
      applyControlArgs(treeEl, args);
    };
    const handleSelect = withStoryAction('nodeSelect', (e: CustomEvent<{
      id: string;
    }>) => {
      selectedNodeId = e.detail.id;
      sync();
    });
    const handleExpandChange = withStoryAction('nodeExpandChange', (e: CustomEvent<{
      id: string;
      expanded: boolean;
    }>) => {
      const {
        id,
        expanded
      } = e.detail;
      expandedNodeIds = expanded ? [...new Set([...expandedNodeIds, id])] : expandedNodeIds.filter(x => x !== id);
      sync();
    });

    // Apply the move to the app-owned data, then keep a reparented target open
    // so the moved node is visible inside it.
    const handleMove = withStoryAction('nodeMove', (e: CustomEvent<{
      id: string;
      targetId: string;
      position: 'before' | 'after' | 'inside';
    }>) => {
      const {
        id,
        targetId,
        position
      } = e.detail;
      nodes = moveNodeRelative(nodes, id, targetId, position);
      if (position === 'inside' && !expandedNodeIds.includes(targetId)) {
        expandedNodeIds = [...expandedNodeIds, targetId];
      }
      sync();
    });

    // prettier-ignore
    return html\`
    <modus-wc-content-tree
      \${ref(el => {
      treeEl = el as ContentTreeElement ?? undefined;
      sync();
    })}
      aria-label="Content tree"
      ?bordered=\${args.bordered}
      custom-class=\${ifDefined(args['custom-class'])}
      selection-mode=\${ifDefined(args['selection-mode'])}
      size=\${ifDefined(args.size)}
      @nodeSelect=\${handleSelect}
      @nodeExpandChange=\${handleExpandChange}
      @nodeMove=\${handleMove}
    ></modus-wc-content-tree>\`;
  }
}`,...(ge=(Ie=H.parameters)==null?void 0:Ie.docs)==null?void 0:ge.source}}};var Ne,xe,ye;O.parameters={...O.parameters,docs:{...(Ne=O.parameters)==null?void 0:Ne.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: contentTreeLazyLoadingSourceCode
      }
    }
  },
  render: args => {
    let treeEl: ContentTreeElement | undefined;
    const state = lazyLoadingStoryState;
    const sync = () => {
      if (!treeEl) return;
      treeEl.nodes = state.nodes;
      treeEl.selectedNodeId = state.selectedNodeId;
      syncExpandedNodeIds(treeEl, state.expandedNodeIds);
    };
    const handleSelect = withStoryAction('nodeSelect', (e: CustomEvent<{
      id: string;
    }>) => {
      state.selectedNodeId = e.detail.id;
      sync();
    });
    const handleExpandChange = withStoryAction('nodeExpandChange', (e: CustomEvent<{
      id: string;
      expanded: boolean;
    }>) => {
      const {
        id,
        expanded
      } = e.detail;
      state.expandedNodeIds = expanded ? [...new Set([...state.expandedNodeIds, id])] : state.expandedNodeIds.filter(x => x !== id);
      sync();
    });

    // Fetch children on first expand, with a deliberate delay so the spinner is
    // visible. Assigning \`children\` (even \`[]\`) ends the loading state.
    const handleLoadChildren = withStoryAction('nodeLoadChildren', (e: CustomEvent<{
      id: string;
    }>) => {
      const {
        id
      } = e.detail;
      if (state.pendingLoadIds.has(id)) return;
      state.pendingLoadIds.add(id);
      window.setTimeout(() => {
        state.nodes = updateNode(state.nodes, id, {
          children: lazyLoadChildren(id)
        });
        state.pendingLoadIds.delete(id);
        sync();
      }, 1200);
    });

    // prettier-ignore
    return html\`
    <modus-wc-content-tree
      \${ref(el => {
      if (!el) {
        treeEl = undefined;
        return;
      }
      const next = el as ContentTreeElement;
      if (treeEl !== next) {
        treeEl = next;
        sync();
      }
    })}
      aria-label="Content tree"
      ?bordered=\${args.bordered}
      custom-class=\${ifDefined(args['custom-class'])}
      selection-mode=\${ifDefined(args['selection-mode'])}
      size=\${ifDefined(args.size)}
      @nodeSelect=\${handleSelect}
      @nodeExpandChange=\${handleExpandChange}
      @nodeLoadChildren=\${handleLoadChildren}
    ></modus-wc-content-tree>\`;
  }
}`,...(ye=(xe=O.parameters)==null?void 0:xe.docs)==null?void 0:ye.source}}};var we,be,Ee;U.parameters={...U.parameters,docs:{...(we=U.parameters)==null?void 0:we.docs,source:{originalSource:`{
  render: args => {
    if (!customElements.get('content-tree-shadow-host')) {
      interface ShadowTreeState {
        checkedNodeIds: string[];
        expandedNodeIds: string[];
        nodes: ITreeNode[];
        selectedNodeId: string;
      }
      const treeState = new WeakMap<HTMLElement, ShadowTreeState>();
      const sync = (treeEl: ContentTreeElement, state: ShadowTreeState) => {
        treeEl.nodes = state.nodes;
        treeEl.selectedNodeId = state.selectedNodeId;
        syncExpandedNodeIds(treeEl, state.expandedNodeIds);
        treeEl.checkedNodeIds = [...state.checkedNodeIds];
      };

      // Runs once per tree: the tree is controlled, so every event updates the
      // story state and writes it back.
      const initTree = (treeEl: ContentTreeElement): ShadowTreeState => {
        const state: ShadowTreeState = {
          checkedNodeIds: [],
          expandedNodeIds: ['1'],
          // A private copy so deletes and moves never mutate the shared sampleNodes.
          nodes: structuredClone(sampleNodes),
          selectedNodeId: '1-1'
        };
        treeState.set(treeEl, state);

        // The tree reads its accessible name once, on load.
        treeEl.setAttribute('aria-label', 'Content tree');
        const on = <T,>(name: string, update: (detail: T) => void) => {
          treeEl.addEventListener(name, withStoryAction(name, (e: CustomEvent<T>) => {
            update(e.detail);
            sync(treeEl, state);
          }) as EventListener);
        };
        on<{
          id: string;
        }>('nodeSelect', ({
          id
        }) => {
          state.selectedNodeId = id;
        });
        on<{
          id: string;
          expanded: boolean;
        }>('nodeExpandChange', ({
          expanded,
          id
        }) => {
          state.expandedNodeIds = expanded ? [...new Set([...state.expandedNodeIds, id])] : state.expandedNodeIds.filter(nodeId => nodeId !== id);
        });
        on<{
          id: string;
          checked: boolean;
        }>('nodeCheckChange', ({
          checked,
          id
        }) => {
          state.checkedNodeIds = setNodeChecked(state.nodes, state.checkedNodeIds, id, checked);
        });
        on<{
          expanded: boolean;
        }>('expandAllChange', ({
          expanded
        }) => {
          state.expandedNodeIds = expanded ? getExpandableNodeIds(state.nodes) : [];
        });
        on<{
          ids: string[];
        }>('nodesDelete', ({
          ids
        }) => {
          state.nodes = deleteNodes(state.nodes, ids);
          state.checkedNodeIds = state.checkedNodeIds.filter(id => !!findNode(state.nodes, id));
        });
        on<{
          id: string;
          targetId: string;
          position: 'before' | 'after' | 'inside';
        }>('nodeMove', ({
          id,
          position,
          targetId
        }) => {
          state.nodes = moveNodeRelative(state.nodes, id, targetId, position);
          if (position === 'inside' && !state.expandedNodeIds.includes(targetId)) {
            state.expandedNodeIds = [...state.expandedNodeIds, targetId];
          }
        });
        return state;
      };
      const ContentTreeShadowHost = createShadowHostClass<ContentTreeArgs>({
        componentTag: 'modus-wc-content-tree',
        propsMapper: (v: ContentTreeArgs, el: HTMLElement) => {
          const treeEl = el as ContentTreeElement & {
            bordered: boolean;
            customClass: string;
            selectionMode: string;
            size: string;
          };
          treeEl.bordered = Boolean(v.bordered);
          treeEl.customClass = v['custom-class'] || '';
          treeEl.selectionMode = v['selection-mode'] || 'single';
          treeEl.size = v.size || 'md';
          applyControlArgs(treeEl, v);
          sync(treeEl, treeState.get(el) ?? initTree(treeEl));
        }
      });
      customElements.define('content-tree-shadow-host', ContentTreeShadowHost);
    }
    return html\`<content-tree-shadow-host
      .props=\${{
      ...args
    }}
    ></content-tree-shadow-host>\`;
  }
}`,...(Ee=(be=U.parameters)==null?void 0:be.docs)==null?void 0:Ee.source}}};const on=["Default","BuildTree","MultiSelect","Toolbar","SearchFilter","TransactionalMenu","DragAndDrop","LazyLoading","ShadowDomParent"];export{P as BuildTree,_ as Default,H as DragAndDrop,O as LazyLoading,B as MultiSelect,V as SearchFilter,U as ShadowDomParent,F as Toolbar,j as TransactionalMenu,on as __namedExportsOrder,tn as default};
