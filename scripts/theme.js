/**
 * Custom Sheets — colours, fonts and the generated theme stylesheet. No Foundry globals.
 */
export const MOD = "custom-sheets";
/** The module this one replaces; its settings and each user's layouts are copied over once (migrate.js). */
export const OLD_MOD = "stormdagger-sheets";

/** `mode` picks which of dnd5e's light/dark base styles the sheet starts from. */
export const PRESETS = {
  /* ---- D&D Beyond-like (the default) ---- */
  ddbLight: {
    label: "D&D Beyond light", mode: "light", texture: false,
    background: "#efedea", card: "#ffffff", header: "#f7f5f2", text: "#1b1b1b", muted: "#6c6a66",
    accent: "#c53131", accentText: "#ffffff", border: "#d8d3cb", input: "#ffffff", hp: "#2e8b47", hd: "#9a3a2f"
  },
  ddbDark: {
    label: "D&D Beyond dark", mode: "dark", texture: false,
    background: "#10151b", card: "#1a2129", header: "#202833", text: "#e9edf1", muted: "#9aa5b1",
    accent: "#e2463e", accentText: "#ffffff", border: "#2e3946", input: "#0c1015", hp: "#3aa35b", hd: "#a1463b"
  },
  /* ---- Campaign ---- */
  hearthDark: {
    label: "Hearth dark (matches Hearth and Ledger)", mode: "dark", texture: true,
    background: "#120e0a", card: "#1c1610", header: "#2a2117", text: "#eadfc8", muted: "#a99b82",
    accent: "#c9a45c", accentText: "#1a1206", border: "#4a3c28", input: "#0c0906", hp: "#79b066", hd: "#9d2a1c"
  },
  horde: {
    label: "Horde (red and iron)", mode: "dark", texture: true,
    background: "#1a0e0c", card: "#241512", header: "#331a14", text: "#f0dfd6", muted: "#b3948a",
    accent: "#c0392b", accentText: "#ffffff", border: "#4d2a22", input: "#120907", hp: "#4d9b3c", hd: "#8a4a2a"
  },
  alliance: {
    label: "Alliance (blue and gold)", mode: "dark", texture: true,
    background: "#0e1524", card: "#152036", header: "#1b2a47", text: "#e6ecf7", muted: "#98a7c2",
    accent: "#e0b84a", accentText: "#1a1404", border: "#2a3c5e", input: "#0a1020", hp: "#3f9a6a", hd: "#3a5a9a"
  },
  fel: {
    label: "Fel", mode: "dark", texture: true,
    background: "#0e130c", card: "#151c12", header: "#1b2517", text: "#e4efdc", muted: "#97a98c",
    accent: "#7ed321", accentText: "#0d1a02", border: "#2c3b24", input: "#0a0e08", hp: "#5cb83a", hd: "#4f6e2a"
  },
  frostfire: {
    label: "Frostfire", mode: "dark", texture: false,
    background: "#0f1720", card: "#16212d", header: "#1c2b3a", text: "#e5f0f8", muted: "#93a8ba",
    accent: "#6ec6ff", accentText: "#04121d", border: "#2a3d50", input: "#0a1118", hp: "#3fa37a", hd: "#c2603a"
  },
  emberforge: {
    label: "Emberforge", mode: "dark", texture: true,
    background: "#1a1410", card: "#231b15", header: "#2c221a", text: "#f3e6d8", muted: "#b39d86",
    accent: "#ff7a2f", accentText: "#1f0b02", border: "#46362a", input: "#120d0a", hp: "#5a9e3f", hd: "#a8452a"
  },
  void: {
    label: "Void", mode: "dark", texture: true,
    background: "#120f1d", card: "#1a1629", header: "#211b35", text: "#e9e4f8", muted: "#a198bf",
    accent: "#8f7bff", accentText: "#0f0a24", border: "#332b50", input: "#0c0a15", hp: "#3ba57d", hd: "#6448c4"
  },
  nightfall: {
    label: "Nightfall", mode: "dark", texture: false,
    background: "#141619", card: "#1b1e22", header: "#22262b", text: "#e7e9ec", muted: "#979ea7",
    accent: "#9fb3c8", accentText: "#0e141b", border: "#30353c", input: "#0f1113", hp: "#47a06a", hd: "#5c6f8c"
  },
  /* ---- Dark ---- */
  stormdagger: {
    label: "Deep Sea", mode: "dark", texture: true,
    background: "#132028", card: "#1a2a35", header: "#1e3140", text: "#e2ecef", muted: "#93a9b4",
    accent: "#3fb5ac", accentText: "#062120", border: "#2c4554", input: "#0e1920", hp: "#2fa36b", hd: "#2f6f9a"
  },
  abyssal: {
    label: "Abyssal Trench", mode: "dark", texture: true,
    background: "#0b0f1a", card: "#121827", header: "#161d30", text: "#dfe6f5", muted: "#8a96b3",
    accent: "#4fd6e8", accentText: "#04161a", border: "#253049", input: "#080b13", hp: "#2ba57a", hd: "#5a4fc4"
  },
  smugglersHold: {
    label: "Smuggler's Hold", mode: "dark", texture: true,
    background: "#1c1611", card: "#251d16", header: "#2e241a", text: "#efe3d0", muted: "#ab9a82",
    accent: "#d4a24a", accentText: "#1c1308", border: "#45372a", input: "#140f0b", hp: "#5c9a3c", hd: "#9a5a2e"
  },
  stormFront: {
    label: "Storm Front", mode: "dark", texture: false,
    background: "#16191d", card: "#1e2227", header: "#252a30", text: "#e6e9ec", muted: "#99a2ac",
    accent: "#f2c94c", accentText: "#1d1702", border: "#363d45", input: "#101215", hp: "#3f9e5c", hd: "#4d6c94"
  },
  bloodTide: {
    label: "Blood Tide", mode: "dark", texture: true,
    background: "#170e10", card: "#211416", header: "#2a191c", text: "#f1e1e1", muted: "#b39698",
    accent: "#e0454f", accentText: "#1a0507", border: "#43272b", input: "#100a0b", hp: "#3f9a55", hd: "#8a2f3c"
  },
  krakenInk: {
    label: "Kraken Ink", mode: "dark", texture: true,
    background: "#141020", card: "#1c172b", header: "#231c36", text: "#ebe4f7", muted: "#a598c0",
    accent: "#b58cff", accentText: "#170b2c", border: "#352b4f", input: "#0d0a16", hp: "#3aa678", hd: "#6c4bb8"
  },
  coralNight: {
    label: "Coral Reef at Night", mode: "dark", texture: true,
    background: "#0d1d1f", card: "#13272a", header: "#173034", text: "#e3f1ef", muted: "#8fb0ac",
    accent: "#ff7f66", accentText: "#2a0b05", border: "#25434a", input: "#091517", hp: "#35a88a", hd: "#c2575f"
  },
  drownedGold: {
    label: "Drowned Gold", mode: "dark", texture: true,
    background: "#141812", card: "#1b2018", header: "#21281d", text: "#e8ead9", muted: "#a2a78c",
    accent: "#c9b458", accentText: "#1a1704", border: "#343d2c", input: "#0e110c", hp: "#5a9e47", hd: "#6f7a3a"
  },
  moonlitFog: {
    label: "Moonlit Fog", mode: "dark", texture: false,
    background: "#1d2128", card: "#252a33", header: "#2b313b", text: "#eef1f6", muted: "#a3abb8",
    accent: "#a9c7ef", accentText: "#0d1a2b", border: "#3b4350", input: "#161a20", hp: "#4caa7c", hd: "#6b7fa8"
  },
  classicDark: {
    label: "Classic Dark", mode: "dark", texture: false,
    background: "#1d1c1b", card: "#252321", header: "#2b2826", text: "#ebe5dd", muted: "#a39b91",
    accent: "#e66a1a", accentText: "#1a0c03", border: "#3d3935", input: "#151413", hp: "#2f8f3a", hd: "#8f3a2e"
  },
  /* ---- Light ---- */
  parchment: {
    label: "Classic Parchment", mode: "light", texture: true,
    background: "#f2ece3", card: "#faf6ef", header: "#e7ddd0", text: "#211b16", muted: "#6f655b",
    accent: "#d9531e", accentText: "#ffffff", border: "#d6c9b8", input: "#ffffff", hp: "#3a8a3f", hd: "#8a3b2a"
  },
  inkBone: {
    label: "Ink & Bone", mode: "light", texture: false,
    background: "#ecebe6", card: "#f7f6f2", header: "#dfddd5", text: "#141414", muted: "#5e5c57",
    accent: "#9b1c1c", accentText: "#ffffff", border: "#c9c6bc", input: "#ffffff", hp: "#3c7f3c", hd: "#6b2a2a"
  },
  verdant: {
    label: "Verdant Grove", mode: "light", texture: true,
    background: "#edf0e1", card: "#f6f7ee", header: "#dde3c9", text: "#1c2414", muted: "#5d6650",
    accent: "#4f7d2a", accentText: "#ffffff", border: "#c3cbad", input: "#ffffff", hp: "#3c8f3c", hd: "#6b4a2a"
  }
};

export const COLOR_KEYS = {
  background: "Sheet background", card: "Panels & lists", header: "Header band", text: "Text",
  muted: "Secondary text", accent: "Accent", accentText: "Text on accent", border: "Lines & borders",
  input: "Input fields", hp: "Hit point bar", hd: "Hit dice bar"
};

export const BASE_FONTS = ["Signika", "Modesto Condensed", "Roboto", "Roboto Condensed", "Roboto Slab", "Amiri", "Bruno Ace", "Palatino Linotype", "Georgia", "Arial"];
export const DENSITY = { compact: 0.82, normal: 1, roomy: 1.2 };
export const SHAPES = { round: "50%", rounded: "12px", square: "2px" };
export const SHEET_SIZE = { character: { width: 860, height: 900 }, npc: { width: 800, height: 820 } };

export function pickColors(obj = {}) {
  return Object.fromEntries(Object.keys(COLOR_KEYS).filter((k) => obj[k] !== undefined).map((k) => [k, obj[k]]));
}

/** The look for anyone who hasn't picked one (shared design system, 29 Nov 2026: D&D Beyond dark). */
export function defaultTheme() {
  return {
    preset: "ddbDark", mode: "dark", colors: pickColors(PRESETS.ddbDark), texture: false,
    fonts: { body: "Roboto", title: "Roboto Condensed", scale: 100, titleScale: 100 },
    density: "normal", portraitSize: 96, portraitShape: "rounded"
  };
}

/** World settings with defaults filled in. */
export function normalizeWorld(saved = {}) {
  const t = defaultTheme();
  const s = saved ?? {};
  return {
    enabled: s.enabled !== false,
    // Every player picks their own look (shared design system); the old switch is kept on for older code.
    allowPlayerTheme: true,
    skinOtherTypes: s.skinOtherTypes !== false,
    theme: normalizeTheme(s.theme ?? t),
    customPresets: s.customPresets && typeof s.customPresets === "object" ? s.customPresets : {}
  };
}

export function normalizeTheme(th = {}) {
  const d = defaultTheme();
  return {
    preset: th.preset ?? d.preset,
    mode: th.mode === "dark" ? "dark" : th.mode === "light" ? "light" : (PRESETS[th.preset]?.mode ?? d.mode),
    colors: { ...d.colors, ...pickColors(th.colors ?? {}) },
    texture: th.texture ?? d.texture,
    fonts: { ...d.fonts, ...(th.fonts ?? {}) },
    density: th.density in DENSITY ? th.density : d.density,
    portraitSize: Number.isFinite(Number(th.portraitSize)) ? Number(th.portraitSize) : d.portraitSize,
    portraitShape: th.portraitShape in SHAPES ? th.portraitShape : d.portraitShape
  };
}

const hex = (c, d) => (/^#[0-9a-f]{3,8}$/i.test(String(c ?? "")) ? c : d);
const num = (n, lo, hi, d) => (Number.isFinite(Number(n)) ? Math.min(hi, Math.max(lo, Number(n))) : d);
const fontStack = (name, fallback) => `"${String(name).replace(/["\\]/g, "")}", ${fallback}`;

/** CSS variables for a theme, scoped to `.sd-classic`. */
/** The theme as CSS variables (--sd-*), for other modules that want to match the sheet (Campaign Professions). */
export function themeVars(theme) {
  const t = normalizeTheme(theme);
  const c = t.colors, P = PRESETS.ddbLight;
  const v = {
    "--sd-bg": hex(c.background, P.background),
    "--sd-card": hex(c.card, P.card),
    "--sd-header": hex(c.header, P.header),
    "--sd-text": hex(c.text, P.text),
    "--sd-muted": hex(c.muted, P.muted),
    "--sd-accent": hex(c.accent, P.accent),
    "--sd-accent-text": hex(c.accentText, P.accentText),
    "--sd-border": hex(c.border, P.border),
    "--sd-input": hex(c.input, P.input),
    "--sd-hp": hex(c.hp, P.hp),
    "--sd-hd": hex(c.hd, P.hd),
    "--sd-texture": !t.texture ? "linear-gradient(transparent, transparent)"
      : t.mode === "dark"
        ? "radial-gradient(110% 55% at 0% 0%, rgb(255 255 255 / .045), transparent 60%), radial-gradient(90% 60% at 100% 100%, rgb(0 0 0 / .28), transparent 70%)"
        : "radial-gradient(120% 60% at 0% 0%, rgb(255 255 255 / .45), transparent 60%), radial-gradient(90% 60% at 100% 100%, rgb(110 70 30 / .08), transparent 70%)",
    "--sd-font-body": fontStack(t.fonts.body, "sans-serif"),
    "--sd-font-title": fontStack(t.fonts.title, "serif"),
    "--sd-scale": String(num(t.fonts.scale, 70, 150, 100) / 100),
    "--sd-title-scale": String(num(t.fonts.titleScale, 60, 180, 100) / 100),
    "--sd-space": String(DENSITY[t.density] ?? 1),
    "--sd-portrait": `${num(t.portraitSize, 56, 200, 96)}px`,
    "--sd-portrait-radius": SHAPES[t.portraitShape] ?? SHAPES.rounded
  };
  return v;
}

/**
 * The shared design tokens (--ui-*): the player's look for every campaign module's windows, not only sheets
 * ("Shared Design System - Design.md"). Each module reads them with its own campaign-dark values as the fallback.
 */
export function uiVars(theme) {
  const t = normalizeTheme(theme);
  const sd = themeVars(t);
  const dark = t.mode === "dark";
  return {
    "--ui-mode": dark ? "dark" : "light",
    "--ui-bg": sd["--sd-bg"], "--ui-card": sd["--sd-card"], "--ui-header": sd["--sd-header"], "--ui-input": sd["--sd-input"],
    "--ui-text": sd["--sd-text"], "--ui-muted": sd["--sd-muted"],
    "--ui-accent": sd["--sd-accent"], "--ui-accent-text": sd["--sd-accent-text"],
    "--ui-border": sd["--sd-border"],
    "--ui-line": `color-mix(in srgb, ${sd["--sd-border"]} 55%, transparent)`,
    "--ui-good": sd["--sd-hp"], "--ui-bad": dark ? "#e0645a" : "#b3261e", "--ui-warn": dark ? "#e0a35a" : "#9a5b00",
    "--ui-texture": sd["--sd-texture"],
    "--ui-font-body": sd["--sd-font-body"], "--ui-font-title": sd["--sd-font-title"],
    "--ui-scale": sd["--sd-scale"], "--ui-title-scale": sd["--sd-title-scale"], "--ui-space": sd["--sd-space"],
    "--ui-radius": "8px",
    "--ui-shadow": dark ? "0 6px 20px rgb(0 0 0 / .45)" : "0 4px 14px rgb(40 30 20 / .18)"
  };
}

/** The tokens for the whole page (every window), as CSS. */
export function rootCss(theme) {
  const v = uiVars(theme);
  return `:root {\n${Object.entries(v).map(([k, val]) => `  ${k}: ${val};`).join("\n")}\n}`;
}

export function buildCss(theme) {
  const v = themeVars(theme);
  return `.sd-classic {\n${Object.entries(v).map(([k, val]) => `  ${k}: ${val};`).join("\n")}\n}`;
}
