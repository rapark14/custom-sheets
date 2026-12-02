/**
 * Custom Sheets — block settings (round 2, step 3; "Custom Sheets - Design.md").
 *
 * Each player sets them per character: compact rows, a height limit, hide-empty and sort where a block supports them,
 * and folding (any time, with the fold button on the block). Kept on the user: flag blockOpts.<actorId>.<blockId>.
 * In Edit layout every block has a Settings button (settingsButton); after each render applyBlockOptions applies them.
 */
const MOD = "custom-sheets";

/** What each block offers beyond Compact and Height. */
export const BLOCK_OPTIONS = {
  saves: { hide: "Proficient saves only" },
  skills: { hide: "Proficient skills only", sort: { az: "A to Z", ability: "By ability" } },
  spells: { hide: "Prepared spells only (and no empty levels)", sort: { level: "In book order", az: "A to Z in each level" } },
  inventory: { hide: "Hide empty sections", sort: { type: "In book order", az: "A to Z in each section" } },
  features: { hide: "Hide empty sections", sort: { type: "In book order", az: "A to Z in each section" } },
  effects: { hide: "Hide effects that are turned off" }
};
export const HEIGHTS = { auto: "Grow to fit", short: "Short (scrolls)", medium: "Medium (scrolls)", tall: "Tall (scrolls)" };
const HEIGHT_PX = { short: 220, medium: 420, tall: 640 };

const h = (tag, cls, attrs = {}) => {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    if (k === "text") el.textContent = v;
    else el.setAttribute(k, v === true ? "" : v);
  }
  return el;
};
const icon = (cls) => h("i", cls, { inert: true });

export function blockOpts(actor, id) {
  return { ...(game.user.getFlag(MOD, `blockOpts.${actor.id}`)?.[id] ?? {}) };
}
async function setBlockOpts(actor, id, patch) {
  // Foundry merges flag updates, so options switched back to normal are removed explicitly ("-=" keys).
  const base = `flags.${MOD}.blockOpts.${actor.id}.${id}`;
  const update = {};
  for (const [k, v] of Object.entries(patch)) {
    if (v === false || v === "" || v === "auto" || v === null || v === undefined) update[`${base}.-=${k}`] = null;
    else update[`${base}.${k}`] = v;
  }
  await game.user.update(update);
}
async function resetBlockOpts(actor, id) {
  await game.user.update({ [`flags.${MOD}.blockOpts.${actor.id}.-=${id}`]: null });
}

/** The Settings button and its menu for one block (shown in Edit layout). `redraw` re-applies the layout. */
export function settingsButton(actor, id, label, redraw) {
  const wrap = h("span", "sd-bset-wrap");
  const btn = h("button", "sd-bset-btn", { type: "button", "aria-haspopup": "true" });
  btn.append(icon("fa-solid fa-sliders"), h("span", null, { text: "Settings" }));
  const menu = h("div", "sd-bset-menu", { role: "dialog", "aria-label": `${label} settings` });
  menu.hidden = true;
  const o = blockOpts(actor, id);
  const def = BLOCK_OPTIONS[id] ?? {};
  const save = async (patch) => { menu.remove(); await setBlockOpts(actor, id, patch); redraw(); };
  const section = (title) => menu.append(h("h4", null, { text: title }));
  const check = (text, key) => {
    const l = h("label", "sd-bset-check");
    const c = h("input", null, { type: "checkbox" });
    c.checked = !!o[key];
    c.addEventListener("change", () => save({ [key]: c.checked }));
    l.append(c, document.createTextNode(` ${text}`));
    menu.append(l);
  };
  const radios = (key, choices, current) => {
    const row = h("div", "sd-bset-radios");
    for (const [v, text] of Object.entries(choices)) {
      const l = h("label");
      const r = h("input", null, { type: "radio", name: `sd-bset-${id}-${key}` });
      r.checked = current === v;
      r.addEventListener("change", () => { if (r.checked) save({ [key]: v }); });
      l.append(r, document.createTextNode(` ${text}`));
      row.append(l);
    }
    menu.append(row);
  };
  menu.append(h("div", "sd-bset-title", { text: `${label}: this character` }));
  section("Show");
  check("Compact rows", "compact");
  if (def.hide) check(def.hide, "hideEmpty");
  check("Folded (click the block's fold button any time)", "collapsed");
  if (def.sort) { section("Sort"); radios("sort", def.sort, o.sort ?? Object.keys(def.sort)[0]); }
  section("Height");
  radios("height", HEIGHTS, o.height ?? "auto");
  const reset = h("button", "sd-bset-reset", { type: "button" });
  reset.append(icon("fa-solid fa-rotate-left"), document.createTextNode(" Back to normal"));
  reset.addEventListener("click", async () => { menu.remove(); await resetBlockOpts(actor, id); redraw(); });
  menu.append(reset);

  // The menu opens on the page itself (with the sheet's colours copied in) so no scroll area or tray can clip it.
  const VARS = ["--sd-card", "--sd-text", "--sd-border", "--sd-muted", "--sd-accent", "--sd-accent-text", "--sd-font-body", "--sd-input"];
  const closeMenu = () => { menu.hidden = true; menu.remove(); wrap.append(menu); };
  btn.addEventListener("click", (e) => {
    e.preventDefault(); e.stopPropagation();
    const open = menu.hidden;
    document.querySelectorAll("body > .sd-bset-menu").forEach((m) => { if (m !== menu) m.remove(); });
    if (!open) return closeMenu();
    const cs = getComputedStyle(btn);
    for (const v of VARS) menu.style.setProperty(v, cs.getPropertyValue(v));
    menu.classList.add("sd-floating");
    document.body.append(menu);
    menu.hidden = false;
    const r = btn.getBoundingClientRect();
    const w = menu.offsetWidth || 250, hgt = menu.offsetHeight || 320;
    menu.style.left = `${Math.max(8, Math.min(window.innerWidth - w - 8, r.right - w))}px`;
    menu.style.top = `${r.bottom + 4 + hgt > window.innerHeight - 8 ? Math.max(8, r.top - hgt - 4) : r.bottom + 4}px`;
    setTimeout(() => document.addEventListener("pointerdown", function away(ev) {
      if (menu.contains(ev.target) || btn.contains(ev.target)) return;
      menu.hidden = true; menu.remove();
      document.removeEventListener("pointerdown", away, true);
    }, true));
  });
  menu.addEventListener("dragstart", (e) => { e.preventDefault(); e.stopPropagation(); });
  btn.addEventListener("dragstart", (e) => { e.preventDefault(); e.stopPropagation(); });
  wrap.append(btn, menu);
  return wrap;
}

const nameOf = (li) => (li.querySelector(".item-name .title, .name-stacked .title, .item-name .name, .name, .label")?.textContent ?? li.dataset.itemName ?? li.dataset.key ?? "").trim();
function sortList(list, key) {
  const items = [...list.children].filter((li) => li.matches("li"));
  const sorted = [...items].sort((a, b) => key(a).localeCompare(key(b), game.i18n?.lang));
  if (sorted.every((li, i) => li === items[i])) return;
  for (const li of sorted) list.append(li);
}

/** Hide and sort inside a block's content (dnd5e's own markup). */
function hideAndSort(actor, id, el, o) {
  if (!el) return;
  const hide = !!o.hideEmpty;
  if (id === "skills") {
    for (const li of el.querySelectorAll("li[data-key]")) li.hidden = hide && !(Number(actor.system.skills?.[li.dataset.key]?.value) > 0);
    const list = el.querySelector("li[data-key]")?.parentElement;
    if (list && o.sort === "ability") {
      const order = Object.keys(CONFIG.DND5E.abilities);
      sortList(list, (li) => `${order.indexOf(actor.system.skills?.[li.dataset.key]?.ability ?? "").toString().padStart(2, "0")} ${nameOf(li)}`);
    }
  } else if (id === "saves") {
    for (const li of el.querySelectorAll("li[data-ability]")) li.hidden = hide && !(Number(actor.system.abilities?.[li.dataset.ability]?.proficient) > 0);
  } else if (id === "effects") {
    for (const li of el.querySelectorAll("li[data-effect-id]")) {
      const eff = actor.effects.get(li.dataset.effectId) ?? actor.items.get(li.dataset.parentId)?.effects?.get(li.dataset.effectId);
      li.hidden = hide && !!eff?.disabled;
    }
  } else if (["spells", "inventory", "features"].includes(id)) {
    if (id === "spells") {
      for (const li of el.querySelectorAll("li.item[data-item-id]")) {
        const it = actor.items.get(li.dataset.itemId);
        const lvl = Number(it?.system?.level) || 0;
        const unprepared = it?.type === "spell" && lvl > 0 && it.system?.method === "spell" && !Number(it.system?.prepared);
        li.hidden = hide && unprepared;
      }
    }
    if (o.sort === "az") for (const list of el.querySelectorAll("ol.item-list, ul.item-list")) sortList(list, nameOf);
    for (const sec of el.querySelectorAll(".items-section")) {
      const shown = [...sec.querySelectorAll("li.item")].some((li) => !li.hidden);
      sec.hidden = hide && !shown;
    }
  }
}

/** After each render: folding, compact, height, hide and sort, and the fold buttons. */
export function applyBlockOptions(app, arrange) {
  const actor = app.document;
  const root = app._sd?.root;
  if (!root) return;
  const pieces = app._sd.pieces.blocks;
  for (const [id, el] of Object.entries(pieces)) {
    if (!el) continue;
    const o = blockOpts(actor, id);
    try { hideAndSort(actor, id, el, o); } catch (e) { console.warn(`${MOD} | block settings for ${id}`, e); }
  }
  for (const block of root.querySelectorAll(".sd-block[data-sd-block]")) {
    const id = block.dataset.sdBlock;
    const o = blockOpts(actor, id);
    block.classList.toggle("sd-compact", !!o.compact);
    block.classList.toggle("sd-collapsed", !!o.collapsed && !arrange);
    block.style.setProperty("--sd-block-max", HEIGHT_PX[o.height] ? `${HEIGHT_PX[o.height]}px` : "none");
    block.classList.toggle("sd-limited", !!HEIGHT_PX[o.height]);
    block.querySelector(":scope > .sd-fold")?.remove();
    block.querySelector(":scope > .sd-fold-title")?.remove();
    if (arrange) continue;
    // Folding, any time: a small button at the block's corner; a folded block shows just its name.
    const def = block.querySelector(":scope > .sd-block-title span")?.textContent;
    const label = def || block.dataset.sdLabel || id;
    if (o.collapsed) {
      const t = h("button", "sd-fold-title", { type: "button", "aria-expanded": "false" });
      t.append(icon("fa-solid fa-chevron-right"), h("span", null, { text: label }));
      t.addEventListener("click", async (e) => { e.preventDefault(); await setBlockOpts(actor, id, { collapsed: false }); app._sdApply(); });
      block.prepend(t);
    } else {
      const f = h("button", "sd-fold", { type: "button", "aria-expanded": "true", "data-tooltip": `Fold ${label}`, "aria-label": `Fold ${label}` });
      f.append(icon("fa-solid fa-chevron-up"));
      f.addEventListener("click", async (e) => { e.preventDefault(); e.stopPropagation(); await setBlockOpts(actor, id, { collapsed: true }); app._sdApply(); });
      block.append(f);
    }
  }
}
