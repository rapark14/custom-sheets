/**
 * The shared UI kit's preview ("Shared Design System - Design.md", step 2): every component of ui-kit.css in two
 * looks side by side (D&D Beyond dark and light by default; pick any preset). For checking the kit and the modules
 * built on it. api.kitPreview().
 */
import { PRESETS, uiVars, normalizeTheme, pickColors } from "./theme.js";

const { ApplicationV2 } = foundry.applications.api;
const esc = (s) => foundry.utils.escapeHTML(String(s ?? ""));

function themeOf(key) {
  const p = PRESETS[key] ?? PRESETS.ddbDark;
  return normalizeTheme({ preset: key, mode: p.mode, colors: pickColors(p), texture: !!p.texture });
}

function sample(title) {
  return `<div class="cui-stack">
    <h2>${esc(title)}</h2>
    <nav class="cui-tabs"><a class="cui-tab active"><i class="fa-solid fa-hammer"></i> Professions</a><a class="cui-tab">Satchel</a><a class="cui-tab">Crafting</a></nav>
    <div class="cui-stats"><div class="cui-stat"><span>Treasury</span><b>1,240 gp</b></div><div class="cui-stat"><span>Net per turn</span><b class="cui-good">+35</b></div><div class="cui-stat"><span>Threats</span><b class="cui-bad">2</b></div></div>
    <article class="cui-card">
      <header class="cui-card-head"><span class="cui-icon"><i class="fa-solid fa-flask"></i></span><div class="cui-grow"><h3>Alchemy</h3><span class="cui-sub">Journeyman, +3</span></div><span class="cui-pill accent">Ready to train</span></header>
      <div class="cui-bar"><i style="width:70%"></i></div>
      <span class="cui-sub">21 of 30 points to Expert</span>
      <div class="cui-need ok"><i class="fa-solid fa-sack"></i><span>Herbs (tier 1 or better), GP</span><b>40 / 25</b><i class="fa-solid fa-check"></i></div>
      <div class="cui-need no"><i class="fa-solid fa-flask"></i><span>Dustbloom</span><b>0 / 1</b><i class="fa-solid fa-xmark"></i></div>
      <div class="cui-row"><button class="cui-btn primary big cui-grow" type="button"><i class="fa-solid fa-hammer"></i> Craft</button><button class="cui-btn" type="button">Later</button><button class="cui-btn danger" type="button"><i class="fa-solid fa-trash"></i></button><button class="cui-btn ghost" type="button">Cancel</button></div>
    </article>
    <div class="cui-row"><span class="cui-pill">Common</span><span class="cui-pill good">Success</span><span class="cui-pill warn">Spoils in 1 day</span><span class="cui-pill bad">Broken</span></div>
    <div class="cui-chips"><a class="cui-chip on">All</a><a class="cui-chip"><i class="fa-solid fa-flask"></i> Alchemy</a><a class="cui-chip">Cooking</a></div>
    <div class="cui-form">
      <label class="cui-field">Name<input type="text" value="Silverleaf Grove"></label>
      <label class="cui-field">Rarity<select><option>Uncommon</option></select></label>
      <label class="cui-field wide">Notes<textarea rows="2">A sheltered glade.</textarea></label>
      <label class="cui-check"><input type="checkbox" checked> The party knows it</label>
    </div>
    <ul class="cui-list"><li class="cui-item selectable on"><i class="fa-solid fa-leaf"></i><span class="cui-grow">Wild sage <span class="cui-sub">Home</span></span><span class="cui-pill">×3</span></li>
      <li class="cui-item selectable"><i class="fa-solid fa-gem"></i><span class="cui-grow">Silver ore <span class="cui-sub">Frontier</span></span><span class="cui-pill">×1</span></li></ul>
    <dl class="cui-facts"><dt>Worth</dt><dd>25 GP each</dd><dt>From</dt><dd>Herbalism</dd></dl>
    <table class="cui-table"><thead><tr><th>Faction</th><th>Standing</th></tr></thead><tbody><tr><td>Stormwind</td><td class="cui-good">Honored</td></tr><tr><td>Defias</td><td class="cui-bad">Hostile</td></tr></tbody></table>
    <div class="cui-notice warn"><i class="fa-solid fa-triangle-exclamation"></i><span>Not proficient with Alchemist's Supplies: disadvantage.</span></div>
    <div class="cui-empty"><i class="fa-solid fa-hammer"></i><div><h3>No professions yet</h3><p>You learn a profession from a trainer.</p></div></div>
    <details class="cui-fold" open><summary><i class="fa-solid fa-utensils"></i> Meals and remedies</summary><div class="cui-fold-body"><span class="cui-sub">Nothing to serve.</span></div></details>
    <footer class="cui-foot"><span class="cui-grow">Pick a node.</span><button class="cui-btn" type="button">Cancel</button><button class="cui-btn primary" type="button">Send</button></footer>
  </div>`;
}

export class KitPreview extends ApplicationV2 {
  static DEFAULT_OPTIONS = { id: "cs-kit-preview", classes: ["cs-kit-preview"], window: { title: "UI kit preview", icon: "fa-solid fa-swatchbook", resizable: true },
    position: { width: 1100, height: 760 } };
  left = "ddbDark";
  right = "ddbLight";

  async _renderHTML() {
    const opts = (cur) => Object.entries(PRESETS).map(([k, p]) => `<option value="${k}" ${k === cur ? "selected" : ""}>${esc(p.label)}</option>`).join("");
    const pane = (side, key) => {
      const vars = Object.entries(uiVars(themeOf(key))).map(([k, v]) => `${k}:${v}`).join(";");
      return `<section class="cui cui-window cs-kit-pane" style="${esc(vars)}">
        <div class="cs-kit-pick"><select data-side="${side}">${opts(key)}</select></div>${sample(PRESETS[key]?.label ?? key)}</section>`;
    };
    const root = document.createElement("div");
    root.className = "cs-kit-root";
    root.innerHTML = pane("left", this.left) + pane("right", this.right);
    return root;
  }
  _replaceHTML(result, content) {
    content.replaceChildren(result);
    result.querySelectorAll("[data-side]").forEach((s) => s.addEventListener("change", () => { this[s.dataset.side] = s.value; this.render(); }));
  }
}
