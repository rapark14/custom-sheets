/**
 * Custom Sheets — block catalog and layouts. No Foundry globals here, so it is testable on saved markup.
 *
 * The sheet is dnd5e's own sheet. dnd5e renders everything as usual into its (hidden) original structure,
 * then the layout engine moves each piece into the header or into a block on the user's layout. Moving the
 * real elements keeps every dnd5e roll, drag, context menu and input working.
 *
 * A source says where a piece lives in dnd5e's markup:
 *   sel     CSS selector inside the sheet's original markup (all matches are taken, in order)
 *   kids    true = move the matched element's children rather than the element itself (used for tab sections)
 *   wrap    wrapper elements recreated around the piece so dnd5e's own CSS still matches it, outermost first.
 *           Each entry is a class string, optionally with "@data-tab=x" to copy a data attribute.
 */

export const HEADER_SLOTS = {
  character: {
    portrait: { sel: ".sheet-body .sidebar .card .portrait", wrap: ["sidebar", "card"] },
    name: { sel: ".sheet-header > .left > .document-name" },
    subtitle: { sel: ".sheet-header > .left > .class" },
    level: { sel: ".sheet-header .level-badge" },
    inspiration: { sel: ".sheet-header .inspiration" },
    rests: { sel: ".sheet-header .sheet-header-buttons" },
    ac: { sel: ".sheet-body .sidebar .card .stats .ac-badge", wrap: ["sidebar", "card", "stats", "top"] },
    hp: { sel: ".sheet-body .sidebar .card .stats .meter-group:has(.hit-points)", wrap: ["sidebar", "card", "stats"] },
    abilities: { sel: ":scope > .window-content > .ability-scores" }
  },
  npc: {
    portrait: { sel: ".sheet-header > .left > .portrait" },
    name: { sel: ".sheet-header .stats .document-name" },
    subtitle: { sel: ".sheet-header .stats .labels" },
    rests: { sel: ".sheet-header .stats .sheet-header-buttons" },
    proficiency: { sel: ".sheet-header .stats .proficiency" },
    level: { sel: ".sheet-header .stats .cr-badge" },
    ac: { sel: ".sheet-header .vitals .ac-badge", wrap: ["vitals", "left ac"] },
    hp: { sel: ".sheet-header .vitals > .right", wrap: ["vitals"] },
    abilities: { sel: ".sheet-header .stats .ability-scores" }
  }
};

/**
 * Header widgets: the stat cells a person can place in the header's two rows.
 * `piece` widgets are dnd5e's own elements (moved, so they stay interactive); the rest are drawn by the module.
 */
export const HEADER_WIDGETS = {
  character: {
    level: { label: "Level", piece: "level" },
    ac: { label: "Armor class", piece: "ac" },
    hp: { label: "Hit points", piece: "hp", wide: true },
    hpAdjust: { label: "Heal / damage", noLabel: true, narrow: true },
    hpBox: { label: "Hit points (heal and damage box)", noLabel: true, wide: true },
    abilities: { label: "Ability scores", piece: "abilities", full: true },
    initiative: { label: "Initiative" },
    speed: { label: "Speed" },
    proficiency: { label: "Proficiency" },
    inspiration: { label: "Inspiration", piece: "inspiration" },
    defenses: { label: "Defenses", medium: true },
    spellDc: { label: "Spell save DC" },
    spellAttack: { label: "Spell attack" },
    passivePerception: { label: "Passive perception" },
    hitDice: { label: "Hit dice" },
    resources: { label: "Class resources", medium: true },
    deathSaves: { label: "Death saves", medium: true },
    exhaustion: { label: "Exhaustion", medium: true },
    spellSlots: { label: "Spell slots", medium: true },
    conditions: { label: "Conditions & concentration", medium: true }
  },
  npc: {
    level: { label: "Challenge", piece: "level" },
    ac: { label: "Armor class", piece: "ac" },
    hp: { label: "Hit points", piece: "hp", wide: true },
    hpAdjust: { label: "Heal / damage", noLabel: true, narrow: true },
    hpBox: { label: "Hit points (heal and damage box)", noLabel: true, wide: true },
    abilities: { label: "Ability scores", piece: "abilities", full: true },
    initiative: { label: "Initiative" },
    speed: { label: "Speed" },
    proficiency: { label: "Proficiency" },
    spellDc: { label: "Spell save DC" },
    spellAttack: { label: "Spell attack" },
    passivePerception: { label: "Passive perception" },
    legendary: { label: "Legendary actions", medium: true },
    deathSaves: { label: "Death saves", medium: true },
    exhaustion: { label: "Exhaustion", medium: true },
    spellSlots: { label: "Spell slots", medium: true },
    conditions: { label: "Conditions & concentration", medium: true }
  }
};
// top: beside the portrait; strip: the row under it; extra: a thin row for effects and resources.
export const HEADER_ROWS = ["top", "strip", "extra"];
const DEFAULT_HEADERS = {
  character: { top: ["hpBox"], strip: ["abilities", "ac", "initiative", "speed", "proficiency"], extra: ["conditions", "resources"] },
  npc: { top: ["level", "ac", "hp", "hpAdjust"], strip: ["abilities"], extra: [] }
};

const tab = (id) => ({ sel: `.sheet-body .tab-body > section.tab[data-tab="${id}"]`, kids: true, wrap: ["tab-body", `tab active @data-tab=${id}`] });

/** Blocks the user can place. `dnd5eTab` tells the sheet's "+" button what kind of item to create. */
export const BLOCKS = {
  character: {
    actions: { label: "Combat actions", title: "Combat Actions", icon: "fa-solid fa-swords", custom: true, sources: [] },
    favorites: { label: "Favorites", icon: "fa-solid fa-star", sources: [{ sel: ".sheet-body .sidebar .favorites", wrap: ["sidebar"] }] },
    combat: { label: "Initiative, speed & proficiency", title: "Combat", icon: "fa-solid fa-person-running", sources: [{ sel: ".sheet-body .sidebar .card .stats .lozenges", wrap: ["sidebar", "card", "stats"] }] },
    hitDice: { label: "Hit dice", title: "Hit Dice", icon: "fa-solid fa-dice-d10", sources: [{ sel: ".sheet-body .sidebar .card .stats .meter-group:has(.hit-dice)", wrap: ["sidebar", "card", "stats"] }] },
    deathSaves: { label: "Death saves", title: "Death Saves", icon: "fa-solid fa-skull", sources: [{ sel: ".sheet-body .sidebar .card .death-tray .death-saves", wrap: ["sidebar", "card", "death-tray open"] }] },
    exhaustion: { label: "Exhaustion", title: true, icon: "fa-solid fa-face-tired", sources: [{ sel: ".sheet-body .sidebar .card .stats .top > .pips", wrap: ["sidebar", "card", "stats", "top"] }] },
    saves: { label: "Saving throws", icon: "fa-solid fa-shield-heart", sources: [{ sel: '.tab[data-tab="details"] filigree-box.saves', wrap: ["tab-body", "tab active @data-tab=details"] }] },
    senses: { label: "Passive senses", title: "Senses", icon: "fa-solid fa-eye", custom: true, sources: [] },
    skills: { label: "Skills", icon: "fa-solid fa-list-check", sources: [{ sel: '.tab[data-tab="details"] filigree-box.skills', wrap: ["tab-body", "tab active @data-tab=details"] }] },
    tools: { label: "Tools", icon: "fa-solid fa-hammer", sources: [{ sel: '.tab[data-tab="details"] filigree-box.tools', wrap: ["tab-body", "tab active @data-tab=details"] }] },
    traits: { label: "Senses & proficiencies", icon: "fa-solid fa-eye", sources: [{ sel: '.tab[data-tab="details"] .right > .pills-group', wrap: ["tab-body", "tab active @data-tab=details", "right"] }] },
    origin: { label: "Class, species & background", title: "Origin", icon: "fa-solid fa-id-card", sources: [{ sel: '.tab[data-tab="details"] .pills-lg', wrap: ["tab-body", "tab active @data-tab=details", "right"] }] },
    experience: { label: "Experience", title: true, icon: "fa-solid fa-chart-line", sources: [{ sel: ".sheet-header .xp-label, .sheet-header .xp-bar", wrap: ["sheet-header", "right"] }] },
    inventory: { label: "Inventory", icon: "fa-solid fa-sack", dnd5eTab: "inventory", sources: [tab("inventory")] },
    features: { label: "Features", icon: "fa-solid fa-list", dnd5eTab: "features", sources: [tab("features")] },
    spells: { label: "Spells", icon: "fa-solid fa-book", dnd5eTab: "spells", sources: [tab("spells")] },
    effects: { label: "Effects", icon: "fa-solid fa-bolt", dnd5eTab: "effects", sources: [tab("effects")] },
    biography: { label: "Biography", icon: "fa-solid fa-feather", sources: [tab("biography")] },
    specialTraits: { label: "Special traits", icon: "fa-solid fa-wand-sparkles", sources: [tab("specialTraits")] },
    notes: { label: "Notes", title: "Notes", icon: "fa-solid fa-note-sticky", custom: true, sources: [] },
    bastion: { label: "Bastion", icon: "fa-solid fa-chess-rook", dnd5eTab: "bastion", optional: true, sources: [tab("bastion")] },
    // Fed by the other campaign modules (module-blocks.js); hidden when the module isn't active.
    levelUp: { label: "Level and XP (Character Builder)", title: "Level", icon: "fa-solid fa-arrow-up-right-dots", custom: true, sources: [] },
    professions: { label: "Professions", title: "Professions", icon: "fa-solid fa-hammer", custom: true, sources: [] },
    // The full Campaign Professions panels (dashboard, satchel, crafting), the same as its Profession Journal window.
    professionsUI: { label: "Professions (full)", title: false, icon: "fa-solid fa-hammer", custom: true, sources: [] },
    renown: { label: "Renown and perks", title: "Renown and Perks", icon: "fa-solid fa-flag", custom: true, sources: [] },
    charter: { label: "Training and charter", title: "Training and Charter", icon: "fa-solid fa-landmark", custom: true, sources: [] }
  },
  npc: {
    features: { label: "Actions & features", icon: "fa-solid fa-list", dnd5eTab: "features", sources: [tab("features")] },
    actions: { label: "Combat actions", title: "Combat Actions", icon: "fa-solid fa-swords", custom: true, sources: [] },
    traits: { label: "Speed, skills, senses & languages", icon: "fa-solid fa-eye", sources: [{ sel: ".sheet-body .sidebar > *", wrap: ["sidebar"] }] },
    legendary: { label: "Legendary & lair", title: "Legendary & Lair", icon: "fa-solid fa-dragon", sources: [{ sel: ".sheet-header .stats .legendary", wrap: ["stats"] }] },
    inventory: { label: "Inventory", icon: "fa-solid fa-sack", dnd5eTab: "inventory", sources: [tab("inventory")] },
    spells: { label: "Spells", icon: "fa-solid fa-book", dnd5eTab: "spells", sources: [tab("spells")] },
    effects: { label: "Effects", icon: "fa-solid fa-bolt", dnd5eTab: "effects", sources: [tab("effects")] },
    biography: { label: "Biography", icon: "fa-solid fa-feather", sources: [tab("biography")] },
    specialTraits: { label: "Special traits", icon: "fa-solid fa-wand-sparkles", sources: [tab("specialTraits")] }
  }
};

export const SHEET_TYPES = Object.keys(BLOCKS);
export const MAX_COLUMNS = 3;

const col = (width, ...blocks) => ({ width, blocks });
const page = (id, label, icon, ...columns) => ({ id, label, icon, columns });

/**
 * Built-in layouts. The character default (round 2, agreed 30 Nov, see "Custom Sheets - Design.md") follows D&D Beyond's
 * tabs: a sidebar beside every tab with saves, senses and proficiencies, skills and tools; then Actions (everything you
 * can do in a turn, with hit dice, death saves and exhaustion beside it), Spells, Inventory, Features & traits (with
 * effects), Background, Notes and one Campaign tab. Favourites are a filter on Actions. The sidebar's width is in
 * pixels and is changed by dragging its edge.
 */
export const SIDEBAR_WIDTH = { min: 170, max: 460, start: 250 };
/** The sidebar can have two columns (the D&D Beyond layout: saves and senses, then skills). */
export const MAX_SIDEBAR_COLUMNS = 2;
export const sidebarWidth = (width, columns = 1) => {
  const n = columns > 1 ? 1.6 : 1;
  return Math.round(Math.min(SIDEBAR_WIDTH.max * n, Math.max(SIDEBAR_WIDTH.min * n, Number(width) || SIDEBAR_WIDTH.start * n)));
};
/**
 * Frames: how the sheet is put together around the blocks. "classic" has the header rows and tab bar across the top;
 * "ddb" follows D&D Beyond's page (abilities and hit points across the top; saves and skills in two side columns; the
 * "extra" header row and the tab bar sit over the main panel). Its look is in styles/ddb.css.
 */
export const FRAMES = ["classic", "ddb"];
export const DEFAULT_LAYOUTS = {
  character: {
    sidebar: { width: SIDEBAR_WIDTH.start, blocks: ["saves", "traits", "skills", "tools"] },
    tabs: [
      page("actions", "Actions", "fa-solid fa-hand-fist", col(3, "actions"), col(1, "hitDice", "deathSaves", "exhaustion")),
      page("spells", "Spells", "fa-solid fa-book", col(1, "spells")),
      page("inventory", "Inventory", "fa-solid fa-sack", col(1, "inventory")),
      page("features", "Features & traits", "fa-solid fa-list", col(2, "features"), col(1, "effects")),
      page("bio", "Background", "fa-solid fa-feather", col(2, "biography"), col(1, "origin", "experience", "specialTraits")),
      page("notes", "Notes", "fa-solid fa-note-sticky", col(1, "notes")),
      page("campaign", "Campaign", "fa-solid fa-compass", col(1, "levelUp", "charter", "bastion"), col(1, "renown", "professions"))
    ]
  },
  npc: {
    sidebar: { width: SIDEBAR_WIDTH.start, blocks: [] },
    tabs: [
      page("play", "Actions", "fa-solid fa-swords", col(3, "features"), col(1, "traits", "legendary")),
      page("inventory", "Inventory", "fa-solid fa-sack", col(1, "inventory")),
      page("spells", "Spells", "fa-solid fa-book", col(1, "spells")),
      page("effects", "Effects", "fa-solid fa-bolt", col(1, "effects")),
      page("bio", "Biography", "fa-solid fa-feather", col(1, "biography"), col(1, "specialTraits"))
    ]
  }
};

/**
 * Starter layouts (round 2, step 4): a player picks one in Edit layout → Layouts, then tweaks it. Characters only.
 * Classic is the default. Every starter keeps the default sidebar and header.
 */
const SIDE = () => ({ width: SIDEBAR_WIDTH.start, blocks: ["saves", "traits", "skills", "tools"] });
const V = 6;   // LAYOUT_VERSION (declared further down)
export const STARTERS = {
  ddb: { label: "D&D Beyond", hint: "Laid out like a D&D Beyond character sheet: saves, senses and proficiencies on the left, skills beside them, then Actions, Spells, Inventory, Features & Traits, Background, Notes and Extras. Best in a wide window.", layout: () => ({
    version: V,
    frame: "ddb",
    sidebar: { width: 470, columns: [col(1, "saves", "senses", "traits", "tools"), col(1, "skills")] },
    header: { top: [], strip: ["abilities", "proficiency", "speed", "inspiration", "hpBox"], extra: ["initiative", "ac", "defenses", "conditions"] },
    tabs: [
      page("actions", "Actions", "fa-solid fa-hand-fist", col(1, "actions")),
      page("spells", "Spells", "fa-solid fa-book", col(1, "spells")),
      page("inventory", "Inventory", "fa-solid fa-sack", col(1, "inventory")),
      page("features", "Features & Traits", "fa-solid fa-list", col(1, "features", "effects")),
      page("bio", "Background", "fa-solid fa-feather", col(1, "biography", "origin", "experience", "specialTraits")),
      page("notes", "Notes", "fa-solid fa-note-sticky", col(1, "notes")),
      page("campaign", "Extras", "fa-solid fa-compass", col(1, "hitDice", "deathSaves", "exhaustion", "levelUp", "charter", "bastion"), col(1, "renown", "professions"))
    ]
  }) },
  classic: { label: "Classic", hint: "The default: Actions, Spells, Inventory, Features & traits, Background, Notes and Campaign.", layout: () => ({ ...DEFAULT_LAYOUTS.character, version: V }) },
  martial: { label: "Martial", hint: "Attacks first, with hit dice and resources beside them. Spells sit under Features, for the odd spell from a feat or species.", layout: () => ({
    version: V,
    sidebar: SIDE(),
    tabs: [
      page("actions", "Actions", "fa-solid fa-hand-fist", col(3, "actions"), col(1, "hitDice", "deathSaves", "exhaustion")),
      page("inventory", "Inventory", "fa-solid fa-sack", col(1, "inventory")),
      page("features", "Features & traits", "fa-solid fa-list", col(2, "features", "spells"), col(1, "effects")),
      page("bio", "Background", "fa-solid fa-feather", col(2, "biography", "notes"), col(1, "origin", "experience", "specialTraits")),
      page("campaign", "Campaign", "fa-solid fa-compass", col(1, "levelUp", "charter", "bastion"), col(1, "renown", "professions"))
    ]
  }) },
  caster: { label: "Caster", hint: "Spells first, with slots and the prepared counter; Actions second.", layout: () => ({
    version: V,
    sidebar: SIDE(),
    tabs: [
      page("spells", "Spells", "fa-solid fa-book", col(1, "spells")),
      page("actions", "Actions", "fa-solid fa-hand-fist", col(3, "actions"), col(1, "hitDice", "deathSaves", "exhaustion")),
      page("inventory", "Inventory", "fa-solid fa-sack", col(1, "inventory")),
      page("features", "Features & traits", "fa-solid fa-list", col(2, "features"), col(1, "effects")),
      page("bio", "Background", "fa-solid fa-feather", col(2, "biography"), col(1, "origin", "experience", "specialTraits")),
      page("notes", "Notes", "fa-solid fa-note-sticky", col(1, "notes")),
      page("campaign", "Campaign", "fa-solid fa-compass", col(1, "levelUp", "charter", "bastion"), col(1, "renown", "professions"))
    ]
  }) },
  minimal: { label: "Minimal", hint: "One page to play from (actions, spells and inventory stacked), everything else on a second tab.", layout: () => ({
    version: V,
    sidebar: SIDE(),
    tabs: [
      page("play", "Play", "fa-solid fa-dice-d20", col(1, "actions", "spells", "inventory")),
      page("character", "Character", "fa-solid fa-feather", col(2, "features", "biography", "notes"),
        col(1, "effects", "hitDice", "deathSaves", "exhaustion", "origin", "experience", "specialTraits", "levelUp", "charter", "renown", "professions", "bastion"))
    ]
  }) }
};

const ICONS = ["fa-solid fa-dice-d20", "fa-solid fa-star", "fa-solid fa-list-check", "fa-solid fa-sack", "fa-solid fa-list",
  "fa-solid fa-book", "fa-solid fa-bolt", "fa-solid fa-feather", "fa-solid fa-swords", "fa-solid fa-anchor", "fa-solid fa-scroll",
  "fa-solid fa-chess-rook", "fa-solid fa-hand-fist", "fa-solid fa-hat-wizard", "fa-solid fa-compass", "fa-solid fa-shield-halved",
  "fa-solid fa-note-sticky"];
export const TAB_ICONS = ICONS;

const clone = (o) => JSON.parse(JSON.stringify(o));
const slug = () => Math.random().toString(36).slice(2, 8);

export const LAYOUT_VERSION = 6;

/** Make a saved header arrangement safe: known widgets only, each at most once. */
export function normalizeHeader(type, saved) {
  const catalog = HEADER_WIDGETS[type];
  const src = saved && typeof saved === "object" && HEADER_ROWS.some((r) => Array.isArray(saved[r])) ? saved : DEFAULT_HEADERS[type];
  const seen = new Set();
  const out = {};
  for (const r of HEADER_ROWS) out[r] = (Array.isArray(src[r]) ? src[r] : []).filter((w) => catalog[w] && !seen.has(w) && seen.add(w));
  out.unused = Object.keys(catalog).filter((w) => !seen.has(w));
  return out;
}

/**
 * Make any saved layout safe to render: drop unknown blocks, de-duplicate within a tab (a block may sit on several
 * tabs), clamp columns, keep at least one tab, and list blocks that are on no tab as hidden (shown in the tray).
 */
export function normalizeLayout(type, saved) {
  const catalog = BLOCKS[type];
  const base = clone(DEFAULT_LAYOUTS[type]);
  const src = saved && Array.isArray(saved.tabs) && saved.tabs.length ? clone(saved) : base;
  const used = new Set();
  const tabs = [];
  const ids = new Set();
  // The sidebar sits beside every tab. A block in it is taken off the tabs (each block exists once on the sheet).
  // Layouts saved before version 4 have no sidebar and keep their own arrangement.
  const sideSrc = src.sidebar && typeof src.sidebar === "object" ? src.sidebar : (src === base ? base.sidebar : null);
  const sideLists = Array.isArray(sideSrc?.blocks) ? [sideSrc.blocks]
    : Array.isArray(sideSrc?.columns) && sideSrc.columns.length ? sideSrc.columns.slice(0, MAX_SIDEBAR_COLUMNS).map((c) => (Array.isArray(c?.blocks) ? c.blocks : [])) : [[]];
  const sideColumns = sideLists.map((list) => ({ width: 1, blocks: list.filter((b) => catalog[b] && !used.has(b) && used.add(b)) }));
  const sideBlocks = sideColumns.flatMap((c) => c.blocks);
  const sidebar = { id: "sidebar", label: "Sidebar", icon: "fa-solid fa-table-columns", width: sidebarWidth(sideSrc?.width, sideColumns.length), columns: sideColumns };
  for (const [i, t] of src.tabs.entries()) {
    if (!t || typeof t !== "object") continue;
    const seen = new Set();
    const columns = (Array.isArray(t.columns) ? t.columns : []).slice(0, MAX_COLUMNS).map((c) => ({
      width: Math.min(4, Math.max(1, Math.round(Number(c?.width) || 1))),
      blocks: (Array.isArray(c?.blocks) ? c.blocks : []).filter((b) => catalog[b] && !sideBlocks.includes(b) && !seen.has(b) && seen.add(b) && used.add(b))
    }));
    if (!columns.length) columns.push({ width: 1, blocks: [] });
    tabs.push({
      id: (() => { let id = typeof t.id === "string" && t.id ? t.id : `tab-${i}`; while (ids.has(id)) id += "x"; ids.add(id); return id; })(),
      label: String(t.label ?? "Tab").slice(0, 40) || "Tab",
      icon: ICONS.includes(t.icon) ? t.icon : "fa-solid fa-scroll",
      columns
    });
  }
  if (!tabs.length) tabs.push(...base.tabs);

  // Layouts saved before version 2 get the new Combat tab (characters) once, right after the first tab.
  const version = Number(src.version) || 1;
  // (The round 2 default has no Combat or Professions tab; then these steps add nothing.)
  const combatTab = base.tabs.find((t) => t.id === "combat");
  if (version < 2 && saved && type === "character" && combatTab && !used.has("actions") && !ids.has("combat")) {
    tabs.splice(1, 0, clone(combatTab));
    used.add("actions");
  }

  // Layouts saved before version 5 get the Professions tab (characters) once, after Campaign (or at the end).
  const profTab = base.tabs.find((t) => t.id === "professions");
  if (version < 5 && saved && type === "character" && profTab && !used.has("professionsUI") && !ids.has("professions")) {
    const at = tabs.findIndex((t) => t.id === "campaign");
    tabs.splice(at >= 0 ? at + 1 : tabs.length, 0, clone(profTab));
    used.add("professionsUI");
  }

  const hidden = Object.keys(catalog).filter((b) => !used.has(b));
  const header = normalizeHeader(type, src.header);
  // Layouts saved before version 3 get the Heal / damage box once, right after Hit points.
  if (version < 3 && saved && src.header && header.unused.includes("hpAdjust")) {
    for (const r of HEADER_ROWS) {
      const i = header[r].indexOf("hp");
      if (i >= 0) { header[r].splice(i + 1, 0, "hpAdjust"); header.unused = header.unused.filter((w) => w !== "hpAdjust"); break; }
    }
  }
  return { version: LAYOUT_VERSION, frame: FRAMES.includes(src.frame) ? src.frame : "classic", sidebar, tabs, hidden, header };
}

export function newTab(label = "New tab") {
  return { id: `tab-${slug()}`, label, icon: "fa-solid fa-scroll", columns: [{ width: 1, blocks: [] }] };
}
