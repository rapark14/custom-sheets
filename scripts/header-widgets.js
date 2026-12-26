/**
 * Custom Sheets — header items the module draws itself (dnd5e has no compact version of them).
 * Each returns the body of a stat cell; the layout engine adds the label and the arrange handles.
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
const signed = (n) => (Number(n) >= 0 ? `+${Number(n)}` : `${Number(n)}`);
const num = (n) => (Number.isFinite(Number(n)) ? Number(n) : null);
const ORDINAL = ["", "1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th"];

/** A big number, optionally a button (rolls) with a small note beside it. */
function value(text, { note, onClick, tooltip } = {}) {
  const wrap = h("div", "sd-wv");
  const big = h(onClick ? "button" : "span", `sd-wv-num ${onClick ? "rollable" : ""}`, { type: onClick ? "button" : null, "data-tooltip": tooltip });
  big.textContent = text;
  if (onClick) big.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); onClick(e); });
  wrap.append(big);
  if (note) wrap.append(h("span", "sd-wv-note", { text: note }));
  return wrap;
}

/** A row of clickable pips bound to a number on the actor (click the n-th pip to set n; click the last lit one to lower). */
function pips(actor, path, count, current, { cls = "", label = (n) => String(n), editable } = {}) {
  const row = h("div", `sd-wpips ${cls}`);
  for (let n = 1; n <= count; n++) {
    const on = n <= current;
    const b = h("button", `sd-wpip ${on ? "on" : ""}`, { type: "button", "aria-pressed": String(on), "data-tooltip": label(n), "aria-label": label(n), disabled: !editable });
    b.addEventListener("click", (e) => {
      e.preventDefault(); e.stopPropagation();
      const next = n === current ? n - 1 : n;
      actor.update({ [path]: next });
    });
    row.append(b);
  }
  return row;
}

/**
 * Apply damage or healing typed into the Heal / damage box.
 * Damage drains temporary hit points first, then hit points (never below 0).
 * Healing only restores hit points, up to the maximum (including any temporary maximum).
 */
export async function adjustHitPoints(actor, amount, kind) {
  const hp = actor?.system?.attributes?.hp;
  const n = Math.floor(Math.abs(Number(amount)));
  if (!hp || !Number.isFinite(n) || n <= 0) return;
  const value = Number(hp.value) || 0;
  if (kind === "heal") {
    const max = Number(hp.effectiveMax ?? (Number(hp.max) || 0) + (Number(hp.tempmax) || 0));
    const next = Math.min(max > 0 ? max : value + n, value + n);
    if (next !== value) await actor.update({ "system.attributes.hp.value": next });
    return;
  }
  const temp = Number(hp.temp) || 0;
  const fromTemp = Math.min(temp, n);
  const update = {};
  if (fromTemp) update["system.attributes.hp.temp"] = temp - fromTemp;
  if (n > fromTemp) update["system.attributes.hp.value"] = Math.max(0, value - (n - fromTemp));
  if (Object.keys(update).length) await actor.update(update);
}

function hpAdjust(actor, editable) {
  const wrap = h("div", "sd-whp");
  const input = h("input", "sd-whp-input", {
    type: "text", inputmode: "numeric", pattern: "[0-9]*", placeholder: "", "aria-label": "Amount", disabled: !editable, autocomplete: "off"
  });
  const go = (kind) => async (e) => {
    e.preventDefault(); e.stopPropagation();
    const n = parseInt(input.value, 10);
    if (!Number.isFinite(n) || n <= 0) { input.focus(); return; }
    input.value = "";
    await adjustHitPoints(actor, n, kind);
  };
  const heal = h("button", "sd-whp-btn heal", { type: "button", disabled: !editable, "data-tooltip": "Heal by the amount (hit points only)" });
  heal.textContent = "Heal";
  const dmg = h("button", "sd-whp-btn damage", { type: "button", disabled: !editable, "data-tooltip": "Damage by the amount (temporary hit points first)" });
  dmg.textContent = "Damage";
  heal.addEventListener("click", go("heal"));
  dmg.addEventListener("click", go("damage"));
  // Keep keystrokes here: digits only, and don't let the sheet treat Enter as a form submit.
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); } });
  input.addEventListener("input", () => { input.value = input.value.replace(/[^0-9]/g, "").slice(0, 4); });
  input.addEventListener("change", (e) => e.stopPropagation());
  wrap.append(heal, input, dmg);
  return wrap;
}

/**
 * Hit points the D&D Beyond way: Heal / amount / Damage stacked on the left, then Current, Max and Temp, with the
 * title underneath. Current and Temp can be typed into directly. Damage takes temporary hit points first.
 */
function hpBox(actor, editable, deathSaves = null) {
  const hp = actor.system.attributes.hp;
  const box = h("div", "sd-hpbox");
  const ctl = h("div", "sd-hpbox-ctl");
  const input = h("input", "sd-hpbox-amt", { type: "text", inputmode: "numeric", "aria-label": "Amount", placeholder: "", disabled: !editable, autocomplete: "off" });
  const go = (kind) => async (e) => {
    e.preventDefault(); e.stopPropagation();
    const n = parseInt(input.value, 10);
    if (!Number.isFinite(n) || n <= 0) { input.focus(); return; }
    input.value = "";
    await adjustHitPoints(actor, n, kind);
  };
  const heal = h("button", "sd-hpbox-btn heal", { type: "button", disabled: !editable, "data-tooltip": "Heal by the amount" });
  heal.textContent = "Heal";
  const dmg = h("button", "sd-hpbox-btn damage", { type: "button", disabled: !editable, "data-tooltip": "Damage by the amount (temporary hit points first)" });
  dmg.textContent = "Damage";
  heal.addEventListener("click", go("heal"));
  dmg.addEventListener("click", go("damage"));
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); } });
  input.addEventListener("input", () => { input.value = input.value.replace(/[^0-9]/g, "").slice(0, 4); });
  input.addEventListener("change", (e) => e.stopPropagation());
  ctl.append(heal, input, dmg);

  const max = Number(hp.effectiveMax ?? hp.max) || 0;
  const field = (label, val, path, cls = "") => {
    const cell = h("div", `sd-hpbox-cell ${cls}`);
    cell.append(h("span", "sd-hpbox-lbl", { text: label }));
    if (path && editable) {
      const inp = h("input", "sd-hpbox-val", { type: "text", inputmode: "numeric", value: String(val ?? 0), "aria-label": label });
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); inp.blur(); } });
      inp.addEventListener("change", (e) => {
        e.stopPropagation();
        const n = Math.max(0, parseInt(inp.value.replace(/[^0-9-]/g, ""), 10) || 0);
        actor.update({ [path]: path.endsWith(".value") ? Math.min(n, max || n) : n });
      });
      cell.append(inp);
    } else cell.append(h("span", "sd-hpbox-val", { text: String(val ?? 0) }));
    return cell;
  };
  const nums = h("div", "sd-hpbox-nums");
  nums.append(field("Current", hp.value, "system.attributes.hp.value", "current"), h("span", "sd-hpbox-slash", { text: "/" }),
    field("Max", max, null, "max"), field("Temp", hp.temp || 0, "system.attributes.hp.temp", "temp"));
  const pct = max ? Math.max(0, Math.min(100, Math.round(((Number(hp.value) || 0) / max) * 100))) : 0;
  const bar = h("div", "sd-hpbox-bar");
  const fill = h("i", null);
  fill.style.width = `${pct}%`;
  bar.append(fill);
  const right = h("div", "sd-hpbox-right");
  // At 0 hit points D&D Beyond swaps the numbers for the death saves; Heal still brings the character back.
  if (deathSaves && (Number(hp.value) || 0) <= 0) {
    right.append(deathSaves, h("div", "sd-hpbox-title", { text: "Death saves" }));
    box.classList.add("is-dying");
  } else right.append(nums, bar, h("div", "sd-hpbox-title", { text: "Hit points" }));
  box.classList.toggle("is-down", (Number(hp.value) || 0) <= 0);
  box.append(ctl, right);
  return box;
}

/** Class resources: features with a pool of uses (Rage, Ki, Sorcery Points, Superiority Dice...), as small counters. */
function resources(actor, editable) {
  const items = actor.items.filter((i) => i.type === "feat" && ["class", "subclass"].includes(i.system.type?.value) && Number(i.system.uses?.max) > 0)
    .sort((a, b) => a.name.localeCompare(b.name));
  if (!items.length) return null;
  const wrap = h("div", "sd-wres");
  for (const item of items) {
    const u = item.system.uses;
    const max = Number(u.max) || 0;
    const left = Math.max(0, Number(u.value ?? max - (Number(u.spent) || 0)));
    const chip = h("div", "sd-wres-chip");
    chip.append(h("span", "sd-wres-name", { text: item.name }));
    const set = (n) => item.update({ "system.uses.spent": Math.max(0, Math.min(max, max - n)) });
    if (max <= 6) {
      const row = h("span", "sd-wres-pips");
      for (let n = 1; n <= max; n++) {
        const b = h("button", `sd-wres-pip ${n <= left ? "on" : ""}`, { type: "button", disabled: !editable, "data-tooltip": `${item.name}: ${left} of ${max} left. Click to set ${n === left ? n - 1 : n}.` });
        b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); set(n === left ? n - 1 : n); });
        row.append(b);
      }
      chip.append(row);
    } else {
      const minus = h("button", "sd-wres-step", { type: "button", disabled: !editable || left <= 0, "data-tooltip": "Spend one" });
      minus.textContent = "−";
      minus.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); set(left - 1); });
      const plus = h("button", "sd-wres-step", { type: "button", disabled: !editable || left >= max, "data-tooltip": "Get one back" });
      plus.textContent = "+";
      plus.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); set(left + 1); });
      chip.append(minus, h("span", "sd-wres-num", { text: `${left}/${max}` }), plus);
    }
    wrap.append(chip);
  }
  return wrap;
}

function conditions(actor, editable) {
  const wrap = h("div", "sd-wcond");
  // Concentration first.
  const conc = actor.concentration;
  for (const effect of conc?.effects ?? []) {
    const itemData = effect.getFlag?.("dnd5e", "item");
    const item = itemData?.id ? actor.items.get(itemData.id) : null;
    const name = item?.name ?? effect.name?.replace(/^.*?:\s*/, "") ?? "Concentration";
    const b = h("button", "sd-wcond-chip conc", { type: "button", disabled: !editable, "data-tooltip": `Concentrating on ${name} · click to end` });
    b.append(h("i", "fa-solid fa-brain", { inert: true }), h("span", null, { text: name }));
    b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); actor.endConcentration?.(effect); });
    wrap.append(b);
  }
  // Then conditions (exhaustion and concentration have their own displays).
  const skip = new Set(["exhaustion", CONFIG.specialStatusEffects?.CONCENTRATING ?? "concentrating"]);
  for (const id of actor.statuses ?? []) {
    if (skip.has(id)) continue;
    const def = CONFIG.statusEffects?.find((s) => s.id === id);
    if (!def) continue;
    const label = game.i18n?.localize?.(def.name ?? def.label ?? id) ?? id;
    const b = h("button", "sd-wcond-chip", { type: "button", disabled: !editable, "data-tooltip": `${label} · click to remove` });
    if (def.img ?? def.icon) b.append(h("img", null, { src: def.img ?? def.icon, alt: "" }));
    b.append(h("span", null, { text: label }));
    b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); actor.toggleStatusEffect?.(id, { active: false }); });
    wrap.append(b);
  }
  if (!wrap.children.length) wrap.append(h("span", "sd-wcond-none", { text: "None" }));
  return wrap;
}

/** Damage resistances, immunities and vulnerabilities, and condition immunities, as D&D Beyond's Defenses box. */
export function defenses(actor) {
  const t = actor.system.traits ?? {};
  const names = (trait, config) => {
    const out = [...(trait?.value ?? [])].map((k) => { const c = config?.[k]; return typeof c === "string" ? c : c?.label ?? c?.name ?? k; });
    for (const c of String(trait?.custom ?? "").split(";")) if (c.trim()) out.push(c.trim());
    return out.map((s) => game.i18n?.localize?.(s) ?? s);
  };
  const D = CONFIG.DND5E ?? {};
  const rows = [
    ["Resistances", "fa-solid fa-shield-halved", names(t.dr, D.damageTypes)],
    ["Immunities", "fa-solid fa-shield", [...names(t.di, D.damageTypes), ...names(t.ci, D.conditionTypes)]],
    ["Vulnerabilities", "fa-solid fa-heart-crack", names(t.dv, D.damageTypes)]
  ].filter(([, , list]) => list.length);
  const wrap = h("div", "sd-wdef");
  for (const [label, ico, list] of rows) {
    const line = h("div", "sd-wdef-line", { "data-tooltip": `${label}: ${list.join(", ")}` });
    line.append(h("i", ico, { inert: true }), h("span", null, { text: list.join(", ") }));
    wrap.append(line);
  }
  if (!rows.length) wrap.append(h("span", "sd-wcond-none", { text: "None" }));
  return wrap;
}

/** The Senses block: the three passive scores in boxes, then the special senses in words. */
export function renderSenses(actor) {
  const sys = actor.system;
  const wrap = h("div", "sd-senses");
  const list = h("ul", "sd-senses-list");
  for (const [key, label] of [["prc", "Perception"], ["inv", "Investigation"], ["ins", "Insight"]]) {
    const sk = sys.skills?.[key];
    if (!sk) continue;
    const ab = CONFIG.DND5E?.abilities?.[sk.ability]?.abbreviation ?? sk.ability ?? "";
    const li = h("li", null);
    li.append(h("span", "sd-senses-num", { text: String(sk.passive ?? "") }), h("span", "sd-senses-lbl", { text: `Passive ${ab} (${label})` }));
    list.append(li);
  }
  wrap.append(list);
  const s = sys.attributes?.senses ?? {};
  const ranges = s.ranges ?? s;
  const named = Object.keys(CONFIG.DND5E?.senses ?? {}).filter((k) => num(ranges[k]) > 0)
    .map((k) => { const c = CONFIG.DND5E.senses[k]; return `${game.i18n.localize(typeof c === "string" ? c : c.label)} ${ranges[k]} ${s.units ?? "ft"}.`; });
  for (const c of String(s.special ?? "").split(";")) if (c.trim()) named.push(c.trim());
  wrap.append(h("p", "sd-senses-extra", { text: named.join(", ") || "No special senses" }));
  return wrap;
}

const MOVING = { walk: "Walking", fly: "Flying", swim: "Swimming", climb: "Climbing", burrow: "Burrowing" };

/**
 * @param {Actor} actor
 * @param {string} key      Header widget id from blocks.js HEADER_WIDGETS.
 * @param {object} opts     { editable }
 * @returns {HTMLElement|null}  null when this actor has nothing to show for the widget.
 */
export function renderHeaderWidget(actor, key, { editable = actor?.isOwner, frame = "classic" } = {}) {
  const sys = actor?.system;
  if (!sys) return null;
  const attr = sys.attributes ?? {};
  switch (key) {
    case "hpAdjust":
      return attr.hp ? hpAdjust(actor, editable) : null;
    case "conditions":
      return conditions(actor, editable);
    case "hpBox":
      return attr.hp ? hpBox(actor, editable, frame === "ddb" && attr.death ? renderHeaderWidget(actor, "deathSaves", { editable }) : null) : null;
    case "defenses":
      return sys.traits ? defenses(actor) : null;
    case "resources":
      return resources(actor, editable);
    case "initiative": {
      const total = num(attr.init?.total ?? attr.init?.mod);
      if (total === null) return null;
      return value(signed(total), { tooltip: "Roll initiative", onClick: (event) => actor.rollInitiativeDialog?.({ event }) });
    }
    case "speed": {
      const mv = attr.movement ?? {};
      const speeds = mv.speeds ?? mv;
      const units = mv.units ?? "ft";
      const keys = ["walk", "fly", "swim", "climb", "burrow"].filter((k) => num(speeds[k]));
      if (!keys.length) return value("0", { note: units });
      const main = keys.includes("walk") ? "walk" : keys[0];
      const others = keys.filter((k) => k !== main).map((k) => `${k} ${speeds[k]}`).join(", ");
      const el = value(String(speeds[main]), { note: units });
      el.dataset.moving = MOVING[main];
      if (others) el.dataset.tooltip = `${main} ${speeds[main]} ${units}, ${others} ${units}`;
      if (others) el.append(h("span", "sd-wv-extra", { text: others }));
      return el;
    }
    case "proficiency": {
      const p = num(attr.prof);
      return p === null ? null : value(signed(p));
    }
    case "spellDc": {
      const dc = num(attr.spell?.dc);
      if (dc === null || !attr.spellcasting) return null;
      return value(String(dc), { note: attr.spell?.abilityLabel ? String(attr.spell.abilityLabel).slice(0, 3) : null });
    }
    case "spellAttack": {
      const atk = num(attr.spell?.attack);
      if (atk === null || !attr.spellcasting) return null;
      return value(signed(atk));
    }
    case "passivePerception": {
      const pp = num(sys.skills?.prc?.passive);
      return pp === null ? null : value(String(pp));
    }
    case "hitDice": {
      const hd = attr.hd;
      if (!hd || !num(hd.max)) return null;
      return value(`${hd.value ?? 0}`, { note: `/ ${hd.max}` });
    }
    case "deathSaves": {
      const d = attr.death;
      if (!d) return null;
      const wrap = h("div", "sd-wdeath");
      wrap.append(pips(actor, "system.attributes.death.success", 3, d.success ?? 0, { cls: "success", label: (n) => `${n} success${n > 1 ? "es" : ""}`, editable }));
      const roll = h("button", "sd-wdeath-roll", { type: "button", "data-tooltip": "Roll a death saving throw", "aria-label": "Roll a death saving throw", disabled: !editable });
      roll.append(h("i", "fa-solid fa-skull", { inert: true }));
      roll.addEventListener("click", (event) => { event.preventDefault(); event.stopPropagation(); actor.rollDeathSave?.({ event }); });
      wrap.append(roll, pips(actor, "system.attributes.death.failure", 3, d.failure ?? 0, { cls: "failure", label: (n) => `${n} failure${n > 1 ? "s" : ""}`, editable }));
      return wrap;
    }
    case "exhaustion": {
      if (!("exhaustion" in attr)) return null;
      const max = CONFIG.DND5E?.conditionTypes?.exhaustion?.levels ?? 6;
      return pips(actor, "system.attributes.exhaustion", max, attr.exhaustion ?? 0, { cls: "exhaustion", label: (n) => `Exhaustion level ${n}`, editable });
    }
    case "legendary": {
      const la = sys.resources?.legact;
      if (!la || !num(la.max)) return null;
      const left = Math.max(0, la.max - (la.spent ?? 0));
      // Lit pips are actions still available; clicking sets how many are left.
      const row = h("div", "sd-wpips legendary");
      for (let n = 1; n <= la.max; n++) {
        const on = n <= left;
        const b = h("button", `sd-wpip ${on ? "on" : ""}`, { type: "button", "data-tooltip": `${n} left`, disabled: !editable });
        b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); const nextLeft = n === left ? n - 1 : n; actor.update({ "system.resources.legact.spent": la.max - nextLeft }); });
        row.append(b);
      }
      return row;
    }
    case "spellSlots": {
      const spells = sys.spells ?? {};
      const levels = Object.entries(spells).filter(([k, s]) => (k.startsWith("spell") || k === "pact") && num(s?.max) > 0);
      if (!levels.length) return null;
      const wrap = h("div", "sd-wslots");
      for (const [k, s] of levels) {
        const lv = k === "pact" ? "Pact" : ORDINAL[Number(k.slice(5))] ?? k;
        const line = h("div", "sd-wslot");
        line.append(h("span", "sd-wslot-lv", { text: lv }));
        line.append(pips(actor, `system.spells.${k}.value`, s.max, s.value ?? 0, { cls: "slots", label: (n) => `${lv}: ${n} of ${s.max} left`, editable }));
        wrap.append(line);
      }
      return wrap;
    }
  }
  return null;
}
