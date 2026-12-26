/**
 * Custom Sheets — Combat actions view.
 *
 * Lists everything the creature can do in a fight, grouped by what it costs (action, bonus action, reaction,
 * legendary, other) with filter chips. Each person can hide rows they never use; hidden rows come back,
 * dimmed with an "unhide" button, whenever the sheet is in dnd5e's edit mode.
 */
import { useButton } from "./details-panel.js";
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
const ROW_MIME = "application/x-sd-cv-row";
const txt = (x) => (typeof x === "string" ? x : x?.simple ?? x?.label ?? "");
const ORDINAL = ["Cantrip", "1st level", "2nd level", "3rd level", "4th level", "5th level", "6th level", "7th level", "8th level", "9th level"];

export const COMBAT_GROUPS = {
  action: { label: "Actions", chip: "Action" },
  bonus: { label: "Bonus actions", chip: "Bonus" },
  reaction: { label: "Reactions", chip: "Reaction" },
  legendary: { label: "Legendary & lair", chip: "Legendary" },
  other: { label: "Other", chip: "Other" }
};
const groupOf = (type) => {
  if (type === "action" || type === "bonus" || type === "reaction") return type;
  if (type === "legendary" || type === "mythic" || type === "lair") return "legendary";
  return "other";
};
const TYPE_ORDER = { weapon: 0, spell: 1, feat: 2, consumable: 3, equipment: 4, tool: 5, loot: 6 };

/** Is this item something to offer in a fight? */
function usable(item, actor) {
  const s = item.system ?? {};
  if (item.type === "weapon" || item.type === "equipment") return actor.type !== "character" || !!s.equipped;
  if (item.type === "spell") {
    if (s.level === 0) return true;
    const prepares = typeof s.canPrepare === "boolean" ? s.canPrepare : !!CONFIG.DND5E?.spellcasting?.[s.method]?.prepares;
    return !prepares || Number(s.prepared) > 0;
  }
  if (item.type === "container" || item.type === "class" || item.type === "subclass" || item.type === "background" || item.type === "race") return false;
  return true;
}

/** Extra filters in the D&D Beyond layout: things that make an attack roll, and things with limited uses. */
const isAttack = (e) => e.item.type === "weapon" || e.activities.some((a) => a.type === "attack");
const isLimited = (e) => e.activities.some((a) => Number(a.uses?.max) > 0) || Number(e.item.system?.uses?.max) > 0;
const DDB_CHIPS = { action: "Action", bonus: "Bonus action", reaction: "Reaction", legendary: "Legendary", other: "Other" };

/** One entry per item per cost group. */
export function gatherActions(actor) {
  const out = [];
  for (const item of actor?.items ?? []) {
    const acts = item.system?.activities ? [...item.system.activities] : [];
    if (!acts.length || !usable(item, actor)) continue;
    const byGroup = new Map();
    for (const a of acts) {
      const t = a.activation?.type;
      if (!t || t === "none") continue;
      const g = groupOf(t);
      if (!byGroup.has(g)) byGroup.set(g, []);
      byGroup.get(g).push(a);
    }
    for (const [group, activities] of byGroup) out.push({ key: `${item.id}:${group}`, item, group, activities });
  }
  out.sort((a, b) => (TYPE_ORDER[a.item.type] ?? 9) - (TYPE_ORDER[b.item.type] ?? 9)
    || (a.item.system?.level ?? 0) - (b.item.system?.level ?? 0)
    || a.item.name.localeCompare(b.item.name));
  return out;
}

function details(entry) {
  const { item, activities } = entry;
  const s = item.system ?? {};
  const atk = activities.find((a) => a.labels?.toHit);
  const save = activities.find((a) => a.save?.dc?.value);
  let hit = atk ? atk.labels.toHit : "";
  if (!hit && save) {
    const ab = [...(save.save.ability ?? [])][0];
    const abbr = CONFIG.DND5E?.abilities?.[ab]?.abbreviation ?? ab ?? "";
    hit = `DC ${save.save.dc.value}${abbr ? ` ${String(abbr).toUpperCase()}` : ""}`;
  }
  const dmgAct = activities.find((a) => a.labels?.damage?.length) ?? activities.find((a) => a.labels?.healing);
  const damage = dmgAct?.labels?.damage?.length
    ? dmgAct.labels.damage.map((d) => d.label ?? d.formula).join(", ")
    : txt(dmgAct?.labels?.healing);
  const range = txt(activities[0]?.labels?.range) || txt(item.labels?.range);

  const uses = usesOf(entry);

  let subtitle = "";
  if (item.type === "spell") {
    subtitle = ORDINAL[s.level] ?? "";
    if (s.properties?.has?.("concentration")) subtitle += " · Concentration";
    if (s.properties?.has?.("ritual")) subtitle += " · Ritual";
  } else if (activities.length === 1 && activities[0].name && activities[0].name !== item.name && !/^(attack|save|utility|damage|heal)$/i.test(activities[0].name)) {
    subtitle = activities[0].name;
  } else {
    subtitle = txt(activities[0]?.labels?.recovery) || txt(item.labels?.recovery) || "";
  }
  return { hit, damage, range, uses, subtitle };
}

/**
 * What the Uses column shows for a row, and how to spend or regain one.
 * Activity uses, then item uses, then spell slots for leveled spells, then consumable quantity.
 */
function usesOf(entry) {
  const { item, activities } = entry;
  const s = item.system ?? {};
  const actor = item.actor ?? item.parent;
  const au = activities.find((a) => a.uses?.max);
  if (au) {
    const max = Number(au.uses.max), spent = Number(au.uses.spent) || 0;
    return {
      text: `${au.uses.value ?? max - spent}/${max}`, left: max - spent, tip: `${au.name || item.name} uses`,
      change: (d) => au.update?.({ "uses.spent": Math.clamp(spent + d, 0, max) })
    };
  }
  if (s.uses?.max) {
    const max = Number(s.uses.max), spent = Number(s.uses.spent) || 0;
    return {
      text: `${s.uses.value ?? max - spent}/${max}`, left: max - spent, tip: "Uses",
      change: (d) => item.update({ "system.uses.spent": Math.clamp(spent + d, 0, max) })
    };
  }
  if (item.type === "spell" && Number(s.level) > 0) {
    const key = s.method === "pact" ? "pact" : `spell${s.level}`;
    const slot = actor?.system?.spells?.[key];
    if (slot && Number(slot.max) > 0) {
      const max = Number(slot.max), value = Number(slot.value) || 0;
      return {
        text: `${value}/${max}`, left: value, tip: key === "pact" ? "Pact slots" : `${ORDINAL[s.level]} slots`,
        change: (d) => actor.update({ [`system.spells.${key}.value`]: Math.clamp(value - d, 0, max) })
      };
    }
  }
  if (item.type === "consumable" && Number(s.quantity) >= 1) {
    const q = Number(s.quantity);
    return {
      text: `×${q}`, left: q, tip: "Quantity",
      change: (d) => item.update({ "system.quantity": Math.max(0, q - d) })
    };
  }
  return null;
}

/**
 * Build the view. `ctx` = { actor, view, descMode, hidden: Set<itemId>, editMode, setHidden(itemId, hide) }.
 * `view` is a per-sheet object that remembers the filter and which rows are expanded between renders.
 */
/** Whether an item is one of the actor's favourites (dnd5e: system.favorites, ids like ".Item.<id>"). */
function isFavorite(actor, item) {
  return (actor.system?.favorites ?? []).some((f) => f.type === "item" && (f.id === `.Item.${item.id}` || f.id?.endsWith?.(item.id)));
}

export function renderCombatView(ctx) {
  const root = h("div", "sd-cv");
  ctx.view.filter ??= "all";
  ctx.view.expanded ??= new Set();
  const draw = () => root.replaceChildren(...build(ctx, draw));
  draw();
  return root;
}

function build(ctx, redraw) {
  const { actor, view, descMode, hidden, editMode } = ctx;
  const all = gatherActions(actor);
  // The person's own row order (item ids), then the built-in order for anything not placed yet.
  const order = ctx.order ?? [];
  if (order.length) {
    const rank = new Map(order.map((id, i) => [id, i]));
    const base = new Map(all.map((e, i) => [e, i]));
    all.sort((a, b) => (rank.get(a.item.id) ?? 1e6 + base.get(a)) - (rank.get(b.item.id) ?? 1e6 + base.get(b)));
  }
  const shown = all.filter((e) => editMode || !hidden.has(e.item.id));
  const counts = Object.fromEntries(Object.keys(COMBAT_GROUPS).map((g) => [g, shown.filter((e) => e.group === g).length]));

  // Filter chips.
  const bar = h("div", "sd-cv-filters", { role: "toolbar", "aria-label": "Show" });
  const chip = (key, label, n) => {
    const b = h("button", `sd-cv-chip ${view.filter === key ? "active" : ""}`, { type: "button", "aria-pressed": String(view.filter === key) });
    b.append(h("span", null, { text: label }), h("span", "sd-cv-count", { text: String(n) }));
    b.addEventListener("click", () => { view.filter = key; redraw(); });
    return b;
  };
  bar.append(chip("all", "All", shown.length));
  const attacks = ctx.ddb ? shown.filter(isAttack).length : 0, limited = ctx.ddb ? shown.filter(isLimited).length : 0;
  if (!ctx.ddb && ["attack", "limited"].includes(view.filter)) view.filter = "all";
  if (attacks) bar.append(chip("attack", "Attack", attacks));
  for (const [g, def] of Object.entries(COMBAT_GROUPS)) if (counts[g]) bar.append(chip(g, ctx.ddb ? DDB_CHIPS[g] : def.chip, counts[g]));
  if (limited) bar.append(chip("limited", "Limited use", limited));
  // Favourites (dnd5e's favorites) as a filter, not a block of its own (round 2).
  const favs = shown.filter((e) => isFavorite(actor, e.item)).length;
  if (favs) { const fb = chip("fav", "Favourites", favs); fb.prepend(icon("fa-solid fa-star")); bar.append(fb); }
  if (order.length && ctx.setOrder) {
    const reset = h("button", "sd-cv-reset", { type: "button", "data-tooltip": "Go back to the built-in order" });
    reset.append(icon("fa-solid fa-arrow-rotate-left"), h("span", null, { text: "Reset order" }));
    reset.addEventListener("click", () => ctx.setOrder([]));
    bar.append(reset);
  }
  if (!editMode && hidden.size) {
    const n = all.filter((e) => hidden.has(e.item.id)).length;
    if (n) bar.append(h("span", "sd-cv-hidden-note", { text: `${n} hidden · switch the sheet to edit mode to see them` }));
  }

  const out = [bar];
  if (!shown.length) {
    out.push(h("p", "sd-empty", { text: all.length ? "Everything here is hidden. Switch the sheet to edit mode to bring rows back." : "Nothing to use in combat yet. Equip a weapon or add features and spells that take an action." }));
    return out;
  }

  for (const [g, def] of Object.entries(COMBAT_GROUPS)) {
    const across = { fav: (e) => isFavorite(actor, e.item), attack: isAttack, limited: isLimited }[view.filter];
    if (view.filter !== "all" && !across && view.filter !== g) continue;
    const rows = shown.filter((e) => e.group === g && (!across || across(e)));
    if (!rows.length) continue;
    const sec = h("section", `sd-cv-group sd-cv-${g}`);
    const head = h("div", "sd-cv-head");
    head.append(h("h3", "sd-cv-title", { text: def.label }), h("span", "sd-cv-col", { text: "Hit / DC" }),
      h("span", "sd-cv-col", { text: "Damage" }), h("span", "sd-cv-col", { text: "Range" }), h("span", "sd-cv-col", { text: "Uses" }), h("span", "sd-cv-col sd-cv-col-tools"));
    sec.append(head);
    const list = h("ol", "sd-cv-list", { "data-group": g });
    for (const e of rows) list.append(row(ctx, e, redraw));
    bindReorder(list, ctx, all);
    sec.append(list);
    out.push(sec);
  }
  return out;
}

function row(ctx, entry, redraw) {
  const { item, activities } = entry;
  const { view, descMode, hidden, editMode } = ctx;
  const d = details(entry);
  const isHidden = hidden.has(item.id);
  const expanded = view.expanded.has(entry.key) && descMode !== "hover" && descMode !== "panel";
  const li = h("li", `sd-cv-row ${isHidden ? "is-hidden" : ""} ${expanded ? "is-open" : ""}`, { "data-item-id": item.id, "data-uuid": item.uuid, draggable: "true" });
  // Dragging a row is for the hotbar. The sheet ignores drops that start here (see sheets.js), so dropping a row
  // back onto the sheet never creates a copy of the item.
  li.addEventListener("dragstart", (ev) => {
    const data = activities.length === 1 && activities[0].toDragData ? activities[0].toDragData() : item.toDragData?.();
    if (!data) return;
    ev.stopPropagation();
    ev.dataTransfer.setData("text/plain", JSON.stringify(data));
    ev.dataTransfer.setData(ROW_MIME, `${entry.group}|${item.id}`);
    ev.dataTransfer.effectAllowed = "copyMove";
    li.classList.add("is-dragging");
    li.closest(".application")?.classList.add("sd-cv-dragging");
  });
  li.addEventListener("dragend", () => { li.classList.remove("is-dragging"); li.closest(".application")?.classList.remove("sd-cv-dragging"); });

  const use = (ev) => {
    ev.preventDefault(); ev.stopPropagation();
    if (activities.length === 1 && activities[0].use) activities[0].use({ event: ev });
    else item.use?.({ event: ev });
  };

  const main = h("div", "sd-cv-main");
  const img = h("button", "sd-cv-img", { type: "button", "data-tooltip": `Use ${item.name}`, "aria-label": `Use ${item.name}` });
  img.append(h("img", null, { src: item.img, alt: "" }), icon("fa-solid fa-dice-d20 sd-cv-img-die"));
  img.addEventListener("click", use);
  const name = h("div", "sd-cv-name rollable", { role: "button", tabindex: "0" });
  name.append(h("span", "sd-cv-item", { text: item.name }));
  if (d.subtitle) name.append(h("span", "sd-cv-sub", { text: d.subtitle }));
  name.addEventListener("click", use);
  name.addEventListener("keydown", (ev) => { if (ev.key === "Enter") use(ev); });
  if (descMode === "both" || descMode === "hover") {
    name.dataset.tooltipHtml = `<section class="loading" data-uuid="${item.uuid}"><i class="fas fa-spinner fa-spin-pulse"></i></section>`;
    name.dataset.tooltipClass = "dnd5e2 dnd5e-tooltip item-tooltip document-tooltip";
    name.dataset.tooltipDirection = "LEFT";
    name.classList.add("item-tooltip");
  }
  main.append(img, name);

  const cell = (v, cls) => h("span", `sd-cv-val ${cls}`, { text: v || "—", "data-none": !v, "data-tooltip": v && v.length > 14 ? v : null });
  const tools = h("span", "sd-cv-tools");
  if (descMode === "panel") tools.append(useButton(item, "sd-cv-use"));
  else if (descMode !== "hover") {
    const ex = h("button", "sd-cv-btn", { type: "button", "data-tooltip": expanded ? "Hide description" : "Show description", "aria-expanded": String(expanded) });
    ex.append(icon(expanded ? "fa-solid fa-chevron-up" : "fa-solid fa-chevron-down"));
    ex.addEventListener("click", (ev) => {
      ev.preventDefault(); ev.stopPropagation();
      if (view.expanded.has(entry.key)) view.expanded.delete(entry.key); else view.expanded.add(entry.key);
      redraw();
    });
    tools.append(ex);
  }
  if (!isHidden || editMode) {
    const hb = h("button", `sd-cv-btn ${isHidden ? "sd-cv-unhide" : "sd-cv-hide"}`, {
      type: "button", "data-tooltip": isHidden ? "Show in this view again" : "Hide from this view (edit mode brings it back)"
    });
    hb.append(icon(isHidden ? "fa-solid fa-eye" : "fa-solid fa-eye-slash"));
    hb.addEventListener("click", (ev) => { ev.preventDefault(); ev.stopPropagation(); ctx.setHidden(item.id, !isHidden); });
    tools.append(hb);
  }
  let usesCell;
  if (d.uses) {
    usesCell = h("button", `sd-cv-val uses sd-cv-spend ${d.uses.left <= 0 ? "is-out" : ""}`, {
      type: "button", "data-tooltip": `${d.uses.tip}: click to spend one, right-click to get one back`
    });
    usesCell.textContent = d.uses.text;
    usesCell.addEventListener("click", (ev) => { ev.preventDefault(); ev.stopPropagation(); if (d.uses.left > 0) d.uses.change(1); });
    usesCell.addEventListener("contextmenu", (ev) => { ev.preventDefault(); ev.stopPropagation(); d.uses.change(-1); });
  } else usesCell = cell("", "uses");
  li.append(main, cell(d.hit, "hit"), cell(d.damage, "dmg"), cell(d.range, "rng"), usesCell, tools);

  if (expanded) {
    const desc = h("div", "sd-cv-desc");
    desc.append(h("p", "sd-cv-loading", { text: "Loading…" }));
    li.append(desc);
    item.getChatData?.({ secrets: item.isOwner }).then((data) => {
      const body = h("div", "sd-cv-desc-body");
      body.innerHTML = data?.description ?? "";
      const props = (data?.properties ?? []).map((p) => (typeof p === "string" ? p : p?.label)).filter(Boolean);
      desc.replaceChildren(body);
      if (props.length) {
        const ul = h("ul", "sd-cv-props");
        for (const p of props) ul.append(h("li", null, { text: p }));
        desc.append(ul);
      }
      if (!body.textContent.trim() && !props.length) desc.replaceChildren(h("p", "sd-empty", { text: "No description." }));
    }).catch(() => desc.replaceChildren(h("p", "sd-empty", { text: "Couldn't load the description." })));
  }
  return li;
}

/** Drag rows up and down within a group to set your own order. */
function bindReorder(list, ctx, all) {
  if (!ctx.setOrder) return;
  let marker = null;
  const clear = () => { marker?.remove(); marker = null; };
  const ok = (e) => [...(e.dataTransfer?.types ?? [])].includes(ROW_MIME);
  const target = (y) => {
    const rows = [...list.querySelectorAll(":scope > .sd-cv-row:not(.is-dragging)")];
    const i = rows.findIndex((r) => { const b = r.getBoundingClientRect(); return y < b.top + b.height / 2; });
    return i < 0 ? { before: null, rows } : { before: rows[i], rows };
  };
  list.addEventListener("dragover", (e) => {
    if (!ok(e)) return;
    e.preventDefault(); e.stopPropagation();
    e.dataTransfer.dropEffect = "move";
    const { before } = target(e.clientY);
    marker ??= h("li", "sd-cv-marker");
    if (before) { if (marker.nextSibling !== before) list.insertBefore(marker, before); }
    else if (list.lastElementChild !== marker) list.append(marker);
  });
  list.addEventListener("dragleave", (e) => { if (!list.contains(e.relatedTarget)) clear(); });
  list.addEventListener("drop", (e) => {
    if (!ok(e)) return;
    e.preventDefault(); e.stopPropagation();
    const [group, id] = e.dataTransfer.getData(ROW_MIME).split("|");
    const { before } = target(e.clientY);
    clear();
    if (group !== list.dataset.group) return;   // rows stay in their own cost group
    const ids = [...new Set(all.map((x) => x.item.id))].filter((x) => x !== id);
    const at = before ? ids.indexOf(before.dataset.itemId) : -1;
    if (at < 0) {
      // Dropped at the end of this group: place after the group's last row.
      const last = [...list.querySelectorAll(":scope > .sd-cv-row")].map((r) => r.dataset.itemId).filter((x) => x !== id).pop();
      const li = last ? ids.indexOf(last) : ids.length - 1;
      ids.splice(li + 1, 0, id);
    } else ids.splice(at, 0, id);
    ctx.setOrder(ids);
  });
}
