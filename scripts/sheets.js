/**
 * Custom Sheets — Foundry v14 / dnd5e 6. (Was "Stormdagger: Classic Sheets"; see migrate.js.)
 *
 * Registers the "Custom Sheets" character and NPC sheets. They ARE dnd5e's own sheets (subclasses), so every
 * roll, drag & drop, context menu, header button (Paper Doll included) and pop-out keeps working. After each
 * render, the layout engine rearranges dnd5e's elements into the Classic header and the user's own layout.
 * Vehicles, groups and encounters keep dnd5e's layout and just get the colours.
 */
import { MOD, OLD_MOD, SHEET_SIZE, buildCss, rootCss, themeVars, uiVars, normalizeWorld, normalizeTheme } from "./theme.js";
import { SHEET_TYPES, BLOCKS, normalizeLayout } from "./blocks.js";
import { createState, applyLayout, showTab, blocksOnTab } from "./layout-dom.js";
import { ClassicSheetsConfig } from "./config-app.js";
import { KitPreview } from "./kit-preview.js";
import { migrateFromStormdagger } from "./migrate.js";
import { renderTurnBar, registerTurnEconomy } from "./turn-economy.js";
import { enhanceInventory } from "./inventory.js";
import { AddItemsWindow, registerShop } from "./shop.js";
import { enhanceSpells, registerSpellGuard, loadBuilderPrep } from "./spells.js";
import { renderStatblock } from "./statblock.js";
import { registerLoot } from "./loot.js";
import { renderModuleBlock, loadModuleBlocks, MODULE_BLOCK_IDS } from "./module-blocks.js";
import { renderCombatView } from "./combat-view.js";
import { renderHeaderWidget, renderSenses } from "./header-widgets.js";
import { applyDescriptionMode, DESC_MODES, DEFAULT_DESC_MODE, rowDocument } from "./descriptions.js";
import { openDetails, refreshDetails, closeDetails } from "./details-panel.js";
import { applyBlockOptions, settingsButton } from "./block-options.js";
import { LayoutLibrary } from "./presets.js";
import "./flash-rolls.js";

const STYLE_ID = "sd-classic-theme";
const SKIN_TYPES = ["vehicle", "group", "encounter"];

/* ------------------------------------------------------------------ */
/* Settings                                                            */
/* ------------------------------------------------------------------ */

let preview = null; // live preview from the settings window: { world, personal }

export function worldSettings() {
  if (preview?.world) return normalizeWorld(preview.world);
  try { return normalizeWorld(game.settings.get(MOD, "world")); } catch { return normalizeWorld({}); }
}
export function personalSettings() {
  if (preview?.personal) return preview.personal;
  try { return game.settings.get(MOD, "personal") ?? {}; } catch { return {}; }
}

/** The theme in effect on this client: the player's own look, else the default look (the GM's world theme). */
export function activeTheme() {
  const w = worldSettings(), p = personalSettings();
  if (p.useOwnTheme && p.theme) return normalizeTheme(p.theme);
  return w.theme;
}
function classicOn() { return worldSettings().enabled && personalSettings().enabled !== false; }
/** How item descriptions open for this player: "panel" (the default since round 2), "both", "hover" or "dropdown". */
export function descriptionMode() { const m = personalSettings().descriptions; return m in DESC_MODES ? m : DEFAULT_DESC_MODE; }

/* Rows each user has hidden from an actor's combat view (per user, follows them to any device). */
function hiddenActions(actor) {
  return new Set(game.user.getFlag(MOD, `hiddenActions.${actor.id}`) ?? []);
}
function actionOrder(actor) { return game.user.getFlag(MOD, `actionOrder.${actor.id}`) ?? []; }
async function setActionOrder(actor, ids) {
  if (!ids.length) return game.user.unsetFlag(MOD, `actionOrder.${actor.id}`);
  return game.user.setFlag(MOD, `actionOrder.${actor.id}`, ids);
}
async function setHiddenAction(actor, itemId, hide) {
  const set = hiddenActions(actor);
  if (hide) set.add(itemId); else set.delete(itemId);
  await game.user.setFlag(MOD, `hiddenActions.${actor.id}`, [...set]);
}

/* ------------------------------------------------------------------ */
/* Small helpers for the default layout                                */
/* ------------------------------------------------------------------ */

/** Skills in alphabetical order by their (translated) name, whatever order dnd5e listed them in. */
function sortSkills(box) {
  const items = [...(box?.querySelectorAll("li[data-key]") ?? [])];
  if (items.length < 2) return;
  const name = (li) => (li.querySelector(".label, .name")?.textContent ?? li.dataset.key).trim();
  const list = items[0].parentElement;
  const sorted = [...items].sort((a, b) => name(a).localeCompare(name(b), game.i18n?.lang));
  if (sorted.every((li, i) => li === items[i])) return;
  for (const li of sorted) list.append(li);
}

/**
 * The Notes block (round 2): two text boxes kept on the character (flags), for whoever owns it.
 */
function renderNotes(actor, editable) {
  const wrap = document.createElement("div");
  wrap.className = "sd-notes";
  const notes = actor.getFlag(MOD, "notes") ?? {};
  for (const [key, label, hint] of [["session", "Session notes", "What happened, what you owe, what to follow up"], ["people", "People and places", "Allies, enemies, organisations, places to remember"]]) {
    const box = document.createElement("label");
    box.className = "sd-note";
    const t = document.createElement("span");
    t.className = "sd-note-title";
    t.textContent = label;
    const ta = document.createElement("textarea");
    ta.value = notes[key] ?? "";
    ta.placeholder = hint;
    ta.disabled = !editable;
    ta.addEventListener("change", () => actor.setFlag(MOD, `notes.${key}`, ta.value));
    ta.addEventListener("keydown", (e) => e.stopPropagation());
    box.append(t, ta);
    wrap.append(box);
  }
  return wrap;
}

/**
 * Words on the buttons people couldn't read (round 2): the rest and inspiration buttons in the header, and every
 * button in the window's title bar except Foundry's ⋮ menu. Idempotent; runs after every render.
 */
function labelButtons(app) {
  const el = app.element;
  const add = (btn, text) => {
    if (!btn || !text) return;
    let span = btn.querySelector(":scope > .sd-btn-label");
    if (!span) { span = document.createElement("span"); span.className = "sd-btn-label"; btn.append(span); }
    span.textContent = text;
    btn.classList.add("sd-labelled");
  };
  el.querySelectorAll(".sd-slot.sd-rests button[data-action=rest]").forEach((b) => add(b, b.dataset.type === "long" ? "Long rest" : "Short rest"));
  const insp = el.querySelector(".sd-slot.sd-inspiration .inspiration");
  if (insp) add(insp, "Inspiration");
  const header = el.querySelector(":scope > .window-header");
  if (!header) return;
  // Other modules (the Character Builder, Paper Doll) add their title-bar buttons after the sheet draws: label those too.
  if (!app._sdHeaderObs) {
    app._sdHeaderObs = new MutationObserver(() => labelButtons(app));
    app._sdHeaderObs.observe(header, { childList: true });
  }
  const WORDS = { close: "Close", copyUuid: "ID", openWarnings: "Warnings", configureSheet: "Sheet", configurePrototypeToken: "Token", showArtwork: "Art" };
  for (const b of header.querySelectorAll(":scope > button.header-control")) {
    if (b.dataset.action === "toggleControls") continue;
    const raw = WORDS[b.dataset.action] ?? b.dataset.tooltip ?? b.getAttribute("aria-label") ?? "";
    add(b, raw ? game.i18n.localize(raw) : "");
  }
  // dnd5e's play / edit switch.
  const slider = header.querySelector(":scope > slide-toggle.mode-slider, :scope > .mode-slider");
  if (slider && !header.querySelector(":scope > .sd-mode-label")) {
    const lab = document.createElement("span");
    lab.className = "sd-mode-label";
    lab.textContent = "Edit sheet";
    slider.after(lab);
  }
}

/** The title bar's own buttons (round 2): Edit layout (arranging) and Look (the player's own look). */
function titleButtons(app, onArrange) {
  const header = app.element.querySelector(":scope > .window-header");
  if (!header) return;
  const anchor = header.querySelector(':scope > [data-action="toggleControls"]');
  const make = (cls, ico, text, fn) => {
    let b = header.querySelector(`:scope > .${cls}`);
    if (!b) {
      b = document.createElement("button");
      b.type = "button";
      b.className = `header-control sd-title-btn ${cls}`;
      b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); fn(); });
      if (anchor) anchor.before(b); else header.append(b);
    }
    b.innerHTML = `<i class="${ico}" inert></i><span class="sd-btn-label">${text}</span>`;
    return b;
  };
  const arranging = !!app._sd.arrange;
  make("sd-edit-layout", arranging ? "fa-solid fa-check" : "fa-solid fa-pen-ruler", arranging ? "Done" : "Edit layout", () => onArrange(!app._sd.arrange))
    .classList.toggle("active", arranging);
  make("sd-look", "fa-solid fa-palette", "Look", () => game.modules.get(MOD).api?.openLook?.());
}

/** Remember the last tab each person used on each character (opens there next time). */
const tabTimers = {};
function rememberTab(actor, id) {
  clearTimeout(tabTimers[actor.id]);
  tabTimers[actor.id] = setTimeout(() => game.user.setFlag(MOD, `lastTab.${actor.id}`, id).catch(() => {}), 800);
}

/**
 * "Level up ready" banner when the Character Builder says a level is waiting: enough XP (its default), or a level the
 * GM granted. Opens the builder's Level Up. Nothing without the builder, for characters it hasn't built, or at the cap.
 */
function levelUpBanner(actor) {
  const cbMod = game.modules.get("character-builder");
  if (!cbMod?.active || !actor?.isOwner || !actor.getFlag("character-builder", "applied")) return null;
  const get = (k, d) => { try { return game.settings.get("character-builder", k); } catch { return d; } };
  const level = Number(actor.system.details?.level) || 0;
  if (level >= (Number(get("levelCap", 20)) || 20)) return null;
  const trigger = get("levelUpTrigger", "xp");
  const xp = actor.system.details?.xp ?? {};
  const ready = trigger === "gm" ? (Number(actor.getFlag("character-builder", "levelGrants")) || 0) > 0
    : trigger === "xp" ? Number(xp.max) > 0 && Number(xp.value) >= Number(xp.max) : false;
  if (!ready) return null;
  const b = document.createElement("button");
  b.type = "button";
  b.className = "sd-levelup";
  b.innerHTML = `<i class="fa-solid fa-arrow-up-right-dots" inert></i> Level ${level + 1} ready: level up`;
  b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); cbMod.api?.open?.(actor, "levelup"); });
  return b;
}

/** The D&D Beyond frame spells some labels out (Strength, Walking / Speed) and leaves out what other boxes show. */
function finishDdbFrame(app, ddb) {
  const el = app.element;
  el.classList.toggle("sd-editmode", !!app.isEditMode);
  if (!ddb) return;
  for (const box of el.querySelectorAll(".sd-root .ability-score[data-ability]")) {
    const label = box.querySelector(".label");
    if (label) label.dataset.full = game.i18n.localize(CONFIG.DND5E.abilities[box.dataset.ability]?.label ?? box.dataset.ability);
  }
  const relabel = (key, text) => { const l = el.querySelector(`.sd-stat-${key} > .sd-stat-label`); if (l) l.textContent = text; };
  relabel("speed", el.querySelector(".sd-stat-speed .sd-wv")?.dataset.moving ?? "Walking");
  relabel("ac", "Armor");
  relabel("inspiration", "Heroic");
  relabel("conditions", "Conditions");
  // Senses and defenses have boxes of their own; dnd5e's groups for them come back while editing (they hold the gears).
  const elsewhere = ".fa-eye, .fa-shield-halved, .fa-shield, .fa-heart-crack, dnd5e-icon[src*='rosa-shield']";
  for (const g of el.querySelectorAll(".sd-block-traits .pills-group")) g.classList.toggle("sd-shown-elsewhere", !!g.querySelector(":scope > h3")?.querySelector(elsewhere));
  const skills = el.querySelector(".sd-block-skills .skills");
  if (skills && !skills.querySelector(".sd-skill-head")) {
    const head = document.createElement("div");
    head.className = "sd-skill-head";
    head.innerHTML = "<span>Prof</span><span>Mod</span><span>Skill</span><span>Bonus</span>";
    skills.querySelector("ul")?.before(head);
  }
}

/** Width a sheet needs to show the D&D Beyond layout side by side; narrower windows stack it. */
const DDB_SIZE = { width: 1180, height: 900 };
/** The first time someone opens a sheet in the D&D Beyond layout, make the window wide enough. After that their own size stands. */
function widenOnce(app) {
  if (game.user.getFlag(MOD, "ddbSized") || (app.position.width ?? 0) >= 1040) return;
  app.setPosition({ width: Math.min(DDB_SIZE.width, window.innerWidth - 40), height: Math.min(DDB_SIZE.height, window.innerHeight - 40), left: undefined, top: undefined });
  game.user.setFlag(MOD, "ddbSized", true).catch(() => {});
}

/* ------------------------------------------------------------------ */
/* Per-user layouts                                                    */
/* ------------------------------------------------------------------ */

const layoutCache = {};
const saveTimers = {};

function savedDefault(type) {
  try { return game.settings.get(MOD, "defaultLayouts")?.[type] ?? null; } catch { return null; }
}
export function userLayout(type) {
  if (layoutCache[type]) return layoutCache[type];
  const mine = game.user.getFlag(MOD, `layouts.${type}`);
  return normalizeLayout(type, mine ?? savedDefault(type));
}
function storeLayout(type, layout) {
  layoutCache[type] = normalizeLayout(type, layout);
  clearTimeout(saveTimers[type]);
  saveTimers[type] = setTimeout(() => {
    game.user.setFlag(MOD, `layouts.${type}`, foundry.utils.deepClone(layoutCache[type]))
      .catch((e) => console.error(`${MOD} | couldn't save your layout`, e));
  }, 600);
}
async function resetLayout(type) {
  clearTimeout(saveTimers[type]);
  delete layoutCache[type];
  await game.user.unsetFlag(MOD, `layouts.${type}`);
}
async function makeDefault(type, layout) {
  const all = foundry.utils.deepClone(game.settings.get(MOD, "defaultLayouts") ?? {});
  all[type] = normalizeLayout(type, layout);
  await game.settings.set(MOD, "defaultLayouts", all);
  ui.notifications.info(`This ${type === "npc" ? "NPC" : "character"} layout is now the default for everyone who hasn't arranged their own.`);
}

/**
 * Round 2 (layout version 6): the new default layout replaces each person's saved layout once. Their old one is kept
 * and comes back with "Restore my old layout" in Edit layout. The GM's world default is set aside the same way.
 */
async function adoptRound2Layouts() {
  for (const type of SHEET_TYPES) {
    const mine = game.user.getFlag(MOD, `layouts.${type}`);
    if (type === "character" && mine && (Number(mine.version) || 1) < 6) {
      await game.user.setFlag(MOD, `layoutsOld.${type}`, mine);
      await game.user.unsetFlag(MOD, `layouts.${type}`);
      delete layoutCache[type];
      ui.notifications.info("Custom Sheets has a new character layout. Your old one is kept: Edit layout, then Restore my old layout.");
    }
  }
  if (!game.user.isGM) return;
  const world = foundry.utils.deepClone(game.settings.get(MOD, "defaultLayouts") ?? {});
  if (world.character && (Number(world.character.version) || 1) < 6) {
    const old = foundry.utils.deepClone(game.settings.get(MOD, "defaultLayoutsOld") ?? {});
    old.character = world.character;
    await game.settings.set(MOD, "defaultLayoutsOld", old);
    delete world.character;
    await game.settings.set(MOD, "defaultLayouts", world);
  }
}
async function restoreOldLayout(type) {
  const old = game.user.getFlag(MOD, `layoutsOld.${type}`);
  if (!old) return;
  clearTimeout(saveTimers[type]);
  delete layoutCache[type];
  await game.user.setFlag(MOD, `layouts.${type}`, { ...old, version: 6 });
  await game.user.unsetFlag(MOD, `layoutsOld.${type}`);
}

/** Re-render every open Classic sheet of a type (layout is per user, so all of this user's sheets follow). */
function rerender(type) {
  for (const app of foundry.applications.instances.values()) {
    if (app._sd && app.document?.type === type) app._sdApply();
  }
}

/* ------------------------------------------------------------------ */
/* Theme stylesheet (main window and every popped-out window)          */
/* ------------------------------------------------------------------ */

function writeStyle(doc) {
  let el = doc.getElementById(STYLE_ID);
  if (!el) {
    el = doc.createElement("style");
    el.id = STYLE_ID;
    doc.head.append(el);
  }
  // The sheets' own variables, and the shared tokens (--ui-*) every campaign module's windows use.
  el.textContent = `${buildCss(activeTheme())}\n${rootCss(activeTheme())}`;
}
function writeAllStyles() {
  writeStyle(document);
  Hooks.callAll(`${MOD}.theme`, themeVars(activeTheme()));
  for (const { window: win } of foundry.applications.detached?.windows?.values() ?? []) {
    try { writeStyle(win.document); } catch { /* window closing */ }
  }
}

function applyThemeClasses(el, on, app) {
  app._sdOrigTheme ??= [...el.classList].find((c) => c === "theme-light" || c === "theme-dark") ?? "";
  el.classList.toggle("sd-classic", on);
  el.classList.remove("theme-light", "theme-dark");
  if (on) el.classList.add("themed", activeTheme().mode === "dark" ? "theme-dark" : "theme-light");
  else if (app._sdOrigTheme) el.classList.add(app._sdOrigTheme);
  // Personal: which number is big in the ability boxes.
  el.classList.toggle("sd-big-score", on && personalSettings().bigNumber === "score");
}

/** Refresh theme + every open sheet (after a settings change or during a preview). */
export function refreshAll() {
  writeAllStyles();
  for (const app of foundry.applications.instances.values()) {
    if (app._sd) app._sdApply();
    else if (isSkinnable(app)) skinSheet(app);
  }
}
export function setPreview(p) { preview = p; refreshAll(); }

/* ------------------------------------------------------------------ */
/* The Classic sheet classes                                           */
/* ------------------------------------------------------------------ */

function makeClassicSheet(Base, type) {
  return class ClassicSheet extends Base {
    static DEFAULT_OPTIONS = {
      classes: ["sd-sheet", `sd-type-${type}`],
      position: { ...SHEET_SIZE[type] }
    };

    _sd = createState();

    /** @override */
    _onFirstRender(context, options) {
      const r = super._onFirstRender?.(context, options);
      // A Combat-view row dropped back onto its own sheet must not add a duplicate item: swallow that drop
      // before dnd5e's drop handler sees it.
      const block = (event) => {
        if (!this.element.classList.contains("sd-cv-dragging")) return;
        if (event.target.closest?.(".sd-cv-list")) return;   // reordering inside the Combat view
        event.preventDefault();
        event.stopPropagation();
        if (event.type === "drop") this.element.classList.remove("sd-cv-dragging");
      };
      this.element.addEventListener("dragover", block, true);
      this.element.addEventListener("drop", block, true);
      // Side panel (round 2): clicking a name opens its details; the picture and the labelled button still roll.
      this.element.addEventListener("click", (event) => {
        if (descriptionMode() !== "panel" || this._sd?.arrange) return;
        const t = event.target;
        if (t.closest(".sd-detail, img, figure, input, select, textarea, a.adjustment-button, .sd-use-btn, .item-controls, .sd-cv-tools, .sd-cv-img")) return;
        const nameEl = t.closest(".item-name, .name-stacked, .sd-cv-name");
        if (!nameEl) return;
        const li = nameEl.closest("li[data-item-id], li[data-effect-id], li[data-uuid]");
        if (!li) return;
        const doc = rowDocument(li, this.document);
        if (!doc) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        openDetails(this, doc);
      }, true);
      return r;
    }

    /** @override */
    async _onRender(context, options) {
      await super._onRender(context, options);
      try { this._sdApply(); } catch (e) { console.error(`${MOD} | layout failed for ${this.document?.name}`, e); }
    }

    /** Arrange dnd5e's freshly rendered pieces into the Classic layout. */
    _sdApply() {
      const el = this.element;
      if (!el) return;
      const on = classicOn();
      applyThemeClasses(el, on, this);
      el.classList.toggle("sd-off", !on);
      if (!on) return;
      const actor = this.document;
      const descMode = descriptionMode();
      // Open on the tab this person last used on this character.
      if (this._sd.activeTab === undefined || this._sd.activeTab === null) this._sd.activeTab = game.user.getFlag(MOD, `lastTab.${actor.id}`) ?? null;
      const layout = userLayout(type), ddb = layout.frame === "ddb";
      applyLayout(el, type, this._sd, layout, {
        species: () => actor.system.details?.race?.name ?? "",
        renderBanner: () => (type === "character" ? levelUpBanner(actor) : null),
        canMakeDefault: game.user.isGM,
        canArrange: false,
        // No spells and no spellcasting: no Spells page (a fighter, a monk, a goblin).
        blockVisible: (id) => id !== "spells" || actor.items.some((i) => i.type === "spell")
          || Object.keys(actor.spellcastingClasses ?? {}).length > 0 || (type === "npc" && !!actor.system.attributes?.spellcasting),
        blockSettings: (id, label) => settingsButton(actor, id, label, () => this._sdApply()),
        onLibrary: () => LayoutLibrary.open({ type, actor, current: () => userLayout(type),
          apply: async (layout) => { storeLayout(type, layout); rerender(type); } }),
        onRestoreOld: game.user.getFlag(MOD, `layoutsOld.${type}`) ? async () => { await restoreOldLayout(type); rerender(type); } : null,
        renderBlock: (id) => {
          if (MODULE_BLOCK_IDS.includes(id)) return renderModuleBlock(actor, id);
          if (id === "notes") return renderNotes(actor, this.isEditable);
          if (id === "senses") return renderSenses(actor);
          if (id !== "actions") return null;
          const wrap = document.createElement("div");
          wrap.className = "sd-cv-wrap";
          wrap.append(renderTurnBar(actor, this.isEditable), renderCombatView({
            actor, descMode, ddb,
            view: (this._sdCombat ??= {}),
            hidden: hiddenActions(actor),
            editMode: !!(this.isEditable && this.isEditMode),
            setHidden: async (itemId, hide) => { await setHiddenAction(actor, itemId, hide); this._sdApply(); },
            order: actionOrder(actor),
            setOrder: async (ids) => { await setActionOrder(actor, ids); this._sdApply(); }
          }));
          return wrap;
        },
        renderWidget: (key) => renderHeaderWidget(actor, key, { editable: this.isEditable, frame: layout.frame }),
        onChange: (layout) => { storeLayout(type, layout); rerender(type); },
        onTab: (id) => { showTab(this._sd, id); this._sdSyncCreate(); rememberTab(actor, id); },
        onArrange: (on2) => { this._sd.arrange = on2; this._sdApply(); },
        onReset: async () => { await resetLayout(type); rerender(type); },
        onMakeDefault: (layout) => makeDefault(type, layout)
      });
      applyDescriptionMode(this._sd.root, descMode, (this._sdDesc ??= {}), Object.values(this._sd.pieces.blocks));
      sortSkills(this._sd.pieces.blocks.skills);
      finishDdbFrame(this, ddb);
      if (ddb) widenOnce(this);
      this._sdInventory();
      if (type === "character") enhanceSpells(this.document, this._sd.pieces.blocks.spells, this.isEditable);
      if (type === "npc") this._sdStatblock();
      applyBlockOptions(this, !!this._sd.arrange);
      this._sdSyncCreate();
      this._sdPaperDollButton();
      titleButtons(this, (on2) => { this._sd.arrange = on2; this._sdApply(); });
      labelButtons(this);
      // Keep the details panel on what it showed (a charge used, an item equipped…), or close it if that's gone.
      const shown = this._sdDetail;
      if (shown?.documentName === "Item" && !actor.items.get(shown.id)) closeDetails(this);
      else refreshDetails(this);
    }

    /**
     * NPCs open on the statblock (the design's "statblock first"); the scroll button in the title bar switches to the
     * full sheet and back for as long as the window is open.
     */
    _sdStatblock() {
      const el = this.element;
      this._sdStatMode ??= true;
      // Edit mode always shows the full sheet (that's where things are edited); leaving it returns to the statblock.
      const show = this._sdStatMode && !this.isEditMode;
      el.classList.toggle("sd-statmode", show);
      const header = el.querySelector(":scope > .window-header");
      let btn = header?.querySelector(":scope > .sd-sb-toggle");
      if (header && !btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "header-control icon sd-sb-toggle";
        btn.addEventListener("click", (event) => { event.preventDefault(); event.stopPropagation(); this._sdStatMode = !this._sdStatMode; this._sdApply(); });
        const anchor = header.querySelector(':scope > [data-action="toggleControls"]');
        if (anchor) anchor.before(btn); else header.append(btn);
      }
      if (btn) {
        btn.hidden = !!this.isEditMode;
        btn.className = `header-control icon sd-sb-toggle fa-solid ${show ? "fa-table-list" : "fa-scroll"}`;
        btn.dataset.tooltip = show ? "Full sheet" : "Statblock";
        btn.setAttribute("aria-label", btn.dataset.tooltip);
      }
      const content = el.querySelector(":scope > .window-content");
      let host = content.querySelector(":scope > .sd-statblock-host");
      if (!show) { host?.replaceChildren(); return; }
      if (!host) { host = document.createElement("div"); host.className = "sd-statblock-host"; content.append(host); }
      const token = (this._sdSbToken = (this._sdSbToken ?? 0) + 1);
      const keep = host.scrollTop;
      renderStatblock(this.document, { editable: this.isEditable, conditions: renderHeaderWidget(this.document, "conditions", { editable: this.isEditable }),
        openDetails: (doc) => openDetails(this, doc) })
        .then((sb) => { if (token !== this._sdSbToken) return; host.replaceChildren(sb); host.scrollTop = keep; })
        .catch((e) => console.error(`${MOD} | statblock for ${this.document.name}`, e));
    }

    /** Inline containers and the "Add items" button in the inventory block. */
    _sdInventory() {
      const inv = this._sd.pieces.blocks.inventory;
      if (!inv) return;
      // The coins button: a word, not just a coin icon.
      const coinBtn = inv.querySelector('.currency [data-action="currency"]');
      if (coinBtn && !coinBtn.querySelector(".sd-btn-label")) {
        const sp = document.createElement("span"); sp.className = "sd-btn-label"; sp.textContent = "Coins"; coinBtn.append(sp);
      }
      enhanceInventory(this.document, inv, (this._sdInv ??= {}), this.isEditable);
      inv.querySelector(":scope .sd-additems")?.remove();
      if (!this.document.isOwner) return;
      const bar = document.createElement("div");
      bar.className = "sd-additems";
      const b = document.createElement("button");
      b.type = "button";
      b.innerHTML = `<i class="fa-solid fa-cart-plus" inert></i> Add items`;
      b.dataset.tooltip = "Search every item in the books and send a purchase request to the GM";
      b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); AddItemsWindow.open(this.document); });
      bar.append(b);
      (inv.querySelector(".sd-wrap, .tab-body") ?? inv).prepend(bar);
    }

    /** A visible Paper Doll button in the title bar (Paper Doll itself only adds one to the ⋮ menu). */
    _sdPaperDollButton() {
      const header = this.element.querySelector(":scope > .window-header");
      const PaperDoll = ui.paperDoll;
      const active = game.modules.get("fvtt-paper-doll-ui")?.active && typeof PaperDoll === "function";
      let btn = header?.querySelector(":scope > .sd-paper-doll");
      if (!header || !active) return btn?.remove();
      if (btn) return;
      btn = document.createElement("button");
      btn.type = "button";
      btn.className = "header-control icon fa-solid fa-person sd-paper-doll";
      btn.dataset.tooltip = "Paper Doll";
      btn.setAttribute("aria-label", "Paper Doll");
      btn.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        const actor = this.document;
        const open = [...foundry.applications.instances.values()].find((w) => w instanceof PaperDoll && w.actor === actor);
        if (open) open.close();
        else new PaperDoll(actor).render(true);
      });
      const anchor = header.querySelector(':scope > [data-action="toggleControls"]');
      if (anchor) anchor.before(btn); else header.append(btn);
    }

    /** Point dnd5e's "+" button at the kind of thing shown on this page (inventory, spells, features…). */
    _sdSyncCreate() {
      const ids = blocksOnTab(this._sd, this._sd.activeTab);
      const target = ids.map((id) => BLOCKS[type][id]?.dnd5eTab).find(Boolean);
      if (target) this.tabGroups.primary = target;
      this.element.classList.toggle("sd-no-create", !target || this._sd.arrange);
    }
  };
}

/* ------------------------------------------------------------------ */
/* Colours for vehicle, group and encounter sheets                     */
/* ------------------------------------------------------------------ */

function isSkinnable(app) {
  return app?.document?.documentName === "Actor" && SKIN_TYPES.includes(app.document.type)
    && app.element?.classList?.contains("dnd5e2");
}
function skinSheet(app) {
  const on = classicOn() && worldSettings().skinOtherTypes;
  applyThemeClasses(app.element, on, app);
  app.element.classList.toggle("sd-skin", on);
}

/* ------------------------------------------------------------------ */
/* Registration                                                        */
/* ------------------------------------------------------------------ */

Hooks.once("init", () => {
  registerTurnEconomy();
  registerShop();
  registerSpellGuard();
  registerLoot();
  game.settings.register(MOD, "world", { scope: "world", config: false, type: Object, default: {}, onChange: () => refreshAll() });
  game.settings.register(MOD, "defaultLayouts", { scope: "world", config: false, type: Object, default: {} });
  game.settings.register(MOD, "defaultLayoutsOld", { scope: "world", config: false, type: Object, default: {} });
  // Each player's own look and options (3.8: per player, following them to any device; was per browser).
  game.settings.register(MOD, "personal", { scope: "user", config: false, type: Object, default: {}, onChange: () => { refreshAll(); writeAllStyles(); } });
  game.settings.register(MOD, "migrated", { scope: "world", config: false, type: Boolean, default: false });
  game.settings.registerMenu(MOD, "configure", {
    name: "Custom Sheets", label: "Colours, fonts & options", hint: "Theme presets, colours, fonts, spacing and portrait for the Custom Sheets. Arrange each sheet's tabs and blocks with the Arrange button on the sheet itself.",
    icon: "fa-solid fa-palette", type: ClassicSheetsConfig, restricted: false
  });

  const sheets = globalThis.dnd5e?.applications?.actor;
  if (!sheets) return console.error(`${MOD} | dnd5e sheet classes not found; Custom Sheets not registered.`);
  const { DocumentSheetConfig } = foundry.applications.apps;
  const pairs = { character: sheets.CharacterActorSheet, npc: sheets.NPCActorSheet };
  for (const type of SHEET_TYPES) {
    const Sheet = makeClassicSheet(pairs[type], type);
    Object.defineProperty(Sheet, "name", { value: `CustomSheets${type === "npc" ? "NPC" : "Character"}Sheet` });
    DocumentSheetConfig.registerSheet(Actor, MOD, Sheet, {
      types: [type], makeDefault: true, label: `Custom Sheets (${type === "npc" ? "NPC" : "Character"})`
    });
  }
});

Hooks.once("ready", async () => {
  // Theme first: the steps below wait on the server and on other modules, and a sheet opened before the theme is
  // written has no background. It is written again after them, in case the migration changed this player's look.
  try { writeAllStyles(); } catch (e) { console.error(`${MOD} | couldn't write the sheet theme`, e); }
  await migrateFromStormdagger().catch(e => console.error(`${MOD} | migration from ${OLD_MOD}`, e));
  await adoptRound2Layouts().catch(e => console.error(`${MOD} | new default layout`, e));
  await loadBuilderPrep();
  await loadModuleBlocks();
  try { writeAllStyles(); } catch (e) { console.error(`${MOD} | couldn't write the sheet theme`, e); }
  game.modules.get(MOD).api = { configure: () => new ClassicSheetsConfig().render(true), refresh: refreshAll, resetLayout,
    /** This user's sheet theme as CSS variables (--sd-bg, --sd-card, --sd-accent…); hook "custom-sheets.theme" on change. */
    themeVars: () => themeVars(activeTheme()), themeOn: () => classicOn(),
    /** The shared tokens (--ui-*) for this player's look; also on :root. Hook "custom-sheets.theme" on change. */
    uiVars: () => uiVars(activeTheme()),
    /** The player's look editor (the "Your look" button in Game Settings). */
    openLook: () => new ClassicSheetsConfig({ scope: "personal", panel: "theme" }).render(true),
    /** Every shared UI kit component (ui-kit.css) in two looks side by side. */
    kitPreview: () => new KitPreview().render(true) };
});

/* The shared UI kit (styles/ui-kit.css): any window or dialog with the class "cui-app" gets the kit's frame and root
   on its content (the same guarded hook the other campaign modules add). */
if ( !globalThis.__cuiFrameHook ) {
  globalThis.__cuiFrameHook = true;
  Hooks.on("renderApplicationV2", (app, element) => {
    const el = element instanceof HTMLElement ? element : app.element;
    if ( !el?.classList?.contains("cui-app") ) return;
    el.querySelector(":scope > .window-content")?.classList.add("cui", "cui-window");
  });
}

// Popped-out (detached) windows get their own copy of the theme, kept up to date by writeAllStyles().
Hooks.on("openDetachedWindow", (id, win) => { try { writeStyle(win.document); } catch (e) { console.warn(`${MOD} | couldn't theme popped-out window`, e); } });

Hooks.on("renderActorSheetV2", (app) => { if (!app._sd && isSkinnable(app)) skinSheet(app); });

// Palette button in the sheet's header menu.
Hooks.on("getHeaderControlsActorSheetV2", (app, controls) => {
  if (app?.document?.documentName !== "Actor" || game.system.id !== "dnd5e") return;
  if (!app._sd && !SKIN_TYPES.includes(app.document.type)) return;
  controls.push({ icon: "fa-solid fa-palette", label: "Sheet colours & fonts", action: "sdClassicSheets", onClick: () => new ClassicSheetsConfig().render(true) });
});

// "Your look" in the Game Settings sidebar, for everyone: the colours and fonts every campaign window uses for this player.
Hooks.on("renderSettings", (app, html) => {
  const root = html instanceof HTMLElement ? html : html[0];
  if (!root || root.querySelector(".cs-your-look")) return;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "cs-your-look";
  btn.innerHTML = `<i class="fa-solid fa-palette"></i> Your look`;
  btn.addEventListener("click", () => game.modules.get(MOD).api?.openLook?.());
  const anchor = root.querySelector("section.documentation, #settings-documentation, .settings-sidebar section") ?? root.querySelector("section");
  (anchor ?? root).prepend(btn);
});
