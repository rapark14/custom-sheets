/**
 * Custom Sheets — preparing spells on the sheet (design: "Custom Sheets - Design.md": "Both").
 *
 *   - A bar on the Spells block: each class that prepares daily with "Prepared 6 of 9", and a Prepare spells button that
 *     opens the Character Builder's window (filters, counter, read panel).
 *   - A checkbox at the start of each spell row of those classes. Ticking prepares the spell, unticking unprepares it;
 *     once a class is at its limit the empty boxes are disabled. Always-prepared spells (domain, oath, circle...) show
 *     a pin instead and don't count.
 *   - The limit also holds for dnd5e's own prepare toggle: a player can't go over it (the GM is warned but may).
 *
 * Which classes prepare daily comes from the Character Builder when it's active; otherwise any class with a limit.
 */
const MOD = "custom-sheets";
let builderPrep = null;   // the Character Builder's API (or, before 0.5.1, its scripts/prepare.mjs), when it's active

export async function loadBuilderPrep() {
  const builder = game.modules.get("character-builder");
  if (!builder?.active) return;
  if (builder.api?.dailyCasters) { builderPrep = builder.api; return; }
  try { builderPrep = await import(new URL(foundry.utils.getRoute("modules/character-builder/scripts/prepare.mjs"), location.origin).href); } catch (e) { console.warn(`${MOD} | builder's preparation helpers not loaded`, e); }
}

const h = (tag, cls, attrs = {}) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "text") e.textContent = v;
    else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v === true ? "" : v);
  }
  return e;
};

/** Classes on this actor that prepare daily: [{ id, name, value, max }]. */
export function dailyClasses(actor) {
  const sc = actor?.spellcastingClasses ?? {};
  let ids;
  if (builderPrep?.dailyCasters) {
    try { ids = builderPrep.dailyCasters(actor).map((c) => c.identifier); } catch { ids = null; }
  }
  ids ??= Object.entries(sc).filter(([, c]) => Number(c.system.spellcasting?.preparation?.max) > 0).map(([id]) => id);
  return ids.filter((id) => sc[id]).map((id) => {
    const p = sc[id].system.spellcasting?.preparation ?? {};
    return { id, name: sc[id].name, value: Number(p.value) || 0, max: Number(p.max) || 0 };
  });
}

/** The preparing class a spell belongs to: its sourceClass, or (like dnd5e) the only one when it has none. */
function classOf(item, classes, byId = Object.fromEntries(classes.map((c) => [c.id, c]))) {
  const id = item.system.sourceClass;
  if (id) return byId[id] ?? null;
  return classes.length === 1 ? classes[0] : null;
}

/** Bar and checkboxes on the Spells block (after every render). */
export function enhanceSpells(actor, spells, editable) {
  if (!spells || actor?.type !== "character") return;
  spells.querySelector(":scope .sd-prep-bar")?.remove();
  for (const c of spells.querySelectorAll(".sd-prep-box")) c.remove();
  const classes = dailyClasses(actor);
  if (!classes.length) return;
  const byId = Object.fromEntries(classes.map((c) => [c.id, c]));

  const bar = h("div", "sd-prep-bar");
  for (const c of classes) {
    const chip = h("span", `sd-prep-count ${c.max && c.value > c.max ? "over" : c.max && c.value >= c.max ? "full" : ""}`,
      { "data-tooltip": `${c.name}: prepared ${c.value} of ${c.max}. Always-prepared spells don't count.` });
    chip.append(h("strong", null, { text: c.name }), h("span", null, { text: ` Prepared ${c.value} of ${c.max}` }));
    bar.append(chip);
  }
  const api = game.modules.get("character-builder")?.api;
  if (api?.prepare && actor.isOwner) {
    const b = h("button", "sd-prep-open", { type: "button", "data-tooltip": "Choose today's spells in the Character Builder's Prepare window (filters, counter, full spell text)" });
    b.innerHTML = `<i class="fa-solid fa-book-open" inert></i> Prepare spells`;
    b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); api.prepare(actor); });
    bar.append(b);
  }
  (spells.querySelector(".sd-wrap, .tab-body") ?? spells).prepend(bar);

  for (const row of spells.querySelectorAll("li.item[data-item-id]")) {
    const item = actor.items.get(row.dataset.itemId);
    if (item?.type !== "spell" || !(item.system.level > 0)) continue;
    const cls = classOf(item, classes, byId);
    if (!cls) continue;
    const anchor = row.querySelector(".item-name") ?? row;
    let box;
    if (item.system.prepared === 2) {
      box = h("span", "sd-prep-box always", { "data-tooltip": "Always prepared (doesn't count against the limit)" });
      box.append(h("i", "fa-solid fa-thumbtack", { inert: true }));
    } else {
      const on = item.system.prepared === 1;
      const full = cls.max > 0 && cls.value >= cls.max;
      box = h("input", "sd-prep-box", { type: "checkbox", "aria-label": `Prepare ${item.name}`, disabled: !editable || (!on && full && !game.user.isGM),
        "data-tooltip": on ? "Prepared. Untick to unprepare." : full ? `${cls.name} has prepared ${cls.max} of ${cls.max}.` : "Tick to prepare" });
      box.checked = on;
      box.addEventListener("click", (e) => e.stopPropagation());
      box.addEventListener("change", (e) => { e.stopPropagation(); item.update({ "system.prepared": box.checked ? 1 : 0 }); });
    }
    anchor.prepend(box);
  }
}

/** Keep players at their class's limit, whichever control they use. */
export function registerSpellGuard() {
  Hooks.on("preUpdateItem", (item, changes, options, userId) => {
    if (userId !== game.user.id || item.type !== "spell") return;
    const next = foundry.utils.getProperty(changes, "system.prepared");
    if (next !== 1 || item.system.prepared === 1 || !(item.system.level > 0)) return;
    const actor = item.actor;
    const cls = classOf(item, dailyClasses(actor));
    if (!cls?.max || cls.value < cls.max) return;
    if (game.user.isGM) { ui.notifications.warn(`${actor.name}'s ${cls.name} spells are over the limit (${cls.value + 1} of ${cls.max}).`); return; }
    ui.notifications.warn(`${cls.name}: already ${cls.max} of ${cls.max} spells prepared. Unprepare one first.`);
    return false;
  });
}
