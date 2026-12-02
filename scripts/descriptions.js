import { canUse, useButton } from "./details-panel.js";
/**
 * Custom Sheets — how item descriptions show: "hover" (tooltip card), "dropdown" (opens under the row) or "both".
 *
 * Every list on the sheet gets the same drop-down arrow: Favorites, Inventory, Features, Spells, Effects (and the
 * Combat view, which draws its own). The arrow opens the description, the item's properties, and buttons for each
 * of its activities, right under the row. dnd5e's own expand icon is hidden so there is only one way to do it.
 */
export const DESC_MODES = { panel: "Side panel: click a name to read it, buttons roll", both: "Hover and drop-down", hover: "Hover card only", dropdown: "Drop-down only" };
export const DEFAULT_DESC_MODE = "panel";

const TIP = "data-tooltip-html";
const PARKED = "data-sd-tooltip-html";

const ROWS = [
  ".favorites > ul > li[data-item-id]",
  ".item-list > li.item[data-item-id]",
  ".item-list > li.item[data-effect-id]"
].join(", ");

export function applyDescriptionMode(root, mode, view, pieces = []) {
  if (!root) return;
  const sheet = root.closest(".application");
  // Blocks on pages that aren't showing are detached, so search them as well as the visible sheet.
  const scopes = [root, ...pieces.filter((p) => p && !root.contains(p))];
  const all = (sel) => scopes.flatMap((s) => [...s.querySelectorAll(sel)]);
  sheet?.classList.toggle("sd-desc-hover", mode === "hover");
  sheet?.classList.toggle("sd-desc-dropdown", mode === "dropdown");
  sheet?.classList.toggle("sd-desc-panel", mode === "panel");

  // Hover cards: park dnd5e's tooltip markup with the drop-down only or the side panel, restore it otherwise.
  if (mode === "dropdown" || mode === "panel") {
    for (const el of all(`.item-tooltip[${TIP}]`)) {
      if (el.closest(".sd-cv")) continue;
      el.setAttribute(PARKED, el.getAttribute(TIP));
      el.removeAttribute(TIP);
    }
  } else {
    for (const el of all(`[${PARKED}]`)) {
      el.setAttribute(TIP, el.getAttribute(PARKED));
      el.removeAttribute(PARKED);
    }
  }

  // Drop-down arrows on every list row.
  view.open ??= new Set();
  const app = foundry.applications.instances.get(sheet?.id);
  const actor = app?.document;
  for (const li of all(ROWS)) {
    if (li.closest(".sd-cv")) continue;
    if (li.parentElement?.closest("li.item")) continue;   // activity lists nested inside an item row
    for (const b of li.querySelectorAll(".sd-row-expand")) if (b.closest("li") === li) b.remove();
    li.querySelector(":scope > .sd-row-desc")?.remove();
    if (li.nextElementSibling?.classList.contains("sd-row-desc")) li.nextElementSibling.remove();
    for (const b of li.querySelectorAll(".sd-use-btn")) if (b.closest("li") === li) b.remove();
    if (mode === "hover") continue;
    if (mode === "panel") {
      // The side panel: the name opens the details (sheets.js), and a labelled button rolls.
      li.classList.add("sd-panel-row");
      const doc = rowDocument(li, actor);
      if (doc?.documentName === "Item" && canUse(doc) && !li.matches(".favorites > ul > li")) {
        const btn = useButton(doc);
        const controls = li.querySelector(":scope > .item-row > .item-controls, :scope > .item-row > [data-column-id=controls]");
        if (controls) controls.prepend(btn);
        else (li.querySelector(":scope > .item-row") ?? li).append(btn);
      }
      continue;
    }

    const key = rowKey(li);
    if (!key) continue;
    const open = view.open.has(key);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sd-row-expand";
    btn.dataset.tooltip = open ? "Hide description" : "Show description";
    btn.setAttribute("aria-expanded", String(open));
    btn.innerHTML = `<i class="fa-solid fa-chevron-${open ? "up" : "down"}" inert></i>`;
    btn.addEventListener("click", (ev) => {
      ev.preventDefault(); ev.stopPropagation();
      if (view.open.has(key)) view.open.delete(key); else view.open.add(key);
      applyDescriptionMode(root, mode, view, pieces);
    });
    btn.addEventListener("dblclick", (ev) => ev.stopPropagation());

    const isFav = li.matches(".favorites > ul > li");
    // Put the arrow with the row's controls so it lines up with dnd5e's buttons.
    const controls = li.querySelector(":scope > .item-row > .item-controls, :scope > .item-row > .effect-controls, :scope > .item-row > [data-column-id=controls]");
    if (controls) controls.append(btn);
    else if (li.querySelector(":scope > .item-row")) li.querySelector(":scope > .item-row").append(btn);
    else li.append(btn);

    if (open) {
      const box = document.createElement(isFav ? "li" : "div");
      box.className = "sd-row-desc";
      box.textContent = "Loading…";
      if (isFav) li.after(box);
      else (li.querySelector(":scope > .item-row") ?? li).after(box);
      fillDescription(box, li, actor);
    }
  }
}

function rowKey(li) {
  if (li.dataset.effectId) return `effect:${li.dataset.parentId ?? ""}.${li.dataset.effectId}`;
  if (li.dataset.activityId) return `activity:${li.dataset.itemId ?? li.closest("[data-item-id]")?.dataset.itemId}.${li.dataset.activityId}`;
  if (li.dataset.uuid) return li.dataset.uuid;
  if (li.dataset.itemId) return `item:${li.dataset.itemId}`;
  return null;
}

/** Find the document a row stands for. */
export function rowDocument(li, actor) {
  if (li.dataset.effectId) {
    const id = li.dataset.effectId;
    const parent = li.dataset.parentId ? actor?.items?.get(li.dataset.parentId) : null;
    return parent?.effects?.get(id) ?? actor?.effects?.get(id)
      ?? [...(actor?.items ?? [])].map((i) => i.effects?.get(id)).find(Boolean) ?? null;
  }
  if (li.dataset.uuid) {
    try { const d = fromUuidSync(li.dataset.uuid); if (d) return d; } catch { /* fall through */ }
  }
  const itemId = li.dataset.itemId ?? li.closest("[data-item-id]")?.dataset.itemId;
  const item = actor?.items?.get(itemId) ?? null;
  if (li.dataset.activityId) return item?.system?.activities?.get?.(li.dataset.activityId) ?? item;
  return item;
}

const enrich = (html, doc) => {
  const TE = foundry.applications?.ux?.TextEditor?.implementation ?? globalThis.TextEditor;
  return TE?.enrichHTML ? TE.enrichHTML(html ?? "", { relativeTo: doc, secrets: doc?.isOwner }) : Promise.resolve(html ?? "");
};

async function fillDescription(box, li, actor) {
  const doc = rowDocument(li, actor);
  if (!doc) { box.textContent = "No description."; return; }
  try {
    let html = "", props = [], activities = [];
    if (doc.documentName === "Item") {
      const data = await doc.getChatData({ secrets: doc.isOwner });
      html = data?.description ?? "";
      props = (data?.properties ?? []).map((p) => (typeof p === "string" ? p : p?.label)).filter(Boolean);
      activities = [...(doc.system?.activities ?? [])].filter((a) => a.activation?.type || a.type);
    } else if (doc.documentName === "ActiveEffect") {
      html = await enrich(doc.description, doc);
      const d = doc.duration;
      if (d?.label) props.push(d.label);
      else if (d?.remaining) props.push(`${d.remaining} left`);
      if (doc.disabled) props.push("Disabled");
    } else {
      // An activity row: its own description, else its item's.
      html = await enrich(doc.description?.chatFlavor || doc.item?.system?.description?.value || "", doc.item ?? doc);
      if (doc.labels?.activation) props.push(doc.labels.activation);
    }

    box.replaceChildren();
    const body = document.createElement("div");
    body.className = "sd-row-desc-body";
    body.innerHTML = html;
    box.append(body);
    if (props.length) {
      const ul = document.createElement("ul");
      ul.className = "sd-row-props";
      for (const p of props) { const x = document.createElement("li"); x.textContent = p; ul.append(x); }
      box.append(ul);
    }
    // Several activities: one button each, so the drop-down also replaces dnd5e's activity list.
    if (activities.length > 1) {
      const row = document.createElement("div");
      row.className = "sd-row-acts";
      for (const a of activities) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "sd-row-act";
        b.innerHTML = `<i class="fa-solid fa-dice-d20" inert></i> `;
        b.append(document.createTextNode(a.name || "Use"));
        if (a.labels?.activation) b.dataset.tooltip = a.labels.activation;
        b.addEventListener("click", (ev) => { ev.preventDefault(); ev.stopPropagation(); a.use?.({ event: ev }); });
        row.append(b);
      }
      box.append(row);
    }
    if (!body.textContent.trim() && !props.length && activities.length <= 1) {
      box.replaceChildren(Object.assign(document.createElement("p"), { className: "sd-empty", textContent: "No description." }));
    }
  } catch (e) {
    console.warn("custom-sheets | couldn't load a description", e);
    box.textContent = "Couldn't load the description.";
  }
}
