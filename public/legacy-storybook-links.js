(() => {
  // Snapshot of the old published Storybook index before neutralizing links.
  // Do not add aliases for new stories: they never used the old prefix.
  const legacy = {
    "accordion": "default docs",
    "alert": "default docs",
    "alert-dialog": "default docs",
    "aspect-ratio": "default docs",
    "attachment": "default docs",
    "avatar": "default docs",
    "badge": "default docs variants",
    "breadcrumb": "default docs",
    "bubble": "default docs",
    "button": "default docs keyboard-and-form native-semantics sizes variants",
    "button-group": "default docs",
    "card": "default docs",
    "carousel": "default docs",
    "checkbox": "default docs",
    "collapsible": "default docs native-details",
    "command": "action-callback default docs flat-actions keyboard-and-search shortcut-palette",
    "context-menu": "default docs",
    "dialog": "default docs",
    "direction": "default docs",
    "drawer": "default docs",
    "dropdown-menu": "default docs list-driven-actions",
    "empty": "default docs",
    "field": "default docs with-description",
    "hover-card": "default docs",
    "input": "default docs states",
    "input-group": "default docs",
    "input-otp": "default docs",
    "item": "default docs",
    "kbd": "default docs",
    "label": "default docs",
    "marker": "default docs",
    "menubar": "default docs",
    "message": "default docs",
    "native-select": "default docs",
    "navigation-menu": "default docs",
    "pagination": "controlled-page-changes default docs",
    "popover": "default docs",
    "progress": "default docs",
    "radio-group": "default docs keyboard-selection",
    "resizable": "default docs keyboard-and-pointer-resize",
    "scroll-area": "default docs",
    "select": "default docs keyboard-selection",
    "separator": "default docs",
    "sheet": "default docs",
    "skeleton": "default docs",
    "slider": "default docs labelled-range",
    "spinner": "default docs",
    "switch": "default docs sizes",
    "table": "default docs",
    "tabs": "default docs keyboard-selection vertical",
    "textarea": "default docs",
    "toggle": "default docs variants",
    "toggle-group": "default docs",
    "tooltip": "default docs",
  };

  const url = new URL(window.location.href);
  const isIframe = url.pathname.endsWith('/iframe.html');
  const key = isIframe ? 'id' : 'path';
  const params = url.searchParams.getAll(key);
  let changed = false;
  if (params.length === 1) {
    const value = params[0];
    const match = isIframe
      ? value.match(/^shadcn-ui-([a-z0-9-]+)--([a-z0-9-]+)$/)
      : value.match(/^\/(docs|story)\/shadcn-ui-([a-z0-9-]+)--([a-z0-9-]+)$/);
    if (match) {
      const [, view, component, story] = isIframe ? [null, '', match[1], match[2]] : match;
      if ((isIframe || (view === 'docs') === (story === 'docs')) &&
          Object.hasOwn(legacy, component) && legacy[component].split(' ').includes(story)) {
        const id = 'components-' + component + '--' + story;
        url.searchParams.set(key, isIframe ? id : '/' + view + '/' + id);
        changed = true;
      }
    }
  }

  const anchor = url.hash.match(/^#api-shadcn-([a-z0-9-]+)$/)?.[1];
  if (anchor && Object.hasOwn(legacy, anchor)) {
    url.hash = 'api-' + anchor;
    changed = true;
  }

  // Only update this browser history entry. No navigation and no external
  // destination; globals, args, other options, and unrelated hashes survive.
  if (changed) window.history.replaceState(window.history.state, '', url.href);
})();
