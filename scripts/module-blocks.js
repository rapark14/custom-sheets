/**
 * Custom Sheets — blocks fed by the other campaign modules (design: "Custom Sheets - Design.md", step 6).
 * Each is a block a player can place anywhere; each disappears when its module isn't active (Custom Sheets works alone).
 *
 *   levelUp      level, XP towards the next level, Level up (Character Builder) when one is waiting, and Retrain
 *   professions  professions and ranks, what can be crafted now, satchel, opens the Profession Journal (Campaign Professions)
 *   renown       ranks with the factions the party has met (no numbers for players) and the perks held (Campaign Ledger)
 *   charter      training under way and the charter's name and crest (Campaign Ledger)
 */
const esc = (s) => foundry.utils.escapeHTML(String(s ?? ""));
let ledgerStore = null;   // campaign-ledger/scripts/store.mjs (perk names), loaded on ready

export async function loadModuleBlocks() {
  if (!game.modules.get("campaign-ledger")?.active) return;
  try { ledgerStore = await import(new URL(foundry.utils.getRoute("modules/campaign-ledger/scripts/store.mjs"), location.origin).href); } catch (e) { console.warn("custom-sheets | ledger helpers not loaded", e); }
}

const mod = (id) => (game.modules.get(id)?.active ? game.modules.get(id).api ?? null : null);
function box(cls, html, actions = []) {
  const el = document.createElement("div");
  el.className = `sd-mb ${cls}`;
  el.innerHTML = html;
  for (const [sel, fn] of actions) el.querySelectorAll(sel).forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); fn(b); }));
  return el;
}
const button = (act, icon, text, extra = "") => `<button type="button" class="sd-mb-btn" data-mb="${act}" ${extra}><i class="fa-solid ${icon}" inert></i> ${esc(text)}</button>`;

function levelUp(actor) {
  const cb = mod("character-builder");
  if (!cb) return null;
  const level = Number(actor.system.details?.level) || 0;
  const xp = actor.system.details?.xp ?? {};
  const pct = Number(xp.max) > Number(xp.min ?? 0) ? Math.max(0, Math.min(100, Math.round(((xp.value - (xp.min ?? 0)) / (xp.max - (xp.min ?? 0))) * 100))) : 0;
  const get = (k, d) => { try { return game.settings.get("character-builder", k); } catch { return d; } };
  const cap = Number(get("levelCap", 20)) || 20;
  const trigger = get("levelUpTrigger", "xp");
  const ready = level < cap && (trigger === "anytime" || (trigger === "gm" ? (Number(actor.getFlag("character-builder", "levelGrants")) || 0) > 0 : Number(xp.value) >= Number(xp.max)));
  const retrain = (get("retraining", "off") ?? "off") !== "off" || game.user.isGM;
  return box("sd-mb-level", `<div class="sd-mb-row"><strong>Level ${level}</strong>${level >= cap ? `<span class="sd-mb-sub">at the level cap</span>` : ""}</div>
      ${trigger === "xp" && level < cap ? `<div class="sd-mb-bar" data-tooltip="${xp.value ?? 0} of ${xp.max ?? 0} XP"><i style="width:${pct}%"></i></div><div class="sd-mb-sub">${xp.value ?? 0} / ${xp.max ?? 0} XP</div>` : ""}
      <div class="sd-mb-actions">${ready && actor.isOwner ? button("level", "fa-arrow-up-right-dots", `Level up to ${level + 1}`, 'data-primary') : ""}
      ${actor.isOwner ? button("builder", "fa-hat-wizard", "Character Builder") : ""}${retrain && actor.isOwner ? button("retrain", "fa-arrows-rotate", "Retrain") : ""}</div>`,
  [["[data-mb=level]", () => cb.open(actor, "levelup")], ["[data-mb=builder]", () => cb.open(actor)], ["[data-mb=retrain]", () => cb.open(actor, "retrain")]]);
}

function professions(actor) {
  const pr = mod("campaign-professions");
  if (!pr?.overview) return null;
  let ov;
  try { ov = pr.overview(actor); } catch { return null; }
  if (!ov) return null;
  const profs = ov.profs.length
    ? ov.profs.map((p) => `<span class="sd-mb-pill" data-tooltip="${esc(p.label)}: ${esc(p.rankLabel)}${p.next ? `, ${p.points} of ${p.next} points to the next rank` : ""}">${esc(p.label)} · ${esc(p.rankLabel)}</span>`).join(" ")
    : `<span class="sd-mb-sub">No professions yet. You learn one from a trainer.</span>`;
  const ready = ov.recipes.filter((r) => r.ready).map((r) => r.name);
  const mats = Object.entries(ov.materials).map(([k, n]) => `${n} ${k.toLowerCase()}`).join(", ");
  return box("sd-mb-prof", `<div class="sd-mb-pills">${profs}</div>
      ${ov.recipes.length ? `<div class="sd-mb-line"><b>Can craft now:</b> ${ready.length} of ${ov.recipes.length}${ready.length ? ` <span class="sd-mb-sub">(${esc(ready.slice(0, 4).join(", "))}${ready.length > 4 ? "…" : ""})</span>` : ""}</div>` : ""}
      <div class="sd-mb-line"><b>Satchel:</b> ${mats ? esc(mats) : "empty"}${ov.reagents ? `, ${ov.reagents} reagent${ov.reagents === 1 ? "" : "s"}` : ""} <span class="sd-mb-sub">(haul ${ov.haul?.used ?? 0} of ${ov.haul?.cap ?? 0})</span></div>
      ${ov.projects ? `<div class="sd-mb-line"><b>Projects under way:</b> ${ov.projects}</div>` : ""}
      <div class="sd-mb-actions">${button("journal", "fa-hammer", "Profession Journal")}</div>`,
  [["[data-mb=journal]", () => pr.open?.()]]);
}

function renown(actor) {
  const L = mod("campaign-ledger");
  if (!L?.factions) return null;
  const gm = game.user.isGM;
  const met = L.factions().filter((f) => (gm || f.met) && !f.derived);
  const ranks = met.map((f) => ({ f, r: L.rank(actor, f.id) })).filter((x) => x.r && (gm || x.r.index !== 0 || x.r.score));
  const rows = ranks.map(({ f, r }) => `<li><span>${esc(f.name)}</span><b class="${r.index < 0 ? "neg" : ""}">${esc(r.label)}${gm && r.score ? ` <span class="sd-mb-sub">(${r.score})</span>` : ""}</b></li>`).join("");
  let perks = [];
  try {
    const states = ledgerStore?.perkStates?.(actor) ?? {};
    perks = Object.entries(states).filter(([, v]) => v?.held).map(([k, v]) => ({ name: ledgerStore.findPerk(k)?.perk?.name ?? k, faction: ledgerStore.findPerk(k)?.faction?.name ?? "", spent: v.spent, requested: v.requested }));
  } catch { perks = []; }
  if (!rows && !perks.length) return box("sd-mb-renown", `<p class="sd-mb-sub">Your party hasn't made a name with any faction yet.</p><div class="sd-mb-actions">${button("ledger", "fa-book", "Ledger")}</div>`,
    [["[data-mb=ledger]", () => L.open?.("factions")]]);
  return box("sd-mb-renown", `${rows ? `<ul class="sd-mb-list">${rows}</ul>` : ""}
      ${perks.length ? `<div class="sd-mb-line"><b>Perks:</b> ${perks.map((p) => `<span class="sd-mb-pill" data-tooltip="${esc(p.faction)}">${esc(p.name)}</span>`).join(" ")}</div>` : ""}
      <div class="sd-mb-actions">${button("ledger", "fa-book", "Factions and perks")}</div>`,
  [["[data-mb=ledger]", () => L.open?.("factions")]]);
}

function charter(actor) {
  const L = mod("campaign-ledger");
  if (!L?.charter) return null;
  const t = L.training?.state?.(actor)?.active;
  const c = L.charter();
  const parts = [];
  if (t) {
    const pct = t.days ? Math.round((t.done / t.days) * 100) : 0;
    parts.push(`<div class="sd-mb-line"><b>Training:</b> ${esc(t.option?.label ?? "")} <span class="sd-mb-sub">with ${esc(t.factionName ?? t.trainer ?? "")}, day ${t.done} of ${t.days}${t.status === "awaiting" ? ", waiting for the GM" : ""}</span></div>
      <div class="sd-mb-bar"><i style="width:${pct}%"></i></div>`);
  }
  if (c?.granted) {
    const crest = c.crest ? `<img class="sd-mb-crest" src="${esc(c.crest)}" alt="">` : `<span class="sd-mb-crest blank" style="--crest:${esc(c.crestColor ?? "#8a1c1c")}"><i class="fa-solid fa-shield-halved"></i></span>`;
    parts.push(`<div class="sd-mb-charter">${crest}<div><b>${esc(c.name || "The charter")}</b><div class="sd-mb-sub">The party's charter</div></div></div>`);
  }
  if (!parts.length) return null;
  return box("sd-mb-charterbox", `${parts.join("")}<div class="sd-mb-actions">${c?.granted ? button("house", "fa-chess-rook", "Charter House") : ""}${button("ledger", "fa-book", "Ledger")}</div>`,
    [["[data-mb=house]", () => L.charterHouse?.open?.()], ["[data-mb=ledger]", () => L.open?.(t ? "party" : "charter")]]);
}

/** The block body for an id, or null when there's nothing to show. */
export function renderModuleBlock(actor, id) {
  try {
    if (id === "levelUp") return levelUp(actor);
    if (id === "professions") return professions(actor);
    if (id === "renown") return renown(actor);
    if (id === "charter") return charter(actor);
    if (id === "professionsUI") {
      // Campaign Professions draws its own panels (the same as its Profession Journal) into this block.
      const pr = mod("campaign-professions");
      if (!pr?.mountUI) return null;
      const el = document.createElement("div");
      el.className = "sd-mb sd-mb-profui";
      pr.mountUI(el, actor, { mode: "sheet" });
      return el;
    }
  } catch (e) { console.error(`custom-sheets | block ${id}`, e); }
  return null;
}
export const MODULE_BLOCK_IDS = ["levelUp", "professions", "renown", "charter", "professionsUI"];
