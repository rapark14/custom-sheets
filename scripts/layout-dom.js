/**
 * Custom Sheets — layout engine. Pure DOM (no Foundry globals) so it can be tested against saved sheet markup.
 *
 * After dnd5e renders its sheet, `applyLayout` takes the freshly rendered pieces out of dnd5e's own (hidden)
 * structure and puts them into the Classic header and the user's tabs and columns. Pieces that dnd5e did not
 * re-render this time (partial renders) stay where they already are.
 */
import { BLOCKS, HEADER_SLOTS, HEADER_WIDGETS, HEADER_ROWS, MAX_COLUMNS, MAX_SIDEBAR_COLUMNS, TAB_ICONS, sidebarWidth, normalizeLayout, normalizeHeader, newTab } from "./blocks.js";

const MIME = "application/x-sd-block";
const MIME_FROM = "application/x-sd-from";
const MIME_W = "application/x-sd-widget";
const h = (tag, cls, attrs = {}) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "text") e.textContent = v;
    else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v === true ? "" : v);
  }
  return e;
};
const icon = (cls) => h("i", cls, { inert: true });

/** Per-sheet state kept on the application between renders. */
export function createState() {
  return { pieces: { header: {}, blocks: {} }, activeTab: null, arrange: false, layout: null, root: null };
}

/* ------------------------------------------------------------------ */
/* Collecting dnd5e's pieces                                           */
/* ------------------------------------------------------------------ */

function wrapChain(wrap = []) {
  let outer = null, inner = null;
  for (const spec of wrap) {
    const [cls, ...attrs] = spec.split("@");
    const el = h("div", `sd-wrap ${cls.trim()}`);
    for (const a of attrs) { const [k, v] = a.split("="); el.setAttribute(k.trim(), v?.trim() ?? ""); }
    if (inner) inner.append(el); else outer = el;
    inner = el;
  }
  return { outer, inner };
}

function freshNodes(form, root, source) {
  let found;
  try { found = [...form.querySelectorAll(source.sel)]; } catch { return []; }
  found = found.filter((n) => !root.contains(n));
  if (source.kids) found = found.flatMap((n) => [...n.children]);
  for (const n of found) n.classList.remove("sd-source");
  return found;
}

/** Build (or reuse) the content element for one header slot or block. Returns null if it has never had content. */
function collect(form, root, store, key, sources) {
  const nodes = sources.flatMap((s) => freshNodes(form, root, s).map((n) => [n, s]));
  if (!nodes.length) return store[key] ?? null;
  const holder = h("div", "sd-piece", { "data-sd-piece": key });
  for (const s of sources) {
    const mine = nodes.filter(([, src]) => src === s).map(([n]) => n);
    if (!mine.length) continue;
    const { outer, inner } = wrapChain(s.wrap);
    (inner ?? holder).append(...mine);
    if (outer) holder.append(outer);
  }
  store[key] = holder;
  return holder;
}

/* ------------------------------------------------------------------ */
/* Building the Classic structure                                      */
/* ------------------------------------------------------------------ */

function ensureRoot(form) {
  const content = form.querySelector(":scope > .window-content");
  let root = content.querySelector(":scope > .sd-root");
  if (!root) {
    root = h("div", "sd-root");
    root.append(
      h("header", "sd-header sheet-header"),
      h("nav", "sd-tabs", { "aria-label": "Sheet pages" }),
      h("div", "sd-body sheet-body"),
      h("div", "sd-tray")
    );
    // Placed AFTER dnd5e's own markup: when dnd5e re-renders a page, its list controls look up "the first
    // matching list" in the sheet, and that must be the fresh one, not the copy already arranged on our page.
    content.append(root);
  }
  // Everything dnd5e rendered (except a few floating controls) becomes a hidden source area.
  for (const child of content.children) {
    if (child === root) continue;
    const keep = child.matches(".create-child, dialog, .window-resize-handle, .sd-statblock-host");
    child.classList.toggle("sd-source", !keep);
  }
  return root;
}

function buildHeader(header, type, state, layout, cb) {
  const p = state.pieces.header;
  const slot = (key) => {
    const el = h("div", `sd-slot sd-${key}`);
    if (p[key]) el.append(p[key]);
    else el.classList.add("is-empty");
    return el;
  };

  const identity = h("div", "sd-identity");
  const meta = h("div", "sd-meta-row");
  if (layout.frame === "ddb") {
    const species = cb.species?.();
    if (species) meta.append(h("span", "sd-species", { text: species }));
  }
  meta.append(slot("subtitle"));
  const actions = h("div", "sd-actions");
  // Inspiration sits beside the rest buttons unless the person has placed it in a header row.
  const placed = HEADER_ROWS.flatMap((r) => layout.header[r]);
  if (!placed.includes("inspiration")) actions.append(slot("inspiration"));
  actions.append(slot("rests"), slot("proficiency"));
  identity.append(slot("name"), meta, actions);
  const banner = cb.renderBanner?.();
  if (banner) identity.append(banner);

  const rows = {};
  for (const r of HEADER_ROWS) {
    const row = h("div", `sd-hrow sd-hrow-${r} ${r === "top" ? "sd-vitals" : r === "strip" ? "sd-strip" : "sd-extra"}`, { "data-row": r });
    for (const key of layout.header[r]) {
      const cell = headerCell(type, key, slot, state, cb);
      if (!cell) continue;
      if (state.arrange) cell.append(widgetChrome(type, key, layout, cb));
      row.append(cell);
    }
    if (state.arrange) {
      row.append(h("div", "sd-hrow-drop", { text: r === "top" ? "Drop here" : r === "extra" ? "Drop effects, resources or other small items here" : "Drop header items here" }));
      bindRowDrop(row, r, layout, cb);
    }
    row.classList.toggle("is-empty", !row.querySelector(".sd-widget") && !state.arrange);
    rows[r] = row;
  }

  header.replaceChildren(slot("portrait"), identity, rows.top, rows.strip, rows.extra);
  header.dataset.type = type;
  header.classList.toggle("sd-header-arranging", state.arrange);
  return rows;
}

/** One header stat cell. dnd5e's own pieces are moved in; module widgets come from `cb.renderWidget`. */
function headerCell(type, key, slot, state, cb) {
  const def = HEADER_WIDGETS[type][key];
  const size = def.full ? "is-full" : def.wide ? "is-wide" : def.medium ? "is-medium" : def.narrow ? "is-narrow" : "";
  const cell = h("div", `sd-widget sd-w-${key} ${size}`, { "data-widget": key });
  if (key === "abilities") {
    cell.append(slot("abilities"));
    return cell;
  }
  cell.classList.add("sd-stat", `sd-stat-${key}`);
  if (!def.noLabel) cell.append(h("span", "sd-stat-label", { text: def.label }));
  if (def.piece) {
    if (!state.pieces.header[def.piece] && !state.arrange) return null;
    cell.append(slot(def.piece));
    return cell;
  }
  let content = null;
  try { content = cb.renderWidget?.(key) ?? null; } catch (e) { console.error(`custom-sheets | header item "${key}" failed`, e); }
  if (!content) {
    if (!state.arrange) return null;
    cell.append(h("span", "sd-widget-na", { text: "Not used by this sheet" }));
    return cell;
  }
  content.classList.add("sd-widget-body");
  cell.append(content);
  return cell;
}

function widgetChrome(type, key, layout, cb) {
  const over = h("div", "sd-widget-chrome", { draggable: "true", "data-tooltip": `Drag to move ${HEADER_WIDGETS[type][key].label.toLowerCase()}` });
  over.append(icon("fa-solid fa-grip-vertical sd-grip"));
  const x = h("button", "sd-icon-btn sd-widget-remove", { type: "button", "data-tooltip": "Take out of the header" });
  x.append(icon("fa-solid fa-xmark"));
  x.addEventListener("click", (e) => { e.stopPropagation(); removeWidget(layout, key); cb.onChange?.(layout); });
  over.append(x);
  over.addEventListener("dragstart", (e) => {
    e.stopPropagation();
    e.dataTransfer.setData(MIME_W, key);
    e.dataTransfer.effectAllowed = "move";
    over.closest(".sd-widget")?.classList.add("dragging");
  });
  over.addEventListener("dragend", () => over.closest(".sd-widget")?.classList.remove("dragging"));
  return over;
}

const hasWidget = (e) => [...(e.dataTransfer?.types ?? [])].includes(MIME_W);
function removeWidget(layout, key) {
  for (const r of HEADER_ROWS) layout.header[r] = layout.header[r].filter((w) => w !== key);
}

function bindRowDrop(row, r, layout, cb) {
  let marker = null;
  const clear = () => { marker?.remove(); marker = null; row.classList.remove("drag-over"); };
  const indexAt = (x, y) => {
    const cells = [...row.querySelectorAll(":scope > .sd-widget:not(.dragging)")];
    const i = cells.findIndex((c) => {
      const b = c.getBoundingClientRect();
      if (y > b.bottom) return false;           // wrapped rows: only cells on or below the pointer's line
      return x < b.left + b.width / 2 || y < b.top;
    });
    return { i: i < 0 ? cells.length : i, before: cells[i] ?? row.querySelector(":scope > .sd-hrow-drop"), keys: cells.map((c) => c.dataset.widget) };
  };
  row.addEventListener("dragover", (e) => {
    if (!hasWidget(e)) return;
    e.preventDefault(); e.stopPropagation();
    e.dataTransfer.dropEffect = "move";
    row.classList.add("drag-over");
    const { before } = indexAt(e.clientX, e.clientY);
    marker ??= h("div", "sd-widget-marker");
    if (marker.nextSibling !== before) row.insertBefore(marker, before);
  });
  row.addEventListener("dragleave", (e) => { if (!row.contains(e.relatedTarget)) clear(); });
  row.addEventListener("drop", (e) => {
    if (!hasWidget(e)) return;
    e.preventDefault(); e.stopPropagation();
    const key = e.dataTransfer.getData(MIME_W);
    const { i, keys } = indexAt(e.clientX, e.clientY);
    const anchor = keys[i];
    clear();
    removeWidget(layout, key);
    const list = layout.header[r];
    const at = anchor ? list.indexOf(anchor) : -1;
    list.splice(at < 0 ? list.length : at, 0, key);
    cb.onChange?.(layout);
  });
}

function blockTitle(def) {
  const t = h("h3", "sd-block-title");
  t.append(icon(def.icon), h("span", null, { text: typeof def.title === "string" ? def.title : def.label }));
  return t;
}

/**
 * Render the layout. `cb` = { onChange(layout), onTab(id), onReset(), onMakeDefault(), onDone(), canMakeDefault }.
 */
export function applyLayout(form, type, state, layoutIn, cb = {}) {
  if (!BLOCKS[type]) return;
  const root = ensureRoot(form);
  state.root = root;
  const layout = normalizeLayout(type, layoutIn);
  state.layout = layout;

  // 1. Pull dnd5e's fresh pieces; module-drawn blocks are rebuilt every time.
  for (const [key, src] of Object.entries(HEADER_SLOTS[type])) collect(form, root, state.pieces.header, key, [src]);
  for (const [id, def] of Object.entries(BLOCKS[type])) {
    if (def.custom) state.pieces.blocks[id] = cb.renderBlock?.(id) ?? null;
    else collect(form, root, state.pieces.blocks, id, def.sources);
  }

  // 2. Header.
  const ddb = layout.frame === "ddb";
  form.classList.toggle("sd-ddb", ddb);
  const header = root.querySelector(":scope > .sd-header"), body = root.querySelector(":scope > .sd-body"), tray = root.querySelector(":scope > .sd-tray");
  const nav = root.querySelector(".sd-tabs");   // inside the main panel in the "ddb" frame
  const rows = buildHeader(header, type, state, layout, cb);

  // Keep each page's scroll position across re-renders (e.g. after changing an item's quantity).
  state.scroll ??= {};
  for (const pg of body.querySelectorAll(".sd-page[data-sd-tab]:not([hidden])")) state.scroll[pg.dataset.sdTab] = pg.scrollTop;

  // 3. Pages. Every page gets an empty shell per block; the block's content sits in whichever page is showing
  //    (a block can be on several pages, but there is only one of it).
  const hasContent = (id) => {
    const el = state.pieces.blocks[id];
    if (!el) return false;
    if (cb.blockVisible && !cb.blockVisible(id)) return false;
    if (BLOCKS[type][id].custom) return true;
    return !!el.textContent.trim() || !!el.querySelector("img, input, button, dnd5e-inventory, dnd5e-effects, prose-mirror");
  };
  const visibleTabs = layout.tabs.filter((t) => state.arrange || t.columns.some((c) => c.blocks.some(hasContent)));
  if (!visibleTabs.some((t) => t.id === state.activeTab)) state.activeTab = visibleTabs[0]?.id ?? null;

  const main = h("div", "main-content sd-main");
  for (const t of visibleTabs) {
    const pageEl = h("section", "sd-page", { "data-sd-tab": t.id });
    pageEl.hidden = t.id !== state.activeTab;
    pageEl.style.setProperty("--sd-cols", t.columns.map((c) => `minmax(0, ${c.width}fr)`).join(" "));
    t.columns.forEach((c, ci) => {
      const colEl = h("div", "sd-column", { "data-col": ci });
      for (const id of c.blocks) {
        const def = BLOCKS[type][id];
        if (!state.arrange && !hasContent(id)) continue;
        const block = h("section", `sd-block sd-block-${id}`, { "data-sd-block": id, "data-sd-label": def.label });
        if (state.arrange) block.append(arrangeChrome(def, id, layout, t, cb));
        else if (def.title) block.append(blockTitle(def));
        const holder = h("div", "sd-block-body");
        if (!state.pieces.blocks[id]) holder.append(h("p", "sd-empty", { text: "Nothing here for this character." }));
        block.append(holder);
        colEl.append(block);
      }
      if (state.arrange) {
        colEl.prepend(columnChrome(layout, t, ci, cb));
        colEl.append(h("div", "sd-drop-end", { text: "Drop a block here" }));
        bindColumnDrop(colEl, layout, t, ci, cb);
      }
      pageEl.append(colEl);
    });
    if (state.arrange && t.columns.length < MAX_COLUMNS) {
      const add = h("button", "sd-add-column", { type: "button", "data-tooltip": "Add a column" });
      add.append(icon("fa-solid fa-plus"));
      add.addEventListener("click", () => { t.columns.push({ width: 1, blocks: [] }); cb.onChange?.(layout); });
      pageEl.append(add);
      pageEl.style.setProperty("--sd-cols", `${pageEl.style.getPropertyValue("--sd-cols")} 28px`);
    }
    main.append(pageEl);
  }
  // The sidebar: one column beside every tab (saves, skills...), resized by dragging its edge.
  const side = layout.sidebar;
  const sideCols = side.columns.map((c, ci) => ({ ci, ids: c.blocks.filter((id) => state.arrange || hasContent(id)) })).filter((c) => state.arrange || c.ids.length);
  // The main panel: the pages, and in the "ddb" frame the "extra" header row and the tab bar above them.
  let mainEl = main;
  if (ddb) {
    const head = h("div", `sd-header sd-mainhead ${state.arrange ? "sd-header-arranging" : ""}`);
    head.append(rows.extra);
    head.hidden = rows.extra.classList.contains("is-empty");
    const panel = h("div", "sd-panelbox");
    panel.append(nav, main);
    mainEl = h("div", "sd-mainwrap");
    mainEl.append(head, panel);
  } else if (nav.parentElement !== root) root.insertBefore(nav, body);
  if (sideCols.length) {
    const sideEl = h("aside", `sd-sidebar ${sideCols.length > 1 ? "sd-side-two" : ""}`, { "data-sd-tab": "sidebar" });
    for (const { ci, ids } of sideCols) {
      const colEl = h("div", "sd-column", { "data-col": ci });
      for (const id of ids) {
        const def = BLOCKS[type][id];
        const block = h("section", `sd-block sd-block-${id}`, { "data-sd-block": id, "data-sd-label": def.label });
        if (state.arrange) block.append(arrangeChrome(def, id, layout, side, cb));
        else if (def.title) block.append(blockTitle(def));
        block.append(h("div", "sd-block-body"));
        colEl.append(block);
      }
      if (state.arrange) {
        const chrome = h("div", "sd-column-chrome", { text: ci ? "Second sidebar column" : "Sidebar (beside every tab)" });
        const only = side.columns.length < MAX_SIDEBAR_COLUMNS;
        if (only || ci) {
          const b = h("button", "sd-icon-btn", { type: "button", "data-tooltip": only ? "Add a second sidebar column" : "Remove this column (its blocks move to the first)" });
          b.append(icon(only ? "fa-solid fa-plus" : "fa-solid fa-trash"));
          b.addEventListener("click", () => {
            if (only) side.columns.push({ width: 1, blocks: [] });
            else side.columns[0].blocks.push(...side.columns.pop().blocks);
            side.width = sidebarWidth(only ? side.width * 1.6 : side.width / 1.6, side.columns.length);
            cb.onChange?.(layout);
          });
          chrome.append(b);
        }
        colEl.prepend(chrome);
        colEl.append(h("div", "sd-drop-end", { text: "Drop a block here to keep it beside every tab" }));
        bindColumnDrop(colEl, layout, side, ci, cb);
      }
      sideEl.append(colEl);
    }
    const divider = h("div", "sd-divider", { role: "separator", "aria-orientation": "vertical", "data-tooltip": "Drag to change the width", tabindex: "0" });
    bindDivider(divider, body, layout, cb);
    body.style.setProperty("--sd-side-w", `${side.width}px`);
    body.classList.add("sd-has-sidebar");
    body.replaceChildren(sideEl, divider, mainEl);
  } else {
    body.classList.remove("sd-has-sidebar");
    body.replaceChildren(mainEl);
  }
  placeActive(state);
  restoreScroll(state);

  // 4. Tab bar.
  buildNav(nav, layout, visibleTabs, state, cb);

  // 5. Arrange tray (a fresh element each time so listeners never pile up).
  const freshTray = h("div", "sd-tray");
  tray.replaceWith(freshTray);
  freshTray.hidden = !state.arrange;
  if (state.arrange) buildTray(freshTray, type, layout, state, cb);

  form.classList.toggle("sd-arranging", state.arrange);
  return layout;
}

/** Drag the edge between the sidebar and the tabs to change the sidebar's width (saved in the person's layout). */
function bindDivider(divider, body, layout, cb) {
  const clamp = (w) => sidebarWidth(w, layout.sidebar.columns.length);
  divider.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const left = body.getBoundingClientRect().left;
    divider.setPointerCapture?.(e.pointerId);
    divider.classList.add("dragging");
    const move = (ev) => body.style.setProperty("--sd-side-w", `${clamp(ev.clientX - left)}px`);
    const up = (ev) => {
      divider.removeEventListener("pointermove", move);
      divider.removeEventListener("pointerup", up);
      divider.classList.remove("dragging");
      layout.sidebar.width = clamp(ev.clientX - left);
      cb.onChange?.(layout);
    };
    divider.addEventListener("pointermove", move);
    divider.addEventListener("pointerup", up);
  });
  divider.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    layout.sidebar.width = clamp(layout.sidebar.width + (e.key === "ArrowRight" ? 20 : -20));
    cb.onChange?.(layout);
  });
}

function restoreScroll(state) {
  const pg = state.root?.querySelector(`:scope > .sd-body .sd-page[data-sd-tab="${CSS.escape(state.activeTab ?? "")}"]`);
  const top = state.scroll?.[state.activeTab];
  if (pg && top) pg.scrollTop = top;
}

/** Put each block's content into the page that is showing. */
function placeActive(state) {
  const page = state.root?.querySelector(`:scope > .sd-body .sd-page[data-sd-tab="${CSS.escape(state.activeTab ?? "")}"]`);
  const side = state.root?.querySelector(":scope > .sd-body > .sd-sidebar");
  const blocks = [...(page?.querySelectorAll(".sd-block[data-sd-block]") ?? []), ...(side?.querySelectorAll(".sd-block[data-sd-block]") ?? [])];
  for (const block of blocks) {
    const piece = state.pieces.blocks[block.dataset.sdBlock];
    const holder = block.querySelector(":scope > .sd-block-body");
    if (piece && holder && piece.parentElement !== holder) holder.replaceChildren(piece);
  }
}

/* ------------------------------------------------------------------ */
/* Tabs                                                                */
/* ------------------------------------------------------------------ */

function buildNav(nav, layout, visibleTabs, state, cb) {
  nav.replaceChildren();
  const list = h("div", "sd-tab-list", { role: "tablist" });
  visibleTabs.forEach((t) => {
    const idx = layout.tabs.indexOf(t);
    const btn = h(state.arrange ? "div" : "button", `sd-tab ${t.id === state.activeTab ? "active" : ""}`, {
      type: state.arrange ? null : "button", role: "tab", "aria-selected": String(t.id === state.activeTab), "data-sd-tab": t.id
    });
    if (state.arrange) {
      const ic = h("button", "sd-tab-icon", { type: "button", "data-tooltip": "Change icon" });
      ic.append(icon(t.icon));
      ic.addEventListener("click", () => { t.icon = TAB_ICONS[(TAB_ICONS.indexOf(t.icon) + 1) % TAB_ICONS.length]; cb.onChange?.(layout); });
      const input = h("input", "sd-tab-name", { type: "text", value: t.label, "aria-label": "Tab name", size: Math.max(4, t.label.length) });
      input.addEventListener("change", () => { t.label = input.value.trim() || "Tab"; cb.onChange?.(layout); });
      input.addEventListener("focus", () => { if (state.activeTab !== t.id) cb.onTab?.(t.id); });
      const tools = h("span", "sd-tab-tools");
      const mk = (ico, tip, fn, disabled) => {
        const b = h("button", null, { type: "button", "data-tooltip": tip, disabled });
        b.append(icon(ico)); b.addEventListener("click", fn); tools.append(b);
      };
      mk("fa-solid fa-chevron-left", "Move left", () => { move(layout.tabs, idx, -1); cb.onChange?.(layout); }, idx === 0);
      mk("fa-solid fa-chevron-right", "Move right", () => { move(layout.tabs, idx, 1); cb.onChange?.(layout); }, idx === layout.tabs.length - 1);
      mk("fa-solid fa-trash", "Remove tab (blocks that aren't on another tab go to the tray)", () => {
        if (layout.tabs.length === 1) return;
        layout.tabs.splice(idx, 1);
        cb.onChange?.(layout);
      }, layout.tabs.length === 1);
      btn.append(ic, input, tools);
      btn.addEventListener("click", (e) => { if (e.target === btn) cb.onTab?.(t.id); });
    } else {
      btn.append(icon(t.icon), h("span", null, { text: t.label }));
      btn.addEventListener("click", () => cb.onTab?.(t.id));
    }
    // Dropping a block on a tab sends it to that tab's first column.
    btn.addEventListener("dragover", (e) => { if (hasBlock(e)) { e.preventDefault(); e.stopPropagation(); btn.classList.add("drag-over"); } });
    btn.addEventListener("dragleave", () => btn.classList.remove("drag-over"));
    btn.addEventListener("drop", (e) => {
      if (!hasBlock(e)) return;
      e.preventDefault(); e.stopPropagation();
      const { id, from, copy } = dragInfo(e);
      if (from && !copy) removeFromTab(layout, from, id);
      removeFromTab(layout, t.id, id);
      t.columns[0].blocks.push(id);
      state.activeTab = t.id;
      cb.onChange?.(layout);
    });
    list.append(btn);
  });
  nav.append(list);

  const tools = h("div", "sd-nav-tools");
  if (state.arrange) {
    const add = h("button", "sd-btn", { type: "button" });
    add.append(icon("fa-solid fa-plus"), h("span", null, { text: "Add tab" }));
    add.addEventListener("click", () => { const t = newTab(); layout.tabs.push(t); state.activeTab = t.id; cb.onChange?.(layout); });
    tools.append(add);
  }
  if (cb.canArrange !== false) {
    const arrange = h("button", `sd-btn sd-arrange-toggle ${state.arrange ? "active" : ""}`, { type: "button", "aria-pressed": String(state.arrange) });
    arrange.append(icon(state.arrange ? "fa-solid fa-check" : "fa-solid fa-table-columns"), h("span", null, { text: state.arrange ? "Done" : "Arrange" }));
    arrange.addEventListener("click", () => cb.onArrange?.(!state.arrange));
    tools.append(arrange);
  }
  nav.append(tools);
}

/* ------------------------------------------------------------------ */
/* Arrange mode                                                        */
/* ------------------------------------------------------------------ */

const hasBlock = (e) => [...(e.dataTransfer?.types ?? [])].includes(MIME);
function move(arr, i, d) { const j = i + d; if (j < 0 || j >= arr.length) return; [arr[i], arr[j]] = [arr[j], arr[i]]; }
function removeFromTab(layout, tabId, id) {
  const t = tabId === "sidebar" ? layout.sidebar : layout.tabs.find((x) => x.id === tabId);
  if (!t) return;
  for (const c of t.columns) { const i = c.blocks.indexOf(id); if (i >= 0) c.blocks.splice(i, 1); }
}
/** What is being dragged: block id, the tab it came from (none for tray chips), and whether to copy rather than move. */
function dragInfo(e) {
  const id = e.dataTransfer.getData(MIME);
  const from = e.dataTransfer.getData(MIME_FROM) || null;
  return { id, from, copy: !from || e.altKey || e.ctrlKey || e.metaKey };
}

function arrangeChrome(def, id, layout, tab, cb) {
  const bar = h("div", "sd-block-chrome", { draggable: "true" });
  bar.append(icon("fa-solid fa-grip-vertical sd-grip"), icon(def.icon), h("span", "sd-block-name", { text: def.label }));
  const settings = cb.blockSettings?.(id, def.label);
  if (settings) bar.append(settings);
  const hide = h("button", "sd-icon-btn", { type: "button", "data-tooltip": "Take off this tab" });
  hide.append(icon("fa-solid fa-xmark"));
  hide.addEventListener("click", () => { removeFromTab(layout, tab.id, id); cb.onChange?.(layout); });
  bar.append(hide);
  bar.addEventListener("dragstart", (e) => {
    e.stopPropagation();
    e.dataTransfer.setData(MIME, id);
    e.dataTransfer.setData(MIME_FROM, tab.id);
    e.dataTransfer.effectAllowed = "copyMove";
    bar.closest(".sd-block")?.classList.add("dragging");
  });
  bar.addEventListener("dragend", () => bar.closest(".sd-block")?.classList.remove("dragging"));
  return bar;
}

function columnChrome(layout, tab, ci, cb) {
  const c = tab.columns[ci];
  const bar = h("div", "sd-column-chrome");
  const mk = (ico, tip, fn, disabled) => {
    const b = h("button", "sd-icon-btn", { type: "button", "data-tooltip": tip, disabled });
    b.append(icon(ico)); b.addEventListener("click", fn); bar.append(b);
  };
  mk("fa-solid fa-minus", "Narrower", () => { c.width = Math.max(1, c.width - 1); cb.onChange?.(layout); }, c.width <= 1);
  bar.append(h("span", "sd-col-width", { text: `Width ${c.width}` }));
  mk("fa-solid fa-plus", "Wider", () => { c.width = Math.min(4, c.width + 1); cb.onChange?.(layout); }, c.width >= 4);
  mk("fa-solid fa-trash", "Remove column (its blocks move to the next column)", () => {
    if (tab.columns.length === 1) return;
    const [gone] = tab.columns.splice(ci, 1);
    tab.columns[Math.min(ci, tab.columns.length - 1)].blocks.push(...gone.blocks);
    cb.onChange?.(layout);
  }, tab.columns.length === 1);
  return bar;
}

function bindColumnDrop(colEl, layout, tab, ci, cb) {
  let marker = null;
  const clear = () => { marker?.remove(); marker = null; colEl.classList.remove("drag-over"); };
  const indexAt = (y) => {
    const blocks = [...colEl.querySelectorAll(":scope > .sd-block:not(.dragging)")];
    const i = blocks.findIndex((b) => { const r = b.getBoundingClientRect(); return y < r.top + r.height / 2; });
    return { i: i < 0 ? blocks.length : i, before: blocks[i] ?? colEl.querySelector(":scope > .sd-drop-end") };
  };
  colEl.addEventListener("dragover", (e) => {
    if (!hasBlock(e)) return;
    e.preventDefault(); e.stopPropagation();
    e.dataTransfer.dropEffect = (e.altKey || e.ctrlKey || e.metaKey) ? "copy" : "move";
    colEl.classList.add("drag-over");
    const { before } = indexAt(e.clientY);
    marker ??= h("div", "sd-drop-marker");
    if (marker.nextSibling !== before) colEl.insertBefore(marker, before);
  });
  colEl.addEventListener("dragleave", (e) => { if (!colEl.contains(e.relatedTarget)) clear(); });
  colEl.addEventListener("drop", (e) => {
    if (!hasBlock(e)) return;
    e.preventDefault(); e.stopPropagation();
    const { id, from, copy } = dragInfo(e);
    // Index among the column's blocks as they are in the layout (dragged block excluded).
    const ids = [...colEl.querySelectorAll(":scope > .sd-block:not(.dragging)")].map((b) => b.dataset.sdBlock);
    const { i } = indexAt(e.clientY);
    const anchor = ids[i] === id ? ids[i + 1] : ids[i];
    clear();
    if (from && !copy) removeFromTab(layout, from, id);
    removeFromTab(layout, tab.id, id);
    if (tab.id === "sidebar") for (const t of layout.tabs) removeFromTab(layout, t.id, id);
    const list = tab.columns[ci].blocks;
    const at = anchor ? list.indexOf(anchor) : -1;
    list.splice(at < 0 ? list.length : at, 0, id);
    cb.onChange?.(layout);
  });
}

function buildTray(tray, type, layout, state, cb) {
  // Blocks: every block, so one can be added to a second tab. Blocks on no tab are marked.
  const head = h("div", "sd-tray-head");
  head.append(icon("fa-solid fa-shapes"), h("span", "sd-tray-title", { text: "Blocks" }),
    h("span", "sd-tray-hint", { text: "Drag onto a tab or column. A block can be on several tabs; Ctrl-drag copies one. Drop here to take it off a tab." }));
  const chips = h("div", "sd-tray-chips");
  const tabsWith = (id) => layout.tabs.filter((t) => t.columns.some((c) => c.blocks.includes(id))).map((t) => t.label);
  const ids = Object.keys(BLOCKS[type]).sort((a, b) => (tabsWith(a).length > 0) - (tabsWith(b).length > 0));
  for (const id of ids) {
    const def = BLOCKS[type][id];
    const on = tabsWith(id);
    const chip = h("div", `sd-chip ${on.length ? "" : "is-off"}`, {
      draggable: "true", "data-sd-block": id,
      "data-tooltip": on.length ? `On: ${on.join(", ")}` : "Not on any tab"
    });
    chip.append(icon(def.icon), h("span", null, { text: def.label }));
    if (on.length > 1) chip.append(h("span", "sd-chip-count", { text: String(on.length) }));
    chip.addEventListener("dragstart", (e) => { e.stopPropagation(); e.dataTransfer.setData(MIME, id); e.dataTransfer.effectAllowed = "copyMove"; });
    chips.append(chip);
  }

  // Header items not in the header.
  const header = normalizeHeader(type, layout.header);
  const hHead = h("div", "sd-tray-head sd-tray-head-header");
  hHead.append(icon("fa-solid fa-heading"), h("span", "sd-tray-title", { text: "Header" }),
    h("span", "sd-tray-hint", { text: "Drag into either header row. Drop one here to remove it." }));
  const hChips = h("div", "sd-tray-chips sd-tray-widgets");
  for (const key of header.unused) {
    const chip = h("div", "sd-chip sd-chip-widget", { draggable: "true", "data-widget": key });
    chip.append(icon("fa-solid fa-plus"), h("span", null, { text: HEADER_WIDGETS[type][key].label }));
    chip.addEventListener("dragstart", (e) => { e.stopPropagation(); e.dataTransfer.setData(MIME_W, key); e.dataTransfer.effectAllowed = "move"; });
    hChips.append(chip);
  }
  if (!header.unused.length) hChips.append(h("span", "sd-tray-empty", { text: "Everything is in the header." }));

  tray.addEventListener("dragover", (e) => { if (hasBlock(e) || hasWidget(e)) { e.preventDefault(); e.stopPropagation(); tray.classList.add("drag-over"); } });
  tray.addEventListener("dragleave", (e) => { if (!tray.contains(e.relatedTarget)) tray.classList.remove("drag-over"); });
  tray.addEventListener("drop", (e) => {
    if (hasWidget(e)) {
      e.preventDefault(); e.stopPropagation();
      removeWidget(layout, e.dataTransfer.getData(MIME_W));
      cb.onChange?.(layout);
      return;
    }
    if (!hasBlock(e)) return;
    e.preventDefault(); e.stopPropagation();
    const { id, from } = dragInfo(e);
    if (from) removeFromTab(layout, from, id);
    cb.onChange?.(layout);
  });

  const lists = h("div", "sd-tray-lists");
  lists.append(head, chips, hHead, hChips);
  const actions = h("div", "sd-tray-actions");
  const mk = (ico, label, fn, cls = "") => {
    const b = h("button", `sd-btn ${cls}`, { type: "button" });
    b.append(icon(ico), h("span", null, { text: label }));
    b.addEventListener("click", fn);
    actions.append(b);
  };
  if (cb.onLibrary) mk("fa-solid fa-layer-group", "Layouts: starters and sharing", () => cb.onLibrary(layout), "sd-btn-library");
  if (cb.onRestoreOld) mk("fa-solid fa-clock-rotate-left", "Restore my old layout", () => cb.onRestoreOld());
  mk("fa-solid fa-rotate-left", "Reset to default", () => cb.onReset?.());
  if (cb.canMakeDefault) mk("fa-solid fa-users", "Make default for everyone", () => cb.onMakeDefault?.(layout));
  tray.append(lists, actions);
}

/** Switch pages without rebuilding anything (keeps scroll positions and open editors). */
export function showTab(state, id) {
  const root = state.root;
  if (!root) return;
  state.scroll ??= {};
  for (const p of root.querySelectorAll(":scope > .sd-body .sd-page:not([hidden])")) state.scroll[p.dataset.sdTab] = p.scrollTop;
  state.activeTab = id;
  for (const p of root.querySelectorAll(":scope > .sd-body .sd-page")) p.hidden = p.dataset.sdTab !== id;
  placeActive(state);
  restoreScroll(state);
  for (const t of root.querySelectorAll(".sd-tabs .sd-tab")) {
    const on = t.dataset.sdTab === id;
    t.classList.toggle("active", on);
    t.setAttribute("aria-selected", String(on));
  }
}

/** Blocks shown on a page, in order (used to decide what the sheet's "+" button creates). */
export function blocksOnTab(state, id) {
  const t = state.layout?.tabs.find((x) => x.id === id);
  return t ? t.columns.flatMap((c) => c.blocks) : [];
}
