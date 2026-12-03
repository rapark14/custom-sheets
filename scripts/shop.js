/**
 * Custom Sheets — "Add items": a D&D Beyond-style panel to request items (design: "Custom Sheets - Design.md").
 *
 * Players search every item in the active books (magic included, with a rarity filter), build a shopping list with
 * quantities and send it as one purchase request. The GM's card can approve at the listed price, approve at a changed
 * price, give it free, or decline with a note. Approval adds the items, takes the coins and logs the purchase in
 * Campaign Ledger's transactions (Undo there) when the Ledger is active.
 */
const MOD = "custom-sheets";
const { ApplicationV2 } = foundry.applications.api;
const esc = (s) => foundry.utils.escapeHTML(String(s ?? ""));
const PHYSICAL = ["weapon", "equipment", "consumable", "tool", "loot", "container"];
const TYPE_LABEL = { weapon: "Weapons", armor: "Armor and shields", equipment: "Gear and wondrous items", consumable: "Consumables", tool: "Tools", container: "Containers", loot: "Treasure and goods" };
const RARITY = { "": "Mundane", common: "Common", uncommon: "Uncommon", rare: "Rare", veryRare: "Very rare", legendary: "Legendary", artifact: "Artifact" };
const ARMOR = ["light", "medium", "heavy", "shield", "natural"];

/* ---------- coins (same rules as the Ledger: spend largest first, change back as gp/sp/cp) ---------- */

const ORDER = ["pp", "gp", "ep", "sp", "cp"];
function coinValues() {
  const out = { pp: 1000, gp: 100, ep: 50, sp: 10, cp: 1 };
  for (const k of ORDER) { const c = Number(CONFIG.DND5E?.currencies?.[k]?.conversion); if (c > 0) out[k] = Math.round(100 / c); }
  return out;
}
const clean = (w) => Object.fromEntries(ORDER.map((k) => [k, Math.max(0, Math.floor(Number(w?.[k]) || 0))]));
const walletCp = (w, v) => ORDER.reduce((s, k) => s + clean(w)[k] * v[k], 0);
function addCoins(w, cp, v) { const o = clean(w); let left = Math.max(0, Math.round(cp)); for (const k of ["gp", "sp", "cp"]) { const n = Math.floor(left / v[k]); o[k] += n; left -= n * v[k]; } return o; }
function payCoins(w, cost, v) {
  const o = clean(w); let left = Math.max(0, Math.round(cost));
  if (walletCp(o, v) < left) return null;
  for (const k of ORDER) { const n = Math.min(o[k], Math.floor(left / v[k])); o[k] -= n; left -= n * v[k]; }
  if (left > 0) {
    const k = [...ORDER].reverse().find((c) => o[c] > 0 && v[c] > left);
    if (!k) return null;
    o[k] -= 1;
    return addCoins(o, v[k] - left, v);
  }
  return o;
}
export function formatCp(cp) {
  let left = Math.max(0, Math.round(Number(cp) || 0));
  if (!left) return "0 gp";
  const v = coinValues(), parts = [];
  for (const k of ["gp", "sp", "cp"]) { const n = Math.floor(left / v[k]); if (n) parts.push(`${n.toLocaleString()} ${k}`); left -= n * v[k]; }
  return parts.join(" ");
}
const priceCp = (price) => {
  const v = coinValues();
  return Math.round((Number(price?.value) || 0) * (v[price?.denomination] ?? 100));
};

/* ---------- the catalog: physical items in the active books ---------- */

let catalogCache = null;
async function catalog() {
  if (catalogCache) return catalogCache;
  let disabled = new Set();
  try { disabled = new Set(game.settings.get("character-builder", "disabledPacks") ?? []); } catch { /* no builder */ }
  const packs = game.packs.filter((p) => p.documentName === "Item" && (p.visible || game.user.isGM) && !disabled.has(p.collection)
    && !p.collection.startsWith("world.owned-") && !p.collection.includes("porter-pilot"))
    .sort((a, b) => (a.collection.startsWith("dnd5e.") ? 1 : 0) - (b.collection.startsWith("dnd5e.") ? 1 : 0));
  const seen = new Map();
  // All packs' indexes at once, then read in that order (a book's copy still wins over the SRD's).
  const indexes = await Promise.all(packs.map((p) => p.getIndex({ fields: ["type", "img", "system.type.value", "system.rarity", "system.price", "system.weight"] })));
  for (const [n, p] of packs.entries()) {
    const idx = indexes[n];
    for (const e of idx) {
      if (!PHYSICAL.includes(e.type)) continue;
      const key = e.name.toLowerCase();
      if (seen.has(key)) continue;
      const sub = e.system?.type?.value ?? "";
      const group = e.type === "equipment" && ARMOR.includes(sub) ? "armor" : e.type;
      seen.set(key, { uuid: e.uuid ?? `Compendium.${p.collection}.Item.${e._id}`, name: e.name, img: e.img, group, rarity: e.system?.rarity ?? "",
        cp: priceCp(e.system?.price), book: p.metadata.label.replace(/: Items$/, "") });
    }
  }
  catalogCache = [...seen.values()].sort((a, b) => a.name.localeCompare(b.name));
  return catalogCache;
}

/* ---------- the panel ---------- */

export class AddItemsWindow extends ApplicationV2 {
  static DEFAULT_OPTIONS = { classes: ["custom-sheets-shop"], window: { title: "Add items", icon: "fa-solid fa-cart-plus", resizable: true }, position: { width: 860, height: 640 } };

  static open(actor) { return new AddItemsWindow({ actor, id: `custom-sheets-shop-${actor.id}` }).render({ force: true }); }

  constructor(options) { super(options); this.actor = options.actor; this.f = { q: "", group: "", rarity: "any", max: "", book: "" }; this.list = []; this.note = ""; }
  get title() { return `Add items: ${this.actor.name}`; }

  async _renderHTML() {
    const all = await catalog();
    const f = this.f, q = f.q.trim().toLowerCase(), max = Number(f.max) > 0 ? Number(f.max) * coinValues().gp : null;
    const hits = all.filter((e) => (!q || e.name.toLowerCase().includes(q)) && (!f.group || e.group === f.group)
      && (f.rarity === "any" || (e.rarity || "") === f.rarity) && (max === null || e.cp <= max) && (!f.book || e.book === f.book));
    const books = [...new Set(all.map((e) => e.book))].sort();
    const sel = (key, opts, cur) => `<select data-f="${key}">${opts.map(([v, l]) => `<option value="${esc(v)}" ${String(v) === String(cur) ? "selected" : ""}>${esc(l)}</option>`).join("")}</select>`;
    const rows = hits.slice(0, 150).map((e) => `<li class="shop-row" data-uuid="${esc(e.uuid)}">
        <img src="${esc(e.img)}" alt=""><div class="shop-name"><a data-act="read">${esc(e.name)}</a><span>${esc(TYPE_LABEL[e.group] ?? e.group)}${e.rarity ? ` · ${esc(RARITY[e.rarity] ?? e.rarity)}` : ""} · ${esc(e.book)}</span></div>
        <span class="shop-price">${e.cp ? formatCp(e.cp) : "—"}</span><button type="button" data-act="add"><i class="fa-solid fa-plus"></i> Add</button></li>`).join("");
    const v = coinValues();
    const total = this.list.reduce((s, l) => s + l.cp * l.qty, 0);
    const have = walletCp(this.actor.system.currency, v);
    const cart = this.list.map((l, i) => `<li class="cart-row"><img src="${esc(l.img)}" alt=""><span class="cart-name">${esc(l.name)}</span>
        <button type="button" data-act="minus" data-i="${i}">−</button><span class="cart-qty">${l.qty}</span><button type="button" data-act="plus" data-i="${i}">+</button>
        <span class="cart-cost">${formatCp(l.cp * l.qty)}</span><button type="button" data-act="remove" data-i="${i}" data-tooltip="Remove"><i class="fa-solid fa-xmark"></i></button></li>`).join("");
    return `<div class="shop">
      <section class="shop-find">
        <div class="shop-filters">
          <input type="search" data-f="q" placeholder="Search items" value="${esc(f.q)}">
          ${sel("group", [["", "All types"], ...Object.entries(TYPE_LABEL)], f.group)}
          ${sel("rarity", [["any", "Any rarity"], ...Object.entries(RARITY)], f.rarity)}
          <input type="number" data-f="max" min="0" placeholder="Max gp" value="${esc(f.max)}">
          ${sel("book", [["", "All books"], ...books.map((b) => [b, b])], f.book)}
        </div>
        <p class="shop-count">${hits.length} item${hits.length === 1 ? "" : "s"}${hits.length > 150 ? " (showing the first 150; search to narrow)" : ""}</p>
        <ul class="shop-list">${rows || `<li class="shop-none">Nothing matches.</li>`}</ul>
      </section>
      <aside class="shop-cart">
        <h3>Shopping list</h3>
        <ul class="cart-list">${cart || `<li class="shop-none">Add items from the list.</li>`}</ul>
        <div class="cart-total"><span>Total</span><strong>${formatCp(total)}</strong></div>
        <div class="cart-have ${total > have ? "short" : ""}">${esc(this.actor.name)} has ${formatCp(have)}${total > have ? ": not enough (the GM can still change the price)" : ""}</div>
        <textarea data-f="note" rows="2" placeholder="Note for the GM (optional)">${esc(this.note)}</textarea>
        <button type="button" class="cart-send" data-act="send" ${this.list.length ? "" : "disabled"}>${game.user.isGM ? `<i class="fa-solid fa-plus"></i> Add to ${esc(this.actor.name)}` : `<i class="fa-solid fa-paper-plane"></i> Send request to the GM`}</button>
        <p class="cart-hint">${game.user.isGM ? "As GM you add the items directly; no coins change hands." : "Your GM approves the purchase (or changes the price, or says no). The coins come off when it's approved."}</p>
      </aside></div>`;
  }

  _replaceHTML(html, content) {
    const focus = document.activeElement?.dataset?.f, caret = document.activeElement?.selectionStart;
    content.innerHTML = html;
    if (focus) { const el = content.querySelector(`[data-f="${focus}"]`); el?.focus(); try { el?.setSelectionRange(caret, caret); } catch { /* not text */ } }
    if (this._bound) return;
    this._bound = true;
    let timer;
    content.addEventListener("input", (e) => {
      const k = e.target.dataset.f;
      if (!k) return;
      if (k === "note") { this.note = e.target.value; return; }
      this.f[k] = e.target.value;
      clearTimeout(timer); timer = setTimeout(() => this.render(), k === "q" ? 200 : 0);
    });
    content.addEventListener("click", async (e) => {
      const b = e.target.closest("[data-act]");
      if (!b) return;
      const act = b.dataset.act, i = Number(b.dataset.i);
      if (act === "read") { const doc = await fromUuid(b.closest("[data-uuid]").dataset.uuid); return doc?.sheet?.render(true); }
      if (act === "add") {
        const e2 = (await catalog()).find((x) => x.uuid === b.closest("[data-uuid]").dataset.uuid);
        const have = this.list.find((l) => l.uuid === e2.uuid);
        if (have) have.qty++; else this.list.push({ ...e2, qty: 1 });
      }
      if (act === "plus") this.list[i].qty++;
      if (act === "minus") { this.list[i].qty--; if (this.list[i].qty <= 0) this.list.splice(i, 1); }
      if (act === "remove") this.list.splice(i, 1);
      if (act === "send") return this.#send();
      this.render();
    });
  }

  async #send() {
    if (!this.list.length) return;
    // The GM adds straight to the sheet (NPC loot, rewards); no request, no coins.
    if (game.user.isGM) {
      await giveItems(this.actor, this.list.map((l) => ({ uuid: l.uuid, name: l.name, qty: l.qty })));
      ui.notifications.info(`Added to ${this.actor.name}.`);
      this.list = []; this.note = "";
      return this.render();
    }
    if (!game.users.activeGM) return ui.notifications.warn("A GM has to be connected to approve purchases.");
    const lines = this.list.map((l) => ({ uuid: l.uuid, name: l.name, img: l.img, qty: l.qty, unitCp: l.cp }));
    const totalCp = lines.reduce((s, l) => s + l.unitCp * l.qty, 0);
    const gms = game.users.filter((u) => u.isGM).map((u) => u.id);
    await ChatMessage.create({
      speaker: ChatMessage.getSpeaker({ actor: this.actor }), whisper: [...new Set([...gms, game.user.id])],
      flags: { [MOD]: { request: { actorUuid: this.actor.uuid, userId: game.user.id, lines, totalCp, note: this.note.trim(), status: "pending" } } },
      content: requestHTML(this.actor.name, lines, totalCp, this.note.trim())
    });
    ui.notifications.info("Request sent to the GM.");
    this.list = []; this.note = "";
    this.render();
  }
}

function requestHTML(name, lines, totalCp, note, result = "") {
  return `<div class="cs-request"><h3><i class="fa-solid fa-cart-shopping"></i> Purchase request</h3>
    <p><strong>${esc(name)}</strong> wants to buy:</p>
    <ul>${lines.map((l) => `<li>${l.qty} × ${esc(l.name)} <span>${formatCp(l.unitCp * l.qty)}</span></li>`).join("")}</ul>
    <p class="cs-total">Total <strong>${formatCp(totalCp)}</strong></p>${note ? `<p class="cs-note">“${esc(note)}”</p>` : ""}${result}</div>`;
}

/* ---------- the GM's card ---------- */

async function giveItems(actor, lines) {
  const ids = [];
  // Every line's item at once; stacking onto the sheet stays line by line, as before.
  const srcs = await Promise.all(lines.map((l) => fromUuid(l.uuid).catch(() => null)));
  for (const [n, l] of lines.entries()) {
    const src = srcs[n];
    if (!src) { ids.push(null); continue; }
    // A container id from the compendium points at nothing on this actor: only a real bag on the sheet stops stacking.
    const stack = actor.items.find((i) => i.name === src.name && i.type === src.type && !actor.items.has(i.system.container) && i.getFlag(MOD, "source") === l.uuid);
    if (stack) { await stack.update({ "system.quantity": (Number(stack.system.quantity) || 1) + l.qty }); ids.push(stack.id); continue; }
    const data = src.toObject();
    delete data._id;
    data.system.quantity = l.qty;
    data.system.container = null; // the compendium's bag isn't on this sheet
    foundry.utils.setProperty(data, `flags.${MOD}.source`, l.uuid);
    foundry.utils.setProperty(data, "_stats.compendiumSource", l.uuid);
    const [made] = await actor.createEmbeddedDocuments("Item", [data]);
    ids.push(made?.id ?? null);
  }
  return ids;
}

async function resolve(message, kind, { priceCp = null, note = "" } = {}) {
  const r = message.getFlag(MOD, "request");
  if (!r || r.status !== "pending" || !game.user.isGM) return;
  const actor = await fromUuid(r.actorUuid);
  if (!actor) return ui.notifications.warn("That character no longer exists.");
  let result;
  if (kind === "decline") {
    result = `<p class="cs-result no"><i class="fa-solid fa-xmark"></i> Declined by the GM${note ? `: ${esc(note)}` : "."}</p>`;
  } else {
    const cost = kind === "free" ? 0 : Math.max(0, Math.round(priceCp ?? r.totalCp));
    const v = coinValues();
    const before = clean(actor.system.currency);
    const after = cost ? payCoins(before, cost, v) : before;
    if (!after) return ui.notifications.warn(`${actor.name} can't afford ${formatCp(cost)} (has ${formatCp(walletCp(before, v))}). Change the price or give it free.`);
    const ids = await giveItems(actor, r.lines);
    if (cost) await actor.update(Object.fromEntries(ORDER.map((k) => [`system.currency.${k}`, after[k]])));
    // The Ledger's transaction log, so the purchase can be undone there.
    const ledger = game.modules.get("campaign-ledger");
    if (cost && ledger?.active && ledger.api?.market?.log) {
      const factor = r.totalCp ? cost / r.totalCp : 0;
      await ledger.api.market.log({ date: ledger.api.today?.()?.text ?? "", vendorId: "", vendorName: "Sheet request", actorId: actor.id, actorName: actor.name, mode: "buy",
        lines: r.lines.map((l, i) => ({ uuid: l.uuid, name: l.name, qty: l.qty, unitCp: Math.round(l.unitCp * factor), itemId: ids[i] })).filter((l) => l.itemId),
        totalCp: cost, walletBefore: before, walletAfter: clean(after) });
    }
    const how = kind === "free" ? "Given free by the GM" : cost !== r.totalCp ? `Approved at ${formatCp(cost)} (changed from ${formatCp(r.totalCp)})` : `Approved at ${formatCp(cost)}`;
    result = `<p class="cs-result yes"><i class="fa-solid fa-check"></i> ${how}. The items are in ${esc(actor.name)}'s inventory.</p>`;
  }
  await message.update({ content: requestHTML(actor.name, r.lines, r.totalCp, r.note, result), [`flags.${MOD}.request.status`]: kind === "decline" ? "declined" : "approved" });
}

export function registerShop() {
  Hooks.on("renderChatMessageHTML", (message, html) => {
    const r = message.getFlag(MOD, "request");
    if (!r || r.status !== "pending" || !game.user.isGM || html.querySelector(".cs-gm")) return;
    const box = document.createElement("div");
    box.className = "cs-gm";
    box.innerHTML = `<label>Price <input type="number" min="0" step="0.01" class="cs-price" value="${(r.totalCp / coinValues().gp).toFixed(2).replace(/\.00$/, "")}"> gp</label>
      <div class="cs-btns"><button type="button" data-k="approve"><i class="fa-solid fa-check"></i> Approve</button><button type="button" data-k="free">Free</button></div>
      <input type="text" class="cs-why" placeholder="Note if declining (optional)"><button type="button" data-k="decline" class="cs-decline"><i class="fa-solid fa-xmark"></i> Decline</button>`;
    box.addEventListener("click", (e) => {
      const b = e.target.closest("[data-k]");
      if (!b) return;
      const gp = Number(box.querySelector(".cs-price").value);
      const cp = Number.isFinite(gp) ? Math.round(gp * coinValues().gp) : r.totalCp;
      box.querySelectorAll("button").forEach((x) => (x.disabled = true));
      resolve(message, b.dataset.k, { priceCp: cp, note: box.querySelector(".cs-why").value.trim() })
        .finally(() => box.querySelectorAll("button").forEach((x) => (x.disabled = false)));
    });
    (html.querySelector(".cs-request") ?? html).append(box);
  });
}
