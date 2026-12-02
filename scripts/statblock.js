/**
 * Custom Sheets — NPC statblock view (design: "Custom Sheets - Design.md": statblock first, toggle to the sheet).
 *
 * The 2024 Monster Manual layout in the sheet's own theme colours, with:
 *   - live HP (editable), AC, Initiative (rolls), speeds; active conditions and effects as removable chips
 *   - the ability table with modifier and save (click to roll a check or a save); skills (click to roll)
 *   - resistances, immunities, senses, languages, CR / XP / PB
 *   - Traits, Actions, Bonus Actions, Reactions, Legendary and Lair Actions from the items. Round 2: a name opens its
 *     details in the side panel, like a character's; labelled buttons roll (Attack and Damage for an attack, Use for a
 *     save or anything else). Uses left ("2 of 3 left") and Recharge (with a Roll recharge button) beside the name.
 *   - Spellcasting: slots and the spells by level (click to cast)
 *   - the portrait; full Saving Throws and Skills lists like a character's (click to roll); Gear (and coins), Habitat
 *     and Treasure lines; the Description (the creature's text) at the bottom
 *   - at 0 HP, a Loot button (GM) that posts a card players take items and coins from (loot.js)
 */
import { postLootCard } from "./loot.js";
const h = (tag, cls, attrs = {}) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "text") e.textContent = v;
    else if (k === "html") e.innerHTML = v;
    else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v === true ? "" : v);
  }
  return e;
};
const signed = (n) => (Number(n) >= 0 ? `+${Number(n)}` : `${Number(n)}`);
const loc = (s) => (s ? game.i18n.localize(s) : "");
const label = (cfg, k) => { const v = cfg?.[k]; return typeof v === "string" ? loc(v) : loc(v?.label) || k; };
const crText = (cr) => ({ 0.125: "1/8", 0.25: "1/4", 0.5: "1/2" })[cr] ?? String(cr ?? "—");
const enrich = (html, actor) => foundry.applications.ux.TextEditor.implementation.enrichHTML(html ?? "", { relativeTo: actor, rollData: actor.getRollData(), secrets: actor.isOwner });

/** One click: attack then damage for an attack; the card for a save; otherwise use the item. */
async function act(item) {
  const acts = item.system.activities?.contents ?? [];
  const atk = acts.find((a) => a.type === "attack");
  if (atk) {
    await atk.rollAttack({}, { configure: false });
    if (atk.damage?.parts?.length) await atk.rollDamage({}, { configure: false });
    return;
  }
  return item.use();
}

function usesNote(item, editable) {
  const u = item.system.uses;
  const max = Number(u?.max) || 0;
  if (!max) return null;
  const left = Number(u.value ?? max - (Number(u.spent) || 0));
  const rec = [...(u.recovery ?? [])];
  const recharge = rec.find((r) => r.period === "recharge");
  const wrap = h("span", "sd-sb-uses");
  if (recharge) {
    const at = Number(recharge.formula) || 6;
    wrap.append(h("span", null, { text: `(Recharge ${at < 6 ? `${at}–6` : "6"})` }));
    if (left < max && editable) {
      const b = h("button", "sd-sb-btn", { type: "button" });
      b.innerHTML = `<i class="fa-solid fa-dice-d6" inert></i> Roll recharge`;
      b.addEventListener("click", async (e) => {
        e.preventDefault(); e.stopPropagation();
        if (typeof u.rollRecharge === "function") return u.rollRecharge();
        const r = await new Roll("1d6").evaluate();
        await r.toMessage({ flavor: `${item.name}: recharge on ${at}+`, speaker: ChatMessage.getSpeaker({ actor: item.actor }) });
        if (r.total >= at) await item.update({ "system.uses.spent": 0 });
      });
      wrap.append(b);
    }
    if (left < max) wrap.append(" ", h("span", "sd-sb-spent", { text: "used, not recharged" }));
    return wrap;
  }
  wrap.append(h("span", null, { text: `(${left} of ${max} left)` }));
  return wrap;
}

/** Labelled roll buttons for one entry: Attack and Damage for an attack, Use for a save or anything else usable. */
function rollButtons(item) {
  const acts = item.system.activities?.contents ?? [];
  const btn = (text, fn, primary = false) => {
    const b = h("button", `sd-sb-btn${primary ? " primary" : ""}`, { type: "button", text });
    b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); fn(e); });
    return b;
  };
  const out = h("span", "sd-sb-btns");
  const atk = acts.find((a) => a.type === "attack");
  if (atk) {
    out.append(btn("Attack", (e) => atk.rollAttack({ event: e }, { configure: false }), true));
    if (atk.damage?.parts?.length) out.append(btn("Damage", (e) => atk.rollDamage({ event: e }, { configure: false })));
  } else if (acts.some((a) => a.activation?.type || ["save", "damage", "heal", "utility"].includes(a.type))) {
    out.append(btn("Use", (e) => item.use({ event: e }), true));
  }
  return out.children.length ? out : null;
}

async function entry(actor, item, editable, openDetails) {
  const p = h("div", "sd-sb-entry");
  const name = h("a", "sd-sb-name", { text: item.name, role: "button", "data-tooltip": "Read it" });
  name.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); if (openDetails) openDetails(item); else act(item); });
  const head = h("span", "sd-sb-head");
  head.append(name);
  const uses = usesNote(item, editable);
  if (uses) head.append(" ", uses);
  head.append(h("span", "sd-sb-dot", { text: ". " }));
  const body = h("div", "sd-sb-desc", { html: await enrich(item.system.description?.value, actor) });
  // Put the name in line with the first paragraph, like the book.
  const first = body.querySelector("p");
  if (first) first.prepend(head); else body.prepend(head);
  p.append(body);
  const buttons = rollButtons(item);
  if (buttons) p.append(buttons);
  return p;
}

const SECTIONS = [["trait", "Traits"], ["action", "Actions"], ["bonus", "Bonus Actions"], ["reaction", "Reactions"], ["legendary", "Legendary Actions"], ["lair", "Lair Actions"], ["mythic", "Mythic Actions"]];
function sectionOf(item) {
  const t = item.system.activities?.contents?.[0]?.activation?.type ?? item.system.activation?.type ?? "";
  if (["action", "bonus", "reaction", "legendary", "lair", "mythic"].includes(t)) return t;
  return "trait";
}

function line(labelText, value) {
  if (!value) return null;
  const p = h("p", "sd-sb-line");
  p.append(h("strong", null, { text: `${labelText} ` }), typeof value === "string" ? document.createTextNode(value) : value);
  return p;
}

/** Build the statblock element (async: descriptions are enriched). */
export async function renderStatblock(actor, { editable, conditions, openDetails } = {}) {
  const s = actor.system, a = s.attributes, cfg = CONFIG.DND5E;
  const root = h("div", "sd-statblock");

  // Name and type line.
  const type = s.details?.type ?? {};
  const typeText = [label(cfg.actorSizes, s.traits?.size), type.custom || label(cfg.creatureTypes, type.value)].filter(Boolean).join(" ")
    + (type.subtype ? ` (${type.subtype})` : "") + (s.details?.alignment ? `, ${s.details.alignment}` : "");
  const head = h("div", "sd-sb-headrow");
  const titles = h("div", "sd-sb-titles");
  titles.append(h("h2", "sd-sb-title", { text: actor.name }), h("p", "sd-sb-type", { text: typeText }));
  head.append(titles);
  if (actor.img && !/mystery-man/.test(actor.img)) head.append(h("img", "sd-sb-portrait", { src: actor.img, alt: "" }));
  root.append(head);
  if (conditions?.querySelector?.(".sd-wcond-chip")) root.append(conditions);
  root.append(h("hr", "sd-sb-rule"));

  // AC, Initiative, HP, Speed.
  const top = h("div", "sd-sb-top");
  const init = a.init?.total ?? a.init?.mod ?? 0;
  const initBtn = h("a", "sd-sb-roll", { text: `${signed(init)} (${10 + Number(init)})`, role: "button", "data-tooltip": "Roll initiative" });
  initBtn.addEventListener("click", (e) => { e.preventDefault(); actor.rollInitiativeDialog?.({ createCombatants: true }) ?? actor.rollInitiative?.(); });
  top.append(line("AC", String(a.ac?.value ?? "—")), line("Initiative", initBtn));
  const hp = h("span", "sd-sb-hp");
  if (editable) {
    const inp = h("input", "sd-sb-hpval", { type: "text", inputmode: "numeric", value: String(a.hp?.value ?? 0), "aria-label": "Current hit points" });
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); inp.blur(); } });
    inp.addEventListener("change", (e) => {
      e.stopPropagation();
      const raw = inp.value.trim();
      const cur = Number(a.hp.value) || 0;
      // "-7" or "+5" adjusts; a plain number sets.
      const n = /^[+-]/.test(raw) ? cur + (parseInt(raw, 10) || 0) : (parseInt(raw, 10) || 0);
      actor.update({ "system.attributes.hp.value": Math.max(0, Math.min(Number(a.hp.max) || n, n)) });
    });
    hp.append(inp);
  } else hp.append(document.createTextNode(String(a.hp?.value ?? 0)));
  hp.append(document.createTextNode(` / ${a.hp?.max ?? 0}${a.hp?.formula ? ` (${a.hp.formula})` : ""}`));
  if (a.hp?.temp) hp.append(h("span", "sd-sb-temp", { text: ` +${a.hp.temp} temp` }));
  // Heal / damage, like the character sheet's box (temp HP is used up first).
  if (editable) {
    const adj = h("span", "sd-sb-hpadj");
    const amt = h("input", "sd-sb-hpamt", { type: "text", inputmode: "numeric", placeholder: "0", "aria-label": "Amount" });
    amt.addEventListener("keydown", (e) => e.stopPropagation());
    const apply = (sign) => async (e) => {
      e.preventDefault(); e.stopPropagation();
      const n = Math.abs(parseInt(amt.value, 10) || 0);
      if (!n) return amt.focus();
      await actor.applyDamage(sign * n);
    };
    const heal = h("button", "sd-sb-btn heal", { type: "button", text: "Heal" });
    heal.addEventListener("click", apply(-1));
    const dmg = h("button", "sd-sb-btn dmg", { type: "button", text: "Damage" });
    dmg.addEventListener("click", apply(1));
    adj.append(heal, amt, dmg);
    hp.append(adj);
  }
  top.append(line("HP", hp));
  const mv = a.movement ?? {};
  const speeds = ["walk", "burrow", "climb", "fly", "swim"].filter((k) => Number(mv[k]) > 0)
    .map((k) => `${k === "walk" ? "" : `${loc(cfg.movementTypes?.[k]?.label ?? cfg.movementTypes?.[k]) || k} `}${mv[k]} ${mv.units ?? "ft"}${k === "fly" && mv.hover ? " (hover)" : ""}`.trim());
  top.append(line("Speed", speeds.join(", ") || "—"));
  root.append(top);

  // Abilities: score, modifier, save.
  const grid = h("div", "sd-sb-abil");
  for (const k of Object.keys(cfg.abilities)) {
    const ab = s.abilities?.[k];
    if (!ab) continue;
    const save = ab.save?.value ?? ab.save ?? ab.mod;
    const cell = h("div", "sd-sb-ab");
    const name = h("span", "sd-sb-abname", { text: (cfg.abilities[k].abbreviation ?? k).toUpperCase() });
    const score = h("span", "sd-sb-abscore", { text: String(ab.value) });
    const mod = h("a", "sd-sb-roll", { text: signed(ab.mod), role: "button", "data-tooltip": `${loc(cfg.abilities[k].label)} check` });
    mod.addEventListener("click", (e) => { e.preventDefault(); actor.rollAbilityCheck({ ability: k }); });
    const sv = h("a", "sd-sb-roll save", { text: signed(save), role: "button", "data-tooltip": `${loc(cfg.abilities[k].label)} save` });
    sv.addEventListener("click", (e) => { e.preventDefault(); actor.rollSavingThrow({ ability: k }); });
    cell.append(name, score, mod, sv);
    grid.append(cell);
  }
  root.append(grid, h("p", "sd-sb-abkey", { text: "Score · Mod (check) · Save" }));

  // Saving throws and all skills, like a character's sheet (proficient ones marked; click to roll).
  const lists = h("div", "sd-sb-lists");
  const saves = h("div", "sd-sb-list");
  saves.append(h("h4", null, { text: "Saving Throws" }));
  for (const k of Object.keys(cfg.abilities)) {
    const ab = s.abilities?.[k];
    if (!ab) continue;
    const prof = Number(ab.proficient) > 0;
    const row = h("a", `sd-sb-li ${prof ? "prof" : ""}`, { role: "button" });
    row.append(h("i", prof ? "fa-solid fa-circle" : "fa-regular fa-circle", { inert: true }), h("span", null, { text: loc(cfg.abilities[k].label) }), h("b", null, { text: signed(ab.save?.value ?? ab.save ?? ab.mod) }));
    row.addEventListener("click", (e) => { e.preventDefault(); actor.rollSavingThrow({ ability: k }); });
    saves.append(row);
  }
  const allSkills = h("div", "sd-sb-list two");
  allSkills.append(h("h4", null, { text: "Skills" }));
  const sk = Object.entries(s.skills ?? {}).map(([k, v]) => ({ k, v, name: label(cfg.skills, k) })).sort((x, y) => x.name.localeCompare(y.name));
  for (const { k, v, name } of sk) {
    const prof = Number(v.value) > 0;
    const row = h("a", `sd-sb-li ${prof ? "prof" : ""}`, { role: "button" });
    row.append(h("i", Number(v.value) >= 2 ? "fa-solid fa-circle-dot" : prof ? "fa-solid fa-circle" : "fa-regular fa-circle", { inert: true }),
      h("span", null, { text: name }), h("b", null, { text: signed(v.total ?? v.mod ?? 0) }));
    row.addEventListener("click", (e) => { e.preventDefault(); actor.rollSkill({ skill: k }); });
    allSkills.append(row);
  }
  lists.append(saves, allSkills);
  root.append(lists);

  // Skills, defences, senses, languages, CR.
  const lines = h("div", "sd-sb-lines");
  const skills = Object.entries(s.skills ?? {}).filter(([, sk]) => Number(sk.value) > 0)
    .map(([k, sk]) => ({ k, name: label(cfg.skills, k), total: sk.total ?? sk.mod })).sort((x, y) => x.name.localeCompare(y.name));
  if (skills.length) {
    const span = h("span");
    skills.forEach((sk, i) => {
      const b = h("a", "sd-sb-roll", { text: `${sk.name} ${signed(sk.total)}`, role: "button" });
      b.addEventListener("click", (e) => { e.preventDefault(); actor.rollSkill({ skill: sk.k }); });
      span.append(b);
      if (i < skills.length - 1) span.append(", ");
    });
    lines.append(line("Skills", span));
  }
  const traitList = (t, c) => [...(s.traits?.[t]?.value ?? [])].map((k) => label(c, k)).concat(s.traits?.[t]?.custom ? [s.traits[t].custom] : []).join(", ");
  for (const [t, l, c] of [["dv", "Vulnerabilities", cfg.damageTypes], ["dr", "Resistances", cfg.damageTypes], ["di", "Immunities", cfg.damageTypes], ["ci", "Condition immunities", cfg.conditionTypes]]) {
    const v = traitList(t, c);
    if (v) lines.append(line(l, v));
  }
  const sn = a.senses?.ranges ?? a.senses ?? {};
  const senses = ["blindsight", "darkvision", "tremorsense", "truesight"].filter((k) => Number(sn[k]) > 0)
    .map((k) => `${label(cfg.senses, k)} ${sn[k]} ${a.senses?.units ?? "ft"}`);
  if (a.senses?.special) senses.push(a.senses.special);
  senses.push(`Passive Perception ${s.skills?.prc?.passive ?? 10 + (s.abilities?.wis?.mod ?? 0)}`);
  lines.append(line("Senses", senses.join(", ")));
  const langs = s.traits?.languages?.labels?.languages ?? [];
  lines.append(line("Languages", langs.length ? langs.join(", ") : "None"));
  lines.append(line("CR", `${crText(s.details?.cr)} (XP ${(s.details?.xp?.value ?? 0).toLocaleString()}; PB ${signed(a.prof ?? 2)})`));
  const gear = actor.items.filter((i) => ["weapon", "equipment", "consumable", "tool", "loot", "container"].includes(i.type))
    .sort((x, y) => x.name.localeCompare(y.name)).map((i) => (Number(i.system.quantity) > 1 ? `${i.name} (${i.system.quantity})` : i.name));
  const coins = Object.entries(s.currency ?? {}).filter(([, n]) => Number(n) > 0).map(([k, n]) => `${n} ${k}`);
  if (gear.length || coins.length) lines.append(line("Gear", [...gear, ...coins].join(", ")));
  const habitat = [...(s.details?.habitat?.value ?? [])].map((x) => label(cfg.habitats, x.type ?? x) + (x.subtype ? ` (${x.subtype})` : "")).concat(s.details?.habitat?.custom ? [s.details.habitat.custom] : []);
  if (habitat.length) lines.append(line("Habitat", habitat.join(", ")));
  const treasure = [...(s.details?.treasure?.value ?? [])].map((x) => label(cfg.treasure, x));
  if (treasure.length) lines.append(line("Treasure", treasure.join(", ")));
  root.append(lines.querySelector("*") ? lines : document.createTextNode(""));

  // Traits and actions.
  const items = actor.items.filter((i) => i.type !== "spell" && !["class", "subclass", "background", "race"].includes(i.type)
    && (i.type === "feat" || i.type === "weapon" || i.system.activities?.size));
  for (const [key, title] of SECTIONS) {
    const list = items.filter((i) => sectionOf(i) === key);
    if (!list.length) continue;
    root.append(h("h3", "sd-sb-section", { text: title }));
    if (key === "legendary" && s.resources?.legact?.max) root.append(h("p", "sd-sb-note", { text: `Legendary action uses: ${s.resources.legact.value ?? s.resources.legact.max} of ${s.resources.legact.max}.` }));
    for (const it of list) root.append(await entry(actor, it, editable, openDetails));
  }

  // Spellcasting.
  const spells = actor.items.filter((i) => i.type === "spell").sort((x, y) => (x.system.level - y.system.level) || x.name.localeCompare(y.name));
  if (spells.length) {
    root.append(h("h3", "sd-sb-section", { text: "Spellcasting" }));
    const abl = a.spellcasting;
    if (abl) root.append(h("p", "sd-sb-note", { text: `${loc(cfg.abilities[abl]?.label)}: spell save DC ${a.spell?.dc ?? s.attributes?.spelldc ?? "—"}, ${signed(a.spell?.attack ?? 0)} to hit.` }));
    const byLevel = new Map();
    for (const sp of spells) { const k = sp.system.level; (byLevel.get(k) ?? byLevel.set(k, []).get(k)).push(sp); }
    for (const [lvl, list] of byLevel) {
      const p = h("p", "sd-sb-spells");
      const slot = s.spells?.[`spell${lvl}`];
      const head = lvl === 0 ? "Cantrips (at will)" : `Level ${lvl}${slot?.max ? ` (${slot.value} of ${slot.max} slots left)` : ""}`;
      p.append(h("strong", null, { text: `${head}: ` }));
      list.forEach((sp, i) => {
        const b = h("a", "sd-sb-roll", { text: sp.name, role: "button", "data-tooltip": openDetails ? "Read it (Cast is in the panel)" : "Cast" });
        b.addEventListener("click", (e) => { e.preventDefault(); if (openDetails) openDetails(sp); else sp.use(); });
        p.append(b);
        if (i < list.length - 1) p.append(", ");
      });
      root.append(p);
    }
  }

  // Elite / signature mark (GM, with Campaign Professions): skinning this creature counts one tier higher.
  if (game.user.isGM && game.modules.get("campaign-professions")?.active) {
    const on = !!actor.getFlag("campaign-professions", "elite");
    const b = h("button", `sd-sb-elite${on ? " on" : ""}`, { type: "button", "data-tooltip": "Elite, signature or rare beast: skinning it counts one tier higher (Campaign Professions)" });
    b.innerHTML = `<i class="fa-solid ${on ? "fa-star" : "fa-star-half-stroke"}" inert></i> ${on ? "Elite or signature: yes" : "Mark as elite or signature"}`;
    b.addEventListener("click", (e) => { e.preventDefault(); actor.setFlag("campaign-professions", "elite", !on); });
    root.append(b);
  }

  // Loot, once it's down (GM): a card players take its gear and coins from.
  if (game.user.isGM && (Number(a.hp?.value) || 0) <= 0 && (gear.length || coins.length)) {
    const b = h("button", "sd-sb-loot", { type: "button" });
    b.innerHTML = `<i class="fa-solid fa-sack-dollar" inert></i> Let the party loot ${foundry.utils.escapeHTML(actor.name)}`;
    b.addEventListener("click", (e) => { e.preventDefault(); postLootCard(actor); });
    root.append(b);
  }

  // Description (the creature's text).
  if (s.details?.biography?.value) {
    const d = h("details", "sd-sb-notes", { open: true });
    d.append(h("summary", null, { text: "Description" }), h("div", "sd-sb-desc", { html: await enrich(s.details.biography.value, actor) }));
    root.append(d);
  }
  return root;
}
