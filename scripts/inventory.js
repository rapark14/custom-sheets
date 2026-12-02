/**
 * Custom Sheets — containers that expand inline in the inventory (design: "Custom Sheets - Design.md").
 *
 * dnd5e shows containers as small tiles and opens a separate sheet for their contents. Here each container gets a row:
 * chevron, icon, name and "3 items · 12 / 30 lb". Expanded, its contents are listed underneath, indented (nested
 * containers expand the same way), each with Take out. Dropping an item on a container's row puts it inside.
 * Which containers are open is remembered per sheet window while it's open.
 */
const h = (tag, cls, attrs = {}) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "text") e.textContent = v;
    else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v === true ? "" : v);
  }
  return e;
};
const round = (n) => Math.round(n * 100) / 100;
const weightOf = (item) => {
  const w = item.system.weight;
  const per = Number(typeof w === "object" ? w?.value : w) || 0;
  return per * (Number(item.system.quantity) || 1);
};

function contentsOf(actor, container) {
  return actor.items.filter((i) => i.system.container === container.id).sort((a, b) => a.name.localeCompare(b.name));
}
function totalWeight(actor, container) {
  return contentsOf(actor, container).reduce((s, i) => s + weightOf(i) + (i.type === "container" ? totalWeight(actor, i) : 0), 0);
}

async function dropInto(event, actor, container) {
  event.preventDefault(); event.stopPropagation();
  const data = foundry.applications.ux.TextEditor.implementation.getDragEventData(event);
  if (data?.type !== "Item" || !data.uuid) return;
  const item = await fromUuid(data.uuid);
  if (!item || item.id === container.id) return;
  if (item.parent === actor) {
    if (item.system.container === container.id) return;
    if (item.type === "container" && isInside(actor, container, item)) return ui.notifications.warn(`${container.name} is inside ${item.name}.`);
    return item.update({ "system.container": container.id });
  }
  // From a compendium, the sidebar or another actor: add a copy straight into the container.
  const obj = item.toObject();
  delete obj._id;
  obj.system ??= {};
  obj.system.container = container.id;
  return actor.createEmbeddedDocuments("Item", [obj]);
}
function isInside(actor, maybeChild, parent) {
  let c = maybeChild;
  while (c?.system?.container) { if (c.system.container === parent.id) return true; c = actor.items.get(c.system.container); }
  return false;
}

function containerRow(actor, container, depth, open, editable, redraw) {
  const contents = contentsOf(actor, container);
  const cap = Number(container.system.capacity?.weight?.value) || 0;
  const used = round(totalWeight(actor, container));
  const isOpen = open.has(container.id);
  const li = h("li", `sd-ctn depth-${Math.min(depth, 4)} ${isOpen ? "open" : ""}`, { "data-item-id": container.id });
  const row = h("div", "sd-ctn-row");
  const chev = h("button", "sd-ctn-chev", { type: "button", "aria-expanded": String(isOpen), "aria-label": isOpen ? "Close" : "Open" });
  chev.append(h("i", `fa-solid fa-chevron-${isOpen ? "down" : "right"}`, { inert: true }));
  chev.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); isOpen ? open.delete(container.id) : open.add(container.id); redraw(); });
  const img = h("img", "sd-ctn-img", { src: container.img, alt: "" });
  const name = h("a", "sd-ctn-name", { text: container.name });
  name.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); container.sheet.render(true); });
  const summary = `${contents.length} item${contents.length === 1 ? "" : "s"} · ${used}${cap ? ` / ${cap}` : ""} lb`;
  const meta = h("span", `sd-ctn-meta ${cap && used > cap ? "over" : ""}`, { text: summary });
  row.append(chev, img, name, meta);
  if (editable) {
    row.addEventListener("dragover", (e) => { e.preventDefault(); row.classList.add("drop"); });
    row.addEventListener("dragleave", () => row.classList.remove("drop"));
    row.addEventListener("drop", (e) => { row.classList.remove("drop"); dropInto(e, actor, container); });
  }
  li.append(row);
  if (isOpen) {
    const list = h("ul", "sd-ctn-list");
    if (!contents.length) list.append(h("li", "sd-ctn-empty", { text: editable ? "Empty. Drag items onto this row to put them in." : "Empty." }));
    for (const item of contents) {
      if (item.type === "container") { list.append(containerRow(actor, item, depth + 1, open, editable, redraw)); continue; }
      const r = h("li", "sd-ctn-item", { "data-item-id": item.id, draggable: editable ? "true" : null });
      const qty = Number(item.system.quantity) || 1;
      const nm = h("a", "sd-ctn-name", { text: item.name });
      nm.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); item.sheet.render(true); });
      r.append(h("img", "sd-ctn-img", { src: item.img, alt: "" }), nm,
        h("span", "sd-ctn-qty", { text: qty > 1 ? `×${qty}` : "" }), h("span", "sd-ctn-wt", { text: weightOf(item) ? `${round(weightOf(item))} lb` : "" }));
      if (editable) {
        const out = h("button", "sd-ctn-out", { type: "button", "data-tooltip": "Take it out" });
        out.append(h("i", "fa-solid fa-arrow-up-from-bracket", { inert: true }));
        out.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); item.update({ "system.container": container.system.container ?? null }); });
        r.append(out);
        r.addEventListener("dragstart", (e) => { e.stopPropagation(); e.dataTransfer.setData("text/plain", JSON.stringify(item.toDragData())); });
      }
      list.append(r);
    }
    li.append(list);
  }
  return li;
}

/**
 * Put the container rows into the inventory block (after every render). `state.open` is a Set of open container ids.
 * Returns nothing; leaves the inventory alone if the character has no containers.
 */
export function enhanceInventory(actor, inventory, state, editable) {
  if (!inventory || !actor) return;
  inventory.querySelector(":scope .sd-ctns")?.remove();
  const tops = actor.items.filter((i) => i.type === "container" && !i.system.container).sort((a, b) => a.name.localeCompare(b.name));
  inventory.classList.toggle("sd-has-ctns", !!tops.length);
  if (!tops.length) return;
  state.open ??= new Set();
  const box = h("section", "sd-ctns");
  const draw = () => {
    const ul = h("ul", "sd-ctn-root");
    for (const c of tops) ul.append(containerRow(actor, c, 0, state.open, editable, draw));
    box.replaceChildren(h("h4", "sd-ctns-title", { text: "Containers" }), ul);
  };
  draw();
  // Where dnd5e's container tiles sit (the first list), or at the top of the inventory.
  const tiles = inventory.querySelector("li.container")?.closest("ul, ol");
  const anchor = tiles?.closest(".items-section") ?? tiles ?? null;
  if (anchor) anchor.after(box); else (inventory.querySelector(".sd-wrap, .tab-body") ?? inventory).prepend(box);
}
