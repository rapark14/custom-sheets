/* Custom Sheets 3.15.1. Made by Bundle-Modules.mjs from custom-sheets/scripts; edit those, not this file. */
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __name = (target, value, onlyDefault, desc) => onlyDefault && (desc = __getOwnPropDesc(target, "name")) && typeof desc.value != "string" ? target : __defProp(target, "name", {
	value,
	configurable: true
});
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;

// custom-sheets/scripts/theme.js
/**
* Custom Sheets — colours, fonts and the generated theme stylesheet. No Foundry globals.
*/
const MOD$6 = "custom-sheets";
/** The module this one replaces; its settings and each user's layouts are copied over once (migrate.js). */
const OLD_MOD = "stormdagger-sheets";
/** `mode` picks which of dnd5e's light/dark base styles the sheet starts from. */
const PRESETS = {
	ddbLight: {
		label: "D&D Beyond light",
		mode: "light",
		texture: false,
		background: "#efedea",
		card: "#ffffff",
		header: "#f7f5f2",
		text: "#1b1b1b",
		muted: "#6c6a66",
		accent: "#c53131",
		accentText: "#ffffff",
		border: "#d8d3cb",
		input: "#ffffff",
		hp: "#2e8b47",
		hd: "#9a3a2f"
	},
	ddbDark: {
		label: "D&D Beyond dark",
		mode: "dark",
		texture: false,
		background: "#10151b",
		card: "#1a2129",
		header: "#202833",
		text: "#e9edf1",
		muted: "#9aa5b1",
		accent: "#e2463e",
		accentText: "#ffffff",
		border: "#2e3946",
		input: "#0c1015",
		hp: "#3aa35b",
		hd: "#a1463b"
	},
	hearthDark: {
		label: "Hearth dark (matches Hearth and Ledger)",
		mode: "dark",
		texture: true,
		background: "#120e0a",
		card: "#1c1610",
		header: "#2a2117",
		text: "#eadfc8",
		muted: "#a99b82",
		accent: "#c9a45c",
		accentText: "#1a1206",
		border: "#4a3c28",
		input: "#0c0906",
		hp: "#79b066",
		hd: "#9d2a1c"
	},
	horde: {
		label: "Horde (red and iron)",
		mode: "dark",
		texture: true,
		background: "#1a0e0c",
		card: "#241512",
		header: "#331a14",
		text: "#f0dfd6",
		muted: "#b3948a",
		accent: "#c0392b",
		accentText: "#ffffff",
		border: "#4d2a22",
		input: "#120907",
		hp: "#4d9b3c",
		hd: "#8a4a2a"
	},
	alliance: {
		label: "Alliance (blue and gold)",
		mode: "dark",
		texture: true,
		background: "#0e1524",
		card: "#152036",
		header: "#1b2a47",
		text: "#e6ecf7",
		muted: "#98a7c2",
		accent: "#e0b84a",
		accentText: "#1a1404",
		border: "#2a3c5e",
		input: "#0a1020",
		hp: "#3f9a6a",
		hd: "#3a5a9a"
	},
	fel: {
		label: "Fel",
		mode: "dark",
		texture: true,
		background: "#0e130c",
		card: "#151c12",
		header: "#1b2517",
		text: "#e4efdc",
		muted: "#97a98c",
		accent: "#7ed321",
		accentText: "#0d1a02",
		border: "#2c3b24",
		input: "#0a0e08",
		hp: "#5cb83a",
		hd: "#4f6e2a"
	},
	frostfire: {
		label: "Frostfire",
		mode: "dark",
		texture: false,
		background: "#0f1720",
		card: "#16212d",
		header: "#1c2b3a",
		text: "#e5f0f8",
		muted: "#93a8ba",
		accent: "#6ec6ff",
		accentText: "#04121d",
		border: "#2a3d50",
		input: "#0a1118",
		hp: "#3fa37a",
		hd: "#c2603a"
	},
	emberforge: {
		label: "Emberforge",
		mode: "dark",
		texture: true,
		background: "#1a1410",
		card: "#231b15",
		header: "#2c221a",
		text: "#f3e6d8",
		muted: "#b39d86",
		accent: "#ff7a2f",
		accentText: "#1f0b02",
		border: "#46362a",
		input: "#120d0a",
		hp: "#5a9e3f",
		hd: "#a8452a"
	},
	void: {
		label: "Void",
		mode: "dark",
		texture: true,
		background: "#120f1d",
		card: "#1a1629",
		header: "#211b35",
		text: "#e9e4f8",
		muted: "#a198bf",
		accent: "#8f7bff",
		accentText: "#0f0a24",
		border: "#332b50",
		input: "#0c0a15",
		hp: "#3ba57d",
		hd: "#6448c4"
	},
	nightfall: {
		label: "Nightfall",
		mode: "dark",
		texture: false,
		background: "#141619",
		card: "#1b1e22",
		header: "#22262b",
		text: "#e7e9ec",
		muted: "#979ea7",
		accent: "#9fb3c8",
		accentText: "#0e141b",
		border: "#30353c",
		input: "#0f1113",
		hp: "#47a06a",
		hd: "#5c6f8c"
	},
	stormdagger: {
		label: "Deep Sea",
		mode: "dark",
		texture: true,
		background: "#132028",
		card: "#1a2a35",
		header: "#1e3140",
		text: "#e2ecef",
		muted: "#93a9b4",
		accent: "#3fb5ac",
		accentText: "#062120",
		border: "#2c4554",
		input: "#0e1920",
		hp: "#2fa36b",
		hd: "#2f6f9a"
	},
	abyssal: {
		label: "Abyssal Trench",
		mode: "dark",
		texture: true,
		background: "#0b0f1a",
		card: "#121827",
		header: "#161d30",
		text: "#dfe6f5",
		muted: "#8a96b3",
		accent: "#4fd6e8",
		accentText: "#04161a",
		border: "#253049",
		input: "#080b13",
		hp: "#2ba57a",
		hd: "#5a4fc4"
	},
	smugglersHold: {
		label: "Smuggler's Hold",
		mode: "dark",
		texture: true,
		background: "#1c1611",
		card: "#251d16",
		header: "#2e241a",
		text: "#efe3d0",
		muted: "#ab9a82",
		accent: "#d4a24a",
		accentText: "#1c1308",
		border: "#45372a",
		input: "#140f0b",
		hp: "#5c9a3c",
		hd: "#9a5a2e"
	},
	stormFront: {
		label: "Storm Front",
		mode: "dark",
		texture: false,
		background: "#16191d",
		card: "#1e2227",
		header: "#252a30",
		text: "#e6e9ec",
		muted: "#99a2ac",
		accent: "#f2c94c",
		accentText: "#1d1702",
		border: "#363d45",
		input: "#101215",
		hp: "#3f9e5c",
		hd: "#4d6c94"
	},
	bloodTide: {
		label: "Blood Tide",
		mode: "dark",
		texture: true,
		background: "#170e10",
		card: "#211416",
		header: "#2a191c",
		text: "#f1e1e1",
		muted: "#b39698",
		accent: "#e0454f",
		accentText: "#1a0507",
		border: "#43272b",
		input: "#100a0b",
		hp: "#3f9a55",
		hd: "#8a2f3c"
	},
	krakenInk: {
		label: "Kraken Ink",
		mode: "dark",
		texture: true,
		background: "#141020",
		card: "#1c172b",
		header: "#231c36",
		text: "#ebe4f7",
		muted: "#a598c0",
		accent: "#b58cff",
		accentText: "#170b2c",
		border: "#352b4f",
		input: "#0d0a16",
		hp: "#3aa678",
		hd: "#6c4bb8"
	},
	coralNight: {
		label: "Coral Reef at Night",
		mode: "dark",
		texture: true,
		background: "#0d1d1f",
		card: "#13272a",
		header: "#173034",
		text: "#e3f1ef",
		muted: "#8fb0ac",
		accent: "#ff7f66",
		accentText: "#2a0b05",
		border: "#25434a",
		input: "#091517",
		hp: "#35a88a",
		hd: "#c2575f"
	},
	drownedGold: {
		label: "Drowned Gold",
		mode: "dark",
		texture: true,
		background: "#141812",
		card: "#1b2018",
		header: "#21281d",
		text: "#e8ead9",
		muted: "#a2a78c",
		accent: "#c9b458",
		accentText: "#1a1704",
		border: "#343d2c",
		input: "#0e110c",
		hp: "#5a9e47",
		hd: "#6f7a3a"
	},
	moonlitFog: {
		label: "Moonlit Fog",
		mode: "dark",
		texture: false,
		background: "#1d2128",
		card: "#252a33",
		header: "#2b313b",
		text: "#eef1f6",
		muted: "#a3abb8",
		accent: "#a9c7ef",
		accentText: "#0d1a2b",
		border: "#3b4350",
		input: "#161a20",
		hp: "#4caa7c",
		hd: "#6b7fa8"
	},
	classicDark: {
		label: "Classic Dark",
		mode: "dark",
		texture: false,
		background: "#1d1c1b",
		card: "#252321",
		header: "#2b2826",
		text: "#ebe5dd",
		muted: "#a39b91",
		accent: "#e66a1a",
		accentText: "#1a0c03",
		border: "#3d3935",
		input: "#151413",
		hp: "#2f8f3a",
		hd: "#8f3a2e"
	},
	parchment: {
		label: "Classic Parchment",
		mode: "light",
		texture: true,
		background: "#f2ece3",
		card: "#faf6ef",
		header: "#e7ddd0",
		text: "#211b16",
		muted: "#6f655b",
		accent: "#d9531e",
		accentText: "#ffffff",
		border: "#d6c9b8",
		input: "#ffffff",
		hp: "#3a8a3f",
		hd: "#8a3b2a"
	},
	inkBone: {
		label: "Ink & Bone",
		mode: "light",
		texture: false,
		background: "#ecebe6",
		card: "#f7f6f2",
		header: "#dfddd5",
		text: "#141414",
		muted: "#5e5c57",
		accent: "#9b1c1c",
		accentText: "#ffffff",
		border: "#c9c6bc",
		input: "#ffffff",
		hp: "#3c7f3c",
		hd: "#6b2a2a"
	},
	verdant: {
		label: "Verdant Grove",
		mode: "light",
		texture: true,
		background: "#edf0e1",
		card: "#f6f7ee",
		header: "#dde3c9",
		text: "#1c2414",
		muted: "#5d6650",
		accent: "#4f7d2a",
		accentText: "#ffffff",
		border: "#c3cbad",
		input: "#ffffff",
		hp: "#3c8f3c",
		hd: "#6b4a2a"
	}
};
const COLOR_KEYS = {
	background: "Sheet background",
	card: "Panels & lists",
	header: "Header band",
	text: "Text",
	muted: "Secondary text",
	accent: "Accent",
	accentText: "Text on accent",
	border: "Lines & borders",
	input: "Input fields",
	hp: "Hit point bar",
	hd: "Hit dice bar"
};
const BASE_FONTS = [
	"Signika",
	"Modesto Condensed",
	"Roboto",
	"Roboto Condensed",
	"Roboto Slab",
	"Amiri",
	"Bruno Ace",
	"Palatino Linotype",
	"Georgia",
	"Arial"
];
const DENSITY = {
	compact: .82,
	normal: 1,
	roomy: 1.2
};
const SHAPES = {
	round: "50%",
	rounded: "12px",
	square: "2px"
};
const SHEET_SIZE = {
	character: {
		width: 860,
		height: 900
	},
	npc: {
		width: 800,
		height: 820
	}
};
function pickColors(obj = {}) {
	return Object.fromEntries(Object.keys(COLOR_KEYS).filter((k) => obj[k] !== undefined).map((k) => [k, obj[k]]));
}
/** The look for anyone who hasn't picked one (shared design system, 29 Nov 2026: D&D Beyond dark). */
function defaultTheme() {
	return {
		preset: "ddbDark",
		mode: "dark",
		colors: pickColors(PRESETS.ddbDark),
		texture: false,
		fonts: {
			body: "Roboto",
			title: "Roboto Condensed",
			scale: 100,
			titleScale: 100
		},
		density: "normal",
		portraitSize: 96,
		portraitShape: "rounded"
	};
}
/** World settings with defaults filled in. */
function normalizeWorld(saved = {}) {
	const t = defaultTheme();
	const s = saved ?? {};
	return {
		enabled: s.enabled !== false,
		allowPlayerTheme: true,
		skinOtherTypes: s.skinOtherTypes !== false,
		theme: normalizeTheme(s.theme ?? t),
		customPresets: s.customPresets && typeof s.customPresets === "object" ? s.customPresets : {}
	};
}
function normalizeTheme(th = {}) {
	const d = defaultTheme();
	return {
		preset: th.preset ?? d.preset,
		mode: th.mode === "dark" ? "dark" : th.mode === "light" ? "light" : PRESETS[th.preset]?.mode ?? d.mode,
		colors: {
			...d.colors,
			...pickColors(th.colors ?? {})
		},
		texture: th.texture ?? d.texture,
		fonts: {
			...d.fonts,
			...th.fonts ?? {}
		},
		density: th.density in DENSITY ? th.density : d.density,
		portraitSize: Number.isFinite(Number(th.portraitSize)) ? Number(th.portraitSize) : d.portraitSize,
		portraitShape: th.portraitShape in SHAPES ? th.portraitShape : d.portraitShape
	};
}
const hex = (c, d) => /^#[0-9a-f]{3,8}$/i.test(String(c ?? "")) ? c : d;
const num$1 = /* @__PURE__ */ __name((n, lo, hi, d) => Number.isFinite(Number(n)) ? Math.min(hi, Math.max(lo, Number(n))) : d, "num");
const fontStack = (name, fallback) => `"${String(name).replace(/["\\]/g, "")}", ${fallback}`;
/** CSS variables for a theme, scoped to `.sd-classic`. */
/** The theme as CSS variables (--sd-*), for other modules that want to match the sheet (Campaign Professions). */
function themeVars(theme) {
	const t = normalizeTheme(theme);
	const c = t.colors;
	const P = PRESETS.ddbLight;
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
		"--sd-texture": !t.texture ? "linear-gradient(transparent, transparent)" : t.mode === "dark" ? "radial-gradient(110% 55% at 0% 0%, rgb(255 255 255 / .045), transparent 60%), radial-gradient(90% 60% at 100% 100%, rgb(0 0 0 / .28), transparent 70%)" : "radial-gradient(120% 60% at 0% 0%, rgb(255 255 255 / .45), transparent 60%), radial-gradient(90% 60% at 100% 100%, rgb(110 70 30 / .08), transparent 70%)",
		"--sd-font-body": fontStack(t.fonts.body, "sans-serif"),
		"--sd-font-title": fontStack(t.fonts.title, "serif"),
		"--sd-scale": String(num$1(t.fonts.scale, 70, 150, 100) / 100),
		"--sd-title-scale": String(num$1(t.fonts.titleScale, 60, 180, 100) / 100),
		"--sd-space": String(DENSITY[t.density] ?? 1),
		"--sd-portrait": `${num$1(t.portraitSize, 56, 200, 96)}px`,
		"--sd-portrait-radius": SHAPES[t.portraitShape] ?? SHAPES.rounded
	};
	return v;
}
/**
* The shared design tokens (--ui-*): the player's look for every campaign module's windows, not only sheets
* ("Shared Design System - Design.md"). Each module reads them with its own campaign-dark values as the fallback.
*/
function uiVars(theme) {
	const t = normalizeTheme(theme);
	const sd = themeVars(t);
	const dark = t.mode === "dark";
	return {
		"--ui-mode": dark ? "dark" : "light",
		"--ui-bg": sd["--sd-bg"],
		"--ui-card": sd["--sd-card"],
		"--ui-header": sd["--sd-header"],
		"--ui-input": sd["--sd-input"],
		"--ui-text": sd["--sd-text"],
		"--ui-muted": sd["--sd-muted"],
		"--ui-accent": sd["--sd-accent"],
		"--ui-accent-text": sd["--sd-accent-text"],
		"--ui-border": sd["--sd-border"],
		"--ui-line": `color-mix(in srgb, ${sd["--sd-border"]} 55%, transparent)`,
		"--ui-good": sd["--sd-hp"],
		"--ui-bad": dark ? "#e0645a" : "#b3261e",
		"--ui-warn": dark ? "#e0a35a" : "#9a5b00",
		"--ui-texture": sd["--sd-texture"],
		"--ui-font-body": sd["--sd-font-body"],
		"--ui-font-title": sd["--sd-font-title"],
		"--ui-scale": sd["--sd-scale"],
		"--ui-title-scale": sd["--sd-title-scale"],
		"--ui-space": sd["--sd-space"],
		"--ui-radius": "8px",
		"--ui-shadow": dark ? "0 6px 20px rgb(0 0 0 / .45)" : "0 4px 14px rgb(40 30 20 / .18)"
	};
}
/** The tokens for the whole page (every window), as CSS. */
function rootCss(theme) {
	const v = uiVars(theme);
	return `:root {\n${Object.entries(v).map(([k, val]) => `  ${k}: ${val};`).join("\n")}\n}`;
}
function buildCss(theme) {
	const v = themeVars(theme);
	return `.sd-classic {\n${Object.entries(v).map(([k, val]) => `  ${k}: ${val};`).join("\n")}\n}`;
}

// custom-sheets/scripts/blocks.js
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
const HEADER_SLOTS = {
	character: {
		portrait: {
			sel: ".sheet-body .sidebar .card .portrait",
			wrap: ["sidebar", "card"]
		},
		name: { sel: ".sheet-header > .left > .document-name" },
		subtitle: { sel: ".sheet-header > .left > .class" },
		level: { sel: ".sheet-header .level-badge" },
		inspiration: { sel: ".sheet-header .inspiration" },
		rests: { sel: ".sheet-header .sheet-header-buttons" },
		ac: {
			sel: ".sheet-body .sidebar .card .stats .ac-badge",
			wrap: [
				"sidebar",
				"card",
				"stats",
				"top"
			]
		},
		hp: {
			sel: ".sheet-body .sidebar .card .stats .meter-group:has(.hit-points)",
			wrap: [
				"sidebar",
				"card",
				"stats"
			]
		},
		abilities: { sel: ":scope > .window-content > .ability-scores" }
	},
	npc: {
		portrait: { sel: ".sheet-header > .left > .portrait" },
		name: { sel: ".sheet-header .stats .document-name" },
		subtitle: { sel: ".sheet-header .stats .labels" },
		rests: { sel: ".sheet-header .stats .sheet-header-buttons" },
		proficiency: { sel: ".sheet-header .stats .proficiency" },
		level: { sel: ".sheet-header .stats .cr-badge" },
		ac: {
			sel: ".sheet-header .vitals .ac-badge",
			wrap: ["vitals", "left ac"]
		},
		hp: {
			sel: ".sheet-header .vitals > .right",
			wrap: ["vitals"]
		},
		abilities: { sel: ".sheet-header .stats .ability-scores" }
	}
};
/**
* Header widgets: the stat cells a person can place in the header's two rows.
* `piece` widgets are dnd5e's own elements (moved, so they stay interactive); the rest are drawn by the module.
*/
const HEADER_WIDGETS = {
	character: {
		level: {
			label: "Level",
			piece: "level"
		},
		ac: {
			label: "Armor class",
			piece: "ac"
		},
		hp: {
			label: "Hit points",
			piece: "hp",
			wide: true
		},
		hpAdjust: {
			label: "Heal / damage",
			noLabel: true,
			narrow: true
		},
		hpBox: {
			label: "Hit points (heal and damage box)",
			noLabel: true,
			wide: true
		},
		abilities: {
			label: "Ability scores",
			piece: "abilities",
			full: true
		},
		initiative: { label: "Initiative" },
		speed: { label: "Speed" },
		proficiency: { label: "Proficiency" },
		inspiration: {
			label: "Inspiration",
			piece: "inspiration"
		},
		defenses: {
			label: "Defenses",
			medium: true
		},
		spellDc: { label: "Spell save DC" },
		spellAttack: { label: "Spell attack" },
		passivePerception: { label: "Passive perception" },
		hitDice: { label: "Hit dice" },
		resources: {
			label: "Class resources",
			medium: true
		},
		deathSaves: {
			label: "Death saves",
			medium: true
		},
		exhaustion: {
			label: "Exhaustion",
			medium: true
		},
		spellSlots: {
			label: "Spell slots",
			medium: true
		},
		conditions: {
			label: "Conditions & concentration",
			medium: true
		}
	},
	npc: {
		level: {
			label: "Challenge",
			piece: "level"
		},
		ac: {
			label: "Armor class",
			piece: "ac"
		},
		hp: {
			label: "Hit points",
			piece: "hp",
			wide: true
		},
		hpAdjust: {
			label: "Heal / damage",
			noLabel: true,
			narrow: true
		},
		hpBox: {
			label: "Hit points (heal and damage box)",
			noLabel: true,
			wide: true
		},
		abilities: {
			label: "Ability scores",
			piece: "abilities",
			full: true
		},
		initiative: { label: "Initiative" },
		speed: { label: "Speed" },
		proficiency: { label: "Proficiency" },
		spellDc: { label: "Spell save DC" },
		spellAttack: { label: "Spell attack" },
		passivePerception: { label: "Passive perception" },
		legendary: {
			label: "Legendary actions",
			medium: true
		},
		deathSaves: {
			label: "Death saves",
			medium: true
		},
		exhaustion: {
			label: "Exhaustion",
			medium: true
		},
		spellSlots: {
			label: "Spell slots",
			medium: true
		},
		conditions: {
			label: "Conditions & concentration",
			medium: true
		}
	}
};
const HEADER_ROWS = [
	"top",
	"strip",
	"extra"
];
const DEFAULT_HEADERS = {
	character: {
		top: ["hpBox"],
		strip: [
			"abilities",
			"ac",
			"initiative",
			"speed",
			"proficiency"
		],
		extra: ["conditions", "resources"]
	},
	npc: {
		top: [
			"level",
			"ac",
			"hp",
			"hpAdjust"
		],
		strip: ["abilities"],
		extra: []
	}
};
const tab = (id) => ({
	sel: `.sheet-body .tab-body > section.tab[data-tab="${id}"]`,
	kids: true,
	wrap: ["tab-body", `tab active @data-tab=${id}`]
});
/** Blocks the user can place. `dnd5eTab` tells the sheet's "+" button what kind of item to create. */
const BLOCKS = {
	character: {
		actions: {
			label: "Combat actions",
			title: "Combat Actions",
			icon: "fa-solid fa-swords",
			custom: true,
			sources: []
		},
		favorites: {
			label: "Favorites",
			icon: "fa-solid fa-star",
			sources: [{
				sel: ".sheet-body .sidebar .favorites",
				wrap: ["sidebar"]
			}]
		},
		combat: {
			label: "Initiative, speed & proficiency",
			title: "Combat",
			icon: "fa-solid fa-person-running",
			sources: [{
				sel: ".sheet-body .sidebar .card .stats .lozenges",
				wrap: [
					"sidebar",
					"card",
					"stats"
				]
			}]
		},
		hitDice: {
			label: "Hit dice",
			title: "Hit Dice",
			icon: "fa-solid fa-dice-d10",
			sources: [{
				sel: ".sheet-body .sidebar .card .stats .meter-group:has(.hit-dice)",
				wrap: [
					"sidebar",
					"card",
					"stats"
				]
			}]
		},
		deathSaves: {
			label: "Death saves",
			title: "Death Saves",
			icon: "fa-solid fa-skull",
			sources: [{
				sel: ".sheet-body .sidebar .card .death-tray .death-saves",
				wrap: [
					"sidebar",
					"card",
					"death-tray open"
				]
			}]
		},
		exhaustion: {
			label: "Exhaustion",
			title: true,
			icon: "fa-solid fa-face-tired",
			sources: [{
				sel: ".sheet-body .sidebar .card .stats .top > .pips",
				wrap: [
					"sidebar",
					"card",
					"stats",
					"top"
				]
			}]
		},
		saves: {
			label: "Saving throws",
			icon: "fa-solid fa-shield-heart",
			sources: [{
				sel: ".tab[data-tab=\"details\"] filigree-box.saves",
				wrap: ["tab-body", "tab active @data-tab=details"]
			}]
		},
		senses: {
			label: "Passive senses",
			title: "Senses",
			icon: "fa-solid fa-eye",
			custom: true,
			sources: []
		},
		skills: {
			label: "Skills",
			icon: "fa-solid fa-list-check",
			sources: [{
				sel: ".tab[data-tab=\"details\"] filigree-box.skills",
				wrap: ["tab-body", "tab active @data-tab=details"]
			}]
		},
		tools: {
			label: "Tools",
			icon: "fa-solid fa-hammer",
			sources: [{
				sel: ".tab[data-tab=\"details\"] filigree-box.tools",
				wrap: ["tab-body", "tab active @data-tab=details"]
			}]
		},
		traits: {
			label: "Senses & proficiencies",
			icon: "fa-solid fa-eye",
			sources: [{
				sel: ".tab[data-tab=\"details\"] .right > .pills-group",
				wrap: [
					"tab-body",
					"tab active @data-tab=details",
					"right"
				]
			}]
		},
		origin: {
			label: "Class, species & background",
			title: "Origin",
			icon: "fa-solid fa-id-card",
			sources: [{
				sel: ".tab[data-tab=\"details\"] .pills-lg",
				wrap: [
					"tab-body",
					"tab active @data-tab=details",
					"right"
				]
			}]
		},
		experience: {
			label: "Experience",
			title: true,
			icon: "fa-solid fa-chart-line",
			sources: [{
				sel: ".sheet-header .xp-label, .sheet-header .xp-bar",
				wrap: ["sheet-header", "right"]
			}]
		},
		inventory: {
			label: "Inventory",
			icon: "fa-solid fa-sack",
			dnd5eTab: "inventory",
			sources: [tab("inventory")]
		},
		features: {
			label: "Features",
			icon: "fa-solid fa-list",
			dnd5eTab: "features",
			sources: [tab("features")]
		},
		spells: {
			label: "Spells",
			icon: "fa-solid fa-book",
			dnd5eTab: "spells",
			sources: [tab("spells")]
		},
		effects: {
			label: "Effects",
			icon: "fa-solid fa-bolt",
			dnd5eTab: "effects",
			sources: [tab("effects")]
		},
		biography: {
			label: "Biography",
			icon: "fa-solid fa-feather",
			sources: [tab("biography")]
		},
		specialTraits: {
			label: "Special traits",
			icon: "fa-solid fa-wand-sparkles",
			sources: [tab("specialTraits")]
		},
		notes: {
			label: "Notes",
			title: "Notes",
			icon: "fa-solid fa-note-sticky",
			custom: true,
			sources: []
		},
		bastion: {
			label: "Bastion",
			icon: "fa-solid fa-chess-rook",
			dnd5eTab: "bastion",
			optional: true,
			sources: [tab("bastion")]
		},
		levelUp: {
			label: "Level and XP (Character Builder)",
			title: "Level",
			icon: "fa-solid fa-arrow-up-right-dots",
			custom: true,
			sources: []
		},
		professions: {
			label: "Professions",
			title: "Professions",
			icon: "fa-solid fa-hammer",
			custom: true,
			sources: []
		},
		professionsUI: {
			label: "Professions (full)",
			title: false,
			icon: "fa-solid fa-hammer",
			custom: true,
			sources: []
		},
		renown: {
			label: "Renown and perks",
			title: "Renown and Perks",
			icon: "fa-solid fa-flag",
			custom: true,
			sources: []
		},
		charter: {
			label: "Training and charter",
			title: "Training and Charter",
			icon: "fa-solid fa-landmark",
			custom: true,
			sources: []
		}
	},
	npc: {
		features: {
			label: "Actions & features",
			icon: "fa-solid fa-list",
			dnd5eTab: "features",
			sources: [tab("features")]
		},
		actions: {
			label: "Combat actions",
			title: "Combat Actions",
			icon: "fa-solid fa-swords",
			custom: true,
			sources: []
		},
		traits: {
			label: "Speed, skills, senses & languages",
			icon: "fa-solid fa-eye",
			sources: [{
				sel: ".sheet-body .sidebar > *",
				wrap: ["sidebar"]
			}]
		},
		legendary: {
			label: "Legendary & lair",
			title: "Legendary & Lair",
			icon: "fa-solid fa-dragon",
			sources: [{
				sel: ".sheet-header .stats .legendary",
				wrap: ["stats"]
			}]
		},
		inventory: {
			label: "Inventory",
			icon: "fa-solid fa-sack",
			dnd5eTab: "inventory",
			sources: [tab("inventory")]
		},
		spells: {
			label: "Spells",
			icon: "fa-solid fa-book",
			dnd5eTab: "spells",
			sources: [tab("spells")]
		},
		effects: {
			label: "Effects",
			icon: "fa-solid fa-bolt",
			dnd5eTab: "effects",
			sources: [tab("effects")]
		},
		biography: {
			label: "Biography",
			icon: "fa-solid fa-feather",
			sources: [tab("biography")]
		},
		specialTraits: {
			label: "Special traits",
			icon: "fa-solid fa-wand-sparkles",
			sources: [tab("specialTraits")]
		}
	}
};
const SHEET_TYPES = Object.keys(BLOCKS);
const MAX_COLUMNS = 3;
const col = (width, ...blocks) => ({
	width,
	blocks
});
const page = (id, label, icon, ...columns) => ({
	id,
	label,
	icon,
	columns
});
/**
* Built-in layouts. The character default (round 2, agreed 30 Nov, see "Custom Sheets - Design.md") follows D&D Beyond's
* tabs: a sidebar beside every tab with saves, senses and proficiencies, skills and tools; then Actions (everything you
* can do in a turn, with hit dice, death saves and exhaustion beside it), Spells, Inventory, Features & traits (with
* effects), Background, Notes and one Campaign tab. Favourites are a filter on Actions. The sidebar's width is in
* pixels and is changed by dragging its edge.
*/
const SIDEBAR_WIDTH = {
	min: 170,
	max: 460,
	start: 250
};
/** The sidebar can have two columns (the D&D Beyond layout: saves and senses, then skills). */
const MAX_SIDEBAR_COLUMNS = 2;
const sidebarWidth = (width, columns = 1) => {
	const n = columns > 1 ? 1.6 : 1;
	return Math.round(Math.min(SIDEBAR_WIDTH.max * n, Math.max(SIDEBAR_WIDTH.min * n, Number(width) || SIDEBAR_WIDTH.start * n)));
};
/**
* Frames: how the sheet is put together around the blocks. "classic" has the header rows and tab bar across the top;
* "ddb" follows D&D Beyond's page (abilities and hit points across the top; saves and skills in two side columns; the
* "extra" header row and the tab bar sit over the main panel). Its look is in styles/ddb.css.
*/
const FRAMES = ["classic", "ddb"];
const DEFAULT_LAYOUTS = {
	character: {
		sidebar: {
			width: SIDEBAR_WIDTH.start,
			blocks: [
				"saves",
				"traits",
				"skills",
				"tools"
			]
		},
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
		sidebar: {
			width: SIDEBAR_WIDTH.start,
			blocks: []
		},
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
const SIDE = () => ({
	width: SIDEBAR_WIDTH.start,
	blocks: [
		"saves",
		"traits",
		"skills",
		"tools"
	]
});
const V = 6;
const STARTERS = {
	ddb: {
		label: "D&D Beyond",
		hint: "Laid out like a D&D Beyond character sheet: saves, senses and proficiencies on the left, skills beside them, then Actions, Spells, Inventory, Features & Traits, Background, Notes and Extras. Best in a wide window.",
		layout: () => ({
			version: V,
			frame: "ddb",
			sidebar: {
				width: 470,
				columns: [col(1, "saves", "senses", "traits", "tools"), col(1, "skills")]
			},
			header: {
				top: [],
				strip: [
					"abilities",
					"proficiency",
					"speed",
					"inspiration",
					"hpBox"
				],
				extra: [
					"initiative",
					"ac",
					"defenses",
					"conditions"
				]
			},
			tabs: [
				page("actions", "Actions", "fa-solid fa-hand-fist", col(1, "actions")),
				page("spells", "Spells", "fa-solid fa-book", col(1, "spells")),
				page("inventory", "Inventory", "fa-solid fa-sack", col(1, "inventory")),
				page("features", "Features & Traits", "fa-solid fa-list", col(1, "features", "effects")),
				page("bio", "Background", "fa-solid fa-feather", col(1, "biography", "origin", "experience", "specialTraits")),
				page("notes", "Notes", "fa-solid fa-note-sticky", col(1, "notes")),
				page("campaign", "Extras", "fa-solid fa-compass", col(1, "hitDice", "deathSaves", "exhaustion", "levelUp", "charter", "bastion"), col(1, "renown", "professions"))
			]
		})
	},
	classic: {
		label: "Classic",
		hint: "The default: Actions, Spells, Inventory, Features & traits, Background, Notes and Campaign.",
		layout: () => ({
			...DEFAULT_LAYOUTS.character,
			version: V
		})
	},
	martial: {
		label: "Martial",
		hint: "Attacks first, with hit dice and resources beside them. Spells sit under Features, for the odd spell from a feat or species.",
		layout: () => ({
			version: V,
			sidebar: SIDE(),
			tabs: [
				page("actions", "Actions", "fa-solid fa-hand-fist", col(3, "actions"), col(1, "hitDice", "deathSaves", "exhaustion")),
				page("inventory", "Inventory", "fa-solid fa-sack", col(1, "inventory")),
				page("features", "Features & traits", "fa-solid fa-list", col(2, "features", "spells"), col(1, "effects")),
				page("bio", "Background", "fa-solid fa-feather", col(2, "biography", "notes"), col(1, "origin", "experience", "specialTraits")),
				page("campaign", "Campaign", "fa-solid fa-compass", col(1, "levelUp", "charter", "bastion"), col(1, "renown", "professions"))
			]
		})
	},
	caster: {
		label: "Caster",
		hint: "Spells first, with slots and the prepared counter; Actions second.",
		layout: () => ({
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
		})
	},
	minimal: {
		label: "Minimal",
		hint: "One page to play from (actions, spells and inventory stacked), everything else on a second tab.",
		layout: () => ({
			version: V,
			sidebar: SIDE(),
			tabs: [page("play", "Play", "fa-solid fa-dice-d20", col(1, "actions", "spells", "inventory")), page("character", "Character", "fa-solid fa-feather", col(2, "features", "biography", "notes"), col(1, "effects", "hitDice", "deathSaves", "exhaustion", "origin", "experience", "specialTraits", "levelUp", "charter", "renown", "professions", "bastion"))]
		})
	}
};
const ICONS = [
	"fa-solid fa-dice-d20",
	"fa-solid fa-star",
	"fa-solid fa-list-check",
	"fa-solid fa-sack",
	"fa-solid fa-list",
	"fa-solid fa-book",
	"fa-solid fa-bolt",
	"fa-solid fa-feather",
	"fa-solid fa-swords",
	"fa-solid fa-anchor",
	"fa-solid fa-scroll",
	"fa-solid fa-chess-rook",
	"fa-solid fa-hand-fist",
	"fa-solid fa-hat-wizard",
	"fa-solid fa-compass",
	"fa-solid fa-shield-halved",
	"fa-solid fa-note-sticky"
];
const TAB_ICONS = ICONS;
const clone$2 = /* @__PURE__ */ __name((o) => JSON.parse(JSON.stringify(o)), "clone");
const slug = () => Math.random().toString(36).slice(2, 8);
const LAYOUT_VERSION = 6;
/** Make a saved header arrangement safe: known widgets only, each at most once. */
function normalizeHeader(type, saved) {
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
function normalizeLayout(type, saved) {
	const catalog = BLOCKS[type];
	const base = clone$2(DEFAULT_LAYOUTS[type]);
	const src = saved && Array.isArray(saved.tabs) && saved.tabs.length ? clone$2(saved) : base;
	const used = new Set();
	const tabs = [];
	const ids = new Set();
	const sideSrc = src.sidebar && typeof src.sidebar === "object" ? src.sidebar : src === base ? base.sidebar : null;
	const sideLists = Array.isArray(sideSrc?.blocks) ? [sideSrc.blocks] : Array.isArray(sideSrc?.columns) && sideSrc.columns.length ? sideSrc.columns.slice(0, 2).map((c) => Array.isArray(c?.blocks) ? c.blocks : []) : [[]];
	const sideColumns = sideLists.map((list) => ({
		width: 1,
		blocks: list.filter((b) => catalog[b] && !used.has(b) && used.add(b))
	}));
	const sideBlocks = sideColumns.flatMap((c) => c.blocks);
	const sidebar = {
		id: "sidebar",
		label: "Sidebar",
		icon: "fa-solid fa-table-columns",
		width: sidebarWidth(sideSrc?.width, sideColumns.length),
		columns: sideColumns
	};
	for (const [i, t] of src.tabs.entries()) {
		if (!t || typeof t !== "object") continue;
		const seen = new Set();
		const columns = (Array.isArray(t.columns) ? t.columns : []).slice(0, 3).map((c) => ({
			width: Math.min(4, Math.max(1, Math.round(Number(c?.width) || 1))),
			blocks: (Array.isArray(c?.blocks) ? c.blocks : []).filter((b) => catalog[b] && !sideBlocks.includes(b) && !seen.has(b) && seen.add(b) && used.add(b))
		}));
		if (!columns.length) columns.push({
			width: 1,
			blocks: []
		});
		tabs.push({
			id: (() => {
				let id = typeof t.id === "string" && t.id ? t.id : `tab-${i}`;
				while (ids.has(id)) id += "x";
				ids.add(id);
				return id;
			})(),
			label: String(t.label ?? "Tab").slice(0, 40) || "Tab",
			icon: ICONS.includes(t.icon) ? t.icon : "fa-solid fa-scroll",
			columns
		});
	}
	if (!tabs.length) tabs.push(...base.tabs);
	const version = Number(src.version) || 1;
	const combatTab = base.tabs.find((t) => t.id === "combat");
	if (version < 2 && saved && type === "character" && combatTab && !used.has("actions") && !ids.has("combat")) {
		tabs.splice(1, 0, clone$2(combatTab));
		used.add("actions");
	}
	const profTab = base.tabs.find((t) => t.id === "professions");
	if (version < 5 && saved && type === "character" && profTab && !used.has("professionsUI") && !ids.has("professions")) {
		const at = tabs.findIndex((t) => t.id === "campaign");
		tabs.splice(at >= 0 ? at + 1 : tabs.length, 0, clone$2(profTab));
		used.add("professionsUI");
	}
	const hidden = Object.keys(catalog).filter((b) => !used.has(b));
	const header = normalizeHeader(type, src.header);
	if (version < 3 && saved && src.header && header.unused.includes("hpAdjust")) {
		for (const r of HEADER_ROWS) {
			const i = header[r].indexOf("hp");
			if (i >= 0) {
				header[r].splice(i + 1, 0, "hpAdjust");
				header.unused = header.unused.filter((w) => w !== "hpAdjust");
				break;
			}
		}
	}
	return {
		version: 6,
		frame: FRAMES.includes(src.frame) ? src.frame : "classic",
		sidebar,
		tabs,
		hidden,
		header
	};
}
function newTab(label = "New tab") {
	return {
		id: `tab-${slug()}`,
		label,
		icon: "fa-solid fa-scroll",
		columns: [{
			width: 1,
			blocks: []
		}]
	};
}

// custom-sheets/scripts/layout-dom.js
/**
* Custom Sheets — layout engine. Pure DOM (no Foundry globals) so it can be tested against saved sheet markup.
*
* After dnd5e renders its sheet, `applyLayout` takes the freshly rendered pieces out of dnd5e's own (hidden)
* structure and puts them into the Classic header and the user's tabs and columns. Pieces that dnd5e did not
* re-render this time (partial renders) stay where they already are.
*/
const MIME = "application/x-sd-block";
const MIME_FROM = "application/x-sd-from";
const MIME_W = "application/x-sd-widget";
const h$8 = /* @__PURE__ */ __name((tag, cls, attrs = {}) => {
	const e = document.createElement(tag);
	if (cls) e.className = cls;
	for (const [k, v] of Object.entries(attrs)) {
		if (k === "text") e.textContent = v;
		else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v === true ? "" : v);
	}
	return e;
}, "h");
const icon$3 = /* @__PURE__ */ __name((cls) => h$8("i", cls, { inert: true }), "icon");
/** Per-sheet state kept on the application between renders. */
function createState() {
	return {
		pieces: {
			header: {},
			blocks: {}
		},
		activeTab: null,
		arrange: false,
		layout: null,
		root: null
	};
}
function wrapChain(wrap = []) {
	let outer = null;
	let inner = null;
	for (const spec of wrap) {
		const [cls, ...attrs] = spec.split("@");
		const el = h$8("div", `sd-wrap ${cls.trim()}`);
		for (const a of attrs) {
			const [k, v] = a.split("=");
			el.setAttribute(k.trim(), v?.trim() ?? "");
		}
		if (inner) inner.append(el);
		else outer = el;
		inner = el;
	}
	return {
		outer,
		inner
	};
}
function freshNodes(form, root, source) {
	let found;
	try {
		found = [...form.querySelectorAll(source.sel)];
	} catch {
		return [];
	}
	found = found.filter((n) => !root.contains(n));
	if (source.kids) found = found.flatMap((n) => [...n.children]);
	for (const n of found) n.classList.remove("sd-source");
	return found;
}
/** Build (or reuse) the content element for one header slot or block. Returns null if it has never had content. */
function collect(form, root, store, key, sources) {
	const nodes = sources.flatMap((s) => freshNodes(form, root, s).map((n) => [n, s]));
	if (!nodes.length) return store[key] ?? null;
	const holder = h$8("div", "sd-piece", { "data-sd-piece": key });
	for (const s of sources) {
		const mine = nodes.filter(([, src]) => src === s).map(([n]) => n);
		if (!mine.length) continue;
		const { outer, inner } = wrapChain(s.wrap);
		(inner ?? holder).append(...mine);
		if (outer) holder.append(outer);
	}
	store[key] = holder;
	return holder;
}
function ensureRoot(form) {
	const content = form.querySelector(":scope > .window-content");
	let root = content.querySelector(":scope > .sd-root");
	if (!root) {
		root = h$8("div", "sd-root");
		root.append(h$8("header", "sd-header sheet-header"), h$8("nav", "sd-tabs", { "aria-label": "Sheet pages" }), h$8("div", "sd-body sheet-body"), h$8("div", "sd-tray"));
		content.append(root);
	}
	for (const child of content.children) {
		if (child === root) continue;
		const keep = child.matches(".create-child, dialog, .window-resize-handle, .sd-statblock-host");
		child.classList.toggle("sd-source", !keep);
	}
	return root;
}
function buildHeader(header, type, state, layout, cb) {
	const p = state.pieces.header;
	const slot = (key) => {
		const el = h$8("div", `sd-slot sd-${key}`);
		if (p[key]) el.append(p[key]);
		else el.classList.add("is-empty");
		return el;
	};
	const identity = h$8("div", "sd-identity");
	const meta = h$8("div", "sd-meta-row");
	if (layout.frame === "ddb") {
		const species = cb.species?.();
		if (species) meta.append(h$8("span", "sd-species", { text: species }));
	}
	meta.append(slot("subtitle"));
	const actions = h$8("div", "sd-actions");
	const placed = HEADER_ROWS.flatMap((r) => layout.header[r]);
	if (!placed.includes("inspiration")) actions.append(slot("inspiration"));
	actions.append(slot("rests"), slot("proficiency"));
	identity.append(slot("name"), meta, actions);
	const banner = cb.renderBanner?.();
	if (banner) identity.append(banner);
	const rows = {};
	for (const r of HEADER_ROWS) {
		const row = h$8("div", `sd-hrow sd-hrow-${r} ${r === "top" ? "sd-vitals" : r === "strip" ? "sd-strip" : "sd-extra"}`, { "data-row": r });
		for (const key of layout.header[r]) {
			const cell = headerCell(type, key, slot, state, cb);
			if (!cell) continue;
			if (state.arrange) cell.append(widgetChrome(type, key, layout, cb));
			row.append(cell);
		}
		if (state.arrange) {
			row.append(h$8("div", "sd-hrow-drop", { text: r === "top" ? "Drop here" : r === "extra" ? "Drop effects, resources or other small items here" : "Drop header items here" }));
			bindRowDrop(row, r, layout, cb);
		}
		row.classList.toggle("is-empty", !row.querySelector(".sd-widget") && !state.arrange);
		rows[r] = row;
	}
	header.replaceChildren(slot("portrait"), identity, rows.top, rows.strip, rows.extra);
	header.dataset.type = type;
	header.classList.toggle("sd-header-arranging", state.arrange);
	return rows;
}
/** One header stat cell. dnd5e's own pieces are moved in; module widgets come from `cb.renderWidget`. */
function headerCell(type, key, slot, state, cb) {
	const def = HEADER_WIDGETS[type][key];
	const size = def.full ? "is-full" : def.wide ? "is-wide" : def.medium ? "is-medium" : def.narrow ? "is-narrow" : "";
	const cell = h$8("div", `sd-widget sd-w-${key} ${size}`, { "data-widget": key });
	if (key === "abilities") {
		cell.append(slot("abilities"));
		return cell;
	}
	cell.classList.add("sd-stat", `sd-stat-${key}`);
	if (!def.noLabel) cell.append(h$8("span", "sd-stat-label", { text: def.label }));
	if (def.piece) {
		if (!state.pieces.header[def.piece] && !state.arrange) return null;
		cell.append(slot(def.piece));
		return cell;
	}
	let content = null;
	try {
		content = cb.renderWidget?.(key) ?? null;
	} catch (e) {
		console.error(`custom-sheets | header item "${key}" failed`, e);
	}
	if (!content) {
		if (!state.arrange) return null;
		cell.append(h$8("span", "sd-widget-na", { text: "Not used by this sheet" }));
		return cell;
	}
	content.classList.add("sd-widget-body");
	cell.append(content);
	return cell;
}
function widgetChrome(type, key, layout, cb) {
	const over = h$8("div", "sd-widget-chrome", {
		draggable: "true",
		"data-tooltip": `Drag to move ${HEADER_WIDGETS[type][key].label.toLowerCase()}`
	});
	over.append(icon$3("fa-solid fa-grip-vertical sd-grip"));
	const x = h$8("button", "sd-icon-btn sd-widget-remove", {
		type: "button",
		"data-tooltip": "Take out of the header"
	});
	x.append(icon$3("fa-solid fa-xmark"));
	x.addEventListener("click", (e) => {
		e.stopPropagation();
		removeWidget(layout, key);
		cb.onChange?.(layout);
	});
	over.append(x);
	over.addEventListener("dragstart", (e) => {
		e.stopPropagation();
		e.dataTransfer.setData(MIME_W, key);
		e.dataTransfer.effectAllowed = "move";
		over.closest(".sd-widget")?.classList.add("dragging");
	});
	over.addEventListener("dragend", () => over.closest(".sd-widget")?.classList.remove("dragging"));
	return over;
}
const hasWidget = (e) => [...e.dataTransfer?.types ?? []].includes(MIME_W);
function removeWidget(layout, key) {
	for (const r of HEADER_ROWS) layout.header[r] = layout.header[r].filter((w) => w !== key);
}
function bindRowDrop(row, r, layout, cb) {
	let marker = null;
	const clear = () => {
		marker?.remove();
		marker = null;
		row.classList.remove("drag-over");
	};
	const indexAt = (x, y) => {
		const cells = [...row.querySelectorAll(":scope > .sd-widget:not(.dragging)")];
		const i = cells.findIndex((c) => {
			const b = c.getBoundingClientRect();
			if (y > b.bottom) return false;
			return x < b.left + b.width / 2 || y < b.top;
		});
		return {
			i: i < 0 ? cells.length : i,
			before: cells[i] ?? row.querySelector(":scope > .sd-hrow-drop"),
			keys: cells.map((c) => c.dataset.widget)
		};
	};
	row.addEventListener("dragover", (e) => {
		if (!hasWidget(e)) return;
		e.preventDefault();
		e.stopPropagation();
		e.dataTransfer.dropEffect = "move";
		row.classList.add("drag-over");
		const { before } = indexAt(e.clientX, e.clientY);
		marker ??= h$8("div", "sd-widget-marker");
		if (marker.nextSibling !== before) row.insertBefore(marker, before);
	});
	row.addEventListener("dragleave", (e) => {
		if (!row.contains(e.relatedTarget)) clear();
	});
	row.addEventListener("drop", (e) => {
		if (!hasWidget(e)) return;
		e.preventDefault();
		e.stopPropagation();
		const key = e.dataTransfer.getData(MIME_W);
		const { i, keys } = indexAt(e.clientX, e.clientY);
		const anchor = keys[i];
		clear();
		removeWidget(layout, key);
		const list = layout.header[r];
		const at = anchor ? list.indexOf(anchor) : -1;
		list.splice(at < 0 ? list.length : at, 0, key);
		cb.onChange?.(layout);
	});
}
function blockTitle(def) {
	const t = h$8("h3", "sd-block-title");
	t.append(icon$3(def.icon), h$8("span", null, { text: typeof def.title === "string" ? def.title : def.label }));
	return t;
}
/**
* Render the layout. `cb` = { onChange(layout), onTab(id), onReset(), onMakeDefault(), onDone(), canMakeDefault }.
*/
function applyLayout(form, type, state, layoutIn, cb = {}) {
	if (!BLOCKS[type]) return;
	const root = ensureRoot(form);
	state.root = root;
	const layout = normalizeLayout(type, layoutIn);
	state.layout = layout;
	for (const [key, src] of Object.entries(HEADER_SLOTS[type])) collect(form, root, state.pieces.header, key, [src]);
	for (const [id, def] of Object.entries(BLOCKS[type])) {
		if (def.custom) state.pieces.blocks[id] = cb.renderBlock?.(id) ?? null;
		else collect(form, root, state.pieces.blocks, id, def.sources);
	}
	const ddb = layout.frame === "ddb";
	form.classList.toggle("sd-ddb", ddb);
	const header = root.querySelector(":scope > .sd-header");
	const body = root.querySelector(":scope > .sd-body");
	const tray = root.querySelector(":scope > .sd-tray");
	const nav = root.querySelector(".sd-tabs");
	const rows = buildHeader(header, type, state, layout, cb);
	state.scroll ??= {};
	for (const pg of body.querySelectorAll(".sd-page[data-sd-tab]:not([hidden])")) state.scroll[pg.dataset.sdTab] = pg.scrollTop;
	const hasContent = (id) => {
		const el = state.pieces.blocks[id];
		if (!el) return false;
		if (cb.blockVisible && !cb.blockVisible(id)) return false;
		if (BLOCKS[type][id].custom) return true;
		return !!el.textContent.trim() || !!el.querySelector("img, input, button, dnd5e-inventory, dnd5e-effects, prose-mirror");
	};
	const visibleTabs = layout.tabs.filter((t) => state.arrange || t.columns.some((c) => c.blocks.some(hasContent)));
	if (!visibleTabs.some((t) => t.id === state.activeTab)) state.activeTab = visibleTabs[0]?.id ?? null;
	const main = h$8("div", "main-content sd-main");
	for (const t of visibleTabs) {
		const pageEl = h$8("section", "sd-page", { "data-sd-tab": t.id });
		pageEl.hidden = t.id !== state.activeTab;
		pageEl.style.setProperty("--sd-cols", t.columns.map((c) => `minmax(0, ${c.width}fr)`).join(" "));
		t.columns.forEach((c, ci) => {
			const colEl = h$8("div", "sd-column", { "data-col": ci });
			for (const id of c.blocks) {
				const def = BLOCKS[type][id];
				if (!state.arrange && !hasContent(id)) continue;
				const block = h$8("section", `sd-block sd-block-${id}`, {
					"data-sd-block": id,
					"data-sd-label": def.label
				});
				if (state.arrange) block.append(arrangeChrome(def, id, layout, t, cb));
				else if (def.title) block.append(blockTitle(def));
				const holder = h$8("div", "sd-block-body");
				if (!state.pieces.blocks[id]) holder.append(h$8("p", "sd-empty", { text: "Nothing here for this character." }));
				block.append(holder);
				colEl.append(block);
			}
			if (state.arrange) {
				colEl.prepend(columnChrome(layout, t, ci, cb));
				colEl.append(h$8("div", "sd-drop-end", { text: "Drop a block here" }));
				bindColumnDrop(colEl, layout, t, ci, cb);
			}
			pageEl.append(colEl);
		});
		if (state.arrange && t.columns.length < 3) {
			const add = h$8("button", "sd-add-column", {
				type: "button",
				"data-tooltip": "Add a column"
			});
			add.append(icon$3("fa-solid fa-plus"));
			add.addEventListener("click", () => {
				t.columns.push({
					width: 1,
					blocks: []
				});
				cb.onChange?.(layout);
			});
			pageEl.append(add);
			pageEl.style.setProperty("--sd-cols", `${pageEl.style.getPropertyValue("--sd-cols")} 28px`);
		}
		main.append(pageEl);
	}
	const side = layout.sidebar;
	const sideCols = side.columns.map((c, ci) => ({
		ci,
		ids: c.blocks.filter((id) => state.arrange || hasContent(id))
	})).filter((c) => state.arrange || c.ids.length);
	let mainEl = main;
	if (ddb) {
		const head = h$8("div", `sd-header sd-mainhead ${state.arrange ? "sd-header-arranging" : ""}`);
		head.append(rows.extra);
		head.hidden = rows.extra.classList.contains("is-empty");
		const panel = h$8("div", "sd-panelbox");
		panel.append(nav, main);
		mainEl = h$8("div", "sd-mainwrap");
		mainEl.append(head, panel);
	} else if (nav.parentElement !== root) root.insertBefore(nav, body);
	if (sideCols.length) {
		const sideEl = h$8("aside", `sd-sidebar ${sideCols.length > 1 ? "sd-side-two" : ""}`, { "data-sd-tab": "sidebar" });
		for (const { ci, ids } of sideCols) {
			const colEl = h$8("div", "sd-column", { "data-col": ci });
			for (const id of ids) {
				const def = BLOCKS[type][id];
				const block = h$8("section", `sd-block sd-block-${id}`, {
					"data-sd-block": id,
					"data-sd-label": def.label
				});
				if (state.arrange) block.append(arrangeChrome(def, id, layout, side, cb));
				else if (def.title) block.append(blockTitle(def));
				block.append(h$8("div", "sd-block-body"));
				colEl.append(block);
			}
			if (state.arrange) {
				const chrome = h$8("div", "sd-column-chrome", { text: ci ? "Second sidebar column" : "Sidebar (beside every tab)" });
				const only = side.columns.length < 2;
				if (only || ci) {
					const b = h$8("button", "sd-icon-btn", {
						type: "button",
						"data-tooltip": only ? "Add a second sidebar column" : "Remove this column (its blocks move to the first)"
					});
					b.append(icon$3(only ? "fa-solid fa-plus" : "fa-solid fa-trash"));
					b.addEventListener("click", () => {
						if (only) side.columns.push({
							width: 1,
							blocks: []
						});
						else side.columns[0].blocks.push(...side.columns.pop().blocks);
						side.width = sidebarWidth(only ? side.width * 1.6 : side.width / 1.6, side.columns.length);
						cb.onChange?.(layout);
					});
					chrome.append(b);
				}
				colEl.prepend(chrome);
				colEl.append(h$8("div", "sd-drop-end", { text: "Drop a block here to keep it beside every tab" }));
				bindColumnDrop(colEl, layout, side, ci, cb);
			}
			sideEl.append(colEl);
		}
		const divider = h$8("div", "sd-divider", {
			role: "separator",
			"aria-orientation": "vertical",
			"data-tooltip": "Drag to change the width",
			tabindex: "0"
		});
		bindDivider(divider, body, layout, cb);
		body.style.setProperty("--sd-side-w", `${side.width}px`);
		body.classList.add("sd-has-sidebar");
		body.replaceChildren(sideEl, divider, mainEl);
	} else {
		body.classList.remove("sd-has-sidebar");
		body.replaceChildren(mainEl);
	}
	placeActive(state);
	restoreScroll(state);
	buildNav(nav, layout, visibleTabs, state, cb);
	const freshTray = h$8("div", "sd-tray");
	tray.replaceWith(freshTray);
	freshTray.hidden = !state.arrange;
	if (state.arrange) buildTray(freshTray, type, layout, state, cb);
	form.classList.toggle("sd-arranging", state.arrange);
	return layout;
}
/** Drag the edge between the sidebar and the tabs to change the sidebar's width (saved in the person's layout). */
function bindDivider(divider, body, layout, cb) {
	const clamp = (w) => sidebarWidth(w, layout.sidebar.columns.length);
	divider.addEventListener("pointerdown", (e) => {
		if (e.button !== 0) return;
		e.preventDefault();
		const left = body.getBoundingClientRect().left;
		divider.setPointerCapture?.(e.pointerId);
		divider.classList.add("dragging");
		const move = (ev) => body.style.setProperty("--sd-side-w", `${clamp(ev.clientX - left)}px`);
		const up = (ev) => {
			divider.removeEventListener("pointermove", move);
			divider.removeEventListener("pointerup", up);
			divider.classList.remove("dragging");
			layout.sidebar.width = clamp(ev.clientX - left);
			cb.onChange?.(layout);
		};
		divider.addEventListener("pointermove", move);
		divider.addEventListener("pointerup", up);
	});
	divider.addEventListener("keydown", (e) => {
		if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
		e.preventDefault();
		layout.sidebar.width = clamp(layout.sidebar.width + (e.key === "ArrowRight" ? 20 : -20));
		cb.onChange?.(layout);
	});
}
function restoreScroll(state) {
	const pg = state.root?.querySelector(`:scope > .sd-body .sd-page[data-sd-tab="${CSS.escape(state.activeTab ?? "")}"]`);
	const top = state.scroll?.[state.activeTab];
	if (pg && top) pg.scrollTop = top;
}
/** Put each block's content into the page that is showing. */
function placeActive(state) {
	const page = state.root?.querySelector(`:scope > .sd-body .sd-page[data-sd-tab="${CSS.escape(state.activeTab ?? "")}"]`);
	const side = state.root?.querySelector(":scope > .sd-body > .sd-sidebar");
	const blocks = [...page?.querySelectorAll(".sd-block[data-sd-block]") ?? [], ...side?.querySelectorAll(".sd-block[data-sd-block]") ?? []];
	for (const block of blocks) {
		const piece = state.pieces.blocks[block.dataset.sdBlock];
		const holder = block.querySelector(":scope > .sd-block-body");
		if (piece && holder && piece.parentElement !== holder) holder.replaceChildren(piece);
	}
}
function buildNav(nav, layout, visibleTabs, state, cb) {
	nav.replaceChildren();
	const list = h$8("div", "sd-tab-list", { role: "tablist" });
	visibleTabs.forEach((t) => {
		const idx = layout.tabs.indexOf(t);
		const btn = h$8(state.arrange ? "div" : "button", `sd-tab ${t.id === state.activeTab ? "active" : ""}`, {
			type: state.arrange ? null : "button",
			role: "tab",
			"aria-selected": String(t.id === state.activeTab),
			"data-sd-tab": t.id
		});
		if (state.arrange) {
			const ic = h$8("button", "sd-tab-icon", {
				type: "button",
				"data-tooltip": "Change icon"
			});
			ic.append(icon$3(t.icon));
			ic.addEventListener("click", () => {
				t.icon = TAB_ICONS[(TAB_ICONS.indexOf(t.icon) + 1) % TAB_ICONS.length];
				cb.onChange?.(layout);
			});
			const input = h$8("input", "sd-tab-name", {
				type: "text",
				value: t.label,
				"aria-label": "Tab name",
				size: Math.max(4, t.label.length)
			});
			input.addEventListener("change", () => {
				t.label = input.value.trim() || "Tab";
				cb.onChange?.(layout);
			});
			input.addEventListener("focus", () => {
				if (state.activeTab !== t.id) cb.onTab?.(t.id);
			});
			const tools = h$8("span", "sd-tab-tools");
			const mk = (ico, tip, fn, disabled) => {
				const b = h$8("button", null, {
					type: "button",
					"data-tooltip": tip,
					disabled
				});
				b.append(icon$3(ico));
				b.addEventListener("click", fn);
				tools.append(b);
			};
			mk("fa-solid fa-chevron-left", "Move left", () => {
				move(layout.tabs, idx, -1);
				cb.onChange?.(layout);
			}, idx === 0);
			mk("fa-solid fa-chevron-right", "Move right", () => {
				move(layout.tabs, idx, 1);
				cb.onChange?.(layout);
			}, idx === layout.tabs.length - 1);
			mk("fa-solid fa-trash", "Remove tab (blocks that aren't on another tab go to the tray)", () => {
				if (layout.tabs.length === 1) return;
				layout.tabs.splice(idx, 1);
				cb.onChange?.(layout);
			}, layout.tabs.length === 1);
			btn.append(ic, input, tools);
			btn.addEventListener("click", (e) => {
				if (e.target === btn) cb.onTab?.(t.id);
			});
		} else {
			btn.append(icon$3(t.icon), h$8("span", null, { text: t.label }));
			btn.addEventListener("click", () => cb.onTab?.(t.id));
		}
		btn.addEventListener("dragover", (e) => {
			if (hasBlock(e)) {
				e.preventDefault();
				e.stopPropagation();
				btn.classList.add("drag-over");
			}
		});
		btn.addEventListener("dragleave", () => btn.classList.remove("drag-over"));
		btn.addEventListener("drop", (e) => {
			if (!hasBlock(e)) return;
			e.preventDefault();
			e.stopPropagation();
			const { id, from, copy } = dragInfo(e);
			if (from && !copy) removeFromTab(layout, from, id);
			removeFromTab(layout, t.id, id);
			t.columns[0].blocks.push(id);
			state.activeTab = t.id;
			cb.onChange?.(layout);
		});
		list.append(btn);
	});
	nav.append(list);
	const tools = h$8("div", "sd-nav-tools");
	if (state.arrange) {
		const add = h$8("button", "sd-btn", { type: "button" });
		add.append(icon$3("fa-solid fa-plus"), h$8("span", null, { text: "Add tab" }));
		add.addEventListener("click", () => {
			const t = newTab();
			layout.tabs.push(t);
			state.activeTab = t.id;
			cb.onChange?.(layout);
		});
		tools.append(add);
	}
	if (cb.canArrange !== false) {
		const arrange = h$8("button", `sd-btn sd-arrange-toggle ${state.arrange ? "active" : ""}`, {
			type: "button",
			"aria-pressed": String(state.arrange)
		});
		arrange.append(icon$3(state.arrange ? "fa-solid fa-check" : "fa-solid fa-table-columns"), h$8("span", null, { text: state.arrange ? "Done" : "Arrange" }));
		arrange.addEventListener("click", () => cb.onArrange?.(!state.arrange));
		tools.append(arrange);
	}
	nav.append(tools);
}
const hasBlock = (e) => [...e.dataTransfer?.types ?? []].includes(MIME);
function move(arr, i, d) {
	const j = i + d;
	if (j < 0 || j >= arr.length) return;
	[arr[i], arr[j]] = [arr[j], arr[i]];
}
function removeFromTab(layout, tabId, id) {
	const t = tabId === "sidebar" ? layout.sidebar : layout.tabs.find((x) => x.id === tabId);
	if (!t) return;
	for (const c of t.columns) {
		const i = c.blocks.indexOf(id);
		if (i >= 0) c.blocks.splice(i, 1);
	}
}
/** What is being dragged: block id, the tab it came from (none for tray chips), and whether to copy rather than move. */
function dragInfo(e) {
	const id = e.dataTransfer.getData(MIME);
	const from = e.dataTransfer.getData(MIME_FROM) || null;
	return {
		id,
		from,
		copy: !from || e.altKey || e.ctrlKey || e.metaKey
	};
}
function arrangeChrome(def, id, layout, tab, cb) {
	const bar = h$8("div", "sd-block-chrome", { draggable: "true" });
	bar.append(icon$3("fa-solid fa-grip-vertical sd-grip"), icon$3(def.icon), h$8("span", "sd-block-name", { text: def.label }));
	const settings = cb.blockSettings?.(id, def.label);
	if (settings) bar.append(settings);
	const hide = h$8("button", "sd-icon-btn", {
		type: "button",
		"data-tooltip": "Take off this tab"
	});
	hide.append(icon$3("fa-solid fa-xmark"));
	hide.addEventListener("click", () => {
		removeFromTab(layout, tab.id, id);
		cb.onChange?.(layout);
	});
	bar.append(hide);
	bar.addEventListener("dragstart", (e) => {
		e.stopPropagation();
		e.dataTransfer.setData(MIME, id);
		e.dataTransfer.setData(MIME_FROM, tab.id);
		e.dataTransfer.effectAllowed = "copyMove";
		bar.closest(".sd-block")?.classList.add("dragging");
	});
	bar.addEventListener("dragend", () => bar.closest(".sd-block")?.classList.remove("dragging"));
	return bar;
}
function columnChrome(layout, tab, ci, cb) {
	const c = tab.columns[ci];
	const bar = h$8("div", "sd-column-chrome");
	const mk = (ico, tip, fn, disabled) => {
		const b = h$8("button", "sd-icon-btn", {
			type: "button",
			"data-tooltip": tip,
			disabled
		});
		b.append(icon$3(ico));
		b.addEventListener("click", fn);
		bar.append(b);
	};
	mk("fa-solid fa-minus", "Narrower", () => {
		c.width = Math.max(1, c.width - 1);
		cb.onChange?.(layout);
	}, c.width <= 1);
	bar.append(h$8("span", "sd-col-width", { text: `Width ${c.width}` }));
	mk("fa-solid fa-plus", "Wider", () => {
		c.width = Math.min(4, c.width + 1);
		cb.onChange?.(layout);
	}, c.width >= 4);
	mk("fa-solid fa-trash", "Remove column (its blocks move to the next column)", () => {
		if (tab.columns.length === 1) return;
		const [gone] = tab.columns.splice(ci, 1);
		tab.columns[Math.min(ci, tab.columns.length - 1)].blocks.push(...gone.blocks);
		cb.onChange?.(layout);
	}, tab.columns.length === 1);
	return bar;
}
function bindColumnDrop(colEl, layout, tab, ci, cb) {
	let marker = null;
	const clear = () => {
		marker?.remove();
		marker = null;
		colEl.classList.remove("drag-over");
	};
	const indexAt = (y) => {
		const blocks = [...colEl.querySelectorAll(":scope > .sd-block:not(.dragging)")];
		const i = blocks.findIndex((b) => {
			const r = b.getBoundingClientRect();
			return y < r.top + r.height / 2;
		});
		return {
			i: i < 0 ? blocks.length : i,
			before: blocks[i] ?? colEl.querySelector(":scope > .sd-drop-end")
		};
	};
	colEl.addEventListener("dragover", (e) => {
		if (!hasBlock(e)) return;
		e.preventDefault();
		e.stopPropagation();
		e.dataTransfer.dropEffect = e.altKey || e.ctrlKey || e.metaKey ? "copy" : "move";
		colEl.classList.add("drag-over");
		const { before } = indexAt(e.clientY);
		marker ??= h$8("div", "sd-drop-marker");
		if (marker.nextSibling !== before) colEl.insertBefore(marker, before);
	});
	colEl.addEventListener("dragleave", (e) => {
		if (!colEl.contains(e.relatedTarget)) clear();
	});
	colEl.addEventListener("drop", (e) => {
		if (!hasBlock(e)) return;
		e.preventDefault();
		e.stopPropagation();
		const { id, from, copy } = dragInfo(e);
		const ids = [...colEl.querySelectorAll(":scope > .sd-block:not(.dragging)")].map((b) => b.dataset.sdBlock);
		const { i } = indexAt(e.clientY);
		const anchor = ids[i] === id ? ids[i + 1] : ids[i];
		clear();
		if (from && !copy) removeFromTab(layout, from, id);
		removeFromTab(layout, tab.id, id);
		if (tab.id === "sidebar") for (const t of layout.tabs) removeFromTab(layout, t.id, id);
		const list = tab.columns[ci].blocks;
		const at = anchor ? list.indexOf(anchor) : -1;
		list.splice(at < 0 ? list.length : at, 0, id);
		cb.onChange?.(layout);
	});
}
function buildTray(tray, type, layout, state, cb) {
	const head = h$8("div", "sd-tray-head");
	head.append(icon$3("fa-solid fa-shapes"), h$8("span", "sd-tray-title", { text: "Blocks" }), h$8("span", "sd-tray-hint", { text: "Drag onto a tab or column. A block can be on several tabs; Ctrl-drag copies one. Drop here to take it off a tab." }));
	const chips = h$8("div", "sd-tray-chips");
	const tabsWith = (id) => layout.tabs.filter((t) => t.columns.some((c) => c.blocks.includes(id))).map((t) => t.label);
	const ids = Object.keys(BLOCKS[type]).sort((a, b) => (tabsWith(a).length > 0) - (tabsWith(b).length > 0));
	for (const id of ids) {
		const def = BLOCKS[type][id];
		const on = tabsWith(id);
		const chip = h$8("div", `sd-chip ${on.length ? "" : "is-off"}`, {
			draggable: "true",
			"data-sd-block": id,
			"data-tooltip": on.length ? `On: ${on.join(", ")}` : "Not on any tab"
		});
		chip.append(icon$3(def.icon), h$8("span", null, { text: def.label }));
		if (on.length > 1) chip.append(h$8("span", "sd-chip-count", { text: String(on.length) }));
		chip.addEventListener("dragstart", (e) => {
			e.stopPropagation();
			e.dataTransfer.setData(MIME, id);
			e.dataTransfer.effectAllowed = "copyMove";
		});
		chips.append(chip);
	}
	const header = normalizeHeader(type, layout.header);
	const hHead = h$8("div", "sd-tray-head sd-tray-head-header");
	hHead.append(icon$3("fa-solid fa-heading"), h$8("span", "sd-tray-title", { text: "Header" }), h$8("span", "sd-tray-hint", { text: "Drag into either header row. Drop one here to remove it." }));
	const hChips = h$8("div", "sd-tray-chips sd-tray-widgets");
	for (const key of header.unused) {
		const chip = h$8("div", "sd-chip sd-chip-widget", {
			draggable: "true",
			"data-widget": key
		});
		chip.append(icon$3("fa-solid fa-plus"), h$8("span", null, { text: HEADER_WIDGETS[type][key].label }));
		chip.addEventListener("dragstart", (e) => {
			e.stopPropagation();
			e.dataTransfer.setData(MIME_W, key);
			e.dataTransfer.effectAllowed = "move";
		});
		hChips.append(chip);
	}
	if (!header.unused.length) hChips.append(h$8("span", "sd-tray-empty", { text: "Everything is in the header." }));
	tray.addEventListener("dragover", (e) => {
		if (hasBlock(e) || hasWidget(e)) {
			e.preventDefault();
			e.stopPropagation();
			tray.classList.add("drag-over");
		}
	});
	tray.addEventListener("dragleave", (e) => {
		if (!tray.contains(e.relatedTarget)) tray.classList.remove("drag-over");
	});
	tray.addEventListener("drop", (e) => {
		if (hasWidget(e)) {
			e.preventDefault();
			e.stopPropagation();
			removeWidget(layout, e.dataTransfer.getData(MIME_W));
			cb.onChange?.(layout);
			return;
		}
		if (!hasBlock(e)) return;
		e.preventDefault();
		e.stopPropagation();
		const { id, from } = dragInfo(e);
		if (from) removeFromTab(layout, from, id);
		cb.onChange?.(layout);
	});
	const lists = h$8("div", "sd-tray-lists");
	lists.append(head, chips, hHead, hChips);
	const actions = h$8("div", "sd-tray-actions");
	const mk = (ico, label, fn, cls = "") => {
		const b = h$8("button", `sd-btn ${cls}`, { type: "button" });
		b.append(icon$3(ico), h$8("span", null, { text: label }));
		b.addEventListener("click", fn);
		actions.append(b);
	};
	if (cb.onLibrary) mk("fa-solid fa-layer-group", "Layouts: starters and sharing", () => cb.onLibrary(layout), "sd-btn-library");
	if (cb.onRestoreOld) mk("fa-solid fa-clock-rotate-left", "Restore my old layout", () => cb.onRestoreOld());
	mk("fa-solid fa-rotate-left", "Reset to default", () => cb.onReset?.());
	if (cb.canMakeDefault) mk("fa-solid fa-users", "Make default for everyone", () => cb.onMakeDefault?.(layout));
	tray.append(lists, actions);
}
/** Switch pages without rebuilding anything (keeps scroll positions and open editors). */
function showTab(state, id) {
	const root = state.root;
	if (!root) return;
	state.scroll ??= {};
	for (const p of root.querySelectorAll(":scope > .sd-body .sd-page:not([hidden])")) state.scroll[p.dataset.sdTab] = p.scrollTop;
	state.activeTab = id;
	for (const p of root.querySelectorAll(":scope > .sd-body .sd-page")) p.hidden = p.dataset.sdTab !== id;
	placeActive(state);
	restoreScroll(state);
	for (const t of root.querySelectorAll(".sd-tabs .sd-tab")) {
		const on = t.dataset.sdTab === id;
		t.classList.toggle("active", on);
		t.setAttribute("aria-selected", String(on));
	}
}
/** Blocks shown on a page, in order (used to decide what the sheet's "+" button creates). */
function blocksOnTab(state, id) {
	const t = state.layout?.tabs.find((x) => x.id === id);
	return t ? t.columns.flatMap((c) => c.blocks) : [];
}

// custom-sheets/scripts/details-panel.js
/**
* Custom Sheets — the details side panel (round 2, "Custom Sheets - Design.md"). D&D Beyond style: clicking a name on
* any list opens that thing's details beside the sheet; a separate labelled button (Attack, Cast, Use) rolls it.
*
* openDetails(app, doc) shows an item, an activity or an active effect in a panel docked to the sheet's right edge.
* useLabel(item) is the word on a row's roll button. rowUse(item, activities, ev) rolls a row.
*/
const h$7 = /* @__PURE__ */ __name((tag, cls, attrs = {}) => {
	const el = document.createElement(tag);
	if (cls) el.className = cls;
	for (const [k, v] of Object.entries(attrs)) {
		if (v === null || v === undefined || v === false) continue;
		if (k === "text") el.textContent = v;
		else el.setAttribute(k, v === true ? "" : v);
	}
	return el;
}, "h");
const icon$2 = /* @__PURE__ */ __name((cls) => h$7("i", cls, { inert: true }), "icon");
const enrich$2 = /* @__PURE__ */ __name((html, doc) => {
	const TE = foundry.applications?.ux?.TextEditor?.implementation ?? globalThis.TextEditor;
	return TE?.enrichHTML ? TE.enrichHTML(html ?? "", {
		relativeTo: doc,
		secrets: doc?.isOwner
	}) : Promise.resolve(html ?? "");
}, "enrich");
/** Activities a person can start from a row or the panel. */
function usableActivities(item) {
	return [...item?.system?.activities ?? []].filter((a) => a.activation?.type || a.type);
}
/** The word on a roll button: Attack for anything that attacks, Cast for spells, Use otherwise. */
function useLabel(item, activity = null) {
	if (!item) return "Use";
	const acts = activity ? [activity] : usableActivities(item);
	if (item.type === "spell") return "Cast";
	if (acts.some((a) => a.type === "attack")) return "Attack";
	if (item.type === "consumable" && /potion/i.test(item.system?.type?.value ?? "")) return "Drink";
	return "Use";
}
/** Whether a row should get a roll button at all. */
function canUse(item) {
	if (!item || item.documentName !== "Item") return false;
	if (usableActivities(item).length) return true;
	return ["consumable"].includes(item.type);
}
/** Roll a row: its only activity, else the item (dnd5e asks which activity when there are several). */
function rowUse(item, ev) {
	ev?.preventDefault?.();
	ev?.stopPropagation?.();
	const acts = usableActivities(item);
	if (acts.length === 1 && acts[0].use) return acts[0].use({ event: ev });
	return item.use?.({ event: ev });
}
/** A labelled roll button for a row. */
function useButton(item, extraClass = "") {
	const b = h$7("button", `sd-use-btn ${item.type === "spell" || useLabel(item) === "Attack" ? "is-primary" : ""} ${extraClass}`, { type: "button" });
	b.textContent = useLabel(item);
	b.dataset.tooltip = `${useLabel(item)}: ${item.name}`;
	b.addEventListener("click", (ev) => rowUse(item, ev));
	b.addEventListener("dblclick", (ev) => ev.stopPropagation());
	return b;
}
/** Facts shown at the top of the panel for an item. */
function itemFacts(item) {
	const out = [];
	const L = item.labels ?? {};
	const sys = item.system ?? {};
	const act = usableActivities(item)[0];
	if (L.activation || act?.labels?.activation) out.push(["Time", L.activation ?? act.labels.activation]);
	if (act?.labels?.toHit) out.push(["Hit", act.labels.toHit]);
	if (act?.labels?.save) out.push(["Save", act.labels.save]);
	const dmg = act?.labels?.damage ?? L.damages;
	if (Array.isArray(dmg) && dmg.length) out.push([act?.type === "heal" ? "Healing" : "Damage", dmg.map((d) => d.label ?? d.formula).filter(Boolean).join(", ")]);
	if (L.range || act?.labels?.range) out.push(["Range", L.range ?? act.labels.range]);
	if (L.target || act?.labels?.target) out.push(["Target", L.target ?? act.labels.target]);
	if (L.duration || act?.labels?.duration) out.push(["Duration", L.duration ?? act.labels.duration]);
	if (item.type === "spell") {
		if (L.components?.vsm ?? L.components) out.push(["Components", typeof L.components === "string" ? L.components : L.components.vsm ?? ""]);
		if (L.school) out.push(["School", L.school]);
	}
	if (sys.uses?.max) out.push(["Uses", `${sys.uses.value ?? 0} of ${sys.uses.max}${sys.uses.recovery?.[0]?.period ? ` · ${sys.uses.recovery[0].period}` : ""}`]);
	if (sys.quantity > 1) out.push(["Quantity", String(sys.quantity)]);
	if (sys.weight?.value) out.push(["Weight", `${sys.weight.value} ${sys.weight.units ?? "lb"}`]);
	if (sys.price?.value) out.push(["Price", `${sys.price.value} ${sys.price.denomination ?? "gp"}`]);
	return out.filter(([, v]) => v);
}
/** The panel element of a sheet (created on first use). */
function panelOf(app) {
	const content = app.element?.querySelector(":scope > .window-content");
	if (!content) return null;
	let p = app.element.querySelector(":scope > .sd-detail");
	if (!p) {
		p = h$7("aside", "sd-detail cui", {
			role: "complementary",
			"aria-label": "Details"
		});
		app.element.append(p);
	}
	return p;
}
function closeDetails(app) {
	const p = app?.element?.querySelector(":scope > .sd-detail");
	if (p) {
		p.classList.remove("open");
		app._sdDetail = null;
	}
}
/** Re-open the panel on the same document after the sheet re-renders (so using a charge updates it). */
function refreshDetails(app) {
	const doc = app?._sdDetail;
	if (doc && app.element?.querySelector(":scope > .sd-detail.open")) openDetails(app, doc, { keepScroll: true });
}
async function openDetails(app, doc, { keepScroll = false } = {}) {
	const p = panelOf(app);
	if (!p || !doc) return;
	const activity = doc.documentName === "Activity" || doc.item && doc.activation ? doc : null;
	const item = activity ? doc.item : doc.documentName === "Item" ? doc : null;
	const effect = doc.documentName === "ActiveEffect" ? doc : null;
	app._sdDetail = doc;
	const token = app._sdDetailToken = (app._sdDetailToken ?? 0) + 1;
	const scroll = keepScroll ? p.querySelector(".sd-detail-body")?.scrollTop ?? 0 : 0;
	const head = h$7("header", "sd-detail-head");
	const img = (item ?? effect)?.img;
	if (img) head.append(h$7("img", "sd-detail-img", {
		src: img,
		alt: ""
	}));
	const titles = h$7("div", "sd-detail-titles");
	titles.append(h$7("h2", null, { text: (item ?? effect ?? doc).name }));
	let sub = "";
	if (item) sub = [
		item.labels?.level,
		item.labels?.school,
		item.system?.type?.label,
		game.i18n.localize(CONFIG.Item.typeLabels?.[item.type] ?? "")
	].filter(Boolean)[0] ?? "";
	if (effect) sub = effect.parent?.documentName === "Item" ? `From ${effect.parent.name}` : "Effect";
	if (sub) titles.append(h$7("span", "sd-detail-sub", { text: sub }));
	head.append(titles);
	const close = h$7("button", "cui-btn ghost sd-detail-close", { type: "button" });
	close.append(icon$2("fa-solid fa-xmark"), document.createTextNode(" Close"));
	close.addEventListener("click", (ev) => {
		ev.preventDefault();
		closeDetails(app);
	});
	head.append(close);
	const body = h$7("div", "sd-detail-body");
	body.append(h$7("p", "sd-detail-loading", { text: "Loading…" }));
	const foot = h$7("footer", "sd-detail-actions");
	p.replaceChildren(head, body, foot);
	p.classList.add("open");
	try {
		let html = "";
		let props = [];
		if (item) {
			const data = await item.getChatData({ secrets: item.isOwner });
			html = data?.description ?? "";
			props = (data?.properties ?? []).map((x) => typeof x === "string" ? x : x?.label).filter(Boolean);
		} else if (effect) {
			html = await enrich$2(effect.description, effect);
			const d = effect.duration;
			if (d?.label) props.push(d.label);
			else if (d?.remaining) props.push(`${d.remaining} left`);
			if (effect.disabled) props.push("Turned off");
		}
		if (token !== app._sdDetailToken) return;
		body.replaceChildren();
		if (item) {
			const facts = itemFacts(item);
			if (facts.length) {
				const dl = h$7("dl", "sd-detail-facts");
				for (const [k, v] of facts) dl.append(h$7("dt", null, { text: k }), h$7("dd", null, { text: v }));
				body.append(dl);
			}
		}
		if (props.length) {
			const ul = h$7("ul", "sd-detail-props");
			for (const x of props) ul.append(h$7("li", null, { text: x }));
			body.append(ul);
		}
		const text = h$7("div", "sd-detail-text");
		text.innerHTML = html;
		if (!text.textContent.trim()) text.append(h$7("p", "sd-empty", { text: "No description." }));
		body.append(text);
		body.scrollTop = scroll;
		if (item) {
			const acts = usableActivities(item);
			const ordered = activity ? [activity, ...acts.filter((a) => a !== activity)] : acts;
			if (ordered.length > 1) {
				ordered.forEach((a, i) => {
					const b = h$7("button", `cui-btn ${i === 0 ? "primary" : ""}`, { type: "button" });
					b.textContent = a.name || useLabel(item, a);
					if (a.labels?.activation) b.dataset.tooltip = a.labels.activation;
					b.addEventListener("click", (ev) => {
						ev.preventDefault();
						a.use?.({ event: ev });
					});
					foot.append(b);
				});
			} else if (canUse(item)) {
				const b = h$7("button", "cui-btn primary", { type: "button" });
				b.textContent = useLabel(item);
				b.addEventListener("click", (ev) => rowUse(item, ev));
				foot.append(b);
			}
			if (item.isOwner) {
				const ed = h$7("button", "cui-btn", { type: "button" });
				ed.append(icon$2("fa-solid fa-pen"), document.createTextNode(" Edit"));
				ed.addEventListener("click", (ev) => {
					ev.preventDefault();
					item.sheet?.render(true);
				});
				foot.append(ed);
			}
		} else if (effect?.isOwner) {
			const t = h$7("button", "cui-btn", { type: "button" });
			t.textContent = effect.disabled ? "Turn on" : "Turn off";
			t.addEventListener("click", async (ev) => {
				ev.preventDefault();
				await effect.update({ disabled: !effect.disabled });
				openDetails(app, effect);
			});
			const ed = h$7("button", "cui-btn", { type: "button" });
			ed.append(icon$2("fa-solid fa-pen"), document.createTextNode(" Edit"));
			ed.addEventListener("click", (ev) => {
				ev.preventDefault();
				effect.sheet?.render(true);
			});
			foot.append(t, ed);
		}
		foot.hidden = !foot.children.length;
	} catch (e) {
		console.warn("custom-sheets | couldn't load details", e);
		body.replaceChildren(h$7("p", "sd-empty", { text: "Couldn't load the details." }));
	}
}

// custom-sheets/scripts/descriptions.js
/**
* Custom Sheets — how item descriptions show: "hover" (tooltip card), "dropdown" (opens under the row) or "both".
*
* Every list on the sheet gets the same drop-down arrow: Favorites, Inventory, Features, Spells, Effects (and the
* Combat view, which draws its own). The arrow opens the description, the item's properties, and buttons for each
* of its activities, right under the row. dnd5e's own expand icon is hidden so there is only one way to do it.
*/
const DESC_MODES = {
	panel: "Side panel: click a name to read it, buttons roll",
	both: "Hover and drop-down",
	hover: "Hover card only",
	dropdown: "Drop-down only"
};
const DEFAULT_DESC_MODE = "panel";
const TIP = "data-tooltip-html";
const PARKED = "data-sd-tooltip-html";
const ROWS = [
	".favorites > ul > li[data-item-id]",
	".item-list > li.item[data-item-id]",
	".item-list > li.item[data-effect-id]"
].join(", ");
function applyDescriptionMode(root, mode, view, pieces = []) {
	if (!root) return;
	const sheet = root.closest(".application");
	const scopes = [root, ...pieces.filter((p) => p && !root.contains(p))];
	const all = (sel) => scopes.flatMap((s) => [...s.querySelectorAll(sel)]);
	sheet?.classList.toggle("sd-desc-hover", mode === "hover");
	sheet?.classList.toggle("sd-desc-dropdown", mode === "dropdown");
	sheet?.classList.toggle("sd-desc-panel", mode === "panel");
	if (mode === "dropdown" || mode === "panel") {
		for (const el of all(`.item-tooltip[${TIP}]`)) {
			if (el.closest(".sd-cv")) continue;
			el.setAttribute(PARKED, el.getAttribute(TIP));
			el.removeAttribute(TIP);
		}
	} else {
		for (const el of all(`[${PARKED}]`)) {
			el.setAttribute(TIP, el.getAttribute(PARKED));
			el.removeAttribute(PARKED);
		}
	}
	view.open ??= new Set();
	const app = foundry.applications.instances.get(sheet?.id);
	const actor = app?.document;
	for (const li of all(ROWS)) {
		if (li.closest(".sd-cv")) continue;
		if (li.parentElement?.closest("li.item")) continue;
		for (const b of li.querySelectorAll(".sd-row-expand")) if (b.closest("li") === li) b.remove();
		li.querySelector(":scope > .sd-row-desc")?.remove();
		if (li.nextElementSibling?.classList.contains("sd-row-desc")) li.nextElementSibling.remove();
		for (const b of li.querySelectorAll(".sd-use-btn")) if (b.closest("li") === li) b.remove();
		if (mode === "hover") continue;
		if (mode === "panel") {
			li.classList.add("sd-panel-row");
			const doc = rowDocument(li, actor);
			if (doc?.documentName === "Item" && canUse(doc) && !li.matches(".favorites > ul > li")) {
				const btn = useButton(doc);
				const controls = li.querySelector(":scope > .item-row > .item-controls, :scope > .item-row > [data-column-id=controls]");
				if (controls) controls.prepend(btn);
				else (li.querySelector(":scope > .item-row") ?? li).append(btn);
			}
			continue;
		}
		const key = rowKey(li);
		if (!key) continue;
		const open = view.open.has(key);
		const btn = document.createElement("button");
		btn.type = "button";
		btn.className = "sd-row-expand";
		btn.dataset.tooltip = open ? "Hide description" : "Show description";
		btn.setAttribute("aria-expanded", String(open));
		btn.innerHTML = `<i class="fa-solid fa-chevron-${open ? "up" : "down"}" inert></i>`;
		btn.addEventListener("click", (ev) => {
			ev.preventDefault();
			ev.stopPropagation();
			if (view.open.has(key)) view.open.delete(key);
			else view.open.add(key);
			applyDescriptionMode(root, mode, view, pieces);
		});
		btn.addEventListener("dblclick", (ev) => ev.stopPropagation());
		const isFav = li.matches(".favorites > ul > li");
		const controls = li.querySelector(":scope > .item-row > .item-controls, :scope > .item-row > .effect-controls, :scope > .item-row > [data-column-id=controls]");
		if (controls) controls.append(btn);
		else if (li.querySelector(":scope > .item-row")) li.querySelector(":scope > .item-row").append(btn);
		else li.append(btn);
		if (open) {
			const box = document.createElement(isFav ? "li" : "div");
			box.className = "sd-row-desc";
			box.textContent = "Loading…";
			if (isFav) li.after(box);
			else (li.querySelector(":scope > .item-row") ?? li).after(box);
			fillDescription(box, li, actor);
		}
	}
}
function rowKey(li) {
	if (li.dataset.effectId) return `effect:${li.dataset.parentId ?? ""}.${li.dataset.effectId}`;
	if (li.dataset.activityId) return `activity:${li.dataset.itemId ?? li.closest("[data-item-id]")?.dataset.itemId}.${li.dataset.activityId}`;
	if (li.dataset.uuid) return li.dataset.uuid;
	if (li.dataset.itemId) return `item:${li.dataset.itemId}`;
	return null;
}
/** Find the document a row stands for. */
function rowDocument(li, actor) {
	if (li.dataset.effectId) {
		const id = li.dataset.effectId;
		const parent = li.dataset.parentId ? actor?.items?.get(li.dataset.parentId) : null;
		return parent?.effects?.get(id) ?? actor?.effects?.get(id) ?? [...actor?.items ?? []].map((i) => i.effects?.get(id)).find(Boolean) ?? null;
	}
	if (li.dataset.uuid) {
		try {
			const d = fromUuidSync(li.dataset.uuid);
			if (d) return d;
		} catch {}
	}
	const itemId = li.dataset.itemId ?? li.closest("[data-item-id]")?.dataset.itemId;
	const item = actor?.items?.get(itemId) ?? null;
	if (li.dataset.activityId) return item?.system?.activities?.get?.(li.dataset.activityId) ?? item;
	return item;
}
const enrich$1 = /* @__PURE__ */ __name((html, doc) => {
	const TE = foundry.applications?.ux?.TextEditor?.implementation ?? globalThis.TextEditor;
	return TE?.enrichHTML ? TE.enrichHTML(html ?? "", {
		relativeTo: doc,
		secrets: doc?.isOwner
	}) : Promise.resolve(html ?? "");
}, "enrich");
async function fillDescription(box, li, actor) {
	const doc = rowDocument(li, actor);
	if (!doc) {
		box.textContent = "No description.";
		return;
	}
	try {
		let html = "";
		let props = [];
		let activities = [];
		if (doc.documentName === "Item") {
			const data = await doc.getChatData({ secrets: doc.isOwner });
			html = data?.description ?? "";
			props = (data?.properties ?? []).map((p) => typeof p === "string" ? p : p?.label).filter(Boolean);
			activities = [...doc.system?.activities ?? []].filter((a) => a.activation?.type || a.type);
		} else if (doc.documentName === "ActiveEffect") {
			html = await enrich$1(doc.description, doc);
			const d = doc.duration;
			if (d?.label) props.push(d.label);
			else if (d?.remaining) props.push(`${d.remaining} left`);
			if (doc.disabled) props.push("Disabled");
		} else {
			html = await enrich$1(doc.description?.chatFlavor || doc.item?.system?.description?.value || "", doc.item ?? doc);
			if (doc.labels?.activation) props.push(doc.labels.activation);
		}
		box.replaceChildren();
		const body = document.createElement("div");
		body.className = "sd-row-desc-body";
		body.innerHTML = html;
		box.append(body);
		if (props.length) {
			const ul = document.createElement("ul");
			ul.className = "sd-row-props";
			for (const p of props) {
				const x = document.createElement("li");
				x.textContent = p;
				ul.append(x);
			}
			box.append(ul);
		}
		if (activities.length > 1) {
			const row = document.createElement("div");
			row.className = "sd-row-acts";
			for (const a of activities) {
				const b = document.createElement("button");
				b.type = "button";
				b.className = "sd-row-act";
				b.innerHTML = `<i class="fa-solid fa-dice-d20" inert></i> `;
				b.append(document.createTextNode(a.name || "Use"));
				if (a.labels?.activation) b.dataset.tooltip = a.labels.activation;
				b.addEventListener("click", (ev) => {
					ev.preventDefault();
					ev.stopPropagation();
					a.use?.({ event: ev });
				});
				row.append(b);
			}
			box.append(row);
		}
		if (!body.textContent.trim() && !props.length && activities.length <= 1) {
			box.replaceChildren(Object.assign(document.createElement("p"), {
				className: "sd-empty",
				textContent: "No description."
			}));
		}
	} catch (e) {
		console.warn("custom-sheets | couldn't load a description", e);
		box.textContent = "Couldn't load the description.";
	}
}

// custom-sheets/scripts/config-app.js
/**
* Custom Sheets — colours, fonts & options window. Changes preview live on open sheets and are only kept on Save.
* Layout (tabs, columns, blocks) is arranged on the sheet itself with its Arrange button.
*/
const { ApplicationV2: ApplicationV2$3 } = foundry.applications.api;
const esc$5 = /* @__PURE__ */ __name((s) => foundry.utils.escapeHTML(String(s ?? "")), "esc");
const clone$1 = /* @__PURE__ */ __name((o) => foundry.utils.deepClone(o), "clone");
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const PANELS = {
	theme: ["Colours", "fa-solid fa-palette"],
	look: ["Fonts & spacing", "fa-solid fa-font"],
	general: ["Options", "fa-solid fa-sliders"]
};
var ClassicSheetsConfig = class extends ApplicationV2$3 {
	static DEFAULT_OPTIONS = {
		id: "sd-classic-sheets-config",
		classes: ["sd-config"],
		window: {
			title: "Custom Sheets",
			icon: "fa-solid fa-palette",
			resizable: true
		},
		position: {
			width: 600,
			height: 680
		}
	};
	constructor(options = {}) {
		super(options);
		const world = normalizeWorld(game.settings.get(MOD$6, "world"));
		const p = game.settings.get("custom-sheets", "personal") ?? {};
		this.draft = {
			world,
			personal: {
				enabled: p.enabled !== false,
				useOwnTheme: !!p.useOwnTheme,
				theme: normalizeTheme(p.theme ?? world.theme),
				descriptions: p.descriptions in DESC_MODES ? p.descriptions : DEFAULT_DESC_MODE,
				bigNumber: p.bigNumber === "score" ? "score" : "mod"
			}
		};
		this.scope = options.scope ?? (game.user.isGM ? "world" : "personal");
		this.panel = options.panel ?? "theme";
		if (this.scope === "personal" && options.panel === "theme") this.draft.personal.useOwnTheme = true;
		this.saved = false;
	}
	get canTheme() {
		return true;
	}
	get title() {
		return this.options.scope === "personal" ? "Your look" : "Custom Sheets";
	}
	get theme() {
		return this.scope === "world" ? this.draft.world.theme : this.draft.personal.theme;
	}
	#preview() {
		const p = this.draft.personal;
		const personal = this.scope === "world" ? {
			...p,
			useOwnTheme: false
		} : p;
		setPreview({
			world: this.draft.world,
			personal
		});
	}
	async _onFirstRender(context, options) {
		await super._onFirstRender?.(context, options);
		this.#preview();
	}
	async close(options) {
		if (!this.saved) setPreview(null);
		return super.close(options);
	}
	async _renderHTML() {
		const panels = Object.keys(PANELS).filter((k) => k === "general" || this.canTheme);
		if (!panels.includes(this.panel)) this.panel = panels[0];
		const root = document.createElement("div");
		root.className = "sd-config-body";
		const scope = this.panel !== "general" && game.user.isGM ? `
      <div class="sd-scope" role="radiogroup" aria-label="Who this applies to">
        <label><input type="radio" name="sd-scope" value="world" ${this.scope === "world" ? "checked" : ""}> Default look (anyone who hasn't picked their own)</label>
        <label><input type="radio" name="sd-scope" value="personal" ${this.scope === "personal" ? "checked" : ""}> My look</label>
      </div>` : "";
		root.innerHTML = `
      <nav class="sd-panels">${panels.map((k) => `<a data-panel="${k}" class="${k === this.panel ? "active" : ""}"><i class="${PANELS[k][1]}"></i> ${PANELS[k][0]}</a>`).join("")}</nav>
      ${scope}
      <section class="sd-panel">${this[`_${this.panel}HTML`]()}</section>
      <footer class="sd-footer">
        <button type="button" data-sd="reset"><i class="fa-solid fa-rotate-left"></i> Reset this page</button>
        <span class="sd-spacer"></span>
        <button type="button" data-sd="cancel">Cancel</button>
        <button type="button" data-sd="save" class="sd-primary"><i class="fa-solid fa-floppy-disk"></i> Save</button>
      </footer>`;
		return root;
	}
	_replaceHTML(result, content) {
		content.replaceChildren(result);
		this.#bind(content);
	}
	_themeHTML() {
		const t = this.theme;
		const own = this.scope === "personal" ? `<label class="sd-check sd-own"><input type="checkbox" data-personal="useOwnTheme" ${this.draft.personal.useOwnTheme ? "checked" : ""}> Use my own look (every campaign window, not just sheets, on any device)</label>` : this.draft.personal.useOwnTheme ? `<p class="sd-note"><i class="fa-solid fa-circle-info"></i> You use your own look, which hides the default look from you. Saving here turns that off so you see what you save.</p>` : "";
		const custom = this.draft.world.customPresets ?? {};
		const opts = `${["dark", "light"].map((mode) => `<optgroup label="${mode === "dark" ? "Dark" : "Light"}">${Object.entries(PRESETS).filter(([, p]) => p.mode === mode).map(([k, p]) => `<option value="${k}" ${t.preset === k ? "selected" : ""}>${esc$5(p.label)}</option>`).join("")}</optgroup>`).join("")}
      ${Object.keys(custom).length ? `<optgroup label="Saved">${Object.keys(custom).map((k) => `<option value="custom:${esc$5(k)}" ${t.preset === `custom:${k}` ? "selected" : ""}>${esc$5(k)}</option>`).join("")}</optgroup>` : ""}
      <option value="custom" ${t.preset === "custom" ? "selected" : ""}>Custom</option>`;
		return `${own}
      <div class="form-group"><label>Preset</label><select data-sd="preset">${opts}</select>
        ${t.preset?.startsWith("custom:") && game.user.isGM ? `<button type="button" data-sd="delete-preset" data-tooltip="Delete this saved preset"><i class="fa-solid fa-trash"></i></button>` : ""}</div>
      <div class="form-group"><label>Base style</label><select data-theme="mode">
        <option value="light" ${t.mode === "light" ? "selected" : ""}>Light</option><option value="dark" ${t.mode === "dark" ? "selected" : ""}>Dark</option></select></div>
      <div class="sd-colors">${Object.entries(COLOR_KEYS).map(([k, l]) => `<label class="sd-color"><input type="color" data-color="${k}" value="${esc$5(t.colors[k])}"><span>${esc$5(l)}</span></label>`).join("")}</div>
      <label class="sd-check"><input type="checkbox" data-theme="texture" ${t.texture ? "checked" : ""}> Soft paper shading</label>
      ${game.user.isGM ? `<div class="form-group"><label>Save as preset</label><input type="text" data-sd="preset-name" placeholder="Preset name"><button type="button" data-sd="save-preset"><i class="fa-solid fa-plus"></i> Save preset</button></div>` : ""}
      <p class="hint">Open a character sheet next to this window to see changes as you make them.</p>`;
	}
	_lookHTML() {
		const t = this.theme;
		const fonts = [...new Set([...BASE_FONTS, ...Object.keys(CONFIG.fontDefinitions ?? {})])].sort((a, b) => a.localeCompare(b));
		const sel = (key, cur) => `<select data-font="${key}">${fonts.map((n) => `<option value="${esc$5(n)}" ${n === cur ? "selected" : ""}>${esc$5(n)}</option>`).join("")}</select>`;
		const range = (attr, key, min, max, step, val, unit) => `<input type="range" ${attr}="${key}" min="${min}" max="${max}" step="${step}" value="${val}"><span class="sd-val" data-unit="${unit}">${val}${unit}</span>`;
		return `
      <div class="form-group"><label>Names & headings</label>${sel("title", t.fonts.title)}</div>
      <div class="form-group"><label>Body text</label>${sel("body", t.fonts.body)}</div>
      <div class="form-group"><label>Text size</label>${range("data-font", "scale", 70, 150, 5, t.fonts.scale, "%")}</div>
      <div class="form-group"><label>Heading size</label>${range("data-font", "titleScale", 60, 180, 5, t.fonts.titleScale, "%")}</div>
      <p class="sd-font-sample" style="font-family:'${esc$5(t.fonts.title)}'">Valr Blktyde</p>
      <p class="sd-font-sample small" style="font-family:'${esc$5(t.fonts.body)}'">Harpoon +1 · +5 to hit · 1d8 + 4 piercing</p>
      <div class="form-group"><label>Spacing</label><select data-theme="density">${Object.keys(DENSITY).map((k) => `<option value="${k}" ${t.density === k ? "selected" : ""}>${cap(k)}</option>`).join("")}</select></div>
      <div class="form-group"><label>Portrait size</label>${range("data-theme", "portraitSize", 56, 200, 4, t.portraitSize, "px")}</div>
      <div class="form-group"><label>Portrait shape</label><select data-theme="portraitShape">${Object.keys(SHAPES).map((k) => `<option value="${k}" ${t.portraitShape === k ? "selected" : ""}>${cap(k)}</option>`).join("")}</select></div>`;
	}
	_generalHTML() {
		const w = this.draft.world;
		const p = this.draft.personal;
		const mine = `<label class="sd-check"><input type="checkbox" data-personal="enabled" ${p.enabled ? "checked" : ""}> Use Custom Sheets on this device</label>
      <p class="hint">Turn off to see dnd5e's normal layout on this device only. Your arranged layouts are kept.</p>
      ${this.canTheme ? `<label class="sd-check"><input type="checkbox" data-personal="useOwnTheme" ${p.useOwnTheme ? "checked" : ""}> Use my own look</label>
      <p class="hint">Off: you see the default look. On: your own, in every campaign window. Also: Game Settings → Your look.</p>` : ""}
      <div class="form-group"><label>Item descriptions</label><select data-personal-select="descriptions">${Object.entries(DESC_MODES).map(([k, l]) => `<option value="${k}" ${(p.descriptions in DESC_MODES ? p.descriptions : "panel") === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>
      <p class="hint">Hover shows the item card when you point at a name. Drop-down adds an arrow that opens the description under the row (Favorites, lists and the Combat view).</p>
      <div class="form-group"><label>Ability boxes: big number</label><select data-personal-select="bigNumber">
        <option value="mod" ${p.bigNumber !== "score" ? "selected" : ""}>Modifier (+4), score small</option>
        <option value="score" ${p.bigNumber === "score" ? "selected" : ""}>Score (18), modifier small</option></select></div>`;
		if (!game.user.isGM) return mine;
		return `${mine}<h3>For everyone</h3>
      <label class="sd-check"><input type="checkbox" data-world="enabled" ${w.enabled ? "checked" : ""}> Custom Sheets on</label>
      <label class="sd-check"><input type="checkbox" data-world="skinOtherTypes" ${w.skinOtherTypes ? "checked" : ""}> Also colour vehicle, group and encounter sheets</label>
      <p class="hint">Each person arranges their own sheet with the Arrange button. Use "Make default for everyone" there to set the starting layout.</p>`;
	}
	#bind(root) {
		root.querySelectorAll("[data-panel]").forEach((a) => a.addEventListener("click", () => {
			this.panel = a.dataset.panel;
			this.render();
		}));
		root.querySelectorAll("input[name=sd-scope]").forEach((r) => r.addEventListener("change", () => {
			this.scope = r.value;
			this.#preview();
			this.render();
		}));
		const changed = (rerender = false) => {
			this.#preview();
			if (rerender) this.render();
		};
		const ownLook = () => {
			if (this.scope === "personal" && !this.draft.personal.useOwnTheme) {
				this.draft.personal.useOwnTheme = true;
				const c = root.querySelector("[data-personal=useOwnTheme]");
				if (c) c.checked = true;
			}
		};
		const markCustom = () => {
			if (!this.theme.preset?.startsWith("custom")) {
				this.theme.preset = "custom";
				const s = root.querySelector("[data-sd=preset]");
				if (s) s.value = "custom";
			}
		};
		root.querySelectorAll("[data-theme]").forEach((input) => input.addEventListener(input.type === "range" ? "input" : "change", () => {
			const k = input.dataset.theme;
			this.theme[k] = input.type === "checkbox" ? input.checked : input.type === "range" ? Number(input.value) : input.value;
			if (k === "mode" || k === "texture") markCustom();
			ownLook();
			const v = input.parentElement.querySelector(".sd-val");
			if (v) v.textContent = `${input.value}${v.dataset.unit}`;
			changed();
		}));
		root.querySelectorAll("[data-font]").forEach((input) => input.addEventListener(input.type === "range" ? "input" : "change", () => {
			const k = input.dataset.font;
			this.theme.fonts[k] = input.type === "range" ? Number(input.value) : input.value;
			const v = input.parentElement.querySelector(".sd-val");
			if (v) v.textContent = `${input.value}${v.dataset.unit}`;
			if (k === "title") root.querySelector(".sd-font-sample:not(.small)").style.fontFamily = `'${input.value}'`;
			if (k === "body") root.querySelector(".sd-font-sample.small").style.fontFamily = `'${input.value}'`;
			ownLook();
			changed();
		}));
		root.querySelectorAll("[data-color]").forEach((input) => input.addEventListener("input", () => {
			this.theme.colors[input.dataset.color] = input.value;
			markCustom();
			ownLook();
			changed();
		}));
		root.querySelectorAll("[data-world]").forEach((input) => input.addEventListener("change", () => {
			this.draft.world[input.dataset.world] = input.checked;
			changed(input.dataset.world === "allowPlayerTheme");
		}));
		root.querySelectorAll("[data-personal]").forEach((input) => input.addEventListener("change", () => {
			this.draft.personal[input.dataset.personal] = input.checked;
			changed();
		}));
		root.querySelectorAll("[data-personal-select]").forEach((input) => input.addEventListener("change", () => {
			this.draft.personal[input.dataset.personalSelect] = input.value;
			changed();
		}));
		root.querySelector("[data-sd=preset]")?.addEventListener("change", (e) => {
			const v = e.currentTarget.value;
			const p = v.startsWith("custom:") ? this.draft.world.customPresets[v.slice(7)] : PRESETS[v];
			this.theme.preset = v;
			ownLook();
			if (p) {
				this.theme.colors = {
					...this.theme.colors,
					...pickColors(p.colors ?? p)
				};
				if (p.mode) this.theme.mode = p.mode;
				if (p.texture !== undefined) this.theme.texture = p.texture;
			}
			changed(true);
		});
		root.querySelector("[data-sd=save-preset]")?.addEventListener("click", () => {
			const name = root.querySelector("[data-sd=preset-name]").value.trim();
			if (!name) return ui.notifications.warn("Name the preset first.");
			this.draft.world.customPresets[name] = {
				label: name,
				mode: this.theme.mode,
				texture: this.theme.texture,
				colors: { ...this.theme.colors }
			};
			this.theme.preset = `custom:${name}`;
			ui.notifications.info(`Preset "${name}" added. Save to keep it.`);
			this.render();
		});
		root.querySelector("[data-sd=delete-preset]")?.addEventListener("click", () => {
			delete this.draft.world.customPresets[this.theme.preset.slice(7)];
			this.theme.preset = "custom";
			this.render();
		});
		root.querySelector("[data-sd=cancel]").addEventListener("click", () => this.close());
		root.querySelector("[data-sd=save]").addEventListener("click", () => this.#save());
		root.querySelector("[data-sd=reset]").addEventListener("click", () => {
			const d = defaultTheme();
			if (this.panel === "theme") Object.assign(this.theme, {
				preset: d.preset,
				mode: d.mode,
				colors: { ...d.colors },
				texture: d.texture
			});
			else if (this.panel === "look") Object.assign(this.theme, {
				fonts: { ...d.fonts },
				density: d.density,
				portraitSize: d.portraitSize,
				portraitShape: d.portraitShape
			});
			else {
				Object.assign(this.draft.world, {
					enabled: true,
					skinOtherTypes: true,
					allowPlayerTheme: true
				});
				this.draft.personal.enabled = true;
				this.draft.personal.descriptions = "both";
			}
			changed(true);
		});
	}
	async #save() {
		try {
			if (game.user.isGM && this.scope === "world" && this.panel !== "general" && this.draft.personal.useOwnTheme) {
				this.draft.personal.useOwnTheme = false;
				ui.notifications.info("Your own colours on this device were switched off, so you now see the world look you saved.");
			}
			if (game.user.isGM) await game.settings.set(MOD$6, "world", clone$1(this.draft.world));
			await game.settings.set(MOD$6, "personal", clone$1(this.draft.personal));
			this.saved = true;
			setPreview(null);
			ui.notifications.info("Custom Sheets saved.");
			await this.close();
		} catch (e) {
			console.error(`${MOD$6} | save failed`, e);
			ui.notifications.error("Custom Sheets couldn't save. Open the console (F12) for details.");
		}
	}
};

// custom-sheets/scripts/kit-preview.js
/**
* The shared UI kit's preview ("Shared Design System - Design.md", step 2): every component of ui-kit.css in two
* looks side by side (D&D Beyond dark and light by default; pick any preset). For checking the kit and the modules
* built on it. api.kitPreview().
*/
const { ApplicationV2: ApplicationV2$2 } = foundry.applications.api;
const esc$4 = /* @__PURE__ */ __name((s) => foundry.utils.escapeHTML(String(s ?? "")), "esc");
function themeOf(key) {
	const p = PRESETS[key] ?? PRESETS.ddbDark;
	return normalizeTheme({
		preset: key,
		mode: p.mode,
		colors: pickColors(p),
		texture: !!p.texture
	});
}
function sample(title) {
	return `<div class="cui-stack">
    <h2>${esc$4(title)}</h2>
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
var KitPreview = class extends ApplicationV2$2 {
	static DEFAULT_OPTIONS = {
		id: "cs-kit-preview",
		classes: ["cs-kit-preview"],
		window: {
			title: "UI kit preview",
			icon: "fa-solid fa-swatchbook",
			resizable: true
		},
		position: {
			width: 1100,
			height: 760
		}
	};
	left = "ddbDark";
	right = "ddbLight";
	async _renderHTML() {
		const opts = (cur) => Object.entries(PRESETS).map(([k, p]) => `<option value="${k}" ${k === cur ? "selected" : ""}>${esc$4(p.label)}</option>`).join("");
		const pane = (side, key) => {
			const vars = Object.entries(uiVars(themeOf(key))).map(([k, v]) => `${k}:${v}`).join(";");
			return `<section class="cui cui-window cs-kit-pane" style="${esc$4(vars)}">
        <div class="cs-kit-pick"><select data-side="${side}">${opts(key)}</select></div>${sample(PRESETS[key]?.label ?? key)}</section>`;
		};
		const root = document.createElement("div");
		root.className = "cs-kit-root";
		root.innerHTML = pane("left", this.left) + pane("right", this.right);
		return root;
	}
	_replaceHTML(result, content) {
		content.replaceChildren(result);
		result.querySelectorAll("[data-side]").forEach((s) => s.addEventListener("change", () => {
			this[s.dataset.side] = s.value;
			this.render();
		}));
	}
};

// custom-sheets/scripts/migrate.js
/**
* Custom Sheets — carry everything over from Stormdagger: Classic Sheets (`stormdagger-sheets`), once.
*
*   world settings  "world" (theme, options) and "defaultLayouts"   -> copied by the lead GM, once per world
*   user flags      layouts, hiddenActions, actionOrder              -> the lead GM copies every user's; each user also
*                                                                       copies their own on login (covers a GM-less start)
*   client setting  "personal" (each browser's own theme choice)    -> copied by each browser from its localStorage
*
* Only empty slots are filled, so nothing set in Custom Sheets is overwritten, and the old module's data is left as is
* (a world can still switch back).
*/
const isEmpty = (v) => v === undefined || v === null || typeof v === "object" && !Object.keys(v).length;
/** The old module's stored world setting, read straight from the settings store (the module needn't be active). */
function oldWorld(key) {
	const doc = game.settings.storage.get("world")?.find?.((s) => s.key === `${"stormdagger-sheets"}.${key}`) ?? game.settings.storage.get("world")?.getName?.(`${"stormdagger-sheets"}.${key}`);
	if (!doc) return undefined;
	try {
		return typeof doc.value === "string" ? JSON.parse(doc.value) : doc.value;
	} catch {
		return doc.value;
	}
}
async function copyUserFlags(user) {
	const old = user.flags?.[OLD_MOD];
	if (isEmpty(old)) return false;
	const mine = user.flags?.["custom-sheets"] ?? {};
	if (mine.copiedOld) return false;
	const add = {};
	for (const [k, v] of Object.entries(old)) {
		if (k === "layouts" && !isEmpty(mine.layoutsOld)) continue;
		if (isEmpty(mine[k]) && !isEmpty(v)) add[`flags.${MOD$6}.${k}`] = v;
	}
	const copied = Object.keys(add).length > 0;
	await user.update({
		...add,
		[`flags.${MOD$6}.copiedOld`]: true
	});
	return copied;
}
async function migrateFromStormdagger() {
	try {
		const mine = localStorage.getItem(`${MOD$6}.personal`);
		if (mine && isEmpty(game.settings.get("custom-sheets", "personal"))) {
			const v = JSON.parse(mine);
			if (!isEmpty(v)) await game.settings.set(MOD$6, "personal", typeof v === "string" ? JSON.parse(v) : v);
		}
	} catch (e) {
		console.warn(`${MOD$6} | this browser's look not copied`, e);
	}
	try {
		const raw = localStorage.getItem(`${OLD_MOD}.personal`);
		if (raw && isEmpty(game.settings.get("custom-sheets", "personal"))) {
			const v = JSON.parse(raw);
			if (!isEmpty(v)) await game.settings.set(MOD$6, "personal", typeof v === "string" ? JSON.parse(v) : v);
		}
	} catch (e) {
		console.warn(`${MOD$6} | personal theme not copied`, e);
	}
	await copyUserFlags(game.user).catch(() => {});
	const lead = game.user.isGM && game.users.activeGM?.id === game.user.id;
	if (!lead || game.settings.get("custom-sheets", "migrated")) return;
	let n = 0;
	for (const key of ["world", "defaultLayouts"]) {
		const v = oldWorld(key);
		if (!isEmpty(v) && isEmpty(game.settings.get("custom-sheets", key))) {
			await game.settings.set(MOD$6, key, v);
			n++;
		}
	}
	for (const u of game.users) if (await copyUserFlags(u).catch(() => false)) n++;
	const usedOld = game.modules.get("stormdagger-sheets")?.active || game.users.some((u) => !isEmpty(u.flags?.["stormdagger-sheets"]));
	if (usedOld && isEmpty(oldWorld("world")?.theme) && isEmpty(game.settings.get("custom-sheets", "world")?.theme)) {
		await game.settings.set(MOD$6, "world", {
			...game.settings.get("custom-sheets", "world") ?? {},
			theme: {
				preset: "stormdagger",
				mode: "dark",
				texture: true,
				colors: Object.fromEntries(Object.entries(PRESETS.stormdagger).filter(([k]) => ![
					"label",
					"mode",
					"texture"
				].includes(k))),
				fonts: {
					body: "Signika",
					title: "Modesto Condensed",
					scale: 100,
					titleScale: 100
				}
			}
		});
		n++;
	}
	await game.settings.set(MOD$6, "migrated", true);
	if (n) ui.notifications.info(`Custom Sheets: settings and layouts carried over from Stormdagger: Classic Sheets (${n}). Switch the old module off so the two don't compete for the default sheet.`);
}

// custom-sheets/scripts/turn-economy.js
/**
* Custom Sheets — this turn's Action / Bonus action / Reaction pips and movement, at the top of the Combat block.
*
* Stored on the actor (flags.custom-sheets.turn = { action, bonus, reaction, move }) so everyone sees the same thing.
*   - Using an activity marks its cost: dnd5e's activation type "action", "bonus" or "reaction".
*   - Moving the creature's token during its turn in combat adds the distance to "move".
*   - Everything resets at the start of the creature's turn in combat (the lead GM's client does it).
*   - Pips can be clicked to set them by hand; the reset button clears them (handy outside combat).
*/
const MOD$5 = "custom-sheets";
const KINDS = [
	["action", "Action"],
	["bonus", "Bonus"],
	["reaction", "Reaction"]
];
const EMPTY = {
	action: false,
	bonus: false,
	reaction: false,
	move: 0
};
const h$6 = /* @__PURE__ */ __name((tag, cls, attrs = {}) => {
	const e = document.createElement(tag);
	if (cls) e.className = cls;
	for (const [k, v] of Object.entries(attrs)) {
		if (k === "text") e.textContent = v;
		else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v === true ? "" : v);
	}
	return e;
}, "h");
const turnState = (actor) => ({
	...EMPTY,
	...actor?.getFlag(MOD$5, "turn") ?? {}
});
const setTurn = (actor, patch) => actor?.isOwner ? actor.setFlag(MOD$5, "turn", {
	...turnState(actor),
	...patch
}) : null;
/** The bar drawn at the top of the Combat block. */
function renderTurnBar(actor, editable) {
	const st = turnState(actor);
	const bar = h$6("div", "sd-turn");
	const inCombat = !!game.combat?.started && game.combat.combatants.some((c) => c.actor?.id === actor.id);
	const myTurn = inCombat && game.combat.combatant?.actor?.id === actor.id;
	bar.append(h$6("span", "sd-turn-lbl", { text: myTurn ? "Your turn" : "This turn" }));
	for (const [key, label] of KINDS) {
		const used = !!st[key];
		const b = h$6("button", `sd-turn-pip ${used ? "used" : ""}`, {
			type: "button",
			disabled: !editable,
			"aria-pressed": String(used),
			"data-tooltip": `${label}: ${used ? "used. Click to give it back." : "available. Click to mark it used."}`
		});
		b.append(h$6("i", null), h$6("span", null, { text: label }));
		b.addEventListener("click", (e) => {
			e.preventDefault();
			e.stopPropagation();
			setTurn(actor, { [key]: !used });
		});
		bar.append(b);
	}
	const speed = Number(actor.system.attributes?.movement?.walk) || 0;
	const moved = Math.round(Number(st.move) || 0);
	const mv = h$6("span", `sd-turn-move ${speed && moved > speed ? "over" : ""}`, { "data-tooltip": "Distance this creature's token moved this turn (counted during its turn in combat)" });
	mv.textContent = speed ? `Move ${moved} / ${speed} ft` : `Moved ${moved} ft`;
	bar.append(mv);
	const reset = h$6("button", "sd-turn-reset", {
		type: "button",
		disabled: !editable,
		"data-tooltip": "Clear this turn (it also clears by itself at the start of the turn in combat)"
	});
	reset.append(h$6("i", "fa-solid fa-rotate-left", { inert: true }));
	reset.addEventListener("click", (e) => {
		e.preventDefault();
		e.stopPropagation();
		setTurn(actor, { ...EMPTY });
	});
	bar.append(reset);
	return bar;
}
function registerTurnEconomy() {
	Hooks.on("dnd5e.postUseActivity", (activity) => {
		const actor = activity?.actor;
		const type = activity?.activation?.type;
		if (!actor?.isOwner || ![
			"action",
			"bonus",
			"reaction"
		].includes(type)) return;
		if (turnState(actor)[type]) return;
		setTurn(actor, { [type]: true });
	});
	Hooks.on("moveToken", (token, movement, operation, user) => {
		if (user?.id !== game.user.id || !token.actor?.isOwner) return;
		const c = game.combat;
		if (!c?.started || c.combatant?.tokenId !== token.id) return;
		const dist = Number(movement?.passed?.distance) || 0;
		if (dist > 0) setTurn(token.actor, { move: (Number(turnState(token.actor).move) || 0) + dist });
	});
	const startTurn = (combat) => {
		if (!game.user.isGM || game.users.activeGM?.id !== game.user.id || !combat?.started) return;
		const actor = combat.combatant?.actor;
		if (actor && actor.getFlag(MOD$5, "turn")) actor.setFlag(MOD$5, "turn", { ...EMPTY });
	};
	Hooks.on("combatTurnChange", (combat) => startTurn(combat));
	Hooks.on("combatStart", (combat) => startTurn(combat));
}

// custom-sheets/scripts/inventory.js
/**
* Custom Sheets — containers that expand inline in the inventory (design: "Custom Sheets - Design.md").
*
* dnd5e shows containers as small tiles and opens a separate sheet for their contents. Here each container gets a row:
* chevron, icon, name and "3 items · 12 / 30 lb". Expanded, its contents are listed underneath, indented (nested
* containers expand the same way), each with Take out. Dropping an item on a container's row puts it inside.
* Which containers are open is remembered per sheet window while it's open.
*/
const h$5 = /* @__PURE__ */ __name((tag, cls, attrs = {}) => {
	const e = document.createElement(tag);
	if (cls) e.className = cls;
	for (const [k, v] of Object.entries(attrs)) {
		if (k === "text") e.textContent = v;
		else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v === true ? "" : v);
	}
	return e;
}, "h");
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
	event.preventDefault();
	event.stopPropagation();
	const data = foundry.applications.ux.TextEditor.implementation.getDragEventData(event);
	if (data?.type !== "Item" || !data.uuid) return;
	const item = await fromUuid(data.uuid);
	if (!item || item.id === container.id) return;
	if (item.parent === actor) {
		if (item.system.container === container.id) return;
		if (item.type === "container" && isInside(actor, container, item)) return ui.notifications.warn(`${container.name} is inside ${item.name}.`);
		return item.update({ "system.container": container.id });
	}
	const obj = item.toObject();
	delete obj._id;
	obj.system ??= {};
	obj.system.container = container.id;
	return actor.createEmbeddedDocuments("Item", [obj]);
}
function isInside(actor, maybeChild, parent) {
	let c = maybeChild;
	while (c?.system?.container) {
		if (c.system.container === parent.id) return true;
		c = actor.items.get(c.system.container);
	}
	return false;
}
function containerRow(actor, container, depth, open, editable, redraw) {
	const contents = contentsOf(actor, container);
	const cap = Number(container.system.capacity?.weight?.value) || 0;
	const used = round(totalWeight(actor, container));
	const isOpen = open.has(container.id);
	const li = h$5("li", `sd-ctn depth-${Math.min(depth, 4)} ${isOpen ? "open" : ""}`, { "data-item-id": container.id });
	const row = h$5("div", "sd-ctn-row");
	const chev = h$5("button", "sd-ctn-chev", {
		type: "button",
		"aria-expanded": String(isOpen),
		"aria-label": isOpen ? "Close" : "Open"
	});
	chev.append(h$5("i", `fa-solid fa-chevron-${isOpen ? "down" : "right"}`, { inert: true }));
	chev.addEventListener("click", (e) => {
		e.preventDefault();
		e.stopPropagation();
		isOpen ? open.delete(container.id) : open.add(container.id);
		redraw();
	});
	const img = h$5("img", "sd-ctn-img", {
		src: container.img,
		alt: ""
	});
	const name = h$5("a", "sd-ctn-name", { text: container.name });
	name.addEventListener("click", (e) => {
		e.preventDefault();
		e.stopPropagation();
		container.sheet.render(true);
	});
	const summary = `${contents.length} item${contents.length === 1 ? "" : "s"} · ${used}${cap ? ` / ${cap}` : ""} lb`;
	const meta = h$5("span", `sd-ctn-meta ${cap && used > cap ? "over" : ""}`, { text: summary });
	row.append(chev, img, name, meta);
	if (editable) {
		row.addEventListener("dragover", (e) => {
			e.preventDefault();
			row.classList.add("drop");
		});
		row.addEventListener("dragleave", () => row.classList.remove("drop"));
		row.addEventListener("drop", (e) => {
			row.classList.remove("drop");
			dropInto(e, actor, container);
		});
	}
	li.append(row);
	if (isOpen) {
		const list = h$5("ul", "sd-ctn-list");
		if (!contents.length) list.append(h$5("li", "sd-ctn-empty", { text: editable ? "Empty. Drag items onto this row to put them in." : "Empty." }));
		for (const item of contents) {
			if (item.type === "container") {
				list.append(containerRow(actor, item, depth + 1, open, editable, redraw));
				continue;
			}
			const r = h$5("li", "sd-ctn-item", {
				"data-item-id": item.id,
				draggable: editable ? "true" : null
			});
			const qty = Number(item.system.quantity) || 1;
			const nm = h$5("a", "sd-ctn-name", { text: item.name });
			nm.addEventListener("click", (e) => {
				e.preventDefault();
				e.stopPropagation();
				item.sheet.render(true);
			});
			r.append(h$5("img", "sd-ctn-img", {
				src: item.img,
				alt: ""
			}), nm, h$5("span", "sd-ctn-qty", { text: qty > 1 ? `×${qty}` : "" }), h$5("span", "sd-ctn-wt", { text: weightOf(item) ? `${round(weightOf(item))} lb` : "" }));
			if (editable) {
				const out = h$5("button", "sd-ctn-out", {
					type: "button",
					"data-tooltip": "Take it out"
				});
				out.append(h$5("i", "fa-solid fa-arrow-up-from-bracket", { inert: true }));
				out.addEventListener("click", (e) => {
					e.preventDefault();
					e.stopPropagation();
					item.update({ "system.container": container.system.container ?? null });
				});
				r.append(out);
				r.addEventListener("dragstart", (e) => {
					e.stopPropagation();
					e.dataTransfer.setData("text/plain", JSON.stringify(item.toDragData()));
				});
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
function enhanceInventory(actor, inventory, state, editable) {
	if (!inventory || !actor) return;
	inventory.querySelector(":scope .sd-ctns")?.remove();
	const tops = actor.items.filter((i) => i.type === "container" && !i.system.container).sort((a, b) => a.name.localeCompare(b.name));
	inventory.classList.toggle("sd-has-ctns", !!tops.length);
	if (!tops.length) return;
	state.open ??= new Set();
	const box = h$5("section", "sd-ctns");
	const draw = () => {
		const ul = h$5("ul", "sd-ctn-root");
		for (const c of tops) ul.append(containerRow(actor, c, 0, state.open, editable, draw));
		box.replaceChildren(h$5("h4", "sd-ctns-title", { text: "Containers" }), ul);
	};
	draw();
	const tiles = inventory.querySelector("li.container")?.closest("ul, ol");
	const anchor = tiles?.closest(".items-section") ?? tiles ?? null;
	if (anchor) anchor.after(box);
	else (inventory.querySelector(".sd-wrap, .tab-body") ?? inventory).prepend(box);
}

// custom-sheets/scripts/shop.js
/**
* Custom Sheets — "Add items": a D&D Beyond-style panel to request items (design: "Custom Sheets - Design.md").
*
* Players search every item in the active books (magic included, with a rarity filter), build a shopping list with
* quantities and send it as one purchase request. The GM's card can approve at the listed price, approve at a changed
* price, give it free, or decline with a note. Approval adds the items, takes the coins and logs the purchase in
* Campaign Ledger's transactions (Undo there) when the Ledger is active.
*/
const MOD$4 = "custom-sheets";
const { ApplicationV2: ApplicationV2$1 } = foundry.applications.api;
const esc$3 = /* @__PURE__ */ __name((s) => foundry.utils.escapeHTML(String(s ?? "")), "esc");
const PHYSICAL$1 = [
	"weapon",
	"equipment",
	"consumable",
	"tool",
	"loot",
	"container"
];
const TYPE_LABEL = {
	weapon: "Weapons",
	armor: "Armor and shields",
	equipment: "Gear and wondrous items",
	consumable: "Consumables",
	tool: "Tools",
	container: "Containers",
	loot: "Treasure and goods"
};
const RARITY = {
	"": "Mundane",
	common: "Common",
	uncommon: "Uncommon",
	rare: "Rare",
	veryRare: "Very rare",
	legendary: "Legendary",
	artifact: "Artifact"
};
const ARMOR = [
	"light",
	"medium",
	"heavy",
	"shield",
	"natural"
];
const ORDER = [
	"pp",
	"gp",
	"ep",
	"sp",
	"cp"
];
function coinValues() {
	const out = {
		pp: 1e3,
		gp: 100,
		ep: 50,
		sp: 10,
		cp: 1
	};
	for (const k of ORDER) {
		const c = Number(CONFIG.DND5E?.currencies?.[k]?.conversion);
		if (c > 0) out[k] = Math.round(100 / c);
	}
	return out;
}
const clean = (w) => Object.fromEntries(ORDER.map((k) => [k, Math.max(0, Math.floor(Number(w?.[k]) || 0))]));
const walletCp = (w, v) => ORDER.reduce((s, k) => s + clean(w)[k] * v[k], 0);
function addCoins(w, cp, v) {
	const o = clean(w);
	let left = Math.max(0, Math.round(cp));
	for (const k of [
		"gp",
		"sp",
		"cp"
	]) {
		const n = Math.floor(left / v[k]);
		o[k] += n;
		left -= n * v[k];
	}
	return o;
}
function payCoins(w, cost, v) {
	const o = clean(w);
	let left = Math.max(0, Math.round(cost));
	if (walletCp(o, v) < left) return null;
	for (const k of ORDER) {
		const n = Math.min(o[k], Math.floor(left / v[k]));
		o[k] -= n;
		left -= n * v[k];
	}
	if (left > 0) {
		const k = [...ORDER].reverse().find((c) => o[c] > 0 && v[c] > left);
		if (!k) return null;
		o[k] -= 1;
		return addCoins(o, v[k] - left, v);
	}
	return o;
}
function formatCp(cp) {
	let left = Math.max(0, Math.round(Number(cp) || 0));
	if (!left) return "0 gp";
	const v = coinValues();
	const parts = [];
	for (const k of [
		"gp",
		"sp",
		"cp"
	]) {
		const n = Math.floor(left / v[k]);
		if (n) parts.push(`${n.toLocaleString()} ${k}`);
		left -= n * v[k];
	}
	return parts.join(" ");
}
const priceCp = (price) => {
	const v = coinValues();
	return Math.round((Number(price?.value) || 0) * (v[price?.denomination] ?? 100));
};
let catalogCache = null;
async function catalog() {
	if (catalogCache) return catalogCache;
	let disabled = new Set();
	try {
		disabled = new Set(game.settings.get("character-builder", "disabledPacks") ?? []);
	} catch {}
	const packs = game.packs.filter((p) => p.documentName === "Item" && (p.visible || game.user.isGM) && !disabled.has(p.collection) && !p.collection.startsWith("world.owned-") && !p.collection.includes("porter-pilot")).sort((a, b) => (a.collection.startsWith("dnd5e.") ? 1 : 0) - (b.collection.startsWith("dnd5e.") ? 1 : 0));
	const seen = new Map();
	const indexes = await Promise.all(packs.map((p) => p.getIndex({ fields: [
		"type",
		"img",
		"system.type.value",
		"system.rarity",
		"system.price",
		"system.weight"
	] })));
	for (const [n, p] of packs.entries()) {
		const idx = indexes[n];
		for (const e of idx) {
			if (!PHYSICAL$1.includes(e.type)) continue;
			const key = e.name.toLowerCase();
			if (seen.has(key)) continue;
			const sub = e.system?.type?.value ?? "";
			const group = e.type === "equipment" && ARMOR.includes(sub) ? "armor" : e.type;
			seen.set(key, {
				uuid: e.uuid ?? `Compendium.${p.collection}.Item.${e._id}`,
				name: e.name,
				img: e.img,
				group,
				rarity: e.system?.rarity ?? "",
				cp: priceCp(e.system?.price),
				book: p.metadata.label.replace(/: Items$/, "")
			});
		}
	}
	catalogCache = [...seen.values()].sort((a, b) => a.name.localeCompare(b.name));
	return catalogCache;
}
var AddItemsWindow = class AddItemsWindow extends ApplicationV2$1 {
	static DEFAULT_OPTIONS = {
		classes: ["custom-sheets-shop"],
		window: {
			title: "Add items",
			icon: "fa-solid fa-cart-plus",
			resizable: true
		},
		position: {
			width: 860,
			height: 640
		}
	};
	static open(actor) {
		return new AddItemsWindow({
			actor,
			id: `custom-sheets-shop-${actor.id}`
		}).render({ force: true });
	}
	constructor(options) {
		super(options);
		this.actor = options.actor;
		this.f = {
			q: "",
			group: "",
			rarity: "any",
			max: "",
			book: ""
		};
		this.list = [];
		this.note = "";
	}
	get title() {
		return `Add items: ${this.actor.name}`;
	}
	async _renderHTML() {
		const all = await catalog();
		const f = this.f;
		const q = f.q.trim().toLowerCase();
		const max = Number(f.max) > 0 ? Number(f.max) * coinValues().gp : null;
		const hits = all.filter((e) => (!q || e.name.toLowerCase().includes(q)) && (!f.group || e.group === f.group) && (f.rarity === "any" || (e.rarity || "") === f.rarity) && (max === null || e.cp <= max) && (!f.book || e.book === f.book));
		const books = [...new Set(all.map((e) => e.book))].sort();
		const sel = (key, opts, cur) => `<select data-f="${key}">${opts.map(([v, l]) => `<option value="${esc$3(v)}" ${String(v) === String(cur) ? "selected" : ""}>${esc$3(l)}</option>`).join("")}</select>`;
		const rows = hits.slice(0, 150).map((e) => `<li class="shop-row" data-uuid="${esc$3(e.uuid)}">
        <img src="${esc$3(e.img)}" alt=""><div class="shop-name"><a data-act="read">${esc$3(e.name)}</a><span>${esc$3(TYPE_LABEL[e.group] ?? e.group)}${e.rarity ? ` · ${esc$3(RARITY[e.rarity] ?? e.rarity)}` : ""} · ${esc$3(e.book)}</span></div>
        <span class="shop-price">${e.cp ? formatCp(e.cp) : "—"}</span><button type="button" data-act="add"><i class="fa-solid fa-plus"></i> Add</button></li>`).join("");
		const v = coinValues();
		const total = this.list.reduce((s, l) => s + l.cp * l.qty, 0);
		const have = walletCp(this.actor.system.currency, v);
		const cart = this.list.map((l, i) => `<li class="cart-row"><img src="${esc$3(l.img)}" alt=""><span class="cart-name">${esc$3(l.name)}</span>
        <button type="button" data-act="minus" data-i="${i}">−</button><span class="cart-qty">${l.qty}</span><button type="button" data-act="plus" data-i="${i}">+</button>
        <span class="cart-cost">${formatCp(l.cp * l.qty)}</span><button type="button" data-act="remove" data-i="${i}" data-tooltip="Remove"><i class="fa-solid fa-xmark"></i></button></li>`).join("");
		return `<div class="shop">
      <section class="shop-find">
        <div class="shop-filters">
          <input type="search" data-f="q" placeholder="Search items" value="${esc$3(f.q)}">
          ${sel("group", [["", "All types"], ...Object.entries(TYPE_LABEL)], f.group)}
          ${sel("rarity", [["any", "Any rarity"], ...Object.entries(RARITY)], f.rarity)}
          <input type="number" data-f="max" min="0" placeholder="Max gp" value="${esc$3(f.max)}">
          ${sel("book", [["", "All books"], ...books.map((b) => [b, b])], f.book)}
        </div>
        <p class="shop-count">${hits.length} item${hits.length === 1 ? "" : "s"}${hits.length > 150 ? " (showing the first 150; search to narrow)" : ""}</p>
        <ul class="shop-list">${rows || `<li class="shop-none">Nothing matches.</li>`}</ul>
      </section>
      <aside class="shop-cart">
        <h3>Shopping list</h3>
        <ul class="cart-list">${cart || `<li class="shop-none">Add items from the list.</li>`}</ul>
        <div class="cart-total"><span>Total</span><strong>${formatCp(total)}</strong></div>
        <div class="cart-have ${total > have ? "short" : ""}">${esc$3(this.actor.name)} has ${formatCp(have)}${total > have ? ": not enough (the GM can still change the price)" : ""}</div>
        <textarea data-f="note" rows="2" placeholder="Note for the GM (optional)">${esc$3(this.note)}</textarea>
        <button type="button" class="cart-send" data-act="send" ${this.list.length ? "" : "disabled"}>${game.user.isGM ? `<i class="fa-solid fa-plus"></i> Add to ${esc$3(this.actor.name)}` : `<i class="fa-solid fa-paper-plane"></i> Send request to the GM`}</button>
        <p class="cart-hint">${game.user.isGM ? "As GM you add the items directly; no coins change hands." : "Your GM approves the purchase (or changes the price, or says no). The coins come off when it's approved."}</p>
      </aside></div>`;
	}
	_replaceHTML(html, content) {
		const focus = document.activeElement?.dataset?.f;
		const caret = document.activeElement?.selectionStart;
		content.innerHTML = html;
		if (focus) {
			const el = content.querySelector(`[data-f="${focus}"]`);
			el?.focus();
			try {
				el?.setSelectionRange(caret, caret);
			} catch {}
		}
		if (this._bound) return;
		this._bound = true;
		let timer;
		content.addEventListener("input", (e) => {
			const k = e.target.dataset.f;
			if (!k) return;
			if (k === "note") {
				this.note = e.target.value;
				return;
			}
			this.f[k] = e.target.value;
			clearTimeout(timer);
			timer = setTimeout(() => this.render(), k === "q" ? 200 : 0);
		});
		content.addEventListener("click", async (e) => {
			const b = e.target.closest("[data-act]");
			if (!b) return;
			const act = b.dataset.act;
			const i = Number(b.dataset.i);
			if (act === "read") {
				const doc = await fromUuid(b.closest("[data-uuid]").dataset.uuid);
				return doc?.sheet?.render(true);
			}
			if (act === "add") {
				const e2 = (await catalog()).find((x) => x.uuid === b.closest("[data-uuid]").dataset.uuid);
				const have = this.list.find((l) => l.uuid === e2.uuid);
				if (have) have.qty++;
				else this.list.push({
					...e2,
					qty: 1
				});
			}
			if (act === "plus") this.list[i].qty++;
			if (act === "minus") {
				this.list[i].qty--;
				if (this.list[i].qty <= 0) this.list.splice(i, 1);
			}
			if (act === "remove") this.list.splice(i, 1);
			if (act === "send") return this.#send();
			this.render();
		});
	}
	async #send() {
		if (!this.list.length) return;
		if (game.user.isGM) {
			await giveItems(this.actor, this.list.map((l) => ({
				uuid: l.uuid,
				name: l.name,
				qty: l.qty
			})));
			ui.notifications.info(`Added to ${this.actor.name}.`);
			this.list = [];
			this.note = "";
			return this.render();
		}
		if (!game.users.activeGM) return ui.notifications.warn("A GM has to be connected to approve purchases.");
		const lines = this.list.map((l) => ({
			uuid: l.uuid,
			name: l.name,
			img: l.img,
			qty: l.qty,
			unitCp: l.cp
		}));
		const totalCp = lines.reduce((s, l) => s + l.unitCp * l.qty, 0);
		const gms = game.users.filter((u) => u.isGM).map((u) => u.id);
		await ChatMessage.create({
			speaker: ChatMessage.getSpeaker({ actor: this.actor }),
			whisper: [...new Set([...gms, game.user.id])],
			flags: { [MOD$4]: { request: {
				actorUuid: this.actor.uuid,
				userId: game.user.id,
				lines,
				totalCp,
				note: this.note.trim(),
				status: "pending"
			} } },
			content: requestHTML(this.actor.name, lines, totalCp, this.note.trim())
		});
		ui.notifications.info("Request sent to the GM.");
		this.list = [];
		this.note = "";
		this.render();
	}
};
function requestHTML(name, lines, totalCp, note, result = "") {
	return `<div class="cs-request"><h3><i class="fa-solid fa-cart-shopping"></i> Purchase request</h3>
    <p><strong>${esc$3(name)}</strong> wants to buy:</p>
    <ul>${lines.map((l) => `<li>${l.qty} × ${esc$3(l.name)} <span>${formatCp(l.unitCp * l.qty)}</span></li>`).join("")}</ul>
    <p class="cs-total">Total <strong>${formatCp(totalCp)}</strong></p>${note ? `<p class="cs-note">“${esc$3(note)}”</p>` : ""}${result}</div>`;
}
async function giveItems(actor, lines) {
	const ids = [];
	const srcs = await Promise.all(lines.map((l) => fromUuid(l.uuid).catch(() => null)));
	for (const [n, l] of lines.entries()) {
		const src = srcs[n];
		if (!src) {
			ids.push(null);
			continue;
		}
		const stack = actor.items.find((i) => i.name === src.name && i.type === src.type && !actor.items.has(i.system.container) && i.getFlag(MOD$4, "source") === l.uuid);
		if (stack) {
			await stack.update({ "system.quantity": (Number(stack.system.quantity) || 1) + l.qty });
			ids.push(stack.id);
			continue;
		}
		const data = src.toObject();
		delete data._id;
		data.system.quantity = l.qty;
		data.system.container = null;
		foundry.utils.setProperty(data, `flags.${MOD$4}.source`, l.uuid);
		foundry.utils.setProperty(data, "_stats.compendiumSource", l.uuid);
		const [made] = await actor.createEmbeddedDocuments("Item", [data]);
		ids.push(made?.id ?? null);
	}
	return ids;
}
async function resolve(message, kind, { priceCp = null, note = "" } = {}) {
	const r = message.getFlag(MOD$4, "request");
	if (!r || r.status !== "pending" || !game.user.isGM) return;
	const actor = await fromUuid(r.actorUuid);
	if (!actor) return ui.notifications.warn("That character no longer exists.");
	let result;
	if (kind === "decline") {
		result = `<p class="cs-result no"><i class="fa-solid fa-xmark"></i> Declined by the GM${note ? `: ${esc$3(note)}` : "."}</p>`;
	} else {
		const cost = kind === "free" ? 0 : Math.max(0, Math.round(priceCp ?? r.totalCp));
		const v = coinValues();
		const before = clean(actor.system.currency);
		const after = cost ? payCoins(before, cost, v) : before;
		if (!after) return ui.notifications.warn(`${actor.name} can't afford ${formatCp(cost)} (has ${formatCp(walletCp(before, v))}). Change the price or give it free.`);
		const ids = await giveItems(actor, r.lines);
		if (cost) await actor.update(Object.fromEntries(ORDER.map((k) => [`system.currency.${k}`, after[k]])));
		const ledger = game.modules.get("campaign-ledger");
		if (cost && ledger?.active && ledger.api?.market?.log) {
			const factor = r.totalCp ? cost / r.totalCp : 0;
			await ledger.api.market.log({
				date: ledger.api.today?.()?.text ?? "",
				vendorId: "",
				vendorName: "Sheet request",
				actorId: actor.id,
				actorName: actor.name,
				mode: "buy",
				lines: r.lines.map((l, i) => ({
					uuid: l.uuid,
					name: l.name,
					qty: l.qty,
					unitCp: Math.round(l.unitCp * factor),
					itemId: ids[i]
				})).filter((l) => l.itemId),
				totalCp: cost,
				walletBefore: before,
				walletAfter: clean(after)
			});
		}
		const how = kind === "free" ? "Given free by the GM" : cost !== r.totalCp ? `Approved at ${formatCp(cost)} (changed from ${formatCp(r.totalCp)})` : `Approved at ${formatCp(cost)}`;
		result = `<p class="cs-result yes"><i class="fa-solid fa-check"></i> ${how}. The items are in ${esc$3(actor.name)}'s inventory.</p>`;
	}
	await message.update({
		content: requestHTML(actor.name, r.lines, r.totalCp, r.note, result),
		[`flags.${MOD$4}.request.status`]: kind === "decline" ? "declined" : "approved"
	});
}
function registerShop() {
	Hooks.on("renderChatMessageHTML", (message, html) => {
		const r = message.getFlag(MOD$4, "request");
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
			box.querySelectorAll("button").forEach((x) => x.disabled = true);
			resolve(message, b.dataset.k, {
				priceCp: cp,
				note: box.querySelector(".cs-why").value.trim()
			}).finally(() => box.querySelectorAll("button").forEach((x) => x.disabled = false));
		});
		(html.querySelector(".cs-request") ?? html).append(box);
	});
}

// custom-sheets/scripts/spells.js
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
const MOD$3 = "custom-sheets";
let builderPrep = null;
async function loadBuilderPrep() {
	const builder = game.modules.get("character-builder");
	if (!builder?.active) return;
	if (builder.api?.dailyCasters) {
		builderPrep = builder.api;
		return;
	}
	try {
		builderPrep = await import(new URL(foundry.utils.getRoute("modules/character-builder/scripts/prepare.mjs"), location.origin).href);
	} catch (e) {
		console.warn(`${MOD$3} | builder's preparation helpers not loaded`, e);
	}
}
const h$4 = /* @__PURE__ */ __name((tag, cls, attrs = {}) => {
	const e = document.createElement(tag);
	if (cls) e.className = cls;
	for (const [k, v] of Object.entries(attrs)) {
		if (k === "text") e.textContent = v;
		else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v === true ? "" : v);
	}
	return e;
}, "h");
/** Classes on this actor that prepare daily: [{ id, name, value, max }]. */
function dailyClasses(actor) {
	const sc = actor?.spellcastingClasses ?? {};
	let ids;
	if (builderPrep?.dailyCasters) {
		try {
			ids = builderPrep.dailyCasters(actor).map((c) => c.identifier);
		} catch {
			ids = null;
		}
	}
	ids ??= Object.entries(sc).filter(([, c]) => Number(c.system.spellcasting?.preparation?.max) > 0).map(([id]) => id);
	return ids.filter((id) => sc[id]).map((id) => {
		const p = sc[id].system.spellcasting?.preparation ?? {};
		return {
			id,
			name: sc[id].name,
			value: Number(p.value) || 0,
			max: Number(p.max) || 0
		};
	});
}
/** The preparing class a spell belongs to: its sourceClass, or (like dnd5e) the only one when it has none. */
function classOf(item, classes, byId = Object.fromEntries(classes.map((c) => [c.id, c]))) {
	const id = item.system.sourceClass;
	if (id) return byId[id] ?? null;
	return classes.length === 1 ? classes[0] : null;
}
/** Bar and checkboxes on the Spells block (after every render). */
function enhanceSpells(actor, spells, editable) {
	if (!spells || actor?.type !== "character") return;
	spells.querySelector(":scope .sd-prep-bar")?.remove();
	for (const c of spells.querySelectorAll(".sd-prep-box")) c.remove();
	const classes = dailyClasses(actor);
	if (!classes.length) return;
	const byId = Object.fromEntries(classes.map((c) => [c.id, c]));
	const bar = h$4("div", "sd-prep-bar");
	for (const c of classes) {
		const chip = h$4("span", `sd-prep-count ${c.max && c.value > c.max ? "over" : c.max && c.value >= c.max ? "full" : ""}`, { "data-tooltip": `${c.name}: prepared ${c.value} of ${c.max}. Always-prepared spells don't count.` });
		chip.append(h$4("strong", null, { text: c.name }), h$4("span", null, { text: ` Prepared ${c.value} of ${c.max}` }));
		bar.append(chip);
	}
	const api = game.modules.get("character-builder")?.api;
	if (api?.prepare && actor.isOwner) {
		const b = h$4("button", "sd-prep-open", {
			type: "button",
			"data-tooltip": "Choose today's spells in the Character Builder's Prepare window (filters, counter, full spell text)"
		});
		b.innerHTML = `<i class="fa-solid fa-book-open" inert></i> Prepare spells`;
		b.addEventListener("click", (e) => {
			e.preventDefault();
			e.stopPropagation();
			api.prepare(actor);
		});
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
			box = h$4("span", "sd-prep-box always", { "data-tooltip": "Always prepared (doesn't count against the limit)" });
			box.append(h$4("i", "fa-solid fa-thumbtack", { inert: true }));
		} else {
			const on = item.system.prepared === 1;
			const full = cls.max > 0 && cls.value >= cls.max;
			box = h$4("input", "sd-prep-box", {
				type: "checkbox",
				"aria-label": `Prepare ${item.name}`,
				disabled: !editable || !on && full && !game.user.isGM,
				"data-tooltip": on ? "Prepared. Untick to unprepare." : full ? `${cls.name} has prepared ${cls.max} of ${cls.max}.` : "Tick to prepare"
			});
			box.checked = on;
			box.addEventListener("click", (e) => e.stopPropagation());
			box.addEventListener("change", (e) => {
				e.stopPropagation();
				item.update({ "system.prepared": box.checked ? 1 : 0 });
			});
		}
		anchor.prepend(box);
	}
}
/** Keep players at their class's limit, whichever control they use. */
function registerSpellGuard() {
	Hooks.on("preUpdateItem", (item, changes, options, userId) => {
		if (userId !== game.user.id || item.type !== "spell") return;
		const next = foundry.utils.getProperty(changes, "system.prepared");
		if (next !== 1 || item.system.prepared === 1 || !(item.system.level > 0)) return;
		const actor = item.actor;
		const cls = classOf(item, dailyClasses(actor));
		if (!cls?.max || cls.value < cls.max) return;
		if (game.user.isGM) {
			ui.notifications.warn(`${actor.name}'s ${cls.name} spells are over the limit (${cls.value + 1} of ${cls.max}).`);
			return;
		}
		ui.notifications.warn(`${cls.name}: already ${cls.max} of ${cls.max} spells prepared. Unprepare one first.`);
		return false;
	});
}

// custom-sheets/scripts/loot.js
/**
* Custom Sheets — looting a defeated NPC.
*
* The GM's "Let the party loot" button (statblock, at 0 HP) posts a public card listing the creature's gear and coins.
* Each player sees Take buttons; taking moves the whole stack (or all the coins) to the player's own character (the one
* set in their User Configuration). Players can't change NPCs, so a Take is a small chat request that the lead GM's
* client carries out; the card then shows who took what.
*/
const MOD$2 = "custom-sheets";
const PHYSICAL = [
	"weapon",
	"equipment",
	"consumable",
	"tool",
	"loot",
	"container"
];
const esc$2 = /* @__PURE__ */ __name((s) => foundry.utils.escapeHTML(String(s ?? "")), "esc");
const leadGM = () => game.user.isGM && game.users.activeGM?.id === game.user.id;
function cardHTML(name, loot) {
	const rows = loot.items.map((i) => `<li data-loot-item="${i.id}"><img src="${esc$2(i.img)}" alt=""><span>${esc$2(i.name)}${i.qty > 1 ? ` ×${i.qty}` : ""}</span>
    ${i.taken ? `<em>taken by ${esc$2(i.taken)}</em>` : `<button type="button" data-take="${i.id}">Take</button>`}</li>`).join("");
	const c = loot.coins;
	const coinText = Object.entries(c.amounts ?? {}).filter(([, n]) => n > 0).map(([k, n]) => `${n} ${k}`).join(", ");
	const coinRow = coinText ? `<li class="coins"><i class="fa-solid fa-coins"></i><span>${coinText}</span>${c.taken ? `<em>taken by ${esc$2(c.taken)}</em>` : `<button type="button" data-take="coins">Take</button>`}</li>` : "";
	return `<div class="cs-loot"><h3><i class="fa-solid fa-sack-dollar"></i> Loot: ${esc$2(name)}</h3><ul>${rows}${coinRow}</ul>
    <p class="cs-loot-hint">Take moves it to your character.</p></div>`;
}
async function postLootCard(actor) {
	const items = actor.items.filter((i) => PHYSICAL.includes(i.type) && !i.system.container).map((i) => ({
		id: i.id,
		name: i.name,
		img: i.img,
		qty: Number(i.system.quantity) || 1,
		taken: null
	}));
	const amounts = Object.fromEntries(Object.entries(actor.system.currency ?? {}).map(([k, n]) => [k, Number(n) || 0]));
	const loot = {
		actorUuid: actor.uuid,
		items,
		coins: {
			amounts,
			taken: null
		}
	};
	if (!items.length && !Object.values(amounts).some((n) => n > 0)) return ui.notifications.info(`${actor.name} has nothing to loot.`);
	return ChatMessage.create({
		content: cardHTML(actor.name, loot),
		flags: { [MOD$2]: { loot } }
	});
}
/** The lead GM moves what was taken. */
async function carryOut(request) {
	const { cardId, what, targetUuid } = request;
	const card = game.messages.get(cardId);
	const loot = foundry.utils.deepClone(card?.getFlag(MOD$2, "loot"));
	const from = loot ? await fromUuid(loot.actorUuid) : null;
	const to = await fromUuid(targetUuid);
	if (!loot || !from || !to) return;
	if (what === "coins") {
		if (loot.coins.taken) return;
		const update = {};
		const back = {};
		for (const [k, n] of Object.entries(loot.coins.amounts)) {
			const have = Number(from.system.currency?.[k]) || 0;
			const take = Math.min(have, n);
			if (!take) continue;
			update[`system.currency.${k}`] = (Number(to.system.currency?.[k]) || 0) + take;
			back[`system.currency.${k}`] = have - take;
		}
		await to.update(update);
		await from.update(back);
		loot.coins.taken = to.name;
	} else {
		const entry = loot.items.find((i) => i.id === what);
		const item = from.items.get(what);
		if (!entry || entry.taken || !item) return;
		const data = item.toObject();
		delete data._id;
		data.system.container = null;
		data.system.equipped = false;
		await to.createEmbeddedDocuments("Item", [data]);
		await item.delete();
		entry.taken = to.name;
	}
	await card.update({
		content: cardHTML(from.name, loot),
		[`flags.${MOD$2}.loot`]: loot
	});
}
function registerLoot() {
	Hooks.on("renderChatMessageHTML", (message, html) => {
		if (!message.getFlag(MOD$2, "loot")) return;
		const mine = game.user.character;
		for (const b of html.querySelectorAll("[data-take]")) {
			if (!mine) {
				b.disabled = true;
				b.dataset.tooltip = game.user.isGM ? "Players take from here" : "Set your character in User Configuration to take loot";
				continue;
			}
			b.addEventListener("click", async (e) => {
				e.preventDefault();
				b.disabled = true;
				await ChatMessage.create({
					whisper: game.users.filter((u) => u.isGM).map((u) => u.id),
					content: `<p><strong>${esc$2(mine.name)}</strong> takes ${b.dataset.take === "coins" ? "the coins" : "an item"} from the loot.</p>`,
					flags: { [MOD$2]: { lootTake: {
						cardId: message.id,
						what: b.dataset.take,
						targetUuid: mine.uuid
					} } }
				});
			});
		}
	});
	Hooks.on("createChatMessage", async (message) => {
		const req = message.getFlag(MOD$2, "lootTake");
		if (!req || !leadGM()) return;
		try {
			await carryOut(req);
		} catch (e) {
			console.error(`${MOD$2} | loot`, e);
		}
		await message.delete();
	});
}

// custom-sheets/scripts/statblock.js
/**
* Custom Sheets — NPC statblock view (design: "Custom Sheets - Design.md": statblock first, toggle to the sheet).
*
* The classic Monster Manual arrangement (29 Dec 2026) in the sheet's own theme colours: two columns, stats and traits on
* the left, actions on the right; one column in a narrow window.
*   Left:  name and type, Armor Class (and Initiative), Hit Points (live, with Heal / Damage), Speed; the six abilities
*          with their modifier (click for a check); Saving Throws and Skills the creature is good at, defences, senses,
*          languages, Challenge and Proficiency Bonus; then its traits.
*   Right: Actions, Bonus Actions, Reactions, Legendary, Lair and Mythic Actions, Spellcasting.
*   Below: every save and skill (closed until opened), gear, habitat, treasure, and the Description.
*   - A name opens its details in the side panel, like a character's. Numbers in the text roll (dnd5e's inline rolls);
*     an entry whose text has no roll of its own gets one at the end (attack bonus, damage, or Use).
*   - Uses left ("2 of 3 left") and Recharge (with a Roll recharge button) beside the name.
*   - at 0 HP, a Loot button (GM) that posts a card players take items and coins from (loot.js)
*/
const h$3 = /* @__PURE__ */ __name((tag, cls, attrs = {}) => {
	const e = document.createElement(tag);
	if (cls) e.className = cls;
	for (const [k, v] of Object.entries(attrs)) {
		if (k === "text") e.textContent = v;
		else if (k === "html") e.innerHTML = v;
		else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v === true ? "" : v);
	}
	return e;
}, "h");
const signed$1 = /* @__PURE__ */ __name((n) => Number(n) >= 0 ? `+${Number(n)}` : `${Number(n)}`, "signed");
const loc = (s) => s ? game.i18n.localize(s) : "";
const label = (cfg, k) => {
	const v = cfg?.[k];
	return typeof v === "string" ? loc(v) : loc(v?.label) || k;
};
const crText = (cr) => ({
	.125: "1/8",
	.25: "1/4",
	.5: "1/2"
})[cr] ?? String(cr ?? "—");
/** doc: the actor, or the item whose text it is (inline attack and damage rolls look for their numbers there). */
const enrich = (html, doc) => foundry.applications.ux.TextEditor.implementation.enrichHTML(html ?? "", {
	relativeTo: doc,
	rollData: doc.getRollData(),
	secrets: doc.isOwner
});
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
	const rec = [...u.recovery ?? []];
	const recharge = rec.find((r) => r.period === "recharge");
	const wrap = h$3("span", "sd-sb-uses");
	if (recharge) {
		const at = Number(recharge.formula) || 6;
		wrap.append(h$3("span", null, { text: `(Recharge ${at < 6 ? `${at}–6` : "6"})` }));
		if (left < max && editable) {
			const b = h$3("button", "sd-sb-btn", { type: "button" });
			b.innerHTML = `<i class="fa-solid fa-dice-d6" inert></i> Roll recharge`;
			b.addEventListener("click", async (e) => {
				e.preventDefault();
				e.stopPropagation();
				if (typeof u.rollRecharge === "function") return u.rollRecharge();
				const r = await new Roll("1d6").evaluate();
				await r.toMessage({
					flavor: `${item.name}: recharge on ${at}+`,
					speaker: ChatMessage.getSpeaker({ actor: item.actor })
				});
				if (r.total >= at) await item.update({ "system.uses.spent": 0 });
			});
			wrap.append(b);
		}
		if (left < max) wrap.append(" ", h$3("span", "sd-sb-spent", { text: "used, not recharged" }));
		return wrap;
	}
	wrap.append(h$3("span", null, { text: `(${left} of ${max} left)` }));
	return wrap;
}
const isMulti = (item) => /^multiattack\b/i.test(item.name);
/** Rolls the entry's text doesn't already have, as small boxes: attack bonus and damage, or Use. */
function rollButtons(item, body) {
	if (isMulti(item)) return null;
	const acts = item.system.activities?.contents ?? [];
	const has = (type) => !!body.querySelector(`.roll-link-group[data-type="${type}"]`);
	const btn = (text, tip, fn) => {
		const b = h$3("button", "sd-sb-btn sd-sb-pill", {
			type: "button",
			text,
			"data-tooltip": tip
		});
		b.addEventListener("click", (e) => {
			e.preventDefault();
			e.stopPropagation();
			fn(e);
		});
		return b;
	};
	const out = h$3("span", "sd-sb-btns");
	const atk = acts.find((a) => a.type === "attack");
	if (atk) {
		if (!has("attack")) out.append(btn(`Attack ${atk.labels?.toHit ?? ""}`.trim(), "Roll the attack", (e) => atk.rollAttack({ event: e }, { configure: false })));
		if (atk.damage?.parts?.length && !has("damage")) {
			const dice = atk.labels?.damage ?? atk.labels?.damages ?? [];
			const text = Array.isArray(dice) ? dice.map((d) => d.formula).filter(Boolean).join(" + ") : "";
			out.append(btn(`Damage ${text}`.trim(), "Roll the damage", (e) => atk.rollDamage({ event: e }, { configure: false })));
		}
	} else if (acts.some((a) => a.activation?.type || [
		"save",
		"damage",
		"heal",
		"utility"
	].includes(a.type))) {
		out.append(btn("Use", `Use ${item.name}`, (e) => item.use({ event: e })));
	}
	return out.children.length ? out : null;
}
async function entry(actor, item, editable, openDetails) {
	const p = h$3("div", "sd-sb-entry");
	const name = h$3("a", "sd-sb-name", {
		text: item.name,
		role: "button",
		"data-tooltip": "Read it"
	});
	name.addEventListener("click", (e) => {
		e.preventDefault();
		e.stopPropagation();
		if (openDetails) openDetails(item);
		else act(item);
	});
	const head = h$3("span", "sd-sb-head");
	head.append(name);
	const uses = usesNote(item, editable);
	if (uses) head.append(" ", uses);
	head.append(h$3("span", "sd-sb-dot", { text: ". " }));
	const body = h$3("div", "sd-sb-desc", { html: await enrich(item.system.description?.value, item) });
	const first = body.querySelector("p");
	if (first) first.prepend(head);
	else body.prepend(head);
	p.append(body);
	const buttons = rollButtons(item, body);
	if (buttons) {
		const last = body.lastElementChild?.matches("p") ? body.lastElementChild : body;
		last.append(" ", buttons);
	}
	return p;
}
const SECTIONS = [
	["trait", "Traits"],
	["action", "Actions"],
	["bonus", "Bonus Actions"],
	["reaction", "Reactions"],
	["legendary", "Legendary Actions"],
	["lair", "Lair Actions"],
	["mythic", "Mythic Actions"]
];
function sectionOf(item) {
	const t = item.system.activities?.contents?.[0]?.activation?.type ?? item.system.activation?.type ?? "";
	if ([
		"action",
		"bonus",
		"reaction",
		"legendary",
		"lair",
		"mythic"
	].includes(t)) return t;
	return "trait";
}
function line(labelText, value) {
	if (!value) return null;
	const p = h$3("p", "sd-sb-line");
	p.append(h$3("strong", null, { text: `${labelText} ` }), typeof value === "string" ? document.createTextNode(value) : value);
	return p;
}
/** Build the statblock element (async: descriptions are enriched). */
async function renderStatblock(actor, { editable, conditions, openDetails } = {}) {
	const s = actor.system;
	const a = s.attributes;
	const cfg = CONFIG.DND5E;
	const root = h$3("div", "sd-statblock");
	const cols = h$3("div", "sd-sb-cols");
	const left = h$3("div", "sd-sb-col");
	const right = h$3("div", "sd-sb-col");
	const more = h$3("div", "sd-sb-more");
	cols.append(left, right);
	root.append(cols, more);
	const rule = () => h$3("hr", "sd-sb-rule");
	const type = s.details?.type ?? {};
	const typeText = [label(cfg.actorSizes, s.traits?.size), type.custom || label(cfg.creatureTypes, type.value)].filter(Boolean).join(" ") + (type.subtype ? ` (${type.subtype})` : "") + (s.details?.alignment ? `, ${s.details.alignment}` : "");
	const head = h$3("div", "sd-sb-headrow");
	const titles = h$3("div", "sd-sb-titles");
	titles.append(h$3("h2", "sd-sb-title", { text: actor.name }), h$3("p", "sd-sb-type", { text: typeText }));
	head.append(titles);
	if (actor.img && !/mystery-man/.test(actor.img)) head.append(h$3("img", "sd-sb-portrait", {
		src: actor.img,
		alt: ""
	}));
	left.append(head);
	if (conditions?.querySelector?.(".sd-wcond-chip")) left.append(conditions);
	left.append(rule());
	const top = h$3("div", "sd-sb-top");
	const init = a.init?.total ?? a.init?.mod ?? 0;
	const initBtn = h$3("a", "sd-sb-roll", {
		text: `${signed$1(init)} (${10 + Number(init)})`,
		role: "button",
		"data-tooltip": "Roll initiative"
	});
	initBtn.addEventListener("click", (e) => {
		e.preventDefault();
		actor.rollInitiativeDialog?.({ createCombatants: true }) ?? actor.rollInitiative?.();
	});
	const pair = (...lines) => {
		const d = h$3("div", "sd-sb-pair");
		d.append(...lines);
		return d;
	};
	top.append(pair(line("Armor Class", String(a.ac?.value ?? "—")), line("Initiative", initBtn)));
	const hp = h$3("span", "sd-sb-hp");
	if (editable) {
		const inp = h$3("input", "sd-sb-hpval", {
			type: "text",
			inputmode: "numeric",
			value: String(a.hp?.value ?? 0),
			"aria-label": "Current hit points"
		});
		inp.addEventListener("keydown", (e) => {
			if (e.key === "Enter") {
				e.preventDefault();
				inp.blur();
			}
		});
		inp.addEventListener("change", (e) => {
			e.stopPropagation();
			const raw = inp.value.trim();
			const cur = Number(a.hp.value) || 0;
			const n = /^[+-]/.test(raw) ? cur + (parseInt(raw, 10) || 0) : parseInt(raw, 10) || 0;
			actor.update({ "system.attributes.hp.value": Math.max(0, Math.min(Number(a.hp.max) || n, n)) });
		});
		hp.append(inp);
	} else hp.append(document.createTextNode(String(a.hp?.value ?? 0)));
	hp.append(` / ${a.hp?.max ?? 0} `);
	if (a.hp?.formula) {
		const f = h$3("a", "sd-sb-pill", {
			text: `(${a.hp.formula})`,
			role: "button",
			"data-tooltip": "Roll hit points in chat"
		});
		f.addEventListener("click", (e) => {
			e.preventDefault();
			actor.rollNPCHitPoints();
		});
		hp.append(editable ? f : h$3("span", null, { text: `(${a.hp.formula})` }));
	}
	if (a.hp?.temp) hp.append(h$3("span", "sd-sb-temp", { text: ` +${a.hp.temp} temp` }));
	if (editable) {
		const adj = h$3("span", "sd-sb-hpadj");
		const amt = h$3("input", "sd-sb-hpamt", {
			type: "text",
			inputmode: "numeric",
			placeholder: "0",
			"aria-label": "Amount"
		});
		amt.addEventListener("keydown", (e) => e.stopPropagation());
		const apply = (sign) => async (e) => {
			e.preventDefault();
			e.stopPropagation();
			const n = Math.abs(parseInt(amt.value, 10) || 0);
			if (!n) return amt.focus();
			await actor.applyDamage(sign * n);
		};
		const heal = h$3("button", "sd-sb-btn heal", {
			type: "button",
			text: "Heal"
		});
		heal.addEventListener("click", apply(-1));
		const dmg = h$3("button", "sd-sb-btn dmg", {
			type: "button",
			text: "Damage"
		});
		dmg.addEventListener("click", apply(1));
		adj.append(heal, amt, dmg);
		hp.append(adj);
	}
	top.append(line("Hit Points", hp));
	const mv = a.movement ?? {};
	const speeds = [
		"walk",
		"burrow",
		"climb",
		"fly",
		"swim"
	].filter((k) => Number(mv[k]) > 0).map((k) => `${k === "walk" ? "" : `${(loc(cfg.movementTypes?.[k]?.label ?? cfg.movementTypes?.[k]) || k).toLowerCase()} `}${mv[k]} ${mv.units ?? "ft"}${k === "fly" && mv.hover ? " (hover)" : ""}`.trim());
	top.append(line("Speed", speeds.join(", ") || "—"));
	left.append(top, rule());
	const grid = h$3("div", "sd-sb-abil");
	for (const k of Object.keys(cfg.abilities)) {
		const ab = s.abilities?.[k];
		if (!ab) continue;
		const cell = h$3("div", "sd-sb-ab");
		const name = h$3("span", "sd-sb-abname", { text: (cfg.abilities[k].abbreviation ?? k).toUpperCase() });
		const score = h$3("span", "sd-sb-abscore", { text: String(ab.value) });
		const mod = h$3("a", "sd-sb-pill", {
			text: `(${signed$1(ab.mod)})`,
			role: "button",
			"data-tooltip": `${loc(cfg.abilities[k].label)} check`
		});
		mod.addEventListener("click", (e) => {
			e.preventDefault();
			actor.rollAbilityCheck({ ability: k });
		});
		cell.append(name, score, mod);
		grid.append(cell);
	}
	left.append(grid, rule());
	const lists = h$3("div", "sd-sb-lists");
	const saves = h$3("div", "sd-sb-list");
	saves.append(h$3("h4", null, { text: "Saving Throws" }));
	for (const k of Object.keys(cfg.abilities)) {
		const ab = s.abilities?.[k];
		if (!ab) continue;
		const prof = Number(ab.proficient) > 0;
		const row = h$3("a", `sd-sb-li ${prof ? "prof" : ""}`, { role: "button" });
		row.append(h$3("i", prof ? "fa-solid fa-circle" : "fa-regular fa-circle", { inert: true }), h$3("span", null, { text: loc(cfg.abilities[k].label) }), h$3("b", null, { text: signed$1(ab.save?.value ?? ab.save ?? ab.mod) }));
		row.addEventListener("click", (e) => {
			e.preventDefault();
			actor.rollSavingThrow({ ability: k });
		});
		saves.append(row);
	}
	const allSkills = h$3("div", "sd-sb-list two");
	allSkills.append(h$3("h4", null, { text: "Skills" }));
	const sk = Object.entries(s.skills ?? {}).map(([k, v]) => ({
		k,
		v,
		name: label(cfg.skills, k)
	})).sort((x, y) => x.name.localeCompare(y.name));
	for (const { k, v, name } of sk) {
		const prof = Number(v.value) > 0;
		const row = h$3("a", `sd-sb-li ${prof ? "prof" : ""}`, { role: "button" });
		row.append(h$3("i", Number(v.value) >= 2 ? "fa-solid fa-circle-dot" : prof ? "fa-solid fa-circle" : "fa-regular fa-circle", { inert: true }), h$3("span", null, { text: name }), h$3("b", null, { text: signed$1(v.total ?? v.mod ?? 0) }));
		row.addEventListener("click", (e) => {
			e.preventDefault();
			actor.rollSkill({ skill: k });
		});
		allSkills.append(row);
	}
	lists.append(saves, allSkills);
	const all = h$3("details", "sd-sb-notes sd-sb-all");
	all.append(h$3("summary", null, { text: "All saving throws and skills" }), lists);
	more.append(all);
	const lines = h$3("div", "sd-sb-lines");
	const goodSaves = Object.keys(cfg.abilities).filter((k) => Number(s.abilities?.[k]?.proficient) > 0);
	if (goodSaves.length) {
		const span = h$3("span");
		goodSaves.forEach((k, i) => {
			const ab = s.abilities[k];
			const b = h$3("a", "sd-sb-pill", {
				text: signed$1(ab.save?.value ?? ab.save ?? ab.mod),
				role: "button",
				"data-tooltip": `${loc(cfg.abilities[k].label)} save`
			});
			b.addEventListener("click", (e) => {
				e.preventDefault();
				actor.rollSavingThrow({ ability: k });
			});
			span.append(`${i ? ", " : ""}${(cfg.abilities[k].abbreviation ?? k).toUpperCase()} `, b);
		});
		lines.append(line("Saving Throws", span));
	}
	const skills = Object.entries(s.skills ?? {}).filter(([, sk]) => Number(sk.value) > 0).map(([k, sk]) => ({
		k,
		name: label(cfg.skills, k),
		total: sk.total ?? sk.mod
	})).sort((x, y) => x.name.localeCompare(y.name));
	if (skills.length) {
		const span = h$3("span");
		skills.forEach((sk, i) => {
			const b = h$3("a", "sd-sb-pill", {
				text: signed$1(sk.total),
				role: "button",
				"data-tooltip": `${sk.name} check`
			});
			b.addEventListener("click", (e) => {
				e.preventDefault();
				actor.rollSkill({ skill: sk.k });
			});
			span.append(`${i ? ", " : ""}${sk.name} `, b);
		});
		lines.append(line("Skills", span));
	}
	const traitList = (t, c) => [...s.traits?.[t]?.value ?? []].map((k) => label(c, k)).concat(s.traits?.[t]?.custom ? [s.traits[t].custom] : []).join(", ");
	for (const [t, l, c] of [
		[
			"dv",
			"Damage Vulnerabilities",
			cfg.damageTypes
		],
		[
			"dr",
			"Damage Resistances",
			cfg.damageTypes
		],
		[
			"di",
			"Damage Immunities",
			cfg.damageTypes
		],
		[
			"ci",
			"Condition Immunities",
			cfg.conditionTypes
		]
	]) {
		const v = traitList(t, c);
		if (v) lines.append(line(l, v));
	}
	const sn = a.senses?.ranges ?? a.senses ?? {};
	const senses = [
		"blindsight",
		"darkvision",
		"tremorsense",
		"truesight"
	].filter((k) => Number(sn[k]) > 0).map((k) => `${label(cfg.senses, k)} ${sn[k]} ${a.senses?.units ?? "ft"}`);
	if (a.senses?.special) senses.push(a.senses.special);
	senses.push(`Passive Perception ${s.skills?.prc?.passive ?? 10 + (s.abilities?.wis?.mod ?? 0)}`);
	lines.append(line("Senses", senses.join(", ")));
	const langs = s.traits?.languages?.labels?.languages ?? [];
	lines.append(line("Languages", langs.length ? langs.join(", ") : "None"));
	lines.append(pair(line("Challenge", `${crText(s.details?.cr)} (${(s.details?.xp?.value ?? 0).toLocaleString()} XP)`), line("Proficiency Bonus", signed$1(a.prof ?? 2))));
	left.append(lines);
	const extra = h$3("div", "sd-sb-lines");
	const gear = actor.items.filter((i) => [
		"weapon",
		"equipment",
		"consumable",
		"tool",
		"loot",
		"container"
	].includes(i.type)).sort((x, y) => x.name.localeCompare(y.name)).map((i) => Number(i.system.quantity) > 1 ? `${i.name} (${i.system.quantity})` : i.name);
	const coins = Object.entries(s.currency ?? {}).filter(([, n]) => Number(n) > 0).map(([k, n]) => `${n} ${k}`);
	if (gear.length || coins.length) extra.append(line("Gear", [...gear, ...coins].join(", ")));
	const habitat = [...s.details?.habitat?.value ?? []].map((x) => label(cfg.habitats, x.type ?? x) + (x.subtype ? ` (${x.subtype})` : "")).concat(s.details?.habitat?.custom ? [s.details.habitat.custom] : []);
	if (habitat.length) extra.append(line("Habitat", habitat.join(", ")));
	const treasure = [...s.details?.treasure?.value ?? []].map((x) => label(cfg.treasure, x));
	if (treasure.length) extra.append(line("Treasure", treasure.join(", ")));
	if (extra.childElementCount) more.prepend(extra);
	const items = actor.items.filter((i) => i.type !== "spell" && ![
		"class",
		"subclass",
		"background",
		"race"
	].includes(i.type) && (i.type === "feat" || i.type === "weapon" || i.system.activities?.size));
	for (const [key, title] of SECTIONS) {
		const list = items.filter((i) => sectionOf(i) === key).sort((x, y) => isMulti(y) - isMulti(x) || (x.sort || 0) - (y.sort || 0));
		if (!list.length) continue;
		const col = key === "trait" ? left : right;
		col.append(key === "trait" ? rule() : h$3("h3", "sd-sb-section", { text: title }));
		if (key === "legendary" && s.resources?.legact?.max) col.append(h$3("p", "sd-sb-note", { text: `Legendary action uses: ${s.resources.legact.value ?? s.resources.legact.max} of ${s.resources.legact.max}.` }));
		for (const it of list) col.append(await entry(actor, it, editable, openDetails));
	}
	const spells = actor.items.filter((i) => i.type === "spell").sort((x, y) => x.system.level - y.system.level || x.name.localeCompare(y.name));
	if (spells.length) {
		const told = right.textContent.toLowerCase() + left.textContent.toLowerCase();
		const listed = spells.every((sp) => told.includes(sp.name.toLowerCase()));
		const box = listed ? h$3("details", "sd-sb-notes sd-sb-spellbox") : right;
		if (listed) {
			box.append(h$3("summary", null, { text: "Spells: read or cast" }));
			more.append(box);
		} else box.append(h$3("h3", "sd-sb-section", { text: "Spellcasting" }));
		const abl = a.spellcasting;
		if (abl) box.append(h$3("p", "sd-sb-note", { text: `${loc(cfg.abilities[abl]?.label)}: spell save DC ${a.spell?.dc ?? s.attributes?.spelldc ?? "—"}, ${signed$1(a.spell?.attack ?? 0)} to hit.` }));
		const byLevel = new Map();
		for (const sp of spells) {
			const k = sp.system.level;
			(byLevel.get(k) ?? byLevel.set(k, []).get(k)).push(sp);
		}
		for (const [lvl, list] of byLevel) {
			const p = h$3("p", "sd-sb-spells");
			const slot = s.spells?.[`spell${lvl}`];
			const head = lvl === 0 ? "Cantrips (at will)" : `Level ${lvl}${slot?.max ? ` (${slot.value} of ${slot.max} slots left)` : ""}`;
			p.append(h$3("strong", null, { text: `${head}: ` }));
			list.forEach((sp, i) => {
				const b = h$3("a", "sd-sb-roll", {
					text: sp.name,
					role: "button",
					"data-tooltip": openDetails ? "Read it (Cast is in the panel)" : "Cast"
				});
				b.addEventListener("click", (e) => {
					e.preventDefault();
					if (openDetails) openDetails(sp);
					else sp.use();
				});
				p.append(b);
				if (i < list.length - 1) p.append(", ");
			});
			box.append(p);
		}
	}
	if (!right.childElementCount) {
		right.remove();
		cols.classList.add("one");
	}
	if (game.user.isGM && game.modules.get("campaign-professions")?.active) {
		const on = !!actor.getFlag("campaign-professions", "elite");
		const b = h$3("button", `sd-sb-elite${on ? " on" : ""}`, {
			type: "button",
			"data-tooltip": "Elite, signature or rare beast: skinning it counts one tier higher (Campaign Professions)"
		});
		b.innerHTML = `<i class="fa-solid ${on ? "fa-star" : "fa-star-half-stroke"}" inert></i> ${on ? "Elite or signature: yes" : "Mark as elite or signature"}`;
		b.addEventListener("click", (e) => {
			e.preventDefault();
			actor.setFlag("campaign-professions", "elite", !on);
		});
		more.append(b);
	}
	if (game.user.isGM && (Number(a.hp?.value) || 0) <= 0 && (gear.length || coins.length)) {
		const b = h$3("button", "sd-sb-loot", { type: "button" });
		b.innerHTML = `<i class="fa-solid fa-sack-dollar" inert></i> Let the party loot ${foundry.utils.escapeHTML(actor.name)}`;
		b.addEventListener("click", (e) => {
			e.preventDefault();
			postLootCard(actor);
		});
		more.append(b);
	}
	if (s.details?.biography?.value) {
		const d = h$3("details", "sd-sb-notes", { open: true });
		d.append(h$3("summary", null, { text: "Description" }), h$3("div", "sd-sb-desc", { html: await enrich(s.details.biography.value, actor) }));
		more.append(d);
	}
	return root;
}

// custom-sheets/scripts/module-blocks.js
/**
* Custom Sheets — blocks fed by the other campaign modules (design: "Custom Sheets - Design.md", step 6).
* Each is a block a player can place anywhere; each disappears when its module isn't active (Custom Sheets works alone).
*
*   levelUp      level, XP towards the next level, Level up (Character Builder) when one is waiting, and Retrain
*   professions  professions and ranks, what can be crafted now, satchel, opens the Profession Journal (Campaign Professions)
*   renown       ranks with the factions the party has met (no numbers for players) and the perks held (Campaign Ledger)
*   charter      training under way and the charter's name and crest (Campaign Ledger)
*/
const esc$1 = /* @__PURE__ */ __name((s) => foundry.utils.escapeHTML(String(s ?? "")), "esc");
let ledgerStore = null;
async function loadModuleBlocks() {
	if (!game.modules.get("campaign-ledger")?.active) return;
	try {
		ledgerStore = await import(new URL(foundry.utils.getRoute("modules/campaign-ledger/scripts/store.mjs"), location.origin).href);
	} catch (e) {
		console.warn("custom-sheets | ledger helpers not loaded", e);
	}
}
const mod = (id) => game.modules.get(id)?.active ? game.modules.get(id).api ?? null : null;
function box(cls, html, actions = []) {
	const el = document.createElement("div");
	el.className = `sd-mb ${cls}`;
	el.innerHTML = html;
	for (const [sel, fn] of actions) el.querySelectorAll(sel).forEach((b) => b.addEventListener("click", (e) => {
		e.preventDefault();
		e.stopPropagation();
		fn(b);
	}));
	return el;
}
const button = (act, icon, text, extra = "") => `<button type="button" class="sd-mb-btn" data-mb="${act}" ${extra}><i class="fa-solid ${icon}" inert></i> ${esc$1(text)}</button>`;
function levelUp(actor) {
	const cb = mod("character-builder");
	if (!cb) return null;
	const level = Number(actor.system.details?.level) || 0;
	const xp = actor.system.details?.xp ?? {};
	const pct = Number(xp.max) > Number(xp.min ?? 0) ? Math.max(0, Math.min(100, Math.round((xp.value - (xp.min ?? 0)) / (xp.max - (xp.min ?? 0)) * 100))) : 0;
	const get = (k, d) => {
		try {
			return game.settings.get("character-builder", k);
		} catch {
			return d;
		}
	};
	const cap = Number(get("levelCap", 20)) || 20;
	const trigger = get("levelUpTrigger", "xp");
	const ready = level < cap && (trigger === "anytime" || (trigger === "gm" ? (Number(actor.getFlag("character-builder", "levelGrants")) || 0) > 0 : Number(xp.value) >= Number(xp.max)));
	const retrain = (get("retraining", "off") ?? "off") !== "off" || game.user.isGM;
	return box("sd-mb-level", `<div class="sd-mb-row"><strong>Level ${level}</strong>${level >= cap ? `<span class="sd-mb-sub">at the level cap</span>` : ""}</div>
      ${trigger === "xp" && level < cap ? `<div class="sd-mb-bar" data-tooltip="${xp.value ?? 0} of ${xp.max ?? 0} XP"><i style="width:${pct}%"></i></div><div class="sd-mb-sub">${xp.value ?? 0} / ${xp.max ?? 0} XP</div>` : ""}
      <div class="sd-mb-actions">${ready && actor.isOwner ? button("level", "fa-arrow-up-right-dots", `Level up to ${level + 1}`, "data-primary") : ""}
      ${actor.isOwner ? button("builder", "fa-hat-wizard", "Character Builder") : ""}${retrain && actor.isOwner ? button("retrain", "fa-arrows-rotate", "Retrain") : ""}</div>`, [
		["[data-mb=level]", () => cb.open(actor, "levelup")],
		["[data-mb=builder]", () => cb.open(actor)],
		["[data-mb=retrain]", () => cb.open(actor, "retrain")]
	]);
}
function professions(actor) {
	const pr = mod("campaign-professions");
	if (!pr?.overview) return null;
	let ov;
	try {
		ov = pr.overview(actor);
	} catch {
		return null;
	}
	if (!ov) return null;
	const profs = ov.profs.length ? ov.profs.map((p) => `<span class="sd-mb-pill" data-tooltip="${esc$1(p.label)}: ${esc$1(p.rankLabel)}${p.next ? `, ${p.points} of ${p.next} points to the next rank` : ""}">${esc$1(p.label)} · ${esc$1(p.rankLabel)}</span>`).join(" ") : `<span class="sd-mb-sub">No professions yet. You learn one from a trainer.</span>`;
	const ready = ov.recipes.filter((r) => r.ready).map((r) => r.name);
	const mats = Object.entries(ov.materials).map(([k, n]) => `${n} ${k.toLowerCase()}`).join(", ");
	return box("sd-mb-prof", `<div class="sd-mb-pills">${profs}</div>
      ${ov.recipes.length ? `<div class="sd-mb-line"><b>Can craft now:</b> ${ready.length} of ${ov.recipes.length}${ready.length ? ` <span class="sd-mb-sub">(${esc$1(ready.slice(0, 4).join(", "))}${ready.length > 4 ? "…" : ""})</span>` : ""}</div>` : ""}
      <div class="sd-mb-line"><b>Satchel:</b> ${mats ? esc$1(mats) : "empty"}${ov.reagents ? `, ${ov.reagents} reagent${ov.reagents === 1 ? "" : "s"}` : ""} <span class="sd-mb-sub">(haul ${ov.haul?.used ?? 0} of ${ov.haul?.cap ?? 0})</span></div>
      ${ov.projects ? `<div class="sd-mb-line"><b>Projects under way:</b> ${ov.projects}</div>` : ""}
      <div class="sd-mb-actions">${button("journal", "fa-hammer", "Profession Journal")}</div>`, [["[data-mb=journal]", () => pr.open?.()]]);
}
function renown(actor) {
	const L = mod("campaign-ledger");
	if (!L?.factions) return null;
	const gm = game.user.isGM;
	const met = L.factions().filter((f) => (gm || f.met) && !f.derived);
	const ranks = met.map((f) => ({
		f,
		r: L.rank(actor, f.id)
	})).filter((x) => x.r && (gm || x.r.index !== 0 || x.r.score));
	const rows = ranks.map(({ f, r }) => `<li><span>${esc$1(f.name)}</span><b class="${r.index < 0 ? "neg" : ""}">${esc$1(r.label)}${gm && r.score ? ` <span class="sd-mb-sub">(${r.score})</span>` : ""}</b></li>`).join("");
	let perks = [];
	try {
		const states = ledgerStore?.perkStates?.(actor) ?? {};
		perks = Object.entries(states).filter(([, v]) => v?.held).map(([k, v]) => ({
			name: ledgerStore.findPerk(k)?.perk?.name ?? k,
			faction: ledgerStore.findPerk(k)?.faction?.name ?? "",
			spent: v.spent,
			requested: v.requested
		}));
	} catch {
		perks = [];
	}
	if (!rows && !perks.length) return box("sd-mb-renown", `<p class="sd-mb-sub">Your party hasn't made a name with any faction yet.</p><div class="sd-mb-actions">${button("ledger", "fa-book", "Ledger")}</div>`, [["[data-mb=ledger]", () => L.open?.("factions")]]);
	return box("sd-mb-renown", `${rows ? `<ul class="sd-mb-list">${rows}</ul>` : ""}
      ${perks.length ? `<div class="sd-mb-line"><b>Perks:</b> ${perks.map((p) => `<span class="sd-mb-pill" data-tooltip="${esc$1(p.faction)}">${esc$1(p.name)}</span>`).join(" ")}</div>` : ""}
      <div class="sd-mb-actions">${button("ledger", "fa-book", "Factions and perks")}</div>`, [["[data-mb=ledger]", () => L.open?.("factions")]]);
}
function charter(actor) {
	const L = mod("campaign-ledger");
	if (!L?.charter) return null;
	const t = L.training?.state?.(actor)?.active;
	const c = L.charter();
	const parts = [];
	if (t) {
		const pct = t.days ? Math.round(t.done / t.days * 100) : 0;
		parts.push(`<div class="sd-mb-line"><b>Training:</b> ${esc$1(t.option?.label ?? "")} <span class="sd-mb-sub">with ${esc$1(t.factionName ?? t.trainer ?? "")}, day ${t.done} of ${t.days}${t.status === "awaiting" ? ", waiting for the GM" : ""}</span></div>
      <div class="sd-mb-bar"><i style="width:${pct}%"></i></div>`);
	}
	if (c?.granted) {
		const crest = c.crest ? `<img class="sd-mb-crest" src="${esc$1(c.crest)}" alt="">` : `<span class="sd-mb-crest blank" style="--crest:${esc$1(c.crestColor ?? "#8a1c1c")}"><i class="fa-solid fa-shield-halved"></i></span>`;
		parts.push(`<div class="sd-mb-charter">${crest}<div><b>${esc$1(c.name || "The charter")}</b><div class="sd-mb-sub">The party's charter</div></div></div>`);
	}
	if (!parts.length) return null;
	return box("sd-mb-charterbox", `${parts.join("")}<div class="sd-mb-actions">${c?.granted ? button("house", "fa-chess-rook", "Charter House") : ""}${button("ledger", "fa-book", "Ledger")}</div>`, [["[data-mb=house]", () => L.charterHouse?.open?.()], ["[data-mb=ledger]", () => L.open?.(t ? "party" : "charter")]]);
}
/** The block body for an id, or null when there's nothing to show. */
function renderModuleBlock(actor, id) {
	try {
		if (id === "levelUp") return levelUp(actor);
		if (id === "professions") return professions(actor);
		if (id === "renown") return renown(actor);
		if (id === "charter") return charter(actor);
		if (id === "professionsUI") {
			const pr = mod("campaign-professions");
			if (!pr?.mountUI) return null;
			const el = document.createElement("div");
			el.className = "sd-mb sd-mb-profui";
			pr.mountUI(el, actor, { mode: "sheet" });
			return el;
		}
	} catch (e) {
		console.error(`custom-sheets | block ${id}`, e);
	}
	return null;
}
const MODULE_BLOCK_IDS = [
	"levelUp",
	"professions",
	"renown",
	"charter",
	"professionsUI"
];

// custom-sheets/scripts/combat-view.js
/**
* Custom Sheets — Combat actions view.
*
* Lists everything the creature can do in a fight, grouped by what it costs (action, bonus action, reaction,
* legendary, other) with filter chips. Each person can hide rows they never use; hidden rows come back,
* dimmed with an "unhide" button, whenever the sheet is in dnd5e's edit mode.
*/
const h$2 = /* @__PURE__ */ __name((tag, cls, attrs = {}) => {
	const e = document.createElement(tag);
	if (cls) e.className = cls;
	for (const [k, v] of Object.entries(attrs)) {
		if (k === "text") e.textContent = v;
		else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v === true ? "" : v);
	}
	return e;
}, "h");
const icon$1 = /* @__PURE__ */ __name((cls) => h$2("i", cls, { inert: true }), "icon");
const ROW_MIME = "application/x-sd-cv-row";
const txt = (x) => typeof x === "string" ? x : x?.simple ?? x?.label ?? "";
const ORDINAL$1 = [
	"Cantrip",
	"1st level",
	"2nd level",
	"3rd level",
	"4th level",
	"5th level",
	"6th level",
	"7th level",
	"8th level",
	"9th level"
];
const COMBAT_GROUPS = {
	action: {
		label: "Actions",
		chip: "Action"
	},
	bonus: {
		label: "Bonus actions",
		chip: "Bonus"
	},
	reaction: {
		label: "Reactions",
		chip: "Reaction"
	},
	legendary: {
		label: "Legendary & lair",
		chip: "Legendary"
	},
	other: {
		label: "Other",
		chip: "Other"
	}
};
const groupOf = (type) => {
	if (type === "action" || type === "bonus" || type === "reaction") return type;
	if (type === "legendary" || type === "mythic" || type === "lair") return "legendary";
	return "other";
};
const TYPE_ORDER = {
	weapon: 0,
	spell: 1,
	feat: 2,
	consumable: 3,
	equipment: 4,
	tool: 5,
	loot: 6
};
/** Is this item something to offer in a fight? */
function usable(item, actor) {
	const s = item.system ?? {};
	if (item.type === "weapon" || item.type === "equipment") return actor.type !== "character" || !!s.equipped;
	if (item.type === "spell") {
		if (s.level === 0) return true;
		const prepares = typeof s.canPrepare === "boolean" ? s.canPrepare : !!CONFIG.DND5E?.spellcasting?.[s.method]?.prepares;
		return !prepares || Number(s.prepared) > 0;
	}
	if (item.type === "container" || item.type === "class" || item.type === "subclass" || item.type === "background" || item.type === "race") return false;
	return true;
}
/** Extra filters in the D&D Beyond layout: things that make an attack roll, and things with limited uses. */
const isAttack = (e) => e.item.type === "weapon" || e.activities.some((a) => a.type === "attack");
const isLimited = (e) => e.activities.some((a) => Number(a.uses?.max) > 0) || Number(e.item.system?.uses?.max) > 0;
const DDB_CHIPS = {
	action: "Action",
	bonus: "Bonus action",
	reaction: "Reaction",
	legendary: "Legendary",
	other: "Other"
};
/** One entry per item per cost group. */
function gatherActions(actor) {
	const out = [];
	for (const item of actor?.items ?? []) {
		const acts = item.system?.activities ? [...item.system.activities] : [];
		if (!acts.length || !usable(item, actor)) continue;
		const byGroup = new Map();
		for (const a of acts) {
			const t = a.activation?.type;
			if (!t || t === "none") continue;
			const g = groupOf(t);
			if (!byGroup.has(g)) byGroup.set(g, []);
			byGroup.get(g).push(a);
		}
		for (const [group, activities] of byGroup) out.push({
			key: `${item.id}:${group}`,
			item,
			group,
			activities
		});
	}
	out.sort((a, b) => (TYPE_ORDER[a.item.type] ?? 9) - (TYPE_ORDER[b.item.type] ?? 9) || (a.item.system?.level ?? 0) - (b.item.system?.level ?? 0) || a.item.name.localeCompare(b.item.name));
	return out;
}
function details(entry) {
	const { item, activities } = entry;
	const s = item.system ?? {};
	const atk = activities.find((a) => a.labels?.toHit);
	const save = activities.find((a) => a.save?.dc?.value);
	let hit = atk ? atk.labels.toHit : "";
	if (!hit && save) {
		const ab = [...save.save.ability ?? []][0];
		const abbr = CONFIG.DND5E?.abilities?.[ab]?.abbreviation ?? ab ?? "";
		hit = `DC ${save.save.dc.value}${abbr ? ` ${String(abbr).toUpperCase()}` : ""}`;
	}
	const dmgAct = activities.find((a) => a.labels?.damage?.length) ?? activities.find((a) => a.labels?.healing);
	const damage = dmgAct?.labels?.damage?.length ? dmgAct.labels.damage.map((d) => d.label ?? d.formula).join(", ") : txt(dmgAct?.labels?.healing);
	const range = txt(activities[0]?.labels?.range) || txt(item.labels?.range);
	const uses = usesOf(entry);
	let subtitle = "";
	if (item.type === "spell") {
		subtitle = ORDINAL$1[s.level] ?? "";
		if (s.properties?.has?.("concentration")) subtitle += " · Concentration";
		if (s.properties?.has?.("ritual")) subtitle += " · Ritual";
	} else if (activities.length === 1 && activities[0].name && activities[0].name !== item.name && !/^(attack|save|utility|damage|heal)$/i.test(activities[0].name)) {
		subtitle = activities[0].name;
	} else {
		subtitle = txt(activities[0]?.labels?.recovery) || txt(item.labels?.recovery) || "";
	}
	return {
		hit,
		damage,
		range,
		uses,
		subtitle
	};
}
/**
* What the Uses column shows for a row, and how to spend or regain one.
* Activity uses, then item uses, then spell slots for leveled spells, then consumable quantity.
*/
function usesOf(entry) {
	const { item, activities } = entry;
	const s = item.system ?? {};
	const actor = item.actor ?? item.parent;
	const au = activities.find((a) => a.uses?.max);
	if (au) {
		const max = Number(au.uses.max);
		const spent = Number(au.uses.spent) || 0;
		return {
			text: `${au.uses.value ?? max - spent}/${max}`,
			left: max - spent,
			tip: `${au.name || item.name} uses`,
			change: (d) => au.update?.({ "uses.spent": Math.clamp(spent + d, 0, max) })
		};
	}
	if (s.uses?.max) {
		const max = Number(s.uses.max);
		const spent = Number(s.uses.spent) || 0;
		return {
			text: `${s.uses.value ?? max - spent}/${max}`,
			left: max - spent,
			tip: "Uses",
			change: (d) => item.update({ "system.uses.spent": Math.clamp(spent + d, 0, max) })
		};
	}
	if (item.type === "spell" && Number(s.level) > 0) {
		const key = s.method === "pact" ? "pact" : `spell${s.level}`;
		const slot = actor?.system?.spells?.[key];
		if (slot && Number(slot.max) > 0) {
			const max = Number(slot.max);
			const value = Number(slot.value) || 0;
			return {
				text: `${value}/${max}`,
				left: value,
				tip: key === "pact" ? "Pact slots" : `${ORDINAL$1[s.level]} slots`,
				change: (d) => actor.update({ [`system.spells.${key}.value`]: Math.clamp(value - d, 0, max) })
			};
		}
	}
	if (item.type === "consumable" && Number(s.quantity) >= 1) {
		const q = Number(s.quantity);
		return {
			text: `×${q}`,
			left: q,
			tip: "Quantity",
			change: (d) => item.update({ "system.quantity": Math.max(0, q - d) })
		};
	}
	return null;
}
/**
* Build the view. `ctx` = { actor, view, descMode, hidden: Set<itemId>, editMode, setHidden(itemId, hide) }.
* `view` is a per-sheet object that remembers the filter and which rows are expanded between renders.
*/
/** Whether an item is one of the actor's favourites (dnd5e: system.favorites, ids like ".Item.<id>"). */
function isFavorite(actor, item) {
	return (actor.system?.favorites ?? []).some((f) => f.type === "item" && (f.id === `.Item.${item.id}` || f.id?.endsWith?.(item.id)));
}
function renderCombatView(ctx) {
	const root = h$2("div", "sd-cv");
	ctx.view.filter ??= "all";
	ctx.view.expanded ??= new Set();
	const draw = () => root.replaceChildren(...build(ctx, draw));
	draw();
	return root;
}
function build(ctx, redraw) {
	const { actor, view, descMode, hidden, editMode } = ctx;
	const all = gatherActions(actor);
	const order = ctx.order ?? [];
	if (order.length) {
		const rank = new Map(order.map((id, i) => [id, i]));
		const base = new Map(all.map((e, i) => [e, i]));
		all.sort((a, b) => (rank.get(a.item.id) ?? 1e6 + base.get(a)) - (rank.get(b.item.id) ?? 1e6 + base.get(b)));
	}
	const shown = all.filter((e) => editMode || !hidden.has(e.item.id));
	const counts = Object.fromEntries(Object.keys(COMBAT_GROUPS).map((g) => [g, shown.filter((e) => e.group === g).length]));
	const bar = h$2("div", "sd-cv-filters", {
		role: "toolbar",
		"aria-label": "Show"
	});
	const chip = (key, label, n) => {
		const b = h$2("button", `sd-cv-chip ${view.filter === key ? "active" : ""}`, {
			type: "button",
			"aria-pressed": String(view.filter === key)
		});
		b.append(h$2("span", null, { text: label }), h$2("span", "sd-cv-count", { text: String(n) }));
		b.addEventListener("click", () => {
			view.filter = key;
			redraw();
		});
		return b;
	};
	bar.append(chip("all", "All", shown.length));
	const attacks = ctx.ddb ? shown.filter(isAttack).length : 0;
	const limited = ctx.ddb ? shown.filter(isLimited).length : 0;
	if (!ctx.ddb && ["attack", "limited"].includes(view.filter)) view.filter = "all";
	if (attacks) bar.append(chip("attack", "Attack", attacks));
	for (const [g, def] of Object.entries(COMBAT_GROUPS)) if (counts[g]) bar.append(chip(g, ctx.ddb ? DDB_CHIPS[g] : def.chip, counts[g]));
	if (limited) bar.append(chip("limited", "Limited use", limited));
	const favs = shown.filter((e) => isFavorite(actor, e.item)).length;
	if (favs) {
		const fb = chip("fav", "Favourites", favs);
		fb.prepend(icon$1("fa-solid fa-star"));
		bar.append(fb);
	}
	if (order.length && ctx.setOrder) {
		const reset = h$2("button", "sd-cv-reset", {
			type: "button",
			"data-tooltip": "Go back to the built-in order"
		});
		reset.append(icon$1("fa-solid fa-arrow-rotate-left"), h$2("span", null, { text: "Reset order" }));
		reset.addEventListener("click", () => ctx.setOrder([]));
		bar.append(reset);
	}
	if (!editMode && hidden.size) {
		const n = all.filter((e) => hidden.has(e.item.id)).length;
		if (n) bar.append(h$2("span", "sd-cv-hidden-note", { text: `${n} hidden · switch the sheet to edit mode to see them` }));
	}
	const out = [bar];
	if (!shown.length) {
		out.push(h$2("p", "sd-empty", { text: all.length ? "Everything here is hidden. Switch the sheet to edit mode to bring rows back." : "Nothing to use in combat yet. Equip a weapon or add features and spells that take an action." }));
		return out;
	}
	for (const [g, def] of Object.entries(COMBAT_GROUPS)) {
		const across = {
			fav: (e) => isFavorite(actor, e.item),
			attack: isAttack,
			limited: isLimited
		}[view.filter];
		if (view.filter !== "all" && !across && view.filter !== g) continue;
		const rows = shown.filter((e) => e.group === g && (!across || across(e)));
		if (!rows.length) continue;
		const sec = h$2("section", `sd-cv-group sd-cv-${g}`);
		const head = h$2("div", "sd-cv-head");
		head.append(h$2("h3", "sd-cv-title", { text: def.label }), h$2("span", "sd-cv-col", { text: "Hit / DC" }), h$2("span", "sd-cv-col", { text: "Damage" }), h$2("span", "sd-cv-col", { text: "Range" }), h$2("span", "sd-cv-col", { text: "Uses" }), h$2("span", "sd-cv-col sd-cv-col-tools"));
		sec.append(head);
		const list = h$2("ol", "sd-cv-list", { "data-group": g });
		for (const e of rows) list.append(row(ctx, e, redraw));
		bindReorder(list, ctx, all);
		sec.append(list);
		out.push(sec);
	}
	return out;
}
function row(ctx, entry, redraw) {
	const { item, activities } = entry;
	const { view, descMode, hidden, editMode } = ctx;
	const d = details(entry);
	const isHidden = hidden.has(item.id);
	const expanded = view.expanded.has(entry.key) && descMode !== "hover" && descMode !== "panel";
	const li = h$2("li", `sd-cv-row ${isHidden ? "is-hidden" : ""} ${expanded ? "is-open" : ""}`, {
		"data-item-id": item.id,
		"data-uuid": item.uuid,
		draggable: "true"
	});
	li.addEventListener("dragstart", (ev) => {
		const data = activities.length === 1 && activities[0].toDragData ? activities[0].toDragData() : item.toDragData?.();
		if (!data) return;
		ev.stopPropagation();
		ev.dataTransfer.setData("text/plain", JSON.stringify(data));
		ev.dataTransfer.setData(ROW_MIME, `${entry.group}|${item.id}`);
		ev.dataTransfer.effectAllowed = "copyMove";
		li.classList.add("is-dragging");
		li.closest(".application")?.classList.add("sd-cv-dragging");
	});
	li.addEventListener("dragend", () => {
		li.classList.remove("is-dragging");
		li.closest(".application")?.classList.remove("sd-cv-dragging");
	});
	const use = (ev) => {
		ev.preventDefault();
		ev.stopPropagation();
		if (activities.length === 1 && activities[0].use) activities[0].use({ event: ev });
		else item.use?.({ event: ev });
	};
	const main = h$2("div", "sd-cv-main");
	const img = h$2("button", "sd-cv-img", {
		type: "button",
		"data-tooltip": `Use ${item.name}`,
		"aria-label": `Use ${item.name}`
	});
	img.append(h$2("img", null, {
		src: item.img,
		alt: ""
	}), icon$1("fa-solid fa-dice-d20 sd-cv-img-die"));
	img.addEventListener("click", use);
	const name = h$2("div", "sd-cv-name rollable", {
		role: "button",
		tabindex: "0"
	});
	name.append(h$2("span", "sd-cv-item", { text: item.name }));
	if (d.subtitle) name.append(h$2("span", "sd-cv-sub", { text: d.subtitle }));
	name.addEventListener("click", use);
	name.addEventListener("keydown", (ev) => {
		if (ev.key === "Enter") use(ev);
	});
	if (descMode === "both" || descMode === "hover") {
		name.dataset.tooltipHtml = `<section class="loading" data-uuid="${item.uuid}"><i class="fas fa-spinner fa-spin-pulse"></i></section>`;
		name.dataset.tooltipClass = "dnd5e2 dnd5e-tooltip item-tooltip document-tooltip";
		name.dataset.tooltipDirection = "LEFT";
		name.classList.add("item-tooltip");
	}
	main.append(img, name);
	const cell = (v, cls) => h$2("span", `sd-cv-val ${cls}`, {
		text: v || "—",
		"data-none": !v,
		"data-tooltip": v && v.length > 14 ? v : null
	});
	const tools = h$2("span", "sd-cv-tools");
	if (descMode === "panel") tools.append(useButton(item, "sd-cv-use"));
	else if (descMode !== "hover") {
		const ex = h$2("button", "sd-cv-btn", {
			type: "button",
			"data-tooltip": expanded ? "Hide description" : "Show description",
			"aria-expanded": String(expanded)
		});
		ex.append(icon$1(expanded ? "fa-solid fa-chevron-up" : "fa-solid fa-chevron-down"));
		ex.addEventListener("click", (ev) => {
			ev.preventDefault();
			ev.stopPropagation();
			if (view.expanded.has(entry.key)) view.expanded.delete(entry.key);
			else view.expanded.add(entry.key);
			redraw();
		});
		tools.append(ex);
	}
	if (!isHidden || editMode) {
		const hb = h$2("button", `sd-cv-btn ${isHidden ? "sd-cv-unhide" : "sd-cv-hide"}`, {
			type: "button",
			"data-tooltip": isHidden ? "Show in this view again" : "Hide from this view (edit mode brings it back)"
		});
		hb.append(icon$1(isHidden ? "fa-solid fa-eye" : "fa-solid fa-eye-slash"));
		hb.addEventListener("click", (ev) => {
			ev.preventDefault();
			ev.stopPropagation();
			ctx.setHidden(item.id, !isHidden);
		});
		tools.append(hb);
	}
	let usesCell;
	if (d.uses) {
		usesCell = h$2("button", `sd-cv-val uses sd-cv-spend ${d.uses.left <= 0 ? "is-out" : ""}`, {
			type: "button",
			"data-tooltip": `${d.uses.tip}: click to spend one, right-click to get one back`
		});
		usesCell.textContent = d.uses.text;
		usesCell.addEventListener("click", (ev) => {
			ev.preventDefault();
			ev.stopPropagation();
			if (d.uses.left > 0) d.uses.change(1);
		});
		usesCell.addEventListener("contextmenu", (ev) => {
			ev.preventDefault();
			ev.stopPropagation();
			d.uses.change(-1);
		});
	} else usesCell = cell("", "uses");
	li.append(main, cell(d.hit, "hit"), cell(d.damage, "dmg"), cell(d.range, "rng"), usesCell, tools);
	if (expanded) {
		const desc = h$2("div", "sd-cv-desc");
		desc.append(h$2("p", "sd-cv-loading", { text: "Loading…" }));
		li.append(desc);
		item.getChatData?.({ secrets: item.isOwner }).then((data) => {
			const body = h$2("div", "sd-cv-desc-body");
			body.innerHTML = data?.description ?? "";
			const props = (data?.properties ?? []).map((p) => typeof p === "string" ? p : p?.label).filter(Boolean);
			desc.replaceChildren(body);
			if (props.length) {
				const ul = h$2("ul", "sd-cv-props");
				for (const p of props) ul.append(h$2("li", null, { text: p }));
				desc.append(ul);
			}
			if (!body.textContent.trim() && !props.length) desc.replaceChildren(h$2("p", "sd-empty", { text: "No description." }));
		}).catch(() => desc.replaceChildren(h$2("p", "sd-empty", { text: "Couldn't load the description." })));
	}
	return li;
}
/** Drag rows up and down within a group to set your own order. */
function bindReorder(list, ctx, all) {
	if (!ctx.setOrder) return;
	let marker = null;
	const clear = () => {
		marker?.remove();
		marker = null;
	};
	const ok = (e) => [...e.dataTransfer?.types ?? []].includes(ROW_MIME);
	const target = (y) => {
		const rows = [...list.querySelectorAll(":scope > .sd-cv-row:not(.is-dragging)")];
		const i = rows.findIndex((r) => {
			const b = r.getBoundingClientRect();
			return y < b.top + b.height / 2;
		});
		return i < 0 ? {
			before: null,
			rows
		} : {
			before: rows[i],
			rows
		};
	};
	list.addEventListener("dragover", (e) => {
		if (!ok(e)) return;
		e.preventDefault();
		e.stopPropagation();
		e.dataTransfer.dropEffect = "move";
		const { before } = target(e.clientY);
		marker ??= h$2("li", "sd-cv-marker");
		if (before) {
			if (marker.nextSibling !== before) list.insertBefore(marker, before);
		} else if (list.lastElementChild !== marker) list.append(marker);
	});
	list.addEventListener("dragleave", (e) => {
		if (!list.contains(e.relatedTarget)) clear();
	});
	list.addEventListener("drop", (e) => {
		if (!ok(e)) return;
		e.preventDefault();
		e.stopPropagation();
		const [group, id] = e.dataTransfer.getData(ROW_MIME).split("|");
		const { before } = target(e.clientY);
		clear();
		if (group !== list.dataset.group) return;
		const ids = [...new Set(all.map((x) => x.item.id))].filter((x) => x !== id);
		const at = before ? ids.indexOf(before.dataset.itemId) : -1;
		if (at < 0) {
			const last = [...list.querySelectorAll(":scope > .sd-cv-row")].map((r) => r.dataset.itemId).filter((x) => x !== id).pop();
			const li = last ? ids.indexOf(last) : ids.length - 1;
			ids.splice(li + 1, 0, id);
		} else ids.splice(at, 0, id);
		ctx.setOrder(ids);
	});
}

// custom-sheets/scripts/header-widgets.js
/**
* Custom Sheets — header items the module draws itself (dnd5e has no compact version of them).
* Each returns the body of a stat cell; the layout engine adds the label and the arrange handles.
*/
const h$1 = /* @__PURE__ */ __name((tag, cls, attrs = {}) => {
	const e = document.createElement(tag);
	if (cls) e.className = cls;
	for (const [k, v] of Object.entries(attrs)) {
		if (k === "text") e.textContent = v;
		else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v === true ? "" : v);
	}
	return e;
}, "h");
const signed = (n) => Number(n) >= 0 ? `+${Number(n)}` : `${Number(n)}`;
const num = (n) => Number.isFinite(Number(n)) ? Number(n) : null;
const ORDINAL = [
	"",
	"1st",
	"2nd",
	"3rd",
	"4th",
	"5th",
	"6th",
	"7th",
	"8th",
	"9th"
];
/** A big number, optionally a button (rolls) with a small note beside it. */
function value(text, { note, onClick, tooltip } = {}) {
	const wrap = h$1("div", "sd-wv");
	const big = h$1(onClick ? "button" : "span", `sd-wv-num ${onClick ? "rollable" : ""}`, {
		type: onClick ? "button" : null,
		"data-tooltip": tooltip
	});
	big.textContent = text;
	if (onClick) big.addEventListener("click", (e) => {
		e.preventDefault();
		e.stopPropagation();
		onClick(e);
	});
	wrap.append(big);
	if (note) wrap.append(h$1("span", "sd-wv-note", { text: note }));
	return wrap;
}
/** A row of clickable pips bound to a number on the actor (click the n-th pip to set n; click the last lit one to lower). */
function pips(actor, path, count, current, { cls = "", label = (n) => String(n), editable } = {}) {
	const row = h$1("div", `sd-wpips ${cls}`);
	for (let n = 1; n <= count; n++) {
		const on = n <= current;
		const b = h$1("button", `sd-wpip ${on ? "on" : ""}`, {
			type: "button",
			"aria-pressed": String(on),
			"data-tooltip": label(n),
			"aria-label": label(n),
			disabled: !editable
		});
		b.addEventListener("click", (e) => {
			e.preventDefault();
			e.stopPropagation();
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
async function adjustHitPoints(actor, amount, kind) {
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
	const wrap = h$1("div", "sd-whp");
	const input = h$1("input", "sd-whp-input", {
		type: "text",
		inputmode: "numeric",
		pattern: "[0-9]*",
		placeholder: "",
		"aria-label": "Amount",
		disabled: !editable,
		autocomplete: "off"
	});
	const go = (kind) => async (e) => {
		e.preventDefault();
		e.stopPropagation();
		const n = parseInt(input.value, 10);
		if (!Number.isFinite(n) || n <= 0) {
			input.focus();
			return;
		}
		input.value = "";
		await adjustHitPoints(actor, n, kind);
	};
	const heal = h$1("button", "sd-whp-btn heal", {
		type: "button",
		disabled: !editable,
		"data-tooltip": "Heal by the amount (hit points only)"
	});
	heal.textContent = "Heal";
	const dmg = h$1("button", "sd-whp-btn damage", {
		type: "button",
		disabled: !editable,
		"data-tooltip": "Damage by the amount (temporary hit points first)"
	});
	dmg.textContent = "Damage";
	heal.addEventListener("click", go("heal"));
	dmg.addEventListener("click", go("damage"));
	input.addEventListener("keydown", (e) => {
		if (e.key === "Enter") {
			e.preventDefault();
			e.stopPropagation();
		}
	});
	input.addEventListener("input", () => {
		input.value = input.value.replace(/[^0-9]/g, "").slice(0, 4);
	});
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
	const box = h$1("div", "sd-hpbox");
	const ctl = h$1("div", "sd-hpbox-ctl");
	const input = h$1("input", "sd-hpbox-amt", {
		type: "text",
		inputmode: "numeric",
		"aria-label": "Amount",
		placeholder: "",
		disabled: !editable,
		autocomplete: "off"
	});
	const go = (kind) => async (e) => {
		e.preventDefault();
		e.stopPropagation();
		const n = parseInt(input.value, 10);
		if (!Number.isFinite(n) || n <= 0) {
			input.focus();
			return;
		}
		input.value = "";
		await adjustHitPoints(actor, n, kind);
	};
	const heal = h$1("button", "sd-hpbox-btn heal", {
		type: "button",
		disabled: !editable,
		"data-tooltip": "Heal by the amount"
	});
	heal.textContent = "Heal";
	const dmg = h$1("button", "sd-hpbox-btn damage", {
		type: "button",
		disabled: !editable,
		"data-tooltip": "Damage by the amount (temporary hit points first)"
	});
	dmg.textContent = "Damage";
	heal.addEventListener("click", go("heal"));
	dmg.addEventListener("click", go("damage"));
	input.addEventListener("keydown", (e) => {
		if (e.key === "Enter") {
			e.preventDefault();
			e.stopPropagation();
		}
	});
	input.addEventListener("input", () => {
		input.value = input.value.replace(/[^0-9]/g, "").slice(0, 4);
	});
	input.addEventListener("change", (e) => e.stopPropagation());
	ctl.append(heal, input, dmg);
	const max = Number(hp.effectiveMax ?? hp.max) || 0;
	const field = (label, val, path, cls = "") => {
		const cell = h$1("div", `sd-hpbox-cell ${cls}`);
		cell.append(h$1("span", "sd-hpbox-lbl", { text: label }));
		if (path && editable) {
			const inp = h$1("input", "sd-hpbox-val", {
				type: "text",
				inputmode: "numeric",
				value: String(val ?? 0),
				"aria-label": label
			});
			inp.addEventListener("keydown", (e) => {
				if (e.key === "Enter") {
					e.preventDefault();
					inp.blur();
				}
			});
			inp.addEventListener("change", (e) => {
				e.stopPropagation();
				const n = Math.max(0, parseInt(inp.value.replace(/[^0-9-]/g, ""), 10) || 0);
				actor.update({ [path]: path.endsWith(".value") ? Math.min(n, max || n) : n });
			});
			cell.append(inp);
		} else cell.append(h$1("span", "sd-hpbox-val", { text: String(val ?? 0) }));
		return cell;
	};
	const nums = h$1("div", "sd-hpbox-nums");
	nums.append(field("Current", hp.value, "system.attributes.hp.value", "current"), h$1("span", "sd-hpbox-slash", { text: "/" }), field("Max", max, null, "max"), field("Temp", hp.temp || 0, "system.attributes.hp.temp", "temp"));
	const pct = max ? Math.max(0, Math.min(100, Math.round((Number(hp.value) || 0) / max * 100))) : 0;
	const bar = h$1("div", "sd-hpbox-bar");
	const fill = h$1("i", null);
	fill.style.width = `${pct}%`;
	bar.append(fill);
	const right = h$1("div", "sd-hpbox-right");
	if (deathSaves && (Number(hp.value) || 0) <= 0) {
		right.append(deathSaves, h$1("div", "sd-hpbox-title", { text: "Death saves" }));
		box.classList.add("is-dying");
	} else right.append(nums, bar, h$1("div", "sd-hpbox-title", { text: "Hit points" }));
	box.classList.toggle("is-down", (Number(hp.value) || 0) <= 0);
	box.append(ctl, right);
	return box;
}
/** Class resources: features with a pool of uses (Rage, Ki, Sorcery Points, Superiority Dice...), as small counters. */
function resources(actor, editable) {
	const items = actor.items.filter((i) => i.type === "feat" && ["class", "subclass"].includes(i.system.type?.value) && Number(i.system.uses?.max) > 0).sort((a, b) => a.name.localeCompare(b.name));
	if (!items.length) return null;
	const wrap = h$1("div", "sd-wres");
	for (const item of items) {
		const u = item.system.uses;
		const max = Number(u.max) || 0;
		const left = Math.max(0, Number(u.value ?? max - (Number(u.spent) || 0)));
		const chip = h$1("div", "sd-wres-chip");
		chip.append(h$1("span", "sd-wres-name", { text: item.name }));
		const set = (n) => item.update({ "system.uses.spent": Math.max(0, Math.min(max, max - n)) });
		if (max <= 6) {
			const row = h$1("span", "sd-wres-pips");
			for (let n = 1; n <= max; n++) {
				const b = h$1("button", `sd-wres-pip ${n <= left ? "on" : ""}`, {
					type: "button",
					disabled: !editable,
					"data-tooltip": `${item.name}: ${left} of ${max} left. Click to set ${n === left ? n - 1 : n}.`
				});
				b.addEventListener("click", (e) => {
					e.preventDefault();
					e.stopPropagation();
					set(n === left ? n - 1 : n);
				});
				row.append(b);
			}
			chip.append(row);
		} else {
			const minus = h$1("button", "sd-wres-step", {
				type: "button",
				disabled: !editable || left <= 0,
				"data-tooltip": "Spend one"
			});
			minus.textContent = "−";
			minus.addEventListener("click", (e) => {
				e.preventDefault();
				e.stopPropagation();
				set(left - 1);
			});
			const plus = h$1("button", "sd-wres-step", {
				type: "button",
				disabled: !editable || left >= max,
				"data-tooltip": "Get one back"
			});
			plus.textContent = "+";
			plus.addEventListener("click", (e) => {
				e.preventDefault();
				e.stopPropagation();
				set(left + 1);
			});
			chip.append(minus, h$1("span", "sd-wres-num", { text: `${left}/${max}` }), plus);
		}
		wrap.append(chip);
	}
	return wrap;
}
function conditions(actor, editable) {
	const wrap = h$1("div", "sd-wcond");
	const conc = actor.concentration;
	for (const effect of conc?.effects ?? []) {
		const itemData = effect.getFlag?.("dnd5e", "item");
		const item = itemData?.id ? actor.items.get(itemData.id) : null;
		const name = item?.name ?? effect.name?.replace(/^.*?:\s*/, "") ?? "Concentration";
		const b = h$1("button", "sd-wcond-chip conc", {
			type: "button",
			disabled: !editable,
			"data-tooltip": `Concentrating on ${name} · click to end`
		});
		b.append(h$1("i", "fa-solid fa-brain", { inert: true }), h$1("span", null, { text: name }));
		b.addEventListener("click", (e) => {
			e.preventDefault();
			e.stopPropagation();
			actor.endConcentration?.(effect);
		});
		wrap.append(b);
	}
	const skip = new Set(["exhaustion", CONFIG.specialStatusEffects?.CONCENTRATING ?? "concentrating"]);
	for (const id of actor.statuses ?? []) {
		if (skip.has(id)) continue;
		const def = CONFIG.statusEffects?.find((s) => s.id === id);
		if (!def) continue;
		const label = game.i18n?.localize?.(def.name ?? def.label ?? id) ?? id;
		const b = h$1("button", "sd-wcond-chip", {
			type: "button",
			disabled: !editable,
			"data-tooltip": `${label} · click to remove`
		});
		if (def.img ?? def.icon) b.append(h$1("img", null, {
			src: def.img ?? def.icon,
			alt: ""
		}));
		b.append(h$1("span", null, { text: label }));
		b.addEventListener("click", (e) => {
			e.preventDefault();
			e.stopPropagation();
			actor.toggleStatusEffect?.(id, { active: false });
		});
		wrap.append(b);
	}
	if (!wrap.children.length) wrap.append(h$1("span", "sd-wcond-none", { text: "None" }));
	return wrap;
}
/** Damage resistances, immunities and vulnerabilities, and condition immunities, as D&D Beyond's Defenses box. */
function defenses(actor) {
	const t = actor.system.traits ?? {};
	const names = (trait, config) => {
		const out = [...trait?.value ?? []].map((k) => {
			const c = config?.[k];
			return typeof c === "string" ? c : c?.label ?? c?.name ?? k;
		});
		for (const c of String(trait?.custom ?? "").split(";")) if (c.trim()) out.push(c.trim());
		return out.map((s) => game.i18n?.localize?.(s) ?? s);
	};
	const D = CONFIG.DND5E ?? {};
	const rows = [
		[
			"Resistances",
			"fa-solid fa-shield-halved",
			names(t.dr, D.damageTypes)
		],
		[
			"Immunities",
			"fa-solid fa-shield",
			[...names(t.di, D.damageTypes), ...names(t.ci, D.conditionTypes)]
		],
		[
			"Vulnerabilities",
			"fa-solid fa-heart-crack",
			names(t.dv, D.damageTypes)
		]
	].filter(([, , list]) => list.length);
	const wrap = h$1("div", "sd-wdef");
	for (const [label, ico, list] of rows) {
		const line = h$1("div", "sd-wdef-line", { "data-tooltip": `${label}: ${list.join(", ")}` });
		line.append(h$1("i", ico, { inert: true }), h$1("span", null, { text: list.join(", ") }));
		wrap.append(line);
	}
	if (!rows.length) wrap.append(h$1("span", "sd-wcond-none", { text: "None" }));
	return wrap;
}
/** The Senses block: the three passive scores in boxes, then the special senses in words. */
function renderSenses(actor) {
	const sys = actor.system;
	const wrap = h$1("div", "sd-senses");
	const list = h$1("ul", "sd-senses-list");
	for (const [key, label] of [
		["prc", "Perception"],
		["inv", "Investigation"],
		["ins", "Insight"]
	]) {
		const sk = sys.skills?.[key];
		if (!sk) continue;
		const ab = CONFIG.DND5E?.abilities?.[sk.ability]?.abbreviation ?? sk.ability ?? "";
		const li = h$1("li", null);
		li.append(h$1("span", "sd-senses-num", { text: String(sk.passive ?? "") }), h$1("span", "sd-senses-lbl", { text: `Passive ${ab} (${label})` }));
		list.append(li);
	}
	wrap.append(list);
	const s = sys.attributes?.senses ?? {};
	const ranges = s.ranges ?? s;
	const named = Object.keys(CONFIG.DND5E?.senses ?? {}).filter((k) => num(ranges[k]) > 0).map((k) => {
		const c = CONFIG.DND5E.senses[k];
		return `${game.i18n.localize(typeof c === "string" ? c : c.label)} ${ranges[k]} ${s.units ?? "ft"}.`;
	});
	for (const c of String(s.special ?? "").split(";")) if (c.trim()) named.push(c.trim());
	wrap.append(h$1("p", "sd-senses-extra", { text: named.join(", ") || "No special senses" }));
	return wrap;
}
const MOVING = {
	walk: "Walking",
	fly: "Flying",
	swim: "Swimming",
	climb: "Climbing",
	burrow: "Burrowing"
};
/**
* @param {Actor} actor
* @param {string} key      Header widget id from blocks.js HEADER_WIDGETS.
* @param {object} opts     { editable }
* @returns {HTMLElement|null}  null when this actor has nothing to show for the widget.
*/
function renderHeaderWidget(actor, key, { editable = actor?.isOwner, frame = "classic" } = {}) {
	const sys = actor?.system;
	if (!sys) return null;
	const attr = sys.attributes ?? {};
	switch (key) {
		case "hpAdjust": return attr.hp ? hpAdjust(actor, editable) : null;
		case "conditions": return conditions(actor, editable);
		case "hpBox": return attr.hp ? hpBox(actor, editable, frame === "ddb" && attr.death ? renderHeaderWidget(actor, "deathSaves", { editable }) : null) : null;
		case "defenses": return sys.traits ? defenses(actor) : null;
		case "resources": return resources(actor, editable);
		case "initiative": {
			const total = num(attr.init?.total ?? attr.init?.mod);
			if (total === null) return null;
			return value(signed(total), {
				tooltip: "Roll initiative",
				onClick: (event) => actor.rollInitiativeDialog?.({ event })
			});
		}
		case "speed": {
			const mv = attr.movement ?? {};
			const speeds = mv.speeds ?? mv;
			const units = mv.units ?? "ft";
			const keys = [
				"walk",
				"fly",
				"swim",
				"climb",
				"burrow"
			].filter((k) => num(speeds[k]));
			if (!keys.length) return value("0", { note: units });
			const main = keys.includes("walk") ? "walk" : keys[0];
			const others = keys.filter((k) => k !== main).map((k) => `${k} ${speeds[k]}`).join(", ");
			const el = value(String(speeds[main]), { note: units });
			el.dataset.moving = MOVING[main];
			if (others) el.dataset.tooltip = `${main} ${speeds[main]} ${units}, ${others} ${units}`;
			if (others) el.append(h$1("span", "sd-wv-extra", { text: others }));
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
			const wrap = h$1("div", "sd-wdeath");
			wrap.append(pips(actor, "system.attributes.death.success", 3, d.success ?? 0, {
				cls: "success",
				label: (n) => `${n} success${n > 1 ? "es" : ""}`,
				editable
			}));
			const roll = h$1("button", "sd-wdeath-roll", {
				type: "button",
				"data-tooltip": "Roll a death saving throw",
				"aria-label": "Roll a death saving throw",
				disabled: !editable
			});
			roll.append(h$1("i", "fa-solid fa-skull", { inert: true }));
			roll.addEventListener("click", (event) => {
				event.preventDefault();
				event.stopPropagation();
				actor.rollDeathSave?.({ event });
			});
			wrap.append(roll, pips(actor, "system.attributes.death.failure", 3, d.failure ?? 0, {
				cls: "failure",
				label: (n) => `${n} failure${n > 1 ? "s" : ""}`,
				editable
			}));
			return wrap;
		}
		case "exhaustion": {
			if (!("exhaustion" in attr)) return null;
			const max = CONFIG.DND5E?.conditionTypes?.exhaustion?.levels ?? 6;
			return pips(actor, "system.attributes.exhaustion", max, attr.exhaustion ?? 0, {
				cls: "exhaustion",
				label: (n) => `Exhaustion level ${n}`,
				editable
			});
		}
		case "legendary": {
			const la = sys.resources?.legact;
			if (!la || !num(la.max)) return null;
			const left = Math.max(0, la.max - (la.spent ?? 0));
			const row = h$1("div", "sd-wpips legendary");
			for (let n = 1; n <= la.max; n++) {
				const on = n <= left;
				const b = h$1("button", `sd-wpip ${on ? "on" : ""}`, {
					type: "button",
					"data-tooltip": `${n} left`,
					disabled: !editable
				});
				b.addEventListener("click", (e) => {
					e.preventDefault();
					e.stopPropagation();
					const nextLeft = n === left ? n - 1 : n;
					actor.update({ "system.resources.legact.spent": la.max - nextLeft });
				});
				row.append(b);
			}
			return row;
		}
		case "spellSlots": {
			const spells = sys.spells ?? {};
			const levels = Object.entries(spells).filter(([k, s]) => (k.startsWith("spell") || k === "pact") && num(s?.max) > 0);
			if (!levels.length) return null;
			const wrap = h$1("div", "sd-wslots");
			for (const [k, s] of levels) {
				const lv = k === "pact" ? "Pact" : ORDINAL[Number(k.slice(5))] ?? k;
				const line = h$1("div", "sd-wslot");
				line.append(h$1("span", "sd-wslot-lv", { text: lv }));
				line.append(pips(actor, `system.spells.${k}.value`, s.max, s.value ?? 0, {
					cls: "slots",
					label: (n) => `${lv}: ${n} of ${s.max} left`,
					editable
				}));
				wrap.append(line);
			}
			return wrap;
		}
	}
	return null;
}

// custom-sheets/scripts/block-options.js
/**
* Custom Sheets — block settings (round 2, step 3; "Custom Sheets - Design.md").
*
* Each player sets them per character: compact rows, a height limit, hide-empty and sort where a block supports them,
* and folding (any time, with the fold button on the block). Kept on the user: flag blockOpts.<actorId>.<blockId>.
* In Edit layout every block has a Settings button (settingsButton); after each render applyBlockOptions applies them.
*/
const MOD$1 = "custom-sheets";
/** What each block offers beyond Compact and Height. */
const BLOCK_OPTIONS = {
	saves: { hide: "Proficient saves only" },
	skills: {
		hide: "Proficient skills only",
		sort: {
			az: "A to Z",
			ability: "By ability"
		}
	},
	spells: {
		hide: "Prepared spells only (and no empty levels)",
		sort: {
			level: "In book order",
			az: "A to Z in each level"
		}
	},
	inventory: {
		hide: "Hide empty sections",
		sort: {
			type: "In book order",
			az: "A to Z in each section"
		}
	},
	features: {
		hide: "Hide empty sections",
		sort: {
			type: "In book order",
			az: "A to Z in each section"
		}
	},
	effects: { hide: "Hide effects that are turned off" }
};
const HEIGHTS = {
	auto: "Grow to fit",
	short: "Short (scrolls)",
	medium: "Medium (scrolls)",
	tall: "Tall (scrolls)"
};
const HEIGHT_PX = {
	short: 220,
	medium: 420,
	tall: 640
};
const h = (tag, cls, attrs = {}) => {
	const el = document.createElement(tag);
	if (cls) el.className = cls;
	for (const [k, v] of Object.entries(attrs)) {
		if (v === null || v === undefined || v === false) continue;
		if (k === "text") el.textContent = v;
		else el.setAttribute(k, v === true ? "" : v);
	}
	return el;
};
const icon = (cls) => h("i", cls, { inert: true });
function blockOpts(actor, id) {
	return { ...game.user.getFlag(MOD$1, `blockOpts.${actor.id}`)?.[id] ?? {} };
}
async function setBlockOpts(actor, id, patch) {
	const base = `flags.${MOD$1}.blockOpts.${actor.id}.${id}`;
	const update = {};
	for (const [k, v] of Object.entries(patch)) {
		if (v === false || v === "" || v === "auto" || v === null || v === undefined) update[`${base}.-=${k}`] = null;
		else update[`${base}.${k}`] = v;
	}
	await game.user.update(update);
}
async function resetBlockOpts(actor, id) {
	await game.user.update({ [`flags.${MOD$1}.blockOpts.${actor.id}.-=${id}`]: null });
}
/** The Settings button and its menu for one block (shown in Edit layout). `redraw` re-applies the layout. */
function settingsButton(actor, id, label, redraw) {
	const wrap = h("span", "sd-bset-wrap");
	const btn = h("button", "sd-bset-btn", {
		type: "button",
		"aria-haspopup": "true"
	});
	btn.append(icon("fa-solid fa-sliders"), h("span", null, { text: "Settings" }));
	const menu = h("div", "sd-bset-menu", {
		role: "dialog",
		"aria-label": `${label} settings`
	});
	menu.hidden = true;
	const o = blockOpts(actor, id);
	const def = BLOCK_OPTIONS[id] ?? {};
	const save = async (patch) => {
		menu.remove();
		await setBlockOpts(actor, id, patch);
		redraw();
	};
	const section = (title) => menu.append(h("h4", null, { text: title }));
	const check = (text, key) => {
		const l = h("label", "sd-bset-check");
		const c = h("input", null, { type: "checkbox" });
		c.checked = !!o[key];
		c.addEventListener("change", () => save({ [key]: c.checked }));
		l.append(c, document.createTextNode(` ${text}`));
		menu.append(l);
	};
	const radios = (key, choices, current) => {
		const row = h("div", "sd-bset-radios");
		for (const [v, text] of Object.entries(choices)) {
			const l = h("label");
			const r = h("input", null, {
				type: "radio",
				name: `sd-bset-${id}-${key}`
			});
			r.checked = current === v;
			r.addEventListener("change", () => {
				if (r.checked) save({ [key]: v });
			});
			l.append(r, document.createTextNode(` ${text}`));
			row.append(l);
		}
		menu.append(row);
	};
	menu.append(h("div", "sd-bset-title", { text: `${label}: this character` }));
	section("Show");
	check("Compact rows", "compact");
	if (def.hide) check(def.hide, "hideEmpty");
	check("Folded (click the block's fold button any time)", "collapsed");
	if (def.sort) {
		section("Sort");
		radios("sort", def.sort, o.sort ?? Object.keys(def.sort)[0]);
	}
	section("Height");
	radios("height", HEIGHTS, o.height ?? "auto");
	const reset = h("button", "sd-bset-reset", { type: "button" });
	reset.append(icon("fa-solid fa-rotate-left"), document.createTextNode(" Back to normal"));
	reset.addEventListener("click", async () => {
		menu.remove();
		await resetBlockOpts(actor, id);
		redraw();
	});
	menu.append(reset);
	const VARS = [
		"--sd-card",
		"--sd-text",
		"--sd-border",
		"--sd-muted",
		"--sd-accent",
		"--sd-accent-text",
		"--sd-font-body",
		"--sd-input"
	];
	const closeMenu = () => {
		menu.hidden = true;
		menu.remove();
		wrap.append(menu);
	};
	btn.addEventListener("click", (e) => {
		e.preventDefault();
		e.stopPropagation();
		const open = menu.hidden;
		document.querySelectorAll("body > .sd-bset-menu").forEach((m) => {
			if (m !== menu) m.remove();
		});
		if (!open) return closeMenu();
		const cs = getComputedStyle(btn);
		for (const v of VARS) menu.style.setProperty(v, cs.getPropertyValue(v));
		menu.classList.add("sd-floating");
		document.body.append(menu);
		menu.hidden = false;
		const r = btn.getBoundingClientRect();
		const w = menu.offsetWidth || 250;
		const hgt = menu.offsetHeight || 320;
		menu.style.left = `${Math.max(8, Math.min(window.innerWidth - w - 8, r.right - w))}px`;
		menu.style.top = `${r.bottom + 4 + hgt > window.innerHeight - 8 ? Math.max(8, r.top - hgt - 4) : r.bottom + 4}px`;
		setTimeout(() => document.addEventListener("pointerdown", function away(ev) {
			if (menu.contains(ev.target) || btn.contains(ev.target)) return;
			menu.hidden = true;
			menu.remove();
			document.removeEventListener("pointerdown", away, true);
		}, true));
	});
	menu.addEventListener("dragstart", (e) => {
		e.preventDefault();
		e.stopPropagation();
	});
	btn.addEventListener("dragstart", (e) => {
		e.preventDefault();
		e.stopPropagation();
	});
	wrap.append(btn, menu);
	return wrap;
}
const nameOf = (li) => (li.querySelector(".item-name .title, .name-stacked .title, .item-name .name, .name, .label")?.textContent ?? li.dataset.itemName ?? li.dataset.key ?? "").trim();
function sortList(list, key) {
	const items = [...list.children].filter((li) => li.matches("li"));
	const sorted = [...items].sort((a, b) => key(a).localeCompare(key(b), game.i18n?.lang));
	if (sorted.every((li, i) => li === items[i])) return;
	for (const li of sorted) list.append(li);
}
/** Hide and sort inside a block's content (dnd5e's own markup). */
function hideAndSort(actor, id, el, o) {
	if (!el) return;
	const hide = !!o.hideEmpty;
	if (id === "skills") {
		for (const li of el.querySelectorAll("li[data-key]")) li.hidden = hide && !(Number(actor.system.skills?.[li.dataset.key]?.value) > 0);
		const list = el.querySelector("li[data-key]")?.parentElement;
		if (list && o.sort === "ability") {
			const order = Object.keys(CONFIG.DND5E.abilities);
			sortList(list, (li) => `${order.indexOf(actor.system.skills?.[li.dataset.key]?.ability ?? "").toString().padStart(2, "0")} ${nameOf(li)}`);
		}
	} else if (id === "saves") {
		for (const li of el.querySelectorAll("li[data-ability]")) li.hidden = hide && !(Number(actor.system.abilities?.[li.dataset.ability]?.proficient) > 0);
	} else if (id === "effects") {
		for (const li of el.querySelectorAll("li[data-effect-id]")) {
			const eff = actor.effects.get(li.dataset.effectId) ?? actor.items.get(li.dataset.parentId)?.effects?.get(li.dataset.effectId);
			li.hidden = hide && !!eff?.disabled;
		}
	} else if ([
		"spells",
		"inventory",
		"features"
	].includes(id)) {
		if (id === "spells") {
			for (const li of el.querySelectorAll("li.item[data-item-id]")) {
				const it = actor.items.get(li.dataset.itemId);
				const lvl = Number(it?.system?.level) || 0;
				const unprepared = it?.type === "spell" && lvl > 0 && it.system?.method === "spell" && !Number(it.system?.prepared);
				li.hidden = hide && unprepared;
			}
		}
		if (o.sort === "az") for (const list of el.querySelectorAll("ol.item-list, ul.item-list")) sortList(list, nameOf);
		for (const sec of el.querySelectorAll(".items-section")) {
			const shown = [...sec.querySelectorAll("li.item")].some((li) => !li.hidden);
			sec.hidden = hide && !shown;
		}
	}
}
/** After each render: folding, compact, height, hide and sort, and the fold buttons. */
function applyBlockOptions(app, arrange) {
	const actor = app.document;
	const root = app._sd?.root;
	if (!root) return;
	const pieces = app._sd.pieces.blocks;
	for (const [id, el] of Object.entries(pieces)) {
		if (!el) continue;
		const o = blockOpts(actor, id);
		try {
			hideAndSort(actor, id, el, o);
		} catch (e) {
			console.warn(`${MOD$1} | block settings for ${id}`, e);
		}
	}
	for (const block of root.querySelectorAll(".sd-block[data-sd-block]")) {
		const id = block.dataset.sdBlock;
		const o = blockOpts(actor, id);
		block.classList.toggle("sd-compact", !!o.compact);
		block.classList.toggle("sd-collapsed", !!o.collapsed && !arrange);
		block.style.setProperty("--sd-block-max", HEIGHT_PX[o.height] ? `${HEIGHT_PX[o.height]}px` : "none");
		block.classList.toggle("sd-limited", !!HEIGHT_PX[o.height]);
		block.querySelector(":scope > .sd-fold")?.remove();
		block.querySelector(":scope > .sd-fold-title")?.remove();
		if (arrange) continue;
		const def = block.querySelector(":scope > .sd-block-title span")?.textContent;
		const label = def || block.dataset.sdLabel || id;
		if (o.collapsed) {
			const t = h("button", "sd-fold-title", {
				type: "button",
				"aria-expanded": "false"
			});
			t.append(icon("fa-solid fa-chevron-right"), h("span", null, { text: label }));
			t.addEventListener("click", async (e) => {
				e.preventDefault();
				await setBlockOpts(actor, id, { collapsed: false });
				app._sdApply();
			});
			block.prepend(t);
		} else {
			const f = h("button", "sd-fold", {
				type: "button",
				"aria-expanded": "true",
				"data-tooltip": `Fold ${label}`,
				"aria-label": `Fold ${label}`
			});
			f.append(icon("fa-solid fa-chevron-up"));
			f.addEventListener("click", async (e) => {
				e.preventDefault();
				e.stopPropagation();
				await setBlockOpts(actor, id, { collapsed: true });
				app._sdApply();
			});
			block.append(f);
		}
	}
}

// custom-sheets/scripts/presets.js
/**
* Custom Sheets — layout presets (round 2, step 4; "Custom Sheets - Design.md").
*
* The Layouts window (Edit layout → Layouts): built-in starters, a shared shelf everyone in the world can copy from,
* layouts sent to one player, and one step of undo. A copy brings the sharer's block settings too, applied to the
* character the copier has open.
*
* Shared layouts live on the sharer's own user (flag sharedLayouts: [{ id, name, to, layout, blockOpts, actorName,
* when }]), so everyone can read them and nobody needs the GM to write them. The undo step is flag layoutUndo.<type>.
*/
const MOD = "custom-sheets";
const { ApplicationV2 } = foundry.applications.api;
const esc = (s) => foundry.utils.escapeHTML(String(s ?? ""));
const clone = (o) => foundry.utils.deepClone(o);
function blockOptsFor(actorId) {
	return clone(game.user.getFlag(MOD, `blockOpts.${actorId}`) ?? null);
}
async function replaceBlockOpts(actorId, opts) {
	await game.user.update({ [`flags.${MOD}.blockOpts.-=${actorId}`]: null });
	if (opts && Object.keys(opts).length) await game.user.update({ [`flags.${MOD}.blockOpts.${actorId}`]: opts });
}
async function setUndo(type, value) {
	await game.user.update({ [`flags.${MOD}.layoutUndo.-=${type}`]: null });
	if (value) await game.user.update({ [`flags.${MOD}.layoutUndo.${type}`]: value });
}
/** Every shared layout this player can see: on the shelf, sent to them, or their own. */
function visibleShared() {
	const out = [];
	for (const u of game.users) {
		for (const e of u.getFlag(MOD, "sharedLayouts") ?? []) {
			if (!e?.layout) continue;
			const mine = u.id === game.user.id;
			if (!mine && e.to && e.to !== game.user.id) continue;
			out.push({
				...e,
				owner: u,
				mine
			});
		}
	}
	return out.sort((a, b) => (b.when ?? 0) - (a.when ?? 0));
}
var LayoutLibrary = class LayoutLibrary extends ApplicationV2 {
	static DEFAULT_OPTIONS = {
		id: "custom-sheets-layouts",
		classes: ["custom-sheets-layouts", "cui-app"],
		window: {
			title: "Layouts",
			icon: "fa-solid fa-table-columns",
			resizable: true
		},
		position: {
			width: 560,
			height: 640
		}
	};
	/** `ctx` = { type, actor, current(): layout, apply(layout): Promise }. */
	static open(ctx) {
		const existing = foundry.applications.instances.get("custom-sheets-layouts");
		if (existing) {
			existing.ctx = ctx;
			return existing.render({ force: true });
		}
		const app = new LayoutLibrary();
		app.ctx = ctx;
		return app.render({ force: true });
	}
	async _renderHTML() {
		const { type, actor } = this.ctx;
		const undo = game.user.getFlag(MOD, `layoutUndo.${type}`);
		const starters = type === "character" ? Object.entries(STARTERS) : [];
		const shared = visibleShared();
		const players = game.users.filter((u) => u.id !== game.user.id);
		const root = document.createElement("div");
		root.className = "cs-lib cui-stack";
		root.innerHTML = `
      ${undo ? `<div class="cui-notice"><i class="fa-solid fa-clock-rotate-left"></i><span class="cui-grow">Your layout before the last change is kept.</span>
        <button type="button" class="cui-btn small" data-act="undo">Undo the last change</button></div>` : ""}
      ${starters.length ? `<h3>Starters</h3><div class="cs-lib-grid">${starters.map(([k, s]) => `
        <article class="cui-card"><h4 class="cs-lib-name">${esc(s.label)}</h4><p class="cui-sub">${esc(s.hint)}</p>
          <button type="button" class="cui-btn" data-act="starter" data-key="${k}">Use ${esc(s.label)}</button></article>`).join("")}</div>` : ""}
      <h3>Shared layouts</h3>
      ${shared.length ? `<ul class="cui-list">${shared.map((e) => `
        <li class="cui-item"><span class="cui-grow"><b>${esc(e.name)}</b>
          <span class="cui-sub">by ${esc(e.owner.name)}${e.to ? ` · ${e.mine ? `sent to ${esc(game.users.get(e.to)?.name ?? "a player")}` : "sent to you"}` : " · on the shelf"}${e.blockOpts ? " · with block settings" : ""}</span></span>
          ${e.mine ? "" : `<button type="button" class="cui-btn small primary" data-act="copy" data-owner="${e.owner.id}" data-id="${e.id}">Copy</button>`}
          ${e.mine || game.user.isGM ? `<button type="button" class="cui-btn small ghost" data-act="remove" data-owner="${e.owner.id}" data-id="${e.id}">Remove</button>` : ""}</li>`).join("")}</ul>` : `<p class="cui-sub">Nothing shared yet. Share yours below and it shows here for everyone.</p>`}
      <h3>Share my layout</h3>
      <div class="cui-form">
        <label class="cui-field wide">Name<input type="text" name="name" placeholder="Zanna's spell page" maxlength="60"></label>
        <label class="cui-field">Share with<select name="to"><option value="">Everyone (the shelf)</option>${players.map((u) => `<option value="${u.id}">Only ${esc(u.name)}</option>`).join("")}</select></label>
        <label class="cui-check"><input type="checkbox" name="opts" checked> Include block settings from ${esc(actor?.name ?? "this character")}</label>
      </div>
      <div class="cui-row"><button type="button" class="cui-btn primary" data-act="share"><i class="fa-solid fa-share-nodes"></i> Share</button></div>`;
		return root;
	}
	_replaceHTML(result, content) {
		content.replaceChildren(result);
		content.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", (ev) => {
			ev.preventDefault();
			this.#act(b);
		}));
	}
	/** Keep what's there now (one step back), then put a layout in place (and block settings, if it brings them). */
	async #apply(layout, blockOpts) {
		const { type, actor, current, apply } = this.ctx;
		await setUndo(type, {
			layout: clone(current()),
			actorId: actor?.id ?? null,
			blockOpts: actor ? blockOptsFor(actor.id) : null
		});
		await apply(clone(layout));
		if (actor && blockOpts !== undefined) await replaceBlockOpts(actor.id, blockOpts);
	}
	async #act(b) {
		const { type, actor, current, apply } = this.ctx;
		const act = b.dataset.act;
		try {
			if (act === "starter") {
				const s = STARTERS[b.dataset.key];
				await this.#apply(s.layout());
				ui.notifications.info(`${s.label} layout in place. Undo the last change in Layouts to go back.`);
			} else if (act === "copy") {
				const e = (game.users.get(b.dataset.owner)?.getFlag(MOD, "sharedLayouts") ?? []).find((x) => x.id === b.dataset.id);
				if (!e) return;
				await this.#apply(e.layout, e.blockOpts ?? undefined);
				ui.notifications.info(`Copied "${e.name}". Undo the last change in Layouts to go back.`);
			} else if (act === "remove") {
				const owner = game.users.get(b.dataset.owner);
				const list = (owner?.getFlag(MOD, "sharedLayouts") ?? []).filter((x) => x.id !== b.dataset.id);
				await owner.setFlag(MOD, "sharedLayouts", list);
			} else if (act === "share") {
				const form = this.element;
				const name = form.querySelector("[name=\"name\"]").value.trim();
				if (!name) {
					ui.notifications.warn("Give the layout a name first.");
					return;
				}
				const to = form.querySelector("[name=\"to\"]").value || null;
				const withOpts = form.querySelector("[name=\"opts\"]").checked;
				const list = clone(game.user.getFlag(MOD, "sharedLayouts") ?? []);
				list.push({
					id: foundry.utils.randomID(),
					name,
					to,
					type,
					layout: clone(current()),
					blockOpts: withOpts && actor ? blockOptsFor(actor.id) : null,
					actorName: actor?.name ?? "",
					when: Date.now()
				});
				await game.user.setFlag(MOD, "sharedLayouts", list);
				ui.notifications.info(to ? `Sent "${name}" to ${game.users.get(to)?.name}.` : `"${name}" is on the shelf for everyone.`);
			} else if (act === "undo") {
				const u = game.user.getFlag(MOD, `layoutUndo.${type}`);
				if (!u) return;
				await apply(clone(u.layout));
				if (u.actorId) await replaceBlockOpts(u.actorId, u.blockOpts);
				await setUndo(type, null);
				ui.notifications.info("Your layout from before the last change is back.");
			}
		} catch (e) {
			console.error(`${MOD} | layouts`, e);
			ui.notifications.error("That didn't work; see the console (F12).");
		}
		this.render();
	}
};
/** Re-render the Layouts window when someone shares or removes a layout. */
Hooks.on("updateUser", (user, change) => {
	if (!foundry.utils.hasProperty(change, `flags.${MOD}.sharedLayouts`) && !foundry.utils.hasProperty(change, `flags.${MOD}.layoutUndo`)) return;
	foundry.applications.instances.get("custom-sheets-layouts")?.render();
});

// custom-sheets/scripts/flash-rolls.js
/**
* Keeps the GM's rolls in chat while a Flash Rolls 5e group roll is unfinished.
*
* Flash Rolls (seen in 1.30.5) marks every message with dice from a creature in an unfinished group roll as part of
* that group roll, whatever was rolled. An attack or damage roll then replaces the creature's result on the group card
* and its own message is deleted. Rolls the group roll really asked for carry the mark from the start (in `data`), and
* Flash Rolls also matches unmarked rolls by type, so a mark added on the way in can be dropped.
*/
const FLASH = "flash-rolls-5e";
function dropWrongGroupMark(message, data) {
	const added = message.flags?.[FLASH]?.groupRollId;
	if (!added || foundry.utils.getProperty(data ?? {}, `flags.${FLASH}.groupRollId`)) return false;
	message.updateSource({ [`flags.${FLASH}.groupRollId`]: null });
	return true;
}
Hooks.once(`${FLASH}.ready`, () => {
	if (!game.user.isGM) return;
	Hooks.on("preCreateChatMessage", (message, data) => {
		dropWrongGroupMark(message, data);
	});
});

// custom-sheets/scripts/sheets.js
/**
* Custom Sheets — Foundry v14 / dnd5e 6. (Was "Stormdagger: Classic Sheets"; see migrate.js.)
*
* Registers the "Custom Sheets" character and NPC sheets. They ARE dnd5e's own sheets (subclasses), so every
* roll, drag & drop, context menu, header button (Paper Doll included) and pop-out keeps working. After each
* render, the layout engine rearranges dnd5e's elements into the Classic header and the user's own layout.
* Vehicles, groups and encounters keep dnd5e's layout and just get the colours.
*/
const STYLE_ID = "sd-classic-theme";
const SKIN_TYPES = [
	"vehicle",
	"group",
	"encounter"
];
let preview = null;
function worldSettings() {
	if (preview?.world) return normalizeWorld(preview.world);
	try {
		return normalizeWorld(game.settings.get(MOD$6, "world"));
	} catch {
		return normalizeWorld({});
	}
}
function personalSettings() {
	if (preview?.personal) return preview.personal;
	try {
		return game.settings.get("custom-sheets", "personal") ?? {};
	} catch {
		return {};
	}
}
/** The theme in effect on this client: the player's own look, else the default look (the GM's world theme). */
function activeTheme() {
	const w = worldSettings();
	const p = personalSettings();
	if (p.useOwnTheme && p.theme) return normalizeTheme(p.theme);
	return w.theme;
}
function classicOn() {
	return worldSettings().enabled && personalSettings().enabled !== false;
}
/** How item descriptions open for this player: "panel" (the default since round 2), "both", "hover" or "dropdown". */
function descriptionMode() {
	const m = personalSettings().descriptions;
	return m in DESC_MODES ? m : DEFAULT_DESC_MODE;
}
function hiddenActions(actor) {
	return new Set(game.user.getFlag("custom-sheets", `hiddenActions.${actor.id}`) ?? []);
}
function actionOrder(actor) {
	return game.user.getFlag("custom-sheets", `actionOrder.${actor.id}`) ?? [];
}
async function setActionOrder(actor, ids) {
	if (!ids.length) return game.user.unsetFlag(MOD$6, `actionOrder.${actor.id}`);
	return game.user.setFlag(MOD$6, `actionOrder.${actor.id}`, ids);
}
async function setHiddenAction(actor, itemId, hide) {
	const set = hiddenActions(actor);
	if (hide) set.add(itemId);
	else set.delete(itemId);
	await game.user.setFlag(MOD$6, `hiddenActions.${actor.id}`, [...set]);
}
/** Skills in alphabetical order by their (translated) name, whatever order dnd5e listed them in. */
function sortSkills(box) {
	const items = [...box?.querySelectorAll("li[data-key]") ?? []];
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
	const notes = actor.getFlag("custom-sheets", "notes") ?? {};
	for (const [key, label, hint] of [[
		"session",
		"Session notes",
		"What happened, what you owe, what to follow up"
	], [
		"people",
		"People and places",
		"Allies, enemies, organisations, places to remember"
	]]) {
		const box = document.createElement("label");
		box.className = "sd-note";
		const t = document.createElement("span");
		t.className = "sd-note-title";
		t.textContent = label;
		const ta = document.createElement("textarea");
		ta.value = notes[key] ?? "";
		ta.placeholder = hint;
		ta.disabled = !editable;
		ta.addEventListener("change", () => actor.setFlag(MOD$6, `notes.${key}`, ta.value));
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
		if (!span) {
			span = document.createElement("span");
			span.className = "sd-btn-label";
			btn.append(span);
		}
		span.textContent = text;
		btn.classList.add("sd-labelled");
	};
	el.querySelectorAll(".sd-slot.sd-rests button[data-action=rest]").forEach((b) => add(b, b.dataset.type === "long" ? "Long rest" : "Short rest"));
	const insp = el.querySelector(".sd-slot.sd-inspiration .inspiration");
	if (insp) add(insp, "Inspiration");
	const header = el.querySelector(":scope > .window-header");
	if (!header) return;
	if (!app._sdHeaderObs) {
		app._sdHeaderObs = new MutationObserver(() => labelButtons(app));
		app._sdHeaderObs.observe(header, { childList: true });
	}
	const WORDS = {
		close: "Close",
		copyUuid: "ID",
		openWarnings: "Warnings",
		configureSheet: "Sheet",
		configurePrototypeToken: "Token",
		showArtwork: "Art"
	};
	for (const b of header.querySelectorAll(":scope > button.header-control")) {
		if (b.dataset.action === "toggleControls") continue;
		const raw = WORDS[b.dataset.action] ?? b.dataset.tooltip ?? b.getAttribute("aria-label") ?? "";
		add(b, raw ? game.i18n.localize(raw) : "");
	}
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
	const anchor = header.querySelector(":scope > [data-action=\"toggleControls\"]");
	const make = (cls, ico, text, fn) => {
		let b = header.querySelector(`:scope > .${cls}`);
		if (!b) {
			b = document.createElement("button");
			b.type = "button";
			b.className = `header-control sd-title-btn ${cls}`;
			b.addEventListener("click", (e) => {
				e.preventDefault();
				e.stopPropagation();
				fn();
			});
			if (anchor) anchor.before(b);
			else header.append(b);
		}
		b.innerHTML = `<i class="${ico}" inert></i><span class="sd-btn-label">${text}</span>`;
		return b;
	};
	const arranging = !!app._sd.arrange;
	make("sd-edit-layout", arranging ? "fa-solid fa-check" : "fa-solid fa-pen-ruler", arranging ? "Done" : "Edit layout", () => onArrange(!app._sd.arrange)).classList.toggle("active", arranging);
	make("sd-look", "fa-solid fa-palette", "Look", () => game.modules.get(MOD$6).api?.openLook?.());
}
/** Remember the last tab each person used on each character (opens there next time). */
const tabTimers = {};
function rememberTab(actor, id) {
	clearTimeout(tabTimers[actor.id]);
	tabTimers[actor.id] = setTimeout(() => game.user.setFlag(MOD$6, `lastTab.${actor.id}`, id).catch(() => {}), 800);
}
/**
* "Level up ready" banner when the Character Builder says a level is waiting: enough XP (its default), or a level the
* GM granted. Opens the builder's Level Up. Nothing without the builder, for characters it hasn't built, or at the cap.
*/
function levelUpBanner(actor) {
	const cbMod = game.modules.get("character-builder");
	if (!cbMod?.active || !actor?.isOwner || !actor.getFlag("character-builder", "applied")) return null;
	const get = (k, d) => {
		try {
			return game.settings.get("character-builder", k);
		} catch {
			return d;
		}
	};
	const level = Number(actor.system.details?.level) || 0;
	if (level >= (Number(get("levelCap", 20)) || 20)) return null;
	const trigger = get("levelUpTrigger", "xp");
	const xp = actor.system.details?.xp ?? {};
	const ready = trigger === "gm" ? (Number(actor.getFlag("character-builder", "levelGrants")) || 0) > 0 : trigger === "xp" ? Number(xp.max) > 0 && Number(xp.value) >= Number(xp.max) : false;
	if (!ready) return null;
	const b = document.createElement("button");
	b.type = "button";
	b.className = "sd-levelup";
	b.innerHTML = `<i class="fa-solid fa-arrow-up-right-dots" inert></i> Level ${level + 1} ready: level up`;
	b.addEventListener("click", (e) => {
		e.preventDefault();
		e.stopPropagation();
		cbMod.api?.open?.(actor, "levelup");
	});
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
	const relabel = (key, text) => {
		const l = el.querySelector(`.sd-stat-${key} > .sd-stat-label`);
		if (l) l.textContent = text;
	};
	relabel("speed", el.querySelector(".sd-stat-speed .sd-wv")?.dataset.moving ?? "Walking");
	relabel("ac", "Armor");
	relabel("inspiration", "Heroic");
	relabel("conditions", "Conditions");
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
const DDB_SIZE = {
	width: 1180,
	height: 900
};
/** The first time someone opens a sheet in the D&D Beyond layout, make the window wide enough. After that their own size stands. */
function widenOnce(app) {
	if (game.user.getFlag("custom-sheets", "ddbSized") || (app.position.width ?? 0) >= 1040) return;
	app.setPosition({
		width: Math.min(DDB_SIZE.width, window.innerWidth - 40),
		height: Math.min(DDB_SIZE.height, window.innerHeight - 40),
		left: undefined,
		top: undefined
	});
	game.user.setFlag(MOD$6, "ddbSized", true).catch(() => {});
}
const layoutCache = {};
const saveTimers = {};
function savedDefault(type) {
	try {
		return game.settings.get("custom-sheets", "defaultLayouts")?.[type] ?? null;
	} catch {
		return null;
	}
}
function userLayout(type) {
	if (layoutCache[type]) return layoutCache[type];
	const mine = game.user.getFlag(MOD$6, `layouts.${type}`);
	return normalizeLayout(type, mine ?? savedDefault(type));
}
function storeLayout(type, layout) {
	layoutCache[type] = normalizeLayout(type, layout);
	clearTimeout(saveTimers[type]);
	saveTimers[type] = setTimeout(() => {
		game.user.setFlag(MOD$6, `layouts.${type}`, foundry.utils.deepClone(layoutCache[type])).catch((e) => console.error(`${MOD$6} | couldn't save your layout`, e));
	}, 600);
}
async function resetLayout(type) {
	clearTimeout(saveTimers[type]);
	delete layoutCache[type];
	await game.user.unsetFlag(MOD$6, `layouts.${type}`);
}
async function makeDefault(type, layout) {
	const all = foundry.utils.deepClone(game.settings.get("custom-sheets", "defaultLayouts") ?? {});
	all[type] = normalizeLayout(type, layout);
	await game.settings.set(MOD$6, "defaultLayouts", all);
	ui.notifications.info(`This ${type === "npc" ? "NPC" : "character"} layout is now the default for everyone who hasn't arranged their own.`);
}
/**
* Round 2 (layout version 6): the new default layout replaces each person's saved layout once. Their old one is kept
* and comes back with "Restore my old layout" in Edit layout. The GM's world default is set aside the same way.
*/
async function adoptRound2Layouts() {
	for (const type of SHEET_TYPES) {
		const mine = game.user.getFlag(MOD$6, `layouts.${type}`);
		if (type === "character" && mine && (Number(mine.version) || 1) < 6) {
			await game.user.setFlag(MOD$6, `layoutsOld.${type}`, mine);
			await game.user.unsetFlag(MOD$6, `layouts.${type}`);
			delete layoutCache[type];
			ui.notifications.info("Custom Sheets has a new character layout. Your old one is kept: Edit layout, then Restore my old layout.");
		}
	}
	if (!game.user.isGM) return;
	const world = foundry.utils.deepClone(game.settings.get("custom-sheets", "defaultLayouts") ?? {});
	if (world.character && (Number(world.character.version) || 1) < 6) {
		const old = foundry.utils.deepClone(game.settings.get("custom-sheets", "defaultLayoutsOld") ?? {});
		old.character = world.character;
		await game.settings.set(MOD$6, "defaultLayoutsOld", old);
		delete world.character;
		await game.settings.set(MOD$6, "defaultLayouts", world);
	}
}
async function restoreOldLayout(type) {
	const old = game.user.getFlag(MOD$6, `layoutsOld.${type}`);
	if (!old) return;
	clearTimeout(saveTimers[type]);
	delete layoutCache[type];
	await game.user.setFlag(MOD$6, `layouts.${type}`, {
		...old,
		version: 6
	});
	await game.user.unsetFlag(MOD$6, `layoutsOld.${type}`);
}
/** Re-render every open Classic sheet of a type (layout is per user, so all of this user's sheets follow). */
function rerender(type) {
	for (const app of foundry.applications.instances.values()) {
		if (app._sd && app.document?.type === type) app._sdApply();
	}
}
function writeStyle(doc) {
	let el = doc.getElementById(STYLE_ID);
	if (!el) {
		el = doc.createElement("style");
		el.id = STYLE_ID;
		doc.head.append(el);
	}
	el.textContent = `${buildCss(activeTheme())}\n${rootCss(activeTheme())}`;
}
function writeAllStyles() {
	writeStyle(document);
	Hooks.callAll(`${MOD$6}.theme`, themeVars(activeTheme()));
	for (const { window: win } of foundry.applications.detached?.windows?.values() ?? []) {
		try {
			writeStyle(win.document);
		} catch {}
	}
}
function applyThemeClasses(el, on, app) {
	app._sdOrigTheme ??= [...el.classList].find((c) => c === "theme-light" || c === "theme-dark") ?? "";
	el.classList.toggle("sd-classic", on);
	el.classList.remove("theme-light", "theme-dark");
	if (on) el.classList.add("themed", activeTheme().mode === "dark" ? "theme-dark" : "theme-light");
	else if (app._sdOrigTheme) el.classList.add(app._sdOrigTheme);
	el.classList.toggle("sd-big-score", on && personalSettings().bigNumber === "score");
}
/** Refresh theme + every open sheet (after a settings change or during a preview). */
function refreshAll() {
	writeAllStyles();
	for (const app of foundry.applications.instances.values()) {
		if (app._sd) app._sdApply();
		else if (isSkinnable(app)) skinSheet(app);
	}
}
function setPreview(p) {
	preview = p;
	refreshAll();
}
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
			const block = (event) => {
				if (!this.element.classList.contains("sd-cv-dragging")) return;
				if (event.target.closest?.(".sd-cv-list")) return;
				event.preventDefault();
				event.stopPropagation();
				if (event.type === "drop") this.element.classList.remove("sd-cv-dragging");
			};
			this.element.addEventListener("dragover", block, true);
			this.element.addEventListener("drop", block, true);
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
			try {
				this._sdApply();
			} catch (e) {
				console.error(`${MOD$6} | layout failed for ${this.document?.name}`, e);
			}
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
			if (this._sd.activeTab === undefined || this._sd.activeTab === null) this._sd.activeTab = game.user.getFlag("custom-sheets", `lastTab.${actor.id}`) ?? null;
			const layout = userLayout(type);
			const ddb = layout.frame === "ddb";
			applyLayout(el, type, this._sd, layout, {
				species: () => actor.system.details?.race?.name ?? "",
				renderBanner: () => type === "character" ? levelUpBanner(actor) : null,
				canMakeDefault: game.user.isGM,
				canArrange: false,
				blockVisible: (id) => id !== "spells" || actor.items.some((i) => i.type === "spell") || Object.keys(actor.spellcastingClasses ?? {}).length > 0 || type === "npc" && !!actor.system.attributes?.spellcasting,
				blockSettings: (id, label) => settingsButton(actor, id, label, () => this._sdApply()),
				onLibrary: () => LayoutLibrary.open({
					type,
					actor,
					current: () => userLayout(type),
					apply: async (layout) => {
						storeLayout(type, layout);
						rerender(type);
					}
				}),
				onRestoreOld: game.user.getFlag("custom-sheets", `layoutsOld.${type}`) ? async () => {
					await restoreOldLayout(type);
					rerender(type);
				} : null,
				renderBlock: (id) => {
					if (MODULE_BLOCK_IDS.includes(id)) return renderModuleBlock(actor, id);
					if (id === "notes") return renderNotes(actor, this.isEditable);
					if (id === "senses") return renderSenses(actor);
					if (id !== "actions") return null;
					const wrap = document.createElement("div");
					wrap.className = "sd-cv-wrap";
					wrap.append(renderTurnBar(actor, this.isEditable), renderCombatView({
						actor,
						descMode,
						ddb,
						view: this._sdCombat ??= {},
						hidden: hiddenActions(actor),
						editMode: !!(this.isEditable && this.isEditMode),
						setHidden: async (itemId, hide) => {
							await setHiddenAction(actor, itemId, hide);
							this._sdApply();
						},
						order: actionOrder(actor),
						setOrder: async (ids) => {
							await setActionOrder(actor, ids);
							this._sdApply();
						}
					}));
					return wrap;
				},
				renderWidget: (key) => renderHeaderWidget(actor, key, {
					editable: this.isEditable,
					frame: layout.frame
				}),
				onChange: (layout) => {
					storeLayout(type, layout);
					rerender(type);
				},
				onTab: (id) => {
					showTab(this._sd, id);
					this._sdSyncCreate();
					rememberTab(actor, id);
				},
				onArrange: (on2) => {
					this._sd.arrange = on2;
					this._sdApply();
				},
				onReset: async () => {
					await resetLayout(type);
					rerender(type);
				},
				onMakeDefault: (layout) => makeDefault(type, layout)
			});
			applyDescriptionMode(this._sd.root, descMode, this._sdDesc ??= {}, Object.values(this._sd.pieces.blocks));
			sortSkills(this._sd.pieces.blocks.skills);
			finishDdbFrame(this, ddb);
			if (ddb) widenOnce(this);
			this._sdInventory();
			if (type === "character") enhanceSpells(this.document, this._sd.pieces.blocks.spells, this.isEditable);
			if (type === "npc") this._sdStatblock();
			applyBlockOptions(this, !!this._sd.arrange);
			this._sdSyncCreate();
			this._sdPaperDollButton();
			titleButtons(this, (on2) => {
				this._sd.arrange = on2;
				this._sdApply();
			});
			labelButtons(this);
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
			const show = this._sdStatMode && !this.isEditMode;
			el.classList.toggle("sd-statmode", show);
			const header = el.querySelector(":scope > .window-header");
			let btn = header?.querySelector(":scope > .sd-sb-toggle");
			if (header && !btn) {
				btn = document.createElement("button");
				btn.type = "button";
				btn.className = "header-control icon sd-sb-toggle";
				btn.addEventListener("click", (event) => {
					event.preventDefault();
					event.stopPropagation();
					this._sdStatMode = !this._sdStatMode;
					this._sdApply();
				});
				const anchor = header.querySelector(":scope > [data-action=\"toggleControls\"]");
				if (anchor) anchor.before(btn);
				else header.append(btn);
			}
			if (btn) {
				btn.hidden = !!this.isEditMode;
				btn.className = `header-control icon sd-sb-toggle fa-solid ${show ? "fa-table-list" : "fa-scroll"}`;
				btn.dataset.tooltip = show ? "Full sheet" : "Statblock";
				btn.setAttribute("aria-label", btn.dataset.tooltip);
			}
			const content = el.querySelector(":scope > .window-content");
			let host = content.querySelector(":scope > .sd-statblock-host");
			if (!show) {
				host?.replaceChildren();
				return;
			}
			if (!host) {
				host = document.createElement("div");
				host.className = "sd-statblock-host";
				content.append(host);
			}
			const token = this._sdSbToken = (this._sdSbToken ?? 0) + 1;
			const keep = host.scrollTop;
			renderStatblock(this.document, {
				editable: this.isEditable,
				conditions: renderHeaderWidget(this.document, "conditions", { editable: this.isEditable }),
				openDetails: (doc) => openDetails(this, doc)
			}).then((sb) => {
				if (token !== this._sdSbToken) return;
				host.replaceChildren(sb);
				host.scrollTop = keep;
			}).catch((e) => console.error(`${MOD$6} | statblock for ${this.document.name}`, e));
		}
		/** Inline containers and the "Add items" button in the inventory block. */
		_sdInventory() {
			const inv = this._sd.pieces.blocks.inventory;
			if (!inv) return;
			const coinBtn = inv.querySelector(".currency [data-action=\"currency\"]");
			if (coinBtn && !coinBtn.querySelector(".sd-btn-label")) {
				const sp = document.createElement("span");
				sp.className = "sd-btn-label";
				sp.textContent = "Coins";
				coinBtn.append(sp);
			}
			enhanceInventory(this.document, inv, this._sdInv ??= {}, this.isEditable);
			inv.querySelector(":scope .sd-additems")?.remove();
			if (!this.document.isOwner) return;
			const bar = document.createElement("div");
			bar.className = "sd-additems";
			const b = document.createElement("button");
			b.type = "button";
			b.innerHTML = `<i class="fa-solid fa-cart-plus" inert></i> Add items`;
			b.dataset.tooltip = "Search every item in the books and send a purchase request to the GM";
			b.addEventListener("click", (e) => {
				e.preventDefault();
				e.stopPropagation();
				AddItemsWindow.open(this.document);
			});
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
			const anchor = header.querySelector(":scope > [data-action=\"toggleControls\"]");
			if (anchor) anchor.before(btn);
			else header.append(btn);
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
function isSkinnable(app) {
	return app?.document?.documentName === "Actor" && SKIN_TYPES.includes(app.document.type) && app.element?.classList?.contains("dnd5e2");
}
function skinSheet(app) {
	const on = classicOn() && worldSettings().skinOtherTypes;
	applyThemeClasses(app.element, on, app);
	app.element.classList.toggle("sd-skin", on);
}
Hooks.once("init", () => {
	registerTurnEconomy();
	registerShop();
	registerSpellGuard();
	registerLoot();
	game.settings.register(MOD$6, "world", {
		scope: "world",
		config: false,
		type: Object,
		default: {},
		onChange: () => refreshAll()
	});
	game.settings.register(MOD$6, "defaultLayouts", {
		scope: "world",
		config: false,
		type: Object,
		default: {}
	});
	game.settings.register(MOD$6, "defaultLayoutsOld", {
		scope: "world",
		config: false,
		type: Object,
		default: {}
	});
	game.settings.register(MOD$6, "personal", {
		scope: "user",
		config: false,
		type: Object,
		default: {},
		onChange: () => {
			refreshAll();
			writeAllStyles();
		}
	});
	game.settings.register(MOD$6, "migrated", {
		scope: "world",
		config: false,
		type: Boolean,
		default: false
	});
	game.settings.registerMenu(MOD$6, "configure", {
		name: "Custom Sheets",
		label: "Colours, fonts & options",
		hint: "Theme presets, colours, fonts, spacing and portrait for the Custom Sheets. Arrange each sheet's tabs and blocks with the Arrange button on the sheet itself.",
		icon: "fa-solid fa-palette",
		type: ClassicSheetsConfig,
		restricted: false
	});
	const sheets = globalThis.dnd5e?.applications?.actor;
	if (!sheets) return console.error(`${MOD$6} | dnd5e sheet classes not found; Custom Sheets not registered.`);
	const { DocumentSheetConfig } = foundry.applications.apps;
	const pairs = {
		character: sheets.CharacterActorSheet,
		npc: sheets.NPCActorSheet
	};
	for (const type of SHEET_TYPES) {
		const Sheet = makeClassicSheet(pairs[type], type);
		Object.defineProperty(Sheet, "name", { value: `CustomSheets${type === "npc" ? "NPC" : "Character"}Sheet` });
		DocumentSheetConfig.registerSheet(Actor, MOD$6, Sheet, {
			types: [type],
			makeDefault: true,
			label: `Custom Sheets (${type === "npc" ? "NPC" : "Character"})`
		});
	}
});
Hooks.once("ready", async () => {
	try {
		writeAllStyles();
	} catch (e) {
		console.error(`${MOD$6} | couldn't write the sheet theme`, e);
	}
	await migrateFromStormdagger().catch((e) => console.error(`${MOD$6} | migration from ${OLD_MOD}`, e));
	await adoptRound2Layouts().catch((e) => console.error(`${MOD$6} | new default layout`, e));
	await loadBuilderPrep();
	await loadModuleBlocks();
	try {
		writeAllStyles();
	} catch (e) {
		console.error(`${MOD$6} | couldn't write the sheet theme`, e);
	}
	game.modules.get(MOD$6).api = {
		configure: () => new ClassicSheetsConfig().render(true),
		refresh: refreshAll,
		resetLayout,
		/** This user's sheet theme as CSS variables (--sd-bg, --sd-card, --sd-accent…); hook "custom-sheets.theme" on change. */
		themeVars: () => themeVars(activeTheme()),
		themeOn: () => classicOn(),
		/** The shared tokens (--ui-*) for this player's look; also on :root. Hook "custom-sheets.theme" on change. */
		uiVars: () => uiVars(activeTheme()),
		/** The player's look editor (the "Your look" button in Game Settings). */
		openLook: () => new ClassicSheetsConfig({
			scope: "personal",
			panel: "theme"
		}).render(true),
		/** Every shared UI kit component (ui-kit.css) in two looks side by side. */
		kitPreview: () => new KitPreview().render(true)
	};
});
if (!globalThis.__cuiFrameHook) {
	globalThis.__cuiFrameHook = true;
	Hooks.on("renderApplicationV2", (app, element) => {
		const el = element instanceof HTMLElement ? element : app.element;
		if (!el?.classList?.contains("cui-app")) return;
		el.querySelector(":scope > .window-content")?.classList.add("cui", "cui-window");
	});
}
Hooks.on("openDetachedWindow", (id, win) => {
	try {
		writeStyle(win.document);
	} catch (e) {
		console.warn(`${MOD$6} | couldn't theme popped-out window`, e);
	}
});
Hooks.on("renderActorSheetV2", (app) => {
	if (!app._sd && isSkinnable(app)) skinSheet(app);
});
Hooks.on("getHeaderControlsActorSheetV2", (app, controls) => {
	if (app?.document?.documentName !== "Actor" || game.system.id !== "dnd5e") return;
	if (!app._sd && !SKIN_TYPES.includes(app.document.type)) return;
	controls.push({
		icon: "fa-solid fa-palette",
		label: "Sheet colours & fonts",
		action: "sdClassicSheets",
		onClick: () => new ClassicSheetsConfig().render(true)
	});
});
Hooks.on("renderSettings", (app, html) => {
	const root = html instanceof HTMLElement ? html : html[0];
	if (!root || root.querySelector(".cs-your-look")) return;
	const btn = document.createElement("button");
	btn.type = "button";
	btn.className = "cs-your-look";
	btn.innerHTML = `<i class="fa-solid fa-palette"></i> Your look`;
	btn.addEventListener("click", () => game.modules.get(MOD$6).api?.openLook?.());
	const anchor = root.querySelector("section.documentation, #settings-documentation, .settings-sidebar section") ?? root.querySelector("section");
	(anchor ?? root).prepend(btn);
});

export { activeTheme, descriptionMode, personalSettings, refreshAll, setPreview, userLayout, worldSettings };
/* Stylesheet safety net (added to each bundle by Bundle-Modules.mjs from shared-ui/style-check.js; edit it there).
   The bundle carries a copy of the module's CSS. Foundry loads stylesheets with @import, and one that doesn't arrive is
   skipped silently; its copy is then put in, in the same cascade layer. The copy goes again if the real one turns up. */
((ID, CSS) => {
  const importRule = (file) => {
    const path = `modules/${ID}/${file}`;
    for ( const sheet of document.styleSheets ) {
      let rules; try { rules = sheet.cssRules; } catch { continue; }
      for ( const rule of rules ) if ( rule instanceof CSSImportRule && rule.href.split(/[?#]/)[0].endsWith(path) ) return rule;
    }
    return null;
  };
  const arrived = (rule) => { try { return !!rule?.styleSheet?.cssRules.length; } catch { return false; } };
  const check = () => {
    for ( const [file, css] of Object.entries(CSS) ) {
      const id = `${ID}-copy-${file.split("/").pop().replace(/\W/g, "-")}`;
      const copy = document.getElementById(id);
      const rule = importRule(file);
      if ( arrived(rule) ) { copy?.remove(); continue; }
      if ( copy ) continue;
      const layer = rule ? rule.layerName : "modules";
      const el = document.createElement("style");
      el.id = id;
      el.textContent = layer ? `@layer ${layer} {\n${css}\n}` : css;
      document.head.append(el);
      console.warn(`${ID} | ${file} didn't arrive; using the copy in the bundle`);
    }
  };
  Hooks.once("setup", check);
  if ( document.readyState === "complete" ) check();
  else window.addEventListener("load", check, { once: true });
})("custom-sheets", {"styles/sheet.css":"/* =====================================================================\r\n   Custom Sheets\r\n   Layout + skin for the Custom Sheets character and NPC sheets.\r\n   Selectors start with `.sd-classic:not(#sd-x)` so they outrank dnd5e's\r\n   own sheet rules without !important. Colours, fonts and sizes come from\r\n   the --sd-* variables written by scripts/theme.js.\r\n   ===================================================================== */\r\n\r\n/* ---------- 0. Fallback theme ----------\r\n   The player's look is written into a <style id=\"sd-classic-theme\"> by scripts/sheets.js. Until that exists (early in\r\n   loading, or if something on a player's client stops it being written) every var(--sd-*) would be empty and the\r\n   sheet see-through. These are the default look (D&D Beyond dark, theme.js defaultTheme); :where() keeps their\r\n   specificity at zero so the real theme always wins. */\r\n:where(.sd-classic) {\r\n  --sd-bg: #10151b;\r\n  --sd-card: #1a2129;\r\n  --sd-header: #202833;\r\n  --sd-text: #e9edf1;\r\n  --sd-muted: #9aa5b1;\r\n  --sd-accent: #e2463e;\r\n  --sd-accent-text: #ffffff;\r\n  --sd-border: #2e3946;\r\n  --sd-input: #0c1015;\r\n  --sd-hp: #3aa35b;\r\n  --sd-hd: #a1463b;\r\n  --sd-texture: linear-gradient(transparent, transparent);\r\n  --sd-font-body: \"Roboto\", sans-serif;\r\n  --sd-font-title: \"Roboto Condensed\", serif;\r\n  --sd-scale: 1;\r\n  --sd-title-scale: 1;\r\n  --sd-space: 1;\r\n  --sd-portrait: 96px;\r\n  --sd-portrait-radius: 12px;\r\n}\r\n\r\n/* ---------- 1. Map the theme onto dnd5e's own variables ---------- */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) {\r\n  --sd-gap: calc(10px * var(--sd-space));\r\n  --sd-pad: calc(14px * var(--sd-space));\r\n  --sd-radius: 5px;\r\n  --sd-faint: color-mix(in oklab, var(--sd-text) 9%, transparent);\r\n  --sd-faintest: color-mix(in oklab, var(--sd-text) 4.5%, transparent);\r\n  --sd-accent-soft: color-mix(in oklab, var(--sd-accent) 16%, transparent);\r\n  --sd-line: color-mix(in oklab, var(--sd-border) 80%, transparent);\r\n\r\n  --color-text-primary: var(--sd-text);\r\n  --color-text-emphatic: var(--sd-text);\r\n  --color-text-title: var(--sd-text);\r\n  --color-text-secondary: var(--sd-muted);\r\n  --color-text-tertiary: var(--sd-muted);\r\n  --color-text-dark-primary: var(--sd-text);\r\n  --color-text-dark-5: var(--sd-muted);\r\n  --color-text-light-6: var(--sd-muted);\r\n  --color-text-hyperlink: var(--sd-accent);\r\n  --dnd5e-heading-3-color: var(--sd-text);\r\n  --dnd5e-attribute-color: var(--sd-text);\r\n  --dnd5e-ability-color: var(--sd-muted);\r\n  --dnd5e-ability-mod-color: var(--sd-text);\r\n  --fieldset-legend-color: var(--sd-accent);\r\n  --dnd5e-color-gold: var(--sd-accent);\r\n  --dnd5e-application-background: var(--sd-texture), var(--sd-bg);\r\n  --dnd5e-background-card: var(--sd-card);\r\n  --dnd5e-background-parchment: var(--sd-card);\r\n  --dnd5e-background-5: var(--sd-faintest);\r\n  --dnd5e-background-10: var(--sd-faint);\r\n  --dnd5e-background-alt-1: var(--sd-header);\r\n  --dnd5e-background-alt-2: var(--sd-card);\r\n  --dnd5e-gold-icon-background: var(--sd-header);\r\n  --dnd5e-block-background: var(--sd-card);\r\n  --dnd5e-block-border-color: var(--sd-border);\r\n  --dnd5e-character-background-content: none;\r\n  --dnd5e-character-background-image: none;\r\n  --dnd5e-character-header-image: none;\r\n  --dnd5e-character-body-image: none;\r\n  --item-summary-background: var(--sd-faintest);\r\n  --separated-list-item-background-color: var(--sd-card);\r\n  --separated-list-item-border-color: var(--sd-border);\r\n  --filigree-background-color: transparent;\r\n  --filigree-border-color: transparent;\r\n  --pill-background-color: var(--sd-card);\r\n  --pill-border: 1px solid var(--sd-border);\r\n  --pill-colored-border: 1px solid var(--sd-border);\r\n  --pill-transparent-color: var(--sd-text);\r\n  --meter-background: color-mix(in oklab, var(--sd-text) 16%, var(--sd-bg));\r\n  --npc-header-input-background: var(--sd-input);\r\n  --context-entry-hover-background: var(--sd-faint);\r\n  --dnd5e-border-gold: 1px solid var(--sd-border);\r\n  --dnd5e-border-dotted: 1px dotted var(--sd-border);\r\n  --dnd5e-border-dashed: 1px dashed var(--sd-border);\r\n  --dnd5e-border-dashed-faint: 1px dashed var(--sd-faint);\r\n  --dnd5e-border-dark: 1px solid var(--sd-border);\r\n  --dnd5e-border-heading-3: 1px solid var(--sd-border);\r\n  --dnd5e-border-separator-faint: 1px solid var(--sd-faint);\r\n  --dnd5e-border-separator-heavy: 1px solid var(--sd-border);\r\n  --dnd5e-inventory-border: 1px solid var(--sd-border);\r\n  --dnd5e-slot-border: 1px solid var(--sd-border);\r\n  --activity-row-border: 1px dotted var(--sd-faint);\r\n  --color-fieldset-border: var(--sd-border);\r\n  --item-control-color: var(--sd-muted);\r\n  --item-control-active-color: var(--sd-accent);\r\n  --item-control-header-color: var(--sd-text);\r\n  --filter-control-color: var(--sd-muted);\r\n  --filter-control-active-color: var(--sd-accent);\r\n  --control-button-text-color: var(--sd-accent);\r\n  --slide-toggle-track-color-checked: var(--sd-accent);\r\n  --dnd5e-color-hd-1: var(--sd-card);\r\n  --dnd5e-color-hd-2: var(--sd-card);\r\n  --dnd5e-color-hp-1: var(--sd-hp);\r\n  --dnd5e-color-hp-2: var(--sd-hp);\r\n  --dnd5e-color-hp-3: var(--sd-hp);\r\n  --dnd5e-color-scrollbar: var(--sd-accent);\r\n\r\n  font-family: var(--sd-font-body);\r\n  color: var(--sd-text);\r\n  background: var(--sd-texture), var(--sd-bg);\r\n  scrollbar-color: color-mix(in oklab, var(--sd-accent) 70%, transparent) transparent;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) * { scrollbar-color: inherit; }\r\n\r\n/* Window title bar */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) > .window-header {\r\n  background: var(--sd-header);\r\n  color: var(--sd-text);\r\n  border-bottom: 1px solid var(--sd-line);\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) > .window-header :is(.header-control, .header-elements) { color: var(--sd-muted); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) > .window-header .header-control:hover { color: var(--sd-accent); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) > .window-header .sd-paper-doll { font-size: 15px; }\r\n\r\n/* Inputs */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) :is(input:not([type=checkbox], [type=radio], [type=range], .uninput), select, textarea) {\r\n  background: var(--sd-input);\r\n  color: var(--sd-text);\r\n  border-color: var(--sd-border);\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) input.uninput:is(:hover, :focus) { background: var(--sd-faint); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) :focus-visible { outline: 2px solid var(--sd-accent); outline-offset: 1px; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .rollable:hover { color: var(--sd-accent); text-shadow: none; }\r\n\r\n/* ---------- 2. Frame: hide dnd5e's original arrangement, show ours ---------- */\r\n.dnd5e2.sheet.actor.sd-sheet.sd-classic:not(#sd-x) > .window-header { margin: 0; }\r\n/* dnd5e's NPC banner image is drawn as an overlay on the sheet; it covered the Classic header and tab bar and\r\n   swallowed every click there. The Classic header has its own band, so drop the banner. */\r\n.dnd5e2.sheet.actor.sd-sheet.sd-classic:not(#sd-x)::before { display: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x)::after { pointer-events: none; }\r\n.dnd5e2.sheet.actor.sd-sheet.sd-classic:not(#sd-x) > .window-content {\r\n  margin: 0;\r\n  padding: 0;\r\n  gap: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n  overflow: hidden;\r\n  background: none;\r\n  font-size: calc(13px * var(--sd-scale));\r\n}\r\n.dnd5e2.sheet.actor.sd-sheet.sd-classic:not(#sd-x) > .window-content::before { display: none; }\r\n.dnd5e2.sheet.actor.sd-sheet.sd-classic:not(#sd-x) > .window-content > .sd-source,\r\n.dnd5e2.sheet.actor.sd-sheet.sd-classic:not(#sd-x) > .window-content > nav.tabs { display: none; }\r\n.dnd5e2.sheet.actor.sd-sheet.sd-off:not(#sd-x) > .window-content > .sd-root { display: none; }\r\n\r\n.sd-classic:not(#sd-x) .sd-root {\r\n  display: flex;\r\n  flex-direction: column;\r\n  flex: 1;\r\n  min-height: 0;\r\n}\r\n\r\n/* Wrappers recreated around moved pieces: keep their class names for dnd5e's CSS, drop dnd5e's positioning. */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-root .sd-wrap {\r\n  position: static;\r\n  display: block;\r\n  inset: auto;\r\n  width: auto;\r\n  height: auto;\r\n  min-height: 0;\r\n  max-width: none;\r\n  margin: 0;\r\n  padding: 0;\r\n  background: none;\r\n  border: none;\r\n  box-shadow: none;\r\n  translate: none;\r\n  transform: none;\r\n  flex: none;\r\n  overflow: visible;\r\n  grid-template: none;\r\n  pointer-events: auto;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-root .sd-wrap::before,\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-root .sd-wrap::after { display: none; }\r\n\r\n/* ---------- 3. Header ---------- */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header {\r\n  position: relative;\r\n  display: grid;\r\n  grid-template-columns: var(--sd-portrait) minmax(0, 1fr) auto;\r\n  grid-template-areas:\r\n    \"portrait identity vitals\"\r\n    \"abilities abilities abilities\";\r\n  align-items: center;\r\n  gap: calc(12px * var(--sd-space)) var(--sd-pad);\r\n  height: auto;\r\n  min-height: 0;\r\n  margin: 0;\r\n  padding: var(--sd-pad) var(--sd-pad) calc(10px * var(--sd-space));\r\n  background: var(--sd-header);\r\n  border: none;\r\n  border-bottom: 1px solid var(--sd-line);\r\n  border-radius: 0;\r\n  flex: none;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header::before,\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header::after { display: none; }\r\n.sd-classic:not(#sd-x) .sd-slot.is-empty { display: none; }\r\n\r\n/* Portrait */\r\n.sd-classic:not(#sd-x) .sd-header .sd-portrait { grid-area: portrait; align-self: start; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-portrait .portrait {\r\n  position: relative;\r\n  width: var(--sd-portrait);\r\n  height: var(--sd-portrait);\r\n  margin: 0;\r\n  padding: 0;\r\n  inset: auto;\r\n  border: 2px solid var(--sd-border);\r\n  border-radius: var(--sd-portrait-radius);\r\n  /* A tinted frame, so white default icons (the mystery man) still show on light themes. */\r\n  background: radial-gradient(circle at 50% 35%, color-mix(in srgb, var(--sd-muted) 55%, var(--sd-header)), color-mix(in srgb, var(--sd-text) 70%, var(--sd-header)));\r\n  overflow: hidden;\r\n  box-shadow: 0 1px 3px rgb(0 0 0 / .18);\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-portrait .portrait::before,\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-portrait .portrait::after { display: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-portrait .portrait > :is(img, video) {\r\n  position: static;\r\n  width: 100%;\r\n  height: 100%;\r\n  object-fit: cover;\r\n  object-position: top center;\r\n  border: none;\r\n  border-radius: 0;\r\n  mask: none;\r\n  clip-path: none;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-portrait .portrait .slide-toggle {\r\n  position: absolute;\r\n  inset: auto 3px 3px auto;\r\n  z-index: 1;\r\n  padding: 0 5px;\r\n  border-radius: 8px;\r\n  background: rgb(0 0 0 / .55);\r\n  color: #fff;\r\n  font-size: 10px;\r\n}\r\n/* NPC initiative badge sits on the portrait corner */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-portrait .initiative-wrapper {\r\n  position: absolute;\r\n  inset: auto auto 3px 3px;\r\n  translate: none;\r\n  transform: none;\r\n  margin: 0;\r\n  z-index: 1;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-portrait .initiative-wrapper .initiative {\r\n  width: 30px;\r\n  height: 30px;\r\n  font-size: 13px;\r\n  background: var(--sd-accent);\r\n  color: var(--sd-accent-text);\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-portrait .initiative-wrapper .initiative-score { display: none; }\r\n\r\n/* Identity: name, subtitle, inspiration + rests */\r\n.sd-classic:not(#sd-x) .sd-identity { grid-area: identity; min-width: 0; display: flex; flex-direction: column; gap: 4px; }\r\n.sd-classic:not(#sd-x) .sd-meta-row { display: flex; align-items: baseline; gap: 12px; min-width: 0; }\r\n.sd-classic:not(#sd-x) .sd-meta-row .sd-subtitle { min-width: 0; }\r\n.sd-classic:not(#sd-x) .sd-actions { display: flex; align-items: center; gap: 6px; margin-top: 4px; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .document-name {\r\n  display: block;\r\n  width: 100%;\r\n  margin: 0;\r\n  padding: 0;\r\n  font-family: var(--sd-font-title);\r\n  font-size: calc(34px * var(--sd-title-scale));\r\n  font-weight: normal;\r\n  line-height: 1;\r\n  color: var(--sd-text);\r\n  text-shadow: none;\r\n  letter-spacing: 0;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  border: none;\r\n  background: none;\r\n  height: auto;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .document-name:is(input) { border-bottom: 1px dashed var(--sd-line); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header :is(.class, .labels) {\r\n  margin: 0;\r\n  padding: 0;\r\n  color: var(--sd-muted);\r\n  font-family: var(--sd-font-body);\r\n  font-size: calc(13px * var(--sd-scale));\r\n  font-weight: 600;\r\n  line-height: 1.3;\r\n  text-transform: none;\r\n  letter-spacing: 0;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .labels { display: flex; flex-wrap: wrap; gap: 0 6px; margin: 0; padding: 0; list-style: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .labels li + li::before { content: \"·\"; margin-right: 6px; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .proficiency {\r\n  display: flex; gap: 4px; align-items: baseline; margin: 0;\r\n  color: var(--sd-muted); font-family: var(--sd-font-body); font-size: calc(13px * var(--sd-scale)); font-weight: 600; white-space: nowrap;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .proficiency strong { color: var(--sd-text); font-weight: 700; }\r\n\r\n/* Inspiration and rest buttons: one family of round icon buttons */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header :is(.inspiration, .sheet-header-buttons > button) {\r\n  position: static;\r\n  inset: auto;\r\n  display: inline-grid;\r\n  place-items: center;\r\n  width: 28px;\r\n  height: 28px;\r\n  margin: 0;\r\n  padding: 0;\r\n  translate: none;\r\n  transform: none;\r\n  filter: none;\r\n  background: var(--sd-card);\r\n  border: 1px solid var(--sd-border);\r\n  border-radius: 50%;\r\n  color: var(--sd-muted);\r\n  font-size: 12px;\r\n  line-height: 1;\r\n  box-shadow: none;\r\n  cursor: pointer;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sheet-header-buttons > button::after,\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sheet-header-buttons > button::before { display: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header :is(.level-badge, .cr-badge, .ac-badge, .ability-score) { filter: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header :is(.inspiration, .sheet-header-buttons > button):hover { border-color: var(--sd-accent); color: var(--sd-accent); box-shadow: none; filter: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sheet-header-buttons { position: static; display: flex; gap: 6px; margin: 0; padding: 0; inset: auto; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .inspiration::before {\r\n  content: \"\\f005\";\r\n  font-family: \"Font Awesome 7 Pro\", \"Font Awesome 6 Pro\", \"Font Awesome 5 Pro\";\r\n  font-weight: 400;\r\n  font-size: 12px;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .inspiration::after { display: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .inspiration[aria-pressed=\"true\"] { background: var(--sd-accent); border-color: var(--sd-accent); color: var(--sd-accent-text); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .inspiration[aria-pressed=\"true\"]::before { font-weight: 900; }\r\n.sd-classic:not(#sd-x) .sd-actions .sd-slot { display: contents; }\r\n.sd-classic:not(#sd-x) .sd-actions .sd-proficiency { margin-left: 6px; }\r\n\r\n/* Stat cells: level/CR, AC, HP and the six abilities share one shape */\r\n.sd-classic:not(#sd-x) .sd-vitals { grid-area: vitals; display: flex; align-items: stretch; gap: 8px; }\r\n.sd-classic:not(#sd-x) :is(.sd-stat, .sd-header .ability-score) {\r\n  --sd-cell-h: calc(58px * var(--sd-space));\r\n}\r\n.sd-classic:not(#sd-x) .sd-stat {\r\n  position: relative;\r\n  display: flex;\r\n  flex-direction: column;\r\n  justify-content: space-between;\r\n  min-width: 64px;\r\n  height: var(--sd-cell-h);\r\n  padding: 7px 10px 6px;\r\n  background: var(--sd-card);\r\n  border: 1px solid var(--sd-line);\r\n  border-radius: 6px;\r\n}\r\n.sd-classic:not(#sd-x) .sd-stat.is-empty { display: none; }\r\n.sd-classic:not(#sd-x) :is(.sd-stat-level, .sd-stat-ac) { width: calc(86px * var(--sd-space)); }\r\n.sd-classic:not(#sd-x) .sd-stat-hp { width: calc(230px * var(--sd-space)); padding-bottom: calc(7px * var(--sd-space)); }\r\n.sd-classic:not(#sd-x) :is(.sd-stat-label, .sd-header .ability-score .label) {\r\n  display: block;\r\n  margin: 0;\r\n  color: var(--sd-muted);\r\n  font-family: var(--sd-font-body);\r\n  font-size: calc(11px * var(--sd-scale));\r\n  font-weight: 600;\r\n  line-height: 1;\r\n  letter-spacing: .01em;\r\n  text-transform: none;\r\n  white-space: nowrap;\r\n}\r\n/* The big number in every cell */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header :is(.level-badge, .cr-badge, .ac-badge, .ability-score .mod) {\r\n  position: static;\r\n  inset: auto;\r\n  display: block;\r\n  width: auto;\r\n  height: auto;\r\n  min-width: 0;\r\n  margin: 0;\r\n  padding: 0;\r\n  background: none;\r\n  border: none;\r\n  border-radius: 0;\r\n  clip-path: none;\r\n  box-shadow: none;\r\n  translate: none;\r\n  transform: none;\r\n  color: var(--sd-text);\r\n  font-family: var(--sd-font-title);\r\n  font-size: calc(30px * var(--sd-title-scale));\r\n  font-weight: normal;\r\n  line-height: .9;\r\n  text-align: left;\r\n  text-shadow: none;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header :is(.level-badge, .cr-badge, .ac-badge)::before,\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header :is(.level-badge, .cr-badge, .ac-badge)::after { display: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header :is(.cr-badge, .ac-badge) > :is(div, span, button, input) {\r\n  text-shadow: none;\r\n  position: static; display: inline; padding: 0; margin: 0; color: inherit; font: inherit; background: none; border: none; width: auto; height: auto;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .ac-badge input { width: 3ch; }\r\n\r\n/* Hit points: label and temp fields on top, the bar below */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-hp { width: 100%; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-hp :is(.meter-group, .vitals > .right) { position: static; margin: 0; padding: 0; width: 100%; display: block; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-hp .meter-group > .label { display: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-hp .meter.hit-points {\r\n  position: static;\r\n  display: block;\r\n  width: 100%;\r\n  height: calc(22px * var(--sd-space));\r\n  margin: 0;\r\n  padding: 0;\r\n  border: none;\r\n  border-radius: 4px;\r\n  background: none;\r\n  box-shadow: none;\r\n  overflow: visible;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-hp .meter.hit-points::before,\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-hp .meter.hit-points::after { display: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-hp .meter.hit-points > .progress {\r\n  position: relative;\r\n  height: 100%;\r\n  width: 100%;\r\n  border: none;\r\n  border-radius: 4px;\r\n  overflow: hidden;\r\n  background: color-mix(in oklab, #000 62%, var(--sd-header));\r\n  box-shadow: none;\r\n  cursor: pointer;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-hp .meter.hit-points > .progress::before {\r\n  content: \"\";\r\n  box-shadow: none;\r\n  position: absolute;\r\n  inset: 0 auto 0 0;\r\n  width: var(--bar-percentage);\r\n  background: var(--sd-hp);\r\n  border-radius: 0;\r\n  border: none;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-hp .meter.hit-points > .progress::after { display: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-hp .meter.hit-points > .progress > .label {\r\n  position: absolute;\r\n  inset: 0;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 3px;\r\n  padding: 0;\r\n  margin: 0;\r\n  color: #fff;\r\n  font-family: var(--sd-font-body);\r\n  font-size: calc(13px * var(--sd-scale));\r\n  font-weight: 700;\r\n  text-shadow: 0 1px 2px rgb(0 0 0 / .6);\r\n  line-height: 1;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-hp .meter.hit-points > .progress > .label :is(.value, .separator, .max) { color: inherit; font: inherit; opacity: 1; text-shadow: inherit; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-hp .meter.hit-points > .progress > .label .separator { opacity: .7; font-weight: 400; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-hp .meter.hit-points > .progress > .label .max { opacity: .85; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-hp .meter.hit-points > .progress > input {\r\n  position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; padding: 0 6px; border: none; border-radius: 4px;\r\n  text-align: center; font-weight: 700; background: var(--sd-input); color: var(--sd-text);\r\n}\r\n/* Temp HP (and NPC temp max) sit in the top-right corner of the cell */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-hp :is(.meter.hit-points > .tmp, .meter.split) {\r\n  position: absolute;\r\n  top: 4px;\r\n  right: 8px;\r\n  display: flex;\r\n  gap: 4px;\r\n  width: auto;\r\n  height: auto;\r\n  margin: 0;\r\n  padding: 0;\r\n  border: none;\r\n  background: none;\r\n  box-shadow: none;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-hp .meter.split > div { display: block; position: static; width: auto; height: auto; border: none; background: none; padding: 0; margin: 0; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-hp .meter.split::before, .dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-hp .meter.split::after { display: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-hp :is(.tmp, .meter.split) input {\r\n  width: 46px;\r\n  height: 16px;\r\n  margin: 0;\r\n  padding: 0 5px;\r\n  border: 1px solid var(--sd-line);\r\n  border-radius: 4px;\r\n  background: var(--sd-input);\r\n  color: var(--sd-text);\r\n  font-family: var(--sd-font-body);\r\n  font-size: 11px;\r\n  font-weight: 600;\r\n  text-align: center;\r\n  box-shadow: none;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-hp :is(.tmp, .meter.split) input::placeholder { color: var(--sd-muted); opacity: .8; font-weight: 600; text-transform: none; }\r\n\r\n/* Ability scores: six cells across the full width */\r\n.sd-classic:not(#sd-x) .sd-header .sd-abilities { min-width: 0; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .ability-scores {\r\n  position: static;\r\n  inset: auto;\r\n  margin: 0;\r\n  padding: 0;\r\n  width: auto;\r\n  pointer-events: auto;\r\n  background: none;\r\n  border: none;\r\n  border-radius: 0;\r\n  box-shadow: none;\r\n  display: block;\r\n  container-type: normal;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .ability-scores::before, .dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .ability-scores::after { display: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .ability-scores .rows { display: block; padding: 0; margin: 0; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .ability-scores .rows > .top:not(:has(*)) { display: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header :is(.ability-scores .rows > div, .ability-scores.card) {\r\n  display: grid;\r\n  grid-template-columns: repeat(6, minmax(0, 1fr));\r\n  gap: 8px;\r\n  margin: 0;\r\n  padding: 0;\r\n  background: none;\r\n  border: none;\r\n  box-shadow: none;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .ability-score {\r\n  position: relative;\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1fr) auto;\r\n  grid-template-rows: auto 1fr;\r\n  grid-template-areas: \"label save\" \"mod score\";\r\n  align-items: end;\r\n  column-gap: 6px;\r\n  width: auto;\r\n  height: var(--sd-cell-h);\r\n  margin: 0;\r\n  padding: 7px 8px 6px 10px;\r\n  background: var(--sd-card);\r\n  border: 1px solid var(--sd-line);\r\n  border-radius: 6px;\r\n  box-shadow: none;\r\n  translate: none;\r\n  transform: none;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .ability-score::before, .dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .ability-score::after, .dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .ability-score > img { display: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .ability-score .label { grid-area: label; position: static; align-self: start; text-transform: uppercase; letter-spacing: .04em; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .ability-score .label:hover { color: var(--sd-accent); }\r\n/* The score itself: a framed number beside the modifier */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .ability-score .score {\r\n  grid-area: score;\r\n  align-self: end;\r\n  position: static;\r\n  display: grid;\r\n  place-items: center;\r\n  width: auto;\r\n  min-width: calc(34px * var(--sd-space));\r\n  height: calc(28px * var(--sd-space));\r\n  margin: 0;\r\n  padding: 0 4px;\r\n  border: 1.5px solid color-mix(in oklab, var(--sd-accent) 55%, var(--sd-border));\r\n  border-radius: 5px;\r\n  background: var(--sd-bg);\r\n  color: var(--sd-text);\r\n  font-family: var(--sd-font-title);\r\n  font-size: calc(21px * var(--sd-title-scale));\r\n  font-weight: normal;\r\n  line-height: 1;\r\n  translate: none;\r\n  transform: none;\r\n  box-shadow: none;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .ability-score .score input {\r\n  width: 2.4ch; height: 100%; padding: 0; margin: 0; border: none; background: none;\r\n  text-align: center; font: inherit; color: var(--sd-text);\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .ability-score .mod { grid-area: mod; align-self: end; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .ability-score .mod .sign { font: inherit; color: inherit; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .ability-score .mod .config-button { color: var(--sd-muted); font-size: 12px; }\r\n/* NPC: saving throw chip bottom-right of each ability */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .ability-score .save-tab {\r\n  grid-area: save;\r\n  align-self: start;\r\n  justify-self: end;\r\n  position: static;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 3px;\r\n  width: auto;\r\n  height: 18px;\r\n  margin: 0;\r\n  padding: 0 6px;\r\n  border-radius: 4px;\r\n  border: 1px solid var(--sd-line);\r\n  background: var(--sd-bg);\r\n  color: var(--sd-text);\r\n  font-family: var(--sd-font-body);\r\n  font-size: calc(11px * var(--sd-scale));\r\n  font-weight: 700;\r\n  translate: none;\r\n  transform: none;\r\n  box-shadow: none;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .ability-score .save-tab::before, .dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .ability-score .save-tab::after { display: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .ability-score .save-tab proficiency-cycle { display: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .ability-score .save-tab i { order: -1; color: var(--sd-muted); font-size: 9px; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .ability-score .save-tab:hover { border-color: var(--sd-accent); }\r\n\r\n/* ---------- 4. Tab bar ---------- */\r\n.sd-classic:not(#sd-x) .sd-tabs {\r\n  display: flex;\r\n  align-items: flex-end;\r\n  gap: var(--sd-gap);\r\n  padding: 0 var(--sd-pad);\r\n  border-bottom: 1px solid var(--sd-line);\r\n  background: color-mix(in oklab, var(--sd-header) 45%, transparent);\r\n  flex: none;\r\n}\r\n.sd-classic:not(#sd-x) .sd-tab-list { display: flex; flex-wrap: wrap; gap: 0; flex: 1; min-width: 0; }\r\n.sd-classic:not(#sd-x) .sd-tab {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  width: auto;\r\n  height: auto;\r\n  margin: 0 0 -1px;\r\n  padding: calc(8px * var(--sd-space)) calc(8px * var(--sd-space)) calc(7px * var(--sd-space));\r\n  border: none;\r\n  border-bottom: 3px solid transparent;\r\n  border-radius: 0;\r\n  background: none;\r\n  color: var(--sd-muted);\r\n  font-family: var(--sd-font-body);\r\n  font-size: calc(13.5px * var(--sd-scale));\r\n  font-weight: 600;\r\n  line-height: 1.1;\r\n  box-shadow: none;\r\n  cursor: pointer;\r\n}\r\n.sd-classic:not(#sd-x) .sd-tab i { font-size: .9em; opacity: .8; }\r\n.sd-classic:not(#sd-x) .sd-tab:hover { color: var(--sd-text); background: none; }\r\n.sd-classic:not(#sd-x) .sd-tab.active { color: var(--sd-text); border-bottom-color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-tab.active i { color: var(--sd-accent); opacity: 1; }\r\n.sd-classic:not(#sd-x) .sd-tab.drag-over { background: var(--sd-accent-soft); }\r\n.sd-classic:not(#sd-x) .sd-nav-tools { display: flex; gap: 6px; padding-bottom: 5px; }\r\n.sd-classic:not(#sd-x) .sd-btn {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  width: auto;\r\n  height: 26px;\r\n  padding: 0 10px;\r\n  border: 1px solid var(--sd-border);\r\n  border-radius: 999px;\r\n  background: var(--sd-card);\r\n  color: var(--sd-muted);\r\n  font-size: 12px;\r\n  font-weight: 600;\r\n  line-height: 1;\r\n  box-shadow: none;\r\n  cursor: pointer;\r\n}\r\n.sd-classic:not(#sd-x) .sd-btn:hover { color: var(--sd-text); border-color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-btn.active { background: var(--sd-accent); border-color: var(--sd-accent); color: var(--sd-accent-text); }\r\n\r\n/* ---------- 5. Pages, columns, blocks ---------- */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-body {\r\n  flex: 1;\r\n  min-height: 0;\r\n  position: relative;\r\n  margin: 0;\r\n  padding: 0;\r\n  border: none;\r\n  border-radius: 0;\r\n  background: none;\r\n  display: block;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-body > .main-content {\r\n  position: static;\r\n  inset: auto;\r\n  height: 100%;\r\n  display: block;\r\n  margin: 0;\r\n  padding: 0;\r\n  background: none;\r\n  border: none;\r\n  overflow: hidden;\r\n}\r\n.sd-classic:not(#sd-x) .sd-page {\r\n  display: grid;\r\n  grid-template-columns: var(--sd-cols, 1fr);\r\n  align-items: start;\r\n  gap: calc(var(--sd-pad) * 1.4);\r\n  height: 100%;\r\n  overflow-y: auto;\r\n  padding: var(--sd-pad) var(--sd-pad) calc(var(--sd-pad) * 2);\r\n}\r\n.sd-classic:not(#sd-x) .sd-page[hidden] { display: none; }\r\n.sd-classic:not(#sd-x) .sd-column { display: flex; flex-direction: column; gap: calc(var(--sd-pad) * 1.2); min-width: 0; }\r\n.sd-classic:not(#sd-x) .sd-block { min-width: 0; position: relative; }\r\n\r\n/* Block titles (only for blocks dnd5e doesn't title itself) and dnd5e's own section headings share one style */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) :is(.sd-block-title, .sd-block filigree-box > h3, .sd-block .pills-group > h3, .sd-block .favorites > h3, .sd-block legend) {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 7px;\r\n  margin: 0 0 6px;\r\n  padding: 0 0 4px;\r\n  border: none;\r\n  border-bottom: 2px solid var(--sd-accent);\r\n  color: var(--sd-text);\r\n  font-family: var(--sd-font-title);\r\n  font-size: calc(18px * var(--sd-title-scale));\r\n  font-weight: normal;\r\n  line-height: 1.1;\r\n  text-transform: none;\r\n  letter-spacing: 0;\r\n  justify-content: flex-start;\r\n  text-align: left;\r\n  background: none;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) :is(.sd-block-title, .sd-block filigree-box > h3, .sd-block .pills-group > h3, .sd-block .favorites > h3) :is(i, dnd5e-icon) { color: var(--sd-accent); font-size: .8em; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block :is(filigree-box > h3, .pills-group > h3, .favorites > h3) span { font: inherit; text-transform: none; letter-spacing: 0; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .pills-group > h3 .counter { margin-left: auto; font-family: var(--sd-font-body); font-size: 12px; color: var(--sd-muted); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block filigree-box { background: none; border: none; box-shadow: none; padding: 0; margin: 0; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block filigree-box::part(border),\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block filigree-box::part(corner) { display: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .pills-group + .pills-group { margin-top: 12px; }\r\n.sd-classic:not(#sd-x) .sd-empty { color: var(--sd-muted); font-style: italic; margin: 4px 0; }\r\n\r\n/* Favorites: the main play list */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .favorites { position: static; padding: 0; margin: 0; background: none; overflow: visible; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .favorites > ul { gap: 0; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .favorites > ul > li.item {\r\n  padding: calc(5px * var(--sd-space)) 6px;\r\n  border-bottom: 1px solid var(--sd-faint);\r\n  border-radius: 0;\r\n  background: none;\r\n  gap: 10px;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .favorites > ul > li.item:hover { background: var(--sd-faintest); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .favorites > ul > li.item figure { width: 34px; height: 34px; border-radius: var(--sd-radius); flex: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .favorites .name-stacked .title { font-family: var(--sd-font-body); font-weight: 700; font-size: calc(14px * var(--sd-scale)); color: var(--sd-text); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .favorites .name-stacked .subtitle { color: var(--sd-muted); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .favorites .info .primary { font-family: var(--sd-font-title); font-size: calc(19px * var(--sd-title-scale)); color: var(--sd-text); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .favorites .info .secondary { color: var(--sd-muted); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .favorites > ul > li.drop { border: 1px dashed var(--sd-border); border-radius: var(--sd-radius); color: var(--sd-muted); margin-top: 8px; }\r\n\r\n/* Combat chips */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .lozenges {\r\n  position: static;\r\n  display: grid;\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 8px;\r\n  margin: 0;\r\n  padding: 0;\r\n  height: auto;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .lozenge {\r\n  position: static;\r\n  inset: auto;\r\n  translate: none;\r\n  transform: none;\r\n  width: auto;\r\n  height: auto;\r\n  margin: 0;\r\n  padding: 6px 4px 5px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  gap: 2px;\r\n  background: var(--sd-card);\r\n  border: 1px solid var(--sd-line);\r\n  border-radius: var(--sd-radius);\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .lozenge::before,\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .lozenge::after { display: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .lozenge .value { position: static; font-family: var(--sd-font-title); font-size: calc(22px * var(--sd-title-scale)); color: var(--sd-text); line-height: 1; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .lozenge .label { position: static; font-family: var(--sd-font-body); font-size: calc(11px * var(--sd-scale)); color: var(--sd-muted); text-transform: none; letter-spacing: 0; }\r\n\r\n/* Hit dice, death saves, exhaustion */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .meter-group { position: static; margin: 0; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .meter-group > .label {\r\n  display: flex; align-items: center; gap: 6px; margin: 0 0 6px; padding: 0 0 4px;\r\n  border-bottom: 2px solid var(--sd-accent);\r\n  font-family: var(--sd-font-title); font-size: calc(18px * var(--sd-title-scale)); color: var(--sd-text); text-transform: none; letter-spacing: 0;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block-hitDice .meter-group > .label { display: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .meter {\r\n  height: calc(26px * var(--sd-space));\r\n  border: 1px solid var(--sd-border);\r\n  border-radius: var(--sd-radius);\r\n  background: var(--meter-background);\r\n  box-shadow: none;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .meter.hit-dice::before,\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .meter.hit-dice.progress::before { background: var(--sd-hd); border-radius: calc(var(--sd-radius) - 1px); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .meter .label { color: #fff; text-shadow: 0 0 3px rgb(0 0 0 / .8); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .death-saves {\r\n  position: static;\r\n  inset: auto;\r\n  translate: none;\r\n  transform: none;\r\n  width: auto;\r\n  height: auto;\r\n  display: grid;\r\n  grid-template-columns: 1fr auto 1fr;\r\n  align-items: center;\r\n  gap: 12px;\r\n  margin: 0;\r\n  padding: 0;\r\n  background: none;\r\n  border: none;\r\n  box-shadow: none;\r\n  opacity: 1;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .death-saves::before,\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .death-saves::after { display: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .death-saves .pips {\r\n  position: static; display: flex; align-items: center; gap: 5px; margin: 0; translate: none; transform: none;\r\n  font-size: calc(11px * var(--sd-scale)); color: var(--sd-muted);\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .death-saves .pips:first-child { justify-content: flex-end; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .death-saves .pips:first-child::before { content: \"Successes\"; margin-right: 3px; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .death-saves .pips:last-child::after { content: \"Failures\"; margin-left: 3px; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block :is(.death-saves, .sd-piece) .pip {\r\n  position: static; width: 15px; height: 15px; min-width: 0; margin: 0; padding: 0; translate: none; transform: none;\r\n  border: 1.5px solid color-mix(in oklab, var(--sd-text) 45%, transparent); border-radius: 50%; background: none; box-shadow: none;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block :is(.death-saves, .sd-piece) .pip::before,\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block :is(.death-saves, .sd-piece) .pip::after { display: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block :is(.death-saves, .sd-piece) .pip:hover { border-color: var(--sd-accent); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .death-saves .pip[aria-pressed=\"true\"] { background: var(--sd-hp); border-color: var(--sd-hp); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .death-saves .pip.failure[aria-pressed=\"true\"] { background: #b03a2e; border-color: #b03a2e; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .death-saves .death-save {\r\n  position: static; display: grid; place-items: center; width: 34px; height: 34px; margin: 0; padding: 0; translate: none; transform: none;\r\n  border: 1px solid var(--sd-border); border-radius: 50%; background: var(--sd-card); color: var(--sd-muted); box-shadow: none;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .death-saves .death-save:hover { color: var(--sd-accent); border-color: var(--sd-accent); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .death-saves .death-save dnd5e-icon { width: 20px; height: 20px; --icon-fill: currentColor; }\r\n\r\n/* Exhaustion: six numbered steps */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block-exhaustion .sd-piece > .sd-wrap .sd-wrap .sd-wrap .top,\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block-exhaustion .top { display: flex; gap: 5px; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block-exhaustion .pips { position: static; display: contents; translate: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block.sd-block-exhaustion .sd-piece .pip {\r\n  display: grid; place-items: center; width: auto; height: 26px; flex: 1; border-radius: var(--sd-radius);\r\n  border-width: 1px; border-color: var(--sd-border); background: var(--sd-card);\r\n  color: var(--sd-muted); font-size: 12px; font-weight: 700;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block.sd-block-exhaustion .sd-piece .pip::after { content: attr(data-n); display: block; position: static; inset: auto; width: auto; height: auto; background: none; box-shadow: none; transform: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block.sd-block-exhaustion .sd-piece .pip:hover { border-color: var(--sd-accent); color: var(--sd-text); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block.sd-block-exhaustion .sd-piece .pip[aria-pressed=\"true\"] { background: var(--sd-accent); border-color: var(--sd-accent); color: var(--sd-accent-text); }\r\n\r\n/* Skills / saves / tools lists */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block :is(.skills, .tools) > ul { margin: 0; padding: 0; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block :is(.skills, .tools, .saves) li { border-bottom: 1px solid var(--sd-faint); min-height: calc(26px * var(--sd-space)); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block :is(.skills, .tools) li:hover { background: var(--sd-faintest); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block :is(.skills, .tools, .saves) .bonus { color: var(--sd-text); font-weight: 700; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block :is(.skills, .tools) .ability { color: var(--sd-muted); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .saves > ul {\r\n  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 18px; margin: 0; padding: 0; list-style: none;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .saves li {\r\n  display: grid; grid-template-columns: 16px minmax(0, 1fr) auto; align-items: center; gap: 6px;\r\n  margin: 0; padding: 0 2px; border: none; border-bottom: 1px solid var(--sd-faint); border-radius: 0; background: none; box-shadow: none;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .saves li::before,\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .saves li::after { display: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .saves li .abbr { display: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .saves li .full { display: block; text-align: left; color: var(--sd-text); font-size: calc(13px * var(--sd-scale)); text-transform: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .saves li .bonus { font-size: calc(14px * var(--sd-scale)); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .saves li.full .full { font-weight: 700; }\r\n\r\n/* Origin cards & pills */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .pills-lg { display: flex; flex-direction: column; gap: 6px; margin: 0; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block :is(.pill, .pill-lg) { background: var(--sd-card); border: 1px solid var(--sd-line); color: var(--sd-text); box-shadow: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .pill-lg.texture { background-image: none; }\r\n\r\n/* XP */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .xp-label { display: block; position: static; color: var(--sd-text); font-family: var(--sd-font-body); text-transform: none; letter-spacing: 0; font-size: calc(14px * var(--sd-scale)); margin-bottom: 4px; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .xp-label .max { color: var(--sd-muted); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .xp-bar {\r\n  position: static; height: 8px; border: 1px solid var(--sd-line); border-radius: 4px;\r\n  background: linear-gradient(to right, var(--sd-accent) var(--bar-percentage), transparent var(--bar-percentage));\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .xp-bar::before,\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .xp-bar::after { display: none; }\r\n\r\n/* Item lists (inventory, features, spells, effects) */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .tab-body { position: static; overflow: visible; height: auto; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .tab-body > .tab { display: flex; flex-direction: column; gap: var(--sd-gap); height: auto; overflow: visible; padding: 0; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .items-section {\r\n  background: none;\r\n  border: none;\r\n  border-radius: 0;\r\n  box-shadow: none;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .items-header {\r\n  background: none;\r\n  border: none;\r\n  border-bottom: 2px solid var(--sd-accent);\r\n  border-radius: 0;\r\n  color: var(--sd-text);\r\n  text-shadow: none;\r\n  padding-left: 2px;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .items-header h3 { font-family: var(--sd-font-title); font-size: calc(18px * var(--sd-title-scale)); color: var(--sd-text); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .items-header .item-header { color: var(--sd-muted); font-size: 11px; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .item-list > .item { border-bottom: 1px solid var(--sd-faint); background: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .item-list > .item:hover { background: var(--sd-faintest); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .item-name .title { font-weight: 600; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block item-list-controls search {\r\n  background: var(--sd-input);\r\n  border: 1px solid var(--sd-line);\r\n  border-radius: var(--sd-radius);\r\n  box-shadow: none;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .encumbrance.card { background: var(--sd-card); border: 1px solid var(--sd-line); box-shadow: none; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-block .currency { gap: 6px; }\r\n\r\n/* The \"+\" create button only where it makes sense */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) > .window-content > .create-child {\r\n  background: var(--sd-accent);\r\n  color: var(--sd-accent-text);\r\n  border: none;\r\n  box-shadow: 0 2px 6px rgb(0 0 0 / .3);\r\n}\r\n.dnd5e2.sheet.actor.sd-classic.sd-no-create:not(#sd-x) > .window-content > .create-child { display: none; }\r\n\r\n/* ---------- 6. Arrange mode ---------- */\r\n.sd-classic.sd-arranging:not(#sd-x) .sd-page { background: repeating-linear-gradient(135deg, transparent 0 14px, var(--sd-faintest) 14px 15px); }\r\n.sd-classic.sd-arranging:not(#sd-x) .sd-column {\r\n  padding: 8px;\r\n  border: 1px dashed var(--sd-border);\r\n  border-radius: 8px;\r\n  background: color-mix(in oklab, var(--sd-bg) 85%, transparent);\r\n  min-height: 140px;\r\n}\r\n.sd-classic.sd-arranging:not(#sd-x) .sd-column.drag-over { border-color: var(--sd-accent); background: var(--sd-accent-soft); }\r\n.sd-classic:not(#sd-x) .sd-column-chrome { display: flex; align-items: center; gap: 4px; justify-content: center; color: var(--sd-muted); font-size: 12px; }\r\n.sd-classic:not(#sd-x) .sd-col-width { min-width: 56px; text-align: center; }\r\n.sd-classic.sd-arranging:not(#sd-x) .sd-block {\r\n  border: 1px solid var(--sd-border);\r\n  border-radius: 6px;\r\n  background: var(--sd-bg);\r\n  overflow: hidden;\r\n}\r\n.sd-classic.sd-arranging:not(#sd-x) .sd-block > .sd-block-body > :is(.sd-piece, .sd-cv) {\r\n  max-height: 150px;\r\n  overflow: hidden;\r\n  padding: 6px 8px;\r\n  pointer-events: none;\r\n  opacity: .55;\r\n  mask-image: linear-gradient(to bottom, #000 60%, transparent);\r\n}\r\n.sd-classic.sd-arranging:not(#sd-x) .sd-block.dragging { opacity: .35; }\r\n.sd-classic:not(#sd-x) .sd-block-chrome {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 7px;\r\n  padding: 6px 8px;\r\n  background: var(--sd-header);\r\n  border-bottom: 1px solid var(--sd-line);\r\n  cursor: grab;\r\n  font-weight: 700;\r\n}\r\n.sd-classic:not(#sd-x) .sd-block-chrome .sd-grip { color: var(--sd-muted); }\r\n.sd-classic:not(#sd-x) .sd-block-chrome > i:nth-child(2) { color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-block-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\r\n.sd-classic:not(#sd-x) .sd-icon-btn {\r\n  width: 24px; height: 24px; padding: 0; margin: 0; flex: none;\r\n  display: inline-grid; place-items: center;\r\n  border: 1px solid transparent; border-radius: 4px; background: none; color: var(--sd-muted); box-shadow: none; cursor: pointer;\r\n}\r\n.sd-classic:not(#sd-x) .sd-icon-btn:hover:not(:disabled) { border-color: var(--sd-border); color: var(--sd-text); }\r\n.sd-classic:not(#sd-x) .sd-icon-btn:disabled { opacity: .3; cursor: default; }\r\n.sd-classic:not(#sd-x) .sd-drop-marker { height: 4px; border-radius: 2px; background: var(--sd-accent); margin: -2px 0; }\r\n.sd-classic:not(#sd-x) .sd-drop-end {\r\n  border: 1px dashed var(--sd-border); border-radius: 6px; padding: 10px; text-align: center; color: var(--sd-muted); font-size: 12px;\r\n}\r\n.sd-classic:not(#sd-x) .sd-add-column {\r\n  align-self: stretch; width: 28px; height: auto; padding: 0; margin: 0;\r\n  border: 1px dashed var(--sd-border); border-radius: 8px; background: none; color: var(--sd-muted); cursor: pointer;\r\n}\r\n.sd-classic:not(#sd-x) .sd-add-column:hover { color: var(--sd-accent); border-color: var(--sd-accent); }\r\n\r\n/* Tabs while arranging */\r\n.sd-classic.sd-arranging:not(#sd-x) .sd-tab { padding: 5px 6px; gap: 3px; cursor: default; }\r\n.sd-classic:not(#sd-x) .sd-tab-icon { width: 26px; height: 26px; padding: 0; border: none; background: none; color: var(--sd-accent); box-shadow: none; cursor: pointer; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) input.sd-tab-name {\r\n  width: auto; height: 26px; padding: 0 4px; border: 1px solid var(--sd-line); border-radius: 4px;\r\n  background: var(--sd-input); color: var(--sd-text); font: inherit;\r\n}\r\n.sd-classic:not(#sd-x) .sd-tab-tools { display: none; }\r\n.sd-classic:not(#sd-x) .sd-tab.active .sd-tab-tools { display: inline-flex; }\r\n.dnd5e2.sheet.actor.sd-classic.sd-arranging:not(#sd-x) .sd-tab:not(.active) input.sd-tab-name { background: none; border-color: transparent; color: var(--sd-muted); cursor: pointer; }\r\n.sd-classic:not(#sd-x) .sd-tab-tools button { width: 20px; height: 24px; padding: 0; border: none; background: none; color: var(--sd-muted); box-shadow: none; font-size: 10px; cursor: pointer; }\r\n.sd-classic:not(#sd-x) .sd-tab-tools button:hover:not(:disabled) { color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-tab-tools button:disabled { opacity: .25; }\r\n\r\n/* Tray of blocks that aren't on the sheet */\r\n.sd-classic:not(#sd-x) .sd-tray {\r\n  flex: none;\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1fr) auto;\r\n  gap: 6px 12px;\r\n  max-height: 34%;\r\n  overflow-y: auto;\r\n  padding: 10px var(--sd-pad) 12px;\r\n  border-top: 1px solid var(--sd-line);\r\n  background: var(--sd-header);\r\n}\r\n.sd-classic:not(#sd-x) .sd-tray[hidden] { display: none; }\r\n.sd-classic:not(#sd-x) .sd-tray.drag-over { background: var(--sd-accent-soft); }\r\n.sd-classic:not(#sd-x) .sd-tray-lists { display: flex; flex-direction: column; gap: 6px; min-width: 0; }\r\n.sd-classic:not(#sd-x) .sd-tray-head { display: flex; align-items: baseline; gap: 8px; color: var(--sd-text); }\r\n.sd-classic:not(#sd-x) .sd-tray-title { font-weight: 700; }\r\n.sd-classic:not(#sd-x) .sd-tray-hint { color: var(--sd-muted); font-size: 12px; }\r\n.sd-classic:not(#sd-x) .sd-tray-head-header { margin-top: 4px; }\r\n.sd-classic:not(#sd-x) .sd-tray-chips { display: flex; flex-wrap: wrap; gap: 5px; }\r\n.sd-classic:not(#sd-x) .sd-chip {\r\n  display: inline-flex; align-items: center; gap: 5px; padding: 3px 9px;\r\n  border: 1px solid var(--sd-border); border-radius: 999px; background: var(--sd-card); cursor: grab; font-size: 11.5px; font-weight: 600;\r\n}\r\n.sd-classic:not(#sd-x) .sd-chip i { color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-tray-empty { color: var(--sd-muted); font-style: italic; font-size: 12px; }\r\n.sd-classic:not(#sd-x) .sd-tray-actions { display: flex; flex-direction: column; gap: 6px; justify-content: center; }\r\n\r\n@media (prefers-reduced-motion: no-preference) {\r\n  .sd-classic:not(#sd-x) .sd-tab { transition: color .12s, border-color .12s; }\r\n}\r\n\r\n/* ======================================================================\r\n   7. Vehicles, groups, encounters: colours only (dnd5e's own layout)\r\n   ====================================================================== */\r\n.dnd5e2.sheet.actor.sd-skin.sd-classic:not(#sd-x) .document-name { color: var(--sd-text); text-shadow: none; }\r\n.dnd5e2.sheet.actor.sd-skin.sd-classic:not(#sd-x) nav.tabs-right { background: var(--sd-header); border-color: var(--sd-border); }\r\n.dnd5e2.sheet.actor.sd-skin.sd-classic:not(#sd-x) nav.tabs-right > .item.active { background: var(--sd-accent); color: var(--sd-accent-text); }\r\n.dnd5e2.sheet.actor.sd-skin.sd-classic:not(#sd-x) nav.sheet-tabs > [data-tab].active { color: var(--sd-accent); border-color: var(--sd-accent); }\r\n.dnd5e2.sheet.actor.sd-skin.sd-classic:not(#sd-x) .items-header { background: none; border-bottom: 2px solid var(--sd-accent); color: var(--sd-text); border-radius: 0; }\r\n\r\n\r\n/* ======================================================================\r\n   8. Header rows (arrangeable stat cells)\r\n   ====================================================================== */\r\n.sd-classic:not(#sd-x) .sd-hrow { display: flex; align-items: stretch; gap: 8px; min-width: 0; }\r\n.sd-classic:not(#sd-x) .sd-hrow.is-empty { display: none; }\r\n.sd-classic:not(#sd-x) .sd-hrow-top { grid-area: vitals; flex-wrap: wrap; justify-content: flex-end; }\r\n.sd-classic:not(#sd-x) .sd-hrow-strip { grid-area: abilities; flex-wrap: wrap; }\r\n.sd-classic:not(#sd-x) .sd-widget { position: relative; min-width: 0; }\r\n.sd-classic:not(#sd-x) .sd-stat:is(.sd-widget) { width: calc(96px * var(--sd-space)); }\r\n.sd-classic:not(#sd-x) .sd-stat.is-medium { width: calc(170px * var(--sd-space)); }\r\n.sd-classic:not(#sd-x) .sd-stat.sd-stat-hp { width: calc(230px * var(--sd-space)); }\r\n.sd-classic:not(#sd-x) .sd-hrow-strip > .sd-widget { flex: 1 1 calc(96px * var(--sd-space)); width: auto; }\r\n.sd-classic:not(#sd-x) .sd-hrow-strip > .sd-w-abilities { flex: 6 1 520px; }\r\n.sd-classic:not(#sd-x) .sd-hrow-strip > .is-medium { flex: 1 0 calc(170px * var(--sd-space)); }\r\n.sd-classic:not(#sd-x) .sd-hrow-strip > .sd-stat-hp { flex: 2 1 calc(230px * var(--sd-space)); }\r\n.sd-classic:not(#sd-x) .sd-hrow-top > .sd-w-abilities { flex: 1 1 100%; }\r\n.sd-classic:not(#sd-x) .sd-stat.sd-stat-spellSlots { height: auto; min-height: var(--sd-cell-h); }\r\n\r\n/* Module-drawn cells: the same big number as level and AC */\r\n.sd-classic:not(#sd-x) .sd-wv { display: flex; align-items: baseline; gap: 5px; min-width: 0; white-space: nowrap; }\r\n.sd-classic:not(#sd-x) .sd-wv-num {\r\n  margin: 0; padding: 0; border: none; background: none; box-shadow: none; width: auto; height: auto;\r\n  color: var(--sd-text); font-family: var(--sd-font-title); font-size: calc(30px * var(--sd-title-scale)); font-weight: normal; line-height: .9;\r\n}\r\n.sd-classic:not(#sd-x) button.sd-wv-num { cursor: pointer; }\r\n.sd-classic:not(#sd-x) button.sd-wv-num:hover { color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-wv-note { color: var(--sd-muted); font-size: calc(12px * var(--sd-scale)); font-weight: 600; }\r\n.sd-classic:not(#sd-x) .sd-wv-extra { color: var(--sd-muted); font-size: 11px; overflow: hidden; text-overflow: ellipsis; }\r\n.sd-classic:not(#sd-x) .sd-widget-na { color: var(--sd-muted); font-size: 11px; font-style: italic; }\r\n\r\n.sd-classic:not(#sd-x) .sd-wpips { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }\r\n.sd-classic:not(#sd-x) .sd-wpip {\r\n  width: 15px; height: 15px; min-width: 0; margin: 0; padding: 0; flex: none;\r\n  border: 1.5px solid color-mix(in oklab, var(--sd-text) 45%, transparent); border-radius: 50%;\r\n  background: none; box-shadow: none; cursor: pointer;\r\n}\r\n.sd-classic:not(#sd-x) .sd-wpip:hover:not(:disabled) { border-color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-wpip:disabled { cursor: default; }\r\n.sd-classic:not(#sd-x) .sd-wpip.on { background: var(--sd-accent); border-color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-wpips.success .sd-wpip.on { background: var(--sd-hp); border-color: var(--sd-hp); }\r\n.sd-classic:not(#sd-x) .sd-wpips.failure .sd-wpip.on { background: #c0392b; border-color: #c0392b; }\r\n.sd-classic:not(#sd-x) .sd-wpips.exhaustion .sd-wpip { border-radius: 4px; }\r\n.sd-classic:not(#sd-x) .sd-wpips.slots { gap: 3px; }\r\n.sd-classic:not(#sd-x) .sd-wpips.slots .sd-wpip { width: 11px; height: 11px; border-width: 1.5px; }\r\n.sd-classic:not(#sd-x) .sd-wdeath { display: flex; align-items: center; gap: 7px; }\r\n.sd-classic:not(#sd-x) .sd-wdeath .sd-wpips { flex-wrap: nowrap; }\r\n.sd-classic:not(#sd-x) .sd-wdeath-roll {\r\n  display: grid; place-items: center; width: 24px; height: 24px; margin: 0; padding: 0; flex: none;\r\n  border: 1px solid var(--sd-border); border-radius: 50%; background: var(--sd-bg); color: var(--sd-muted); font-size: 11px; box-shadow: none; cursor: pointer;\r\n}\r\n.sd-classic:not(#sd-x) .sd-wdeath-roll:hover:not(:disabled) { color: var(--sd-accent); border-color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-wslots { display: flex; flex-wrap: wrap; gap: 3px 12px; margin-top: 4px; }\r\n.sd-classic:not(#sd-x) .sd-wslot { display: flex; align-items: center; gap: 5px; }\r\n.sd-classic:not(#sd-x) .sd-wslot-lv { color: var(--sd-muted); font-size: 11px; font-weight: 700; min-width: 24px; }\r\n\r\n/* Arranging the header */\r\n.sd-classic:not(#sd-x) .sd-header-arranging .sd-hrow {\r\n  min-height: calc(var(--sd-cell-h, 58px) + 10px);\r\n  padding: 4px;\r\n  border: 1px dashed var(--sd-border);\r\n  border-radius: 8px;\r\n  align-items: stretch;\r\n}\r\n.sd-classic:not(#sd-x) .sd-header-arranging { --sd-cell-h: calc(58px * var(--sd-space)); }\r\n.sd-classic:not(#sd-x) .sd-header-arranging .sd-hrow.drag-over { border-color: var(--sd-accent); background: var(--sd-accent-soft); }\r\n.sd-classic:not(#sd-x) .sd-hrow-drop {\r\n  display: none; align-items: center; justify-content: center; flex: 1 0 90px; min-height: 40px;\r\n  color: var(--sd-muted); font-size: 12px; border-radius: 6px;\r\n}\r\n.sd-classic:not(#sd-x) .sd-header-arranging .sd-hrow-drop { display: flex; }\r\n.sd-classic:not(#sd-x) .sd-header-arranging .sd-hrow:has(.sd-widget) .sd-hrow-drop { display: none; }\r\n.sd-classic:not(#sd-x) .sd-widget-chrome {\r\n  position: absolute; inset: 0; z-index: 3; display: flex; justify-content: space-between; align-items: flex-start;\r\n  padding: 3px; border-radius: 6px; cursor: grab;\r\n  outline: 1px dashed color-mix(in oklab, var(--sd-accent) 60%, transparent); outline-offset: -1px;\r\n  background: color-mix(in oklab, var(--sd-bg) 25%, transparent);\r\n}\r\n.sd-classic:not(#sd-x) .sd-widget-chrome:hover { background: var(--sd-accent-soft); }\r\n.sd-classic:not(#sd-x) .sd-widget-chrome .sd-grip { color: var(--sd-muted); font-size: 11px; padding: 2px; }\r\n.sd-classic:not(#sd-x) .sd-widget-chrome .sd-widget-remove { width: 20px; height: 20px; background: var(--sd-card); border-color: var(--sd-border); }\r\n.sd-classic:not(#sd-x) .sd-widget.dragging { opacity: .35; }\r\n.sd-classic:not(#sd-x) .sd-widget-marker { width: 4px; align-self: stretch; border-radius: 2px; background: var(--sd-accent); flex: none; }\r\n\r\n/* Tray additions */\r\n.sd-classic:not(#sd-x) .sd-chip.is-off { border-style: dashed; border-color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-chip-count {\r\n  display: inline-grid; place-items: center; min-width: 16px; height: 16px; padding: 0 4px;\r\n  border-radius: 8px; background: var(--sd-faint); color: var(--sd-muted); font-size: 10px;\r\n}\r\n.sd-classic:not(#sd-x) .sd-chip-widget { border-style: dashed; }\r\n\r\n/* ======================================================================\r\n   9. Combat actions view\r\n   ====================================================================== */\r\n.sd-classic:not(#sd-x) .sd-cv { display: flex; flex-direction: column; gap: calc(14px * var(--sd-space)); }\r\n.sd-classic:not(#sd-x) .sd-cv-filters { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }\r\n.sd-classic:not(#sd-x) .sd-cv-chip {\r\n  display: inline-flex; align-items: center; gap: 6px; width: auto; height: 28px; margin: 0; padding: 0 12px;\r\n  border: 1px solid var(--sd-border); border-radius: 999px; background: var(--sd-card); color: var(--sd-text);\r\n  font-family: var(--sd-font-body); font-size: 12.5px; font-weight: 600; text-transform: none; letter-spacing: 0; box-shadow: none; cursor: pointer;\r\n}\r\n.sd-classic:not(#sd-x) .sd-cv-chip:hover { border-color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-cv-chip.active { background: var(--sd-accent); border-color: var(--sd-accent); color: var(--sd-accent-text); }\r\n.sd-classic:not(#sd-x) .sd-cv-count { font-size: 11px; opacity: .75; }\r\n.sd-classic:not(#sd-x) .sd-cv-hidden-note { margin-left: auto; color: var(--sd-muted); font-size: 11.5px; font-style: italic; }\r\n\r\n.sd-classic:not(#sd-x) :is(.sd-cv-head, .sd-cv-row) {\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1fr) 76px 132px 84px 54px 56px;\r\n  align-items: center;\r\n  column-gap: 8px;\r\n}\r\n.sd-classic:not(#sd-x) .sd-cv-head { padding: 0 2px 4px; border-bottom: 2px solid var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-cv-title {\r\n  margin: 0; padding: 0; border: none; color: var(--sd-text);\r\n  font-family: var(--sd-font-title); font-size: calc(18px * var(--sd-title-scale)); font-weight: normal; line-height: 1.1;\r\n}\r\n.sd-classic:not(#sd-x) .sd-cv-col { color: var(--sd-muted); font-size: 11px; font-weight: 600; text-align: center; }\r\n.sd-classic:not(#sd-x) .sd-cv-list { margin: 0; padding: 0; list-style: none; }\r\n.sd-classic:not(#sd-x) .sd-cv-row { padding: calc(4px * var(--sd-space)) 2px; border-bottom: 1px solid var(--sd-faint); }\r\n.sd-classic:not(#sd-x) .sd-cv-row:hover { background: var(--sd-faintest); }\r\n.sd-classic:not(#sd-x) .sd-cv-row.is-hidden { opacity: .5; background: repeating-linear-gradient(135deg, transparent 0 8px, var(--sd-faintest) 8px 9px); }\r\n.sd-classic:not(#sd-x) .sd-cv-main { display: flex; align-items: center; gap: 10px; min-width: 0; }\r\n.sd-classic:not(#sd-x) .sd-cv-img {\r\n  position: relative; flex: none; width: 34px; height: 34px; margin: 0; padding: 0; overflow: hidden;\r\n  border: 1px solid var(--sd-border); border-radius: 5px; background: var(--sd-card); box-shadow: none; cursor: pointer;\r\n}\r\n.sd-classic:not(#sd-x) .sd-cv-img img { width: 100%; height: 100%; object-fit: cover; border: none; display: block; }\r\n.sd-classic:not(#sd-x) .sd-cv-img-die {\r\n  position: absolute; inset: 0; display: grid; place-items: center; opacity: 0;\r\n  background: color-mix(in oklab, var(--sd-accent) 80%, transparent); color: var(--sd-accent-text); font-size: 16px;\r\n}\r\n.sd-classic:not(#sd-x) .sd-cv-img:hover .sd-cv-img-die, .sd-classic:not(#sd-x) .sd-cv-img:focus-visible .sd-cv-img-die { opacity: 1; }\r\n.sd-classic:not(#sd-x) .sd-cv-name { display: flex; flex-direction: column; min-width: 0; cursor: pointer; }\r\n.sd-classic:not(#sd-x) .sd-cv-item { font-weight: 700; font-size: calc(14px * var(--sd-scale)); color: var(--sd-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\r\n.sd-classic:not(#sd-x) .sd-cv-name:hover .sd-cv-item { color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-cv-sub { color: var(--sd-muted); font-size: 11.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\r\n.sd-classic:not(#sd-x) .sd-cv-val { text-align: center; font-size: calc(13px * var(--sd-scale)); color: var(--sd-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\r\n.sd-classic:not(#sd-x) .sd-cv-val.hit { font-family: var(--sd-font-title); font-size: calc(18px * var(--sd-title-scale)); }\r\n.sd-classic:not(#sd-x) .sd-cv-val.rng, .sd-classic:not(#sd-x) .sd-cv-val.uses { color: var(--sd-muted); font-size: 12px; }\r\n.sd-classic:not(#sd-x) .sd-cv-tools { display: flex; justify-content: flex-end; gap: 2px; }\r\n.sd-classic:not(#sd-x) .sd-cv-btn {\r\n  display: grid; place-items: center; width: 24px; height: 24px; margin: 0; padding: 0;\r\n  border: 1px solid transparent; border-radius: 4px; background: none; color: var(--sd-muted); font-size: 11px; box-shadow: none; cursor: pointer;\r\n}\r\n.sd-classic:not(#sd-x) .sd-cv-btn:hover { color: var(--sd-accent); border-color: var(--sd-border); }\r\n.sd-classic:not(#sd-x) .sd-cv-row:not(:hover, :focus-within) .sd-cv-hide { opacity: 0; }\r\n.sd-classic:not(#sd-x) .sd-cv-unhide { color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-cv-desc {\r\n  grid-column: 1 / -1; margin: 6px 0 4px 44px; padding: 8px 12px;\r\n  border-left: 2px solid var(--sd-accent); background: var(--sd-faintest); border-radius: 0 6px 6px 0;\r\n  font-size: calc(13px * var(--sd-scale)); line-height: 1.45; color: var(--sd-text);\r\n}\r\n.sd-classic:not(#sd-x) .sd-cv-desc p { margin: 0 0 6px; }\r\n.sd-classic:not(#sd-x) .sd-cv-props { display: flex; flex-wrap: wrap; gap: 4px; margin: 6px 0 0; padding: 0; list-style: none; }\r\n.sd-classic:not(#sd-x) .sd-cv-props li { padding: 1px 8px; border: 1px solid var(--sd-line); border-radius: 999px; font-size: 11px; color: var(--sd-muted); }\r\n.sd-classic:not(#sd-x) .sd-cv-loading { color: var(--sd-muted); font-style: italic; }\r\n@container (max-width: 560px) {\r\n  .sd-classic:not(#sd-x) :is(.sd-cv-head, .sd-cv-row) { grid-template-columns: minmax(0, 1fr) 64px 110px 50px; }\r\n  .sd-classic:not(#sd-x) :is(.sd-cv-head, .sd-cv-row) > :is(.rng, .uses, .sd-cv-col:nth-child(4), .sd-cv-col:nth-child(5)) { display: none; }\r\n}\r\n.sd-classic:not(#sd-x) .sd-block-actions { container-type: inline-size; }\r\n\r\n/* ======================================================================\r\n   10. Description modes: one drop-down arrow on every list row\r\n   ====================================================================== */\r\n.sd-classic:not(#sd-x) .sd-root [data-action=\"toggleExpand\"] { display: none; }\r\n.sd-classic:not(#sd-x) .favorites > ul > li.item { position: relative; }\r\n.sd-classic:not(#sd-x) .sd-row-expand {\r\n  display: inline-grid; place-items: center; flex: none; width: 24px; height: 24px; margin: 0 0 0 2px; padding: 0;\r\n  border: 1px solid transparent; border-radius: 4px; background: none; color: var(--sd-muted); font-size: 11px;\r\n  box-shadow: none; cursor: pointer; vertical-align: middle;\r\n}\r\n.sd-classic:not(#sd-x) .sd-row-expand:hover { color: var(--sd-accent); border-color: var(--sd-border); }\r\n.sd-classic:not(#sd-x) .sd-row-expand[aria-expanded=\"true\"] { color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .item-list .item-row:has(> .sd-row-expand) { position: relative; }\r\n.sd-classic:not(#sd-x) .sd-row-desc {\r\n  display: block; margin: 2px 6px 8px 44px; padding: 8px 12px; list-style: none;\r\n  border-left: 2px solid var(--sd-accent); background: var(--sd-faintest); border-radius: 0 6px 6px 0;\r\n  font-family: var(--sd-font-body); font-size: calc(13px * var(--sd-scale)); line-height: 1.45; color: var(--sd-text);\r\n  text-align: left; white-space: normal;\r\n}\r\n.sd-classic:not(#sd-x) .sd-row-desc p { margin: 0 0 6px; }\r\n.sd-classic:not(#sd-x) .sd-row-desc p:last-child { margin-bottom: 0; }\r\n.sd-classic:not(#sd-x) .sd-row-props { display: flex; flex-wrap: wrap; gap: 4px; margin: 6px 0 0; padding: 0; list-style: none; }\r\n.sd-classic:not(#sd-x) .sd-row-props li { padding: 1px 8px; border: 1px solid var(--sd-line); border-radius: 999px; font-size: 11px; color: var(--sd-muted); }\r\n.sd-classic:not(#sd-x) .sd-row-acts { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }\r\n.sd-classic:not(#sd-x) .sd-row-act {\r\n  display: inline-flex; align-items: center; gap: 6px; width: auto; height: 26px; margin: 0; padding: 0 10px;\r\n  border: 1px solid var(--sd-border); border-radius: 999px; background: var(--sd-card); color: var(--sd-text);\r\n  font-size: 12px; font-weight: 600; text-transform: none; box-shadow: none; cursor: pointer;\r\n}\r\n.sd-classic:not(#sd-x) .sd-row-act i { color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-row-act:hover { border-color: var(--sd-accent); }\r\n\r\n/* ======================================================================\r\n   11. Vehicle sheet touch-up (dnd5e's layout, Classic look)\r\n   ====================================================================== */\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) { --sd-cell-radius: 6px; }\r\n\r\n/* Sidebar: one card with the ship's picture, name and travel stats */\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-sidebar {\r\n  gap: 0;\r\n  padding: 10px;\r\n  margin: 8px 8px 8px 0;\r\n  background: var(--sd-card);\r\n  border: 1px solid var(--sd-line);\r\n  border-radius: 8px;\r\n  scrollbar-width: thin;\r\n}\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-sidebar .portrait {\r\n  margin: 0 0 10px;\r\n  border: 1px solid var(--sd-border);\r\n  border-radius: var(--sd-cell-radius);\r\n  overflow: hidden;\r\n  background: var(--sd-bg);\r\n}\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-sidebar .portrait img { display: block; width: 100%; aspect-ratio: 1; object-fit: cover; border: none; }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-sidebar .name { margin: 0 0 8px; text-align: center; }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-sidebar .document-name {\r\n  font-family: var(--sd-font-title);\r\n  font-size: calc(26px * var(--sd-title-scale));\r\n  font-weight: normal;\r\n  line-height: 1.05;\r\n  color: var(--sd-text);\r\n  text-shadow: none;\r\n}\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-sidebar .name hr { margin: 6px 20% ; border: none; border-top: 2px solid var(--sd-accent); }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-sidebar .name em { color: var(--sd-muted); font-size: calc(13px * var(--sd-scale)); font-style: normal; font-weight: 600; }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-sidebar .name select { background: var(--sd-input); color: var(--sd-text); border: 1px solid var(--sd-border); border-radius: 4px; }\r\n\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-sidebar .pills-group { margin: 0; padding: 7px 2px; border-top: 1px solid var(--sd-faint); }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-sidebar .pills-group:last-of-type { border-bottom: 1px solid var(--sd-faint); }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-sidebar .pills-group h3 {\r\n  display: flex; align-items: center; gap: 7px;\r\n  margin: 0; padding: 0; border: none; background: none;\r\n  color: var(--sd-text); font-family: var(--sd-font-body); font-size: calc(13px * var(--sd-scale));\r\n}\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-sidebar .pills-group h3 > i { color: var(--sd-accent); width: 16px; text-align: center; font-size: 12px; }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-sidebar .pills-group h3 > .roboto-upper {\r\n  font-family: var(--sd-font-body); font-size: calc(12px * var(--sd-scale)); font-weight: 600;\r\n  text-transform: none; letter-spacing: 0; color: var(--sd-muted);\r\n}\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-sidebar .pills-group h3 :is(.counter, .text) {\r\n  margin-left: auto; font-family: var(--sd-font-body); font-size: calc(13px * var(--sd-scale)); font-weight: 700; color: var(--sd-text);\r\n}\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-sidebar .pills-group h3 .counter .unit { color: var(--sd-muted); font-weight: 600; margin-left: 2px; }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-sidebar .pills-group :is(input, select) { background: var(--sd-input); color: var(--sd-text); border: 1px solid var(--sd-border); border-radius: 4px; }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-sidebar .pills-group .pills .pill { background: var(--sd-bg); border-color: var(--sd-line); color: var(--sd-text); }\r\n\r\n/* Body */\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-body { padding-top: 8px; }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-body .main-content .tab-body .tab { padding-top: 0; }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .main-content .inventory-element { padding-top: 0; }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .currency { gap: 6px; }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .currency input { background: var(--sd-input); border: 1px solid var(--sd-line); border-radius: 4px; color: var(--sd-text); }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .currency :is(button, .gold-button) { background: var(--sd-card); border: 1px solid var(--sd-border); color: var(--sd-muted); box-shadow: none; }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) item-list-controls search { background: var(--sd-input); border: 1px solid var(--sd-line); border-radius: 6px; box-shadow: none; }\r\n\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .items-section {\r\n  margin-top: 10px;\r\n  background: none;\r\n  border: none;\r\n  border-radius: 0;\r\n  box-shadow: none;\r\n}\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .items-section .items-header {\r\n  padding: 0 4px 3px;\r\n  background: none;\r\n  border: none;\r\n  border-bottom: 2px solid var(--sd-accent);\r\n  border-radius: 0;\r\n  color: var(--sd-text);\r\n  text-shadow: none;\r\n}\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .items-section .items-header h3 {\r\n  font-family: var(--sd-font-title); font-size: calc(18px * var(--sd-title-scale)); font-weight: normal; color: var(--sd-text);\r\n}\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .items-section .items-header .item-header { color: var(--sd-muted); font-family: var(--sd-font-body); font-size: 11px; font-weight: 600; text-transform: none; letter-spacing: 0; }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .items-section .item-list > .item { background: none; border-bottom: 1px solid var(--sd-faint); }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .items-section .item-list > .item:hover { background: var(--sd-faintest); }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .items-section .item-name .title { font-family: var(--sd-font-body); font-weight: 700; color: var(--sd-text); }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .items-section .item-name .subtitle { color: var(--sd-muted); }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .items-section .item-image { border-radius: 4px; border: 1px solid var(--sd-border); }\r\n\r\n/* Cargo weight bar */\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .encumbrance { background: var(--sd-card); border: 1px solid var(--sd-line); border-radius: 6px; box-shadow: none; }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .encumbrance .meter { background: color-mix(in oklab, #000 55%, var(--sd-header)); border: none; border-radius: 4px; }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .encumbrance .meter::before { background: var(--sd-accent); }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .encumbrance .meter .label { color: #fff; text-shadow: 0 1px 2px rgb(0 0 0 / .6); font-family: var(--sd-font-body); font-weight: 700; }\r\n\r\n/* Side tabs */\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) nav.tabs-right > .item { background: var(--sd-card); border-color: var(--sd-border); color: var(--sd-muted); }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) nav.tabs-right > .item:hover { color: var(--sd-accent); }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) nav.tabs-right > .item.active { background: var(--sd-accent); border-color: var(--sd-accent); color: var(--sd-accent-text); }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) nav.tabs-right > .item dnd5e-icon { --icon-fill: currentColor; }\r\n\r\n/* Stations column (ships with crew stations) */\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-stations :is(h3, legend, .header) { color: var(--sd-text); }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-stations .abilities .header { color: var(--sd-muted); }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-stations .abilities :is(.score, .modifier, .saving-throw) { background: var(--sd-input); border-color: var(--sd-line); color: var(--sd-text); }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-stations :is(.station, .card) { background: var(--sd-card); border: 1px solid var(--sd-line); border-radius: 6px; box-shadow: none; }\r\n\r\n/* Description */\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .sheet-description :is(.card, .editor, prose-mirror) { background: var(--sd-card); border-color: var(--sd-line); color: var(--sd-text); }\r\n.dnd5e2.sheet.actor.vehicle.sd-skin.sd-classic:not(#sd-x) .create-child { background: var(--sd-accent); color: var(--sd-accent-text); border: none; }\r\n\r\n/* ======================================================================\r\n   12. Heal / damage box, conditions, spending uses, row order\r\n   ====================================================================== */\r\n.sd-classic:not(#sd-x) .sd-stat.is-narrow { width: calc(104px * var(--sd-space)); }\r\n.sd-classic:not(#sd-x) .sd-stat.sd-stat-hpAdjust { padding: 5px; justify-content: stretch; height: calc(var(--sd-cell-h) + 30px); }\r\n.sd-classic:not(#sd-x) .sd-hrow:has(> .sd-stat-hpAdjust) { align-items: center; }\r\n.sd-classic:not(#sd-x) .sd-hrow-strip > .sd-stat-hpAdjust { flex: 0 0 calc(104px * var(--sd-space)); }\r\n.sd-classic:not(#sd-x) .sd-whp { display: flex; flex-direction: column; gap: 3px; height: 100%; }\r\n.sd-classic:not(#sd-x) .sd-whp-btn {\r\n  flex: 1 1 0; min-height: 0; width: 100%; margin: 0; padding: 0;\r\n  display: grid; place-items: center; height: auto;\r\n  border: 1px solid color-mix(in oklab, currentColor 55%, transparent);\r\n  border-radius: 4px;\r\n  background: color-mix(in oklab, currentColor 8%, transparent);\r\n  font-family: var(--sd-font-body); font-size: calc(11px * var(--sd-scale)); font-weight: 700;\r\n  letter-spacing: .06em; text-transform: uppercase; line-height: 1;\r\n  box-shadow: none; cursor: pointer;\r\n}\r\n.sd-classic:not(#sd-x) .sd-whp-btn.heal { color: #3fbf6a; }\r\n.sd-classic:not(#sd-x) .sd-whp-btn.damage { color: #e0504a; }\r\n.theme-light.sd-classic:not(#sd-x) .sd-whp-btn.heal { color: #2c8a4b; }\r\n.theme-light.sd-classic:not(#sd-x) .sd-whp-btn.damage { color: #c0362f; }\r\n.sd-classic:not(#sd-x) .sd-whp-btn:hover:not(:disabled) { background: color-mix(in oklab, currentColor 20%, transparent); border-color: currentColor; }\r\n.sd-classic:not(#sd-x) .sd-whp-btn:disabled { opacity: .45; cursor: default; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) input.sd-whp-input {\r\n  flex: 1.15 1 0; min-height: 0; width: 100%; height: auto; margin: 0; padding: 0 4px;\r\n  border: 1px solid var(--sd-border); border-radius: 4px; background: var(--sd-input); color: var(--sd-text);\r\n  font-family: var(--sd-font-title); font-size: calc(17px * var(--sd-title-scale)); text-align: center; box-shadow: none;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) input.sd-whp-input:focus { border-color: var(--sd-accent); outline: none; box-shadow: 0 0 0 2px var(--sd-accent-soft); }\r\n\r\n.sd-classic:not(#sd-x) .sd-stat.sd-stat-conditions { height: auto; min-height: var(--sd-cell-h); width: calc(200px * var(--sd-space)); }\r\n.sd-classic:not(#sd-x) .sd-hrow-strip > .sd-stat-conditions { flex: 2 1 calc(200px * var(--sd-space)); }\r\n.sd-classic:not(#sd-x) .sd-wcond { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 4px; }\r\n.sd-classic:not(#sd-x) .sd-wcond-chip {\r\n  display: inline-flex; align-items: center; gap: 4px; width: auto; height: 22px; margin: 0; padding: 0 8px 0 4px;\r\n  border: 1px solid var(--sd-border); border-radius: 999px; background: var(--sd-bg); color: var(--sd-text);\r\n  font-size: 11.5px; font-weight: 600; text-transform: none; letter-spacing: 0; box-shadow: none; cursor: pointer; max-width: 100%;\r\n}\r\n.sd-classic:not(#sd-x) .sd-wcond-chip span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\r\n.sd-classic:not(#sd-x) .sd-wcond-chip img { width: 16px; height: 16px; border: none; flex: none; }\r\n.sd-classic:not(#sd-x) .sd-wcond-chip.conc { border-color: var(--sd-accent); color: var(--sd-accent); padding-left: 7px; }\r\n.sd-classic:not(#sd-x) .sd-wcond-chip:hover:not(:disabled) { border-color: #e0504a; text-decoration: line-through; }\r\n.sd-classic:not(#sd-x) .sd-wcond-none { color: var(--sd-muted); font-size: 12px; }\r\n\r\n.sd-classic:not(#sd-x) .sd-cv-spend {\r\n  width: auto; height: 24px; margin: 0 auto; padding: 0 8px; justify-self: center;\r\n  border: 1px solid var(--sd-border); border-radius: 999px; background: var(--sd-card);\r\n  color: var(--sd-text); font-family: var(--sd-font-body); font-size: 12px; font-weight: 700; box-shadow: none; cursor: pointer;\r\n}\r\n.sd-classic:not(#sd-x) .sd-cv-spend:hover { border-color: var(--sd-accent); color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-cv-spend.is-out { color: var(--sd-muted); border-style: dashed; }\r\n.sd-classic:not(#sd-x) .sd-cv-row { cursor: grab; }\r\n.sd-classic:not(#sd-x) .sd-cv-row.is-dragging { opacity: .35; }\r\n.sd-classic:not(#sd-x) .sd-cv-marker { height: 3px; margin: -1px 0; border-radius: 2px; background: var(--sd-accent); list-style: none; }\r\n.sd-classic:not(#sd-x) .sd-cv-reset {\r\n  display: inline-flex; align-items: center; gap: 5px; width: auto; height: 26px; margin: 0; padding: 0 10px;\r\n  border: none; background: none; color: var(--sd-muted); font-size: 12px; box-shadow: none; cursor: pointer;\r\n}\r\n.sd-classic:not(#sd-x) .sd-cv-reset:hover { color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) :is(.item-controls, .effect-controls) > .sd-row-expand { align-self: center; height: 22px; width: 22px; margin: 0 2px; }\r\n.sd-classic:not(#sd-x) :is(.item-controls, .effect-controls):has(> .sd-row-expand) { display: flex; align-items: center; justify-content: flex-end; }\r\n\r\n/* =====================================================================================================================\r\n   Default layout (3.1.0): D&D Beyond-like, agreed 28 Nov (see \"Custom Sheets - Design.md\")\r\n   ===================================================================================================================== */\r\n\r\n/* Header: a third row for effects and resources; the name wraps instead of being cut off. */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header {\r\n  grid-template-areas:\r\n    \"portrait identity vitals\"\r\n    \"abilities abilities abilities\"\r\n    \"extra extra extra\";\r\n}\r\n.sd-classic:not(#sd-x) .sd-hrow-extra { grid-area: extra; flex-wrap: wrap; align-items: center; gap: 8px; }\r\n.sd-classic:not(#sd-x) .sd-hrow-extra > .sd-widget { flex: 1 1 auto; width: auto; height: auto; min-height: 0; padding: 4px 8px; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .document-name {\r\n  white-space: normal; overflow: visible; text-overflow: clip; overflow-wrap: anywhere; line-height: 1.05;\r\n  font-size: calc(30px * var(--sd-title-scale));\r\n}\r\n\r\n/* Level up banner */\r\n.sd-classic:not(#sd-x) .sd-levelup {\r\n  margin-top: 6px; width: fit-content; padding: 3px 12px; border-radius: 999px; cursor: pointer;\r\n  border: 1px solid var(--sd-accent); background: var(--sd-accent); color: var(--sd-accent-text);\r\n  font-weight: 600; font-size: calc(12px * var(--sd-scale)); line-height: 1.6;\r\n}\r\n.sd-classic:not(#sd-x) .sd-levelup:hover { filter: brightness(1.08); }\r\n\r\n/* Hit points box: Heal / amount / Damage stacked, then Current / Max / Temp */\r\n.sd-classic:not(#sd-x) .sd-stat-hpBox { padding: 6px 8px; }\r\n.sd-classic:not(#sd-x) .sd-hpbox { display: flex; gap: 10px; align-items: stretch; }\r\n.sd-classic:not(#sd-x) .sd-hpbox-ctl { display: flex; flex-direction: column; gap: 3px; width: 74px; flex: none; }\r\n.sd-classic:not(#sd-x) .sd-hpbox-btn {\r\n  height: 20px; padding: 0; font-size: 11px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase;\r\n  border-radius: 4px; background: transparent; cursor: pointer; line-height: 1;\r\n}\r\n.sd-classic:not(#sd-x) .sd-hpbox-btn.heal { color: var(--sd-hp); border: 1px solid var(--sd-hp); }\r\n.sd-classic:not(#sd-x) .sd-hpbox-btn.damage { color: #c53131; border: 1px solid #c53131; }\r\n.sd-classic:not(#sd-x) .sd-hpbox-btn.heal:hover { background: var(--sd-hp); color: #fff; }\r\n.sd-classic:not(#sd-x) .sd-hpbox-btn.damage:hover { background: #c53131; color: #fff; }\r\n.sd-classic:not(#sd-x) .sd-hpbox-amt { height: 24px; text-align: center; font-size: 14px; padding: 0; background: var(--sd-input); color: var(--sd-text); border: 1px solid var(--sd-line); border-radius: 4px; }\r\n.sd-classic:not(#sd-x) .sd-hpbox-right { display: flex; flex-direction: column; justify-content: space-between; min-width: 0; flex: 1; }\r\n.sd-classic:not(#sd-x) .sd-hpbox-nums { display: flex; align-items: flex-end; gap: 8px; }\r\n.sd-classic:not(#sd-x) .sd-hpbox-cell { display: flex; flex-direction: column; align-items: center; min-width: 40px; }\r\n.sd-classic:not(#sd-x) .sd-hpbox-lbl { font-size: 10px; text-transform: uppercase; letter-spacing: .06em; color: var(--sd-muted); }\r\n.sd-classic:not(#sd-x) .sd-hpbox-val {\r\n  width: 52px; height: auto; padding: 0; text-align: center; border: none; background: none; color: var(--sd-text);\r\n  font-family: var(--sd-font-title); font-size: calc(26px * var(--sd-title-scale)); line-height: 1.1;\r\n}\r\n.sd-classic:not(#sd-x) input.sd-hpbox-val:hover, .sd-classic:not(#sd-x) input.sd-hpbox-val:focus { background: var(--sd-input); outline: 1px solid var(--sd-line); border-radius: 4px; }\r\n.sd-classic:not(#sd-x) .sd-hpbox-cell.temp .sd-hpbox-val { color: var(--sd-muted); font-size: calc(20px * var(--sd-title-scale)); }\r\n.sd-classic:not(#sd-x) .sd-hpbox-slash { font-size: 22px; color: var(--sd-muted); padding-bottom: 2px; }\r\n.sd-classic:not(#sd-x) .sd-hpbox-bar { height: 5px; border-radius: 3px; background: color-mix(in oklab, var(--sd-hp) 18%, transparent); overflow: hidden; margin-top: 4px; }\r\n.sd-classic:not(#sd-x) .sd-hpbox-bar > i { display: block; height: 100%; background: var(--sd-hp); }\r\n.sd-classic:not(#sd-x) .sd-hpbox.is-down .sd-hpbox-cell.current .sd-hpbox-val { color: #c53131; }\r\n.sd-classic:not(#sd-x) .sd-hpbox-title { font-size: 10px; text-transform: uppercase; letter-spacing: .1em; color: var(--sd-muted); text-align: center; margin-top: 2px; }\r\n\r\n/* Class resources */\r\n.sd-classic:not(#sd-x) .sd-wres { display: flex; flex-wrap: wrap; gap: 6px; }\r\n.sd-classic:not(#sd-x) .sd-wres-chip { display: inline-flex; align-items: center; gap: 6px; padding: 2px 8px; border: 1px solid var(--sd-line); border-radius: 999px; background: var(--sd-card); font-size: calc(12px * var(--sd-scale)); }\r\n.sd-classic:not(#sd-x) .sd-wres-name { font-weight: 600; }\r\n.sd-classic:not(#sd-x) .sd-wres-pips { display: inline-flex; gap: 3px; }\r\n.sd-classic:not(#sd-x) .sd-wres-pip { width: 11px; height: 11px; min-height: 0; padding: 0; border-radius: 50%; border: 1.5px solid var(--sd-accent); background: transparent; cursor: pointer; }\r\n.sd-classic:not(#sd-x) .sd-wres-pip.on { background: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-wres-step { width: 18px; height: 18px; min-height: 0; padding: 0; line-height: 1; border-radius: 4px; border: 1px solid var(--sd-line); background: none; color: var(--sd-text); cursor: pointer; }\r\n.sd-classic:not(#sd-x) .sd-wres-num { min-width: 34px; text-align: center; font-variant-numeric: tabular-nums; }\r\n\r\n/* Ability boxes: score as the big number (personal option) */\r\n.dnd5e2.sheet.actor.sd-classic.sd-big-score:not(#sd-x) .sd-header .ability-score { grid-template-areas: \"label save\" \"score mod\"; }\r\n.dnd5e2.sheet.actor.sd-classic.sd-big-score:not(#sd-x) .sd-header .ability-score .score {\r\n  border: none; background: none; min-width: 0; height: auto; padding: 0;\r\n  font-size: calc(30px * var(--sd-title-scale)); justify-self: start;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic.sd-big-score:not(#sd-x) .sd-header .ability-score .mod {\r\n  grid-area: mod; align-self: end; justify-self: end; display: flex; align-items: center; justify-content: center; white-space: nowrap;\r\n  min-width: calc(34px * var(--sd-space)); height: calc(24px * var(--sd-space)); padding: 0 4px;\r\n  border: 1.5px solid color-mix(in oklab, var(--sd-accent) 55%, var(--sd-border)); border-radius: 5px; background: var(--sd-bg);\r\n  font-size: calc(16px * var(--sd-title-scale));\r\n}\r\n\r\n/* Sidebar beside every tab, and the draggable edge */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-body.sd-has-sidebar {\r\n  display: grid; grid-template-columns: var(--sd-side-w, 250px) 7px minmax(0, 1fr); height: 100%;\r\n}\r\n.sd-classic:not(#sd-x) .sd-sidebar { min-width: 0; height: 100%; overflow-y: auto; padding: var(--sd-pad) 0 calc(var(--sd-pad) * 2) var(--sd-pad); }\r\n.sd-classic:not(#sd-x) .sd-sidebar > .sd-column { display: flex; flex-direction: column; gap: calc(var(--sd-pad) * 1.1); }\r\n.sd-classic:not(#sd-x) .sd-divider { cursor: col-resize; position: relative; touch-action: none; }\r\n.sd-classic:not(#sd-x) .sd-divider::after { content: \"\"; position: absolute; inset: 12px 3px; border-radius: 2px; background: var(--sd-line); transition: background .15s; }\r\n.sd-classic:not(#sd-x) .sd-divider:hover::after, .sd-classic:not(#sd-x) .sd-divider.dragging::after, .sd-classic:not(#sd-x) .sd-divider:focus-visible::after { background: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-sidebar .sd-column-chrome { font-size: 11px; color: var(--sd-muted); text-transform: uppercase; letter-spacing: .06em; padding: 2px 0; }\r\n.sd-classic:not(#sd-x) .sd-widget.sd-stat-hpBox { width: auto; min-width: 250px; flex: 0 0 auto; height: auto; }\r\n.sd-classic:not(#sd-x) .sd-hrow-top:has(> .sd-stat-hpBox) { align-self: start; }\r\n\r\n/* This turn: Action / Bonus / Reaction pips and movement (top of the Combat block) */\r\n.sd-classic:not(#sd-x) .sd-turn { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; padding: 6px 2px 10px; margin-bottom: 6px; border-bottom: 1px solid var(--sd-line); font-size: calc(12px * var(--sd-scale)); }\r\n.sd-classic:not(#sd-x) .sd-turn-lbl { font-size: 10px; text-transform: uppercase; letter-spacing: .08em; color: var(--sd-muted); }\r\n.sd-classic:not(#sd-x) .sd-turn-pip { display: inline-flex; align-items: center; gap: 5px; width: auto; height: auto; min-height: 0; padding: 2px 8px 2px 4px; border-radius: 999px; border: 1px solid var(--sd-line); background: none; color: var(--sd-text); cursor: pointer; line-height: 1.4; }\r\n.sd-classic:not(#sd-x) .sd-turn-pip > i { width: 12px; height: 12px; border-radius: 50%; border: 2px solid var(--sd-accent); display: inline-block; }\r\n.sd-classic:not(#sd-x) .sd-turn-pip.used > i { background: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-turn-pip.used { color: var(--sd-muted); text-decoration: line-through; }\r\n.sd-classic:not(#sd-x) .sd-turn-move { color: var(--sd-muted); font-variant-numeric: tabular-nums; }\r\n.sd-classic:not(#sd-x) .sd-turn-move.over { color: #c53131; font-weight: 600; }\r\n.sd-classic:not(#sd-x) .sd-turn-reset { width: 22px; height: 22px; min-height: 0; padding: 0; margin-left: auto; border: 1px solid var(--sd-line); border-radius: 4px; background: none; color: var(--sd-muted); cursor: pointer; }\r\n\r\n/* ---------- Inventory: Add items button and inline containers (3.2.0) ---------- */\r\n.sd-classic:not(#sd-x) .sd-additems { display: flex; justify-content: flex-end; margin: 0 0 8px; }\r\n.sd-classic:not(#sd-x) .sd-additems button { width: auto; height: auto; padding: 4px 12px; border-radius: 999px; border: 1px solid var(--sd-accent); background: var(--sd-accent); color: var(--sd-accent-text); font-weight: 600; cursor: pointer; }\r\n/* The container rows replace dnd5e's container tiles. */\r\n.sd-classic:not(#sd-x) .sd-has-ctns li.container { display: none; }\r\n.sd-classic:not(#sd-x) .sd-ctns { margin: 4px 0 12px; }\r\n.sd-classic:not(#sd-x) .sd-ctns-title { margin: 0 0 4px; font-family: var(--sd-font-title); font-size: calc(15px * var(--sd-title-scale)); color: var(--sd-text); border-bottom: 1px solid var(--sd-line); }\r\n.sd-classic:not(#sd-x) .sd-ctn-root, .sd-classic:not(#sd-x) .sd-ctn-list { list-style: none; margin: 0; padding: 0; }\r\n.sd-classic:not(#sd-x) .sd-ctn-list { margin-left: 18px; border-left: 2px solid var(--sd-line); padding-left: 6px; }\r\n.sd-classic:not(#sd-x) .sd-ctn-row, .sd-classic:not(#sd-x) .sd-ctn-item { display: flex; align-items: center; gap: 8px; padding: 4px 4px; border-bottom: 1px solid var(--sd-line); }\r\n.sd-classic:not(#sd-x) .sd-ctn-row.drop { outline: 2px dashed var(--sd-accent); outline-offset: -2px; }\r\n.sd-classic:not(#sd-x) .sd-ctn-chev { width: 20px; height: 20px; min-height: 0; padding: 0; border: none; background: none; color: var(--sd-muted); cursor: pointer; }\r\n.sd-classic:not(#sd-x) .sd-ctn-img { width: 26px; height: 26px; border-radius: 4px; border: none; object-fit: cover; flex: none; }\r\n.sd-classic:not(#sd-x) .sd-ctn-name { flex: 1; min-width: 0; color: var(--sd-text); cursor: pointer; }\r\n.sd-classic:not(#sd-x) .sd-ctn-row .sd-ctn-name { font-weight: 600; }\r\n.sd-classic:not(#sd-x) .sd-ctn-meta, .sd-classic:not(#sd-x) .sd-ctn-wt, .sd-classic:not(#sd-x) .sd-ctn-qty { color: var(--sd-muted); font-size: calc(12px * var(--sd-scale)); white-space: nowrap; }\r\n.sd-classic:not(#sd-x) .sd-ctn-meta.over { color: #c53131; font-weight: 600; }\r\n.sd-classic:not(#sd-x) .sd-ctn-out { width: 22px; height: 22px; min-height: 0; padding: 0; border: 1px solid var(--sd-line); border-radius: 4px; background: none; color: var(--sd-muted); cursor: pointer; }\r\n.sd-classic:not(#sd-x) .sd-ctn-empty { padding: 4px; color: var(--sd-muted); font-style: italic; }\r\n\r\n/* ---------- Spells: prepare bar and checkboxes (3.3.0) ---------- */\r\n.sd-classic:not(#sd-x) .sd-prep-bar { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin: 0 0 8px; }\r\n.sd-classic:not(#sd-x) .sd-prep-count { padding: 3px 10px; border-radius: 999px; border: 1px solid var(--sd-line); background: var(--sd-card); font-size: calc(12px * var(--sd-scale)); }\r\n.sd-classic:not(#sd-x) .sd-prep-count.full { border-color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-prep-count.over { border-color: #c53131; color: #c53131; font-weight: 600; }\r\n.sd-classic:not(#sd-x) .sd-prep-open { margin-left: auto; width: auto; height: auto; padding: 4px 12px; border-radius: 999px; border: 1px solid var(--sd-accent); background: var(--sd-accent); color: var(--sd-accent-text); font-weight: 600; cursor: pointer; }\r\n.sd-classic:not(#sd-x) .item-name > .sd-prep-box { flex: none; margin: 0 6px 0 0; width: 16px; height: 16px; accent-color: var(--sd-accent); cursor: pointer; }\r\n.sd-classic:not(#sd-x) .item-name > .sd-prep-box.always { display: inline-grid; place-items: center; color: var(--sd-accent); font-size: 12px; cursor: help; }\r\n\r\n/* ---------- NPC statblock view (3.4.0): the 2024 layout in the theme's colours ---------- */\r\n.sd-classic:not(#sd-x).sd-statmode .sd-root { display: none; }\r\n.sd-classic:not(#sd-x) .sd-statblock-host { display: none; }\r\n.sd-classic:not(#sd-x).sd-statmode .sd-statblock-host { display: block; height: 100%; overflow-y: auto; background: var(--sd-bg); }\r\n.sd-classic:not(#sd-x) .sd-statblock { container: sd-statblock / inline-size; max-width: 1040px; margin: 0 auto; padding: 16px 20px 28px; color: var(--sd-text); font-family: var(--sd-font-body); font-size: calc(14px * var(--sd-scale)); line-height: 1.45; }\r\n.sd-classic:not(#sd-x) .sd-sb-title { margin: 0; border: none; font-family: var(--sd-font-title); font-size: calc(30px * var(--sd-title-scale)); color: var(--sd-accent); line-height: 1.1; }\r\n.sd-classic:not(#sd-x) .sd-sb-type { margin: 2px 0 6px; font-style: italic; color: var(--sd-muted); }\r\n.sd-classic:not(#sd-x) .sd-sb-rule { border: none; height: 5px; background: linear-gradient(90deg, var(--sd-accent), color-mix(in srgb, var(--sd-accent) 35%, transparent)); clip-path: polygon(0 0, 100% 40%, 100% 60%, 0 100%); margin: 9px 0; }\r\n.sd-classic:not(#sd-x) .sd-sb-top { display: block; }\r\n.sd-classic:not(#sd-x) .sd-sb-line { margin: 2px 0; }\r\n.sd-classic:not(#sd-x) .sd-sb-line strong, .sd-classic:not(#sd-x) .sd-sb-spells strong { color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-sb-roll { cursor: pointer; color: inherit; border-bottom: 1px dotted var(--sd-muted); }\r\n.sd-classic:not(#sd-x) .sd-sb-roll:hover { color: var(--sd-accent); border-bottom-color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-sb-hpval { width: 46px; height: 22px; padding: 0 4px; text-align: center; background: var(--sd-input); color: var(--sd-text); border: 1px solid var(--sd-line); border-radius: 4px; }\r\n.sd-classic:not(#sd-x) .sd-sb-temp { color: var(--sd-muted); }\r\n.sd-classic:not(#sd-x) .sd-sb-abil { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 4px; margin: 4px 0; }\r\n.sd-classic:not(#sd-x) .sd-sb-ab { display: flex; flex-direction: column; align-items: center; gap: 1px; text-align: center; }\r\n.sd-classic:not(#sd-x) .sd-sb-abname { font-weight: 700; color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-sb-abscore { line-height: 1.3; }\r\n.sd-classic:not(#sd-x) .sd-sb-lines { margin-bottom: 6px; }\r\n.sd-classic:not(#sd-x) .sd-sb-section { margin: 14px 0 6px; padding-bottom: 2px; border: none; border-bottom: 1px solid var(--sd-accent); font-family: var(--sd-font-title); font-size: calc(19px * var(--sd-title-scale)); color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-sb-entry { margin: 0 0 8px; }\r\n.sd-classic:not(#sd-x) .sd-sb-desc p { margin: 0 0 4px; }\r\n.sd-classic:not(#sd-x) .sd-sb-name { font-weight: 700; font-style: italic; color: var(--sd-text); cursor: pointer; border-bottom: 1px dotted var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-sb-name:hover { color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-sb-uses { font-size: 12px; color: var(--sd-muted); }\r\n.sd-classic:not(#sd-x) .sd-sb-spent { margin-left: 4px; color: #c53131; font-weight: 600; }\r\n.sd-classic:not(#sd-x) .sd-sb-mini { width: 20px; height: 20px; min-height: 0; padding: 0; margin-left: 4px; border: 1px solid var(--sd-line); border-radius: 4px; background: none; color: var(--sd-text); cursor: pointer; vertical-align: middle; }\r\n.sd-classic:not(#sd-x) .sd-sb-note { margin: 0 0 6px; color: var(--sd-muted); font-size: 13px; }\r\n.sd-classic:not(#sd-x) .sd-sb-spells { margin: 0 0 4px; }\r\n.sd-classic:not(#sd-x) .sd-sb-notes { margin-top: 16px; padding: 6px 10px; border: 1px dashed var(--sd-line); border-radius: 6px; }\r\n.sd-classic:not(#sd-x) .sd-sb-notes summary { cursor: pointer; color: var(--sd-muted); font-weight: 600; }\r\n.sd-classic:not(#sd-x) .sd-statblock .sd-wcond { margin: 4px 0; }\r\n\r\n/* ---------- Statblock additions (3.5.0): portrait, saves and skills lists, loot ---------- */\r\n.sd-classic:not(#sd-x) .sd-sb-headrow { display: flex; align-items: flex-start; gap: 14px; }\r\n.sd-classic:not(#sd-x) .sd-sb-titles { flex: 1; min-width: 0; }\r\n.sd-classic:not(#sd-x) .sd-sb-portrait { width: 72px; height: 72px; object-fit: cover; border-radius: 8px; border: 2px solid var(--sd-accent); background: var(--sd-card); flex: none; }\r\n.sd-classic:not(#sd-x) .sd-sb-lists { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: 12px; margin: 6px 0 10px; }\r\n.sd-classic:not(#sd-x) .sd-sb-list { padding: 6px 10px; border: 1px solid var(--sd-line); border-radius: 6px; background: var(--sd-card); }\r\n.sd-classic:not(#sd-x) .sd-sb-list.two { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 14px; align-content: start; }\r\n.sd-classic:not(#sd-x) .sd-sb-list h4 { grid-column: 1 / -1; margin: 0 0 4px; border: none; font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-sb-li { display: flex; align-items: center; gap: 6px; padding: 1px 0; cursor: pointer; color: var(--sd-muted); font-size: 13px; }\r\n.sd-classic:not(#sd-x) .sd-sb-li.prof { color: var(--sd-text); }\r\n.sd-classic:not(#sd-x) .sd-sb-li i { font-size: 8px; color: var(--sd-accent); width: 10px; }\r\n.sd-classic:not(#sd-x) .sd-sb-li span { flex: 1; min-width: 0; }\r\n.sd-classic:not(#sd-x) .sd-sb-li b { font-weight: 600; }\r\n.sd-classic:not(#sd-x) .sd-sb-li:hover { color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-sb-loot { margin: 14px 0 0; width: 100%; height: 34px; border-radius: 6px; border: 1px solid var(--sd-accent); background: var(--sd-accent); color: var(--sd-accent-text); font-weight: 600; cursor: pointer; }\r\n\r\n/* ---------- Module blocks (3.6.0): level, professions, renown, training and charter ---------- */\r\n.sd-classic:not(#sd-x) .sd-mb { display: flex; flex-direction: column; gap: 6px; font-size: calc(13px * var(--sd-scale)); }\r\n.sd-classic:not(#sd-x) .sd-mb-row { display: flex; align-items: baseline; gap: 8px; }\r\n.sd-classic:not(#sd-x) .sd-mb-row strong { font-family: var(--sd-font-title); font-size: calc(20px * var(--sd-title-scale)); }\r\n.sd-classic:not(#sd-x) .sd-mb-sub { color: var(--sd-muted); font-size: calc(12px * var(--sd-scale)); }\r\n.sd-classic:not(#sd-x) .sd-mb-bar { height: 6px; border-radius: 3px; background: color-mix(in oklab, var(--sd-accent) 18%, transparent); overflow: hidden; }\r\n.sd-classic:not(#sd-x) .sd-mb-bar > i { display: block; height: 100%; background: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-mb-actions { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 2px; }\r\n.sd-classic:not(#sd-x) .sd-mb-btn { width: auto; height: auto; padding: 3px 10px; border-radius: 999px; border: 1px solid var(--sd-line); background: var(--sd-card); color: var(--sd-text); cursor: pointer; font-size: calc(12px * var(--sd-scale)); }\r\n.sd-classic:not(#sd-x) .sd-mb-btn:hover { border-color: var(--sd-accent); }\r\n.sd-classic:not(#sd-x) .sd-mb-btn[data-primary] { background: var(--sd-accent); border-color: var(--sd-accent); color: var(--sd-accent-text); font-weight: 600; }\r\n.sd-classic:not(#sd-x) .sd-mb-pills { display: flex; flex-wrap: wrap; gap: 4px; }\r\n.sd-classic:not(#sd-x) .sd-mb-pill { display: inline-block; padding: 1px 8px; border-radius: 999px; border: 1px solid var(--sd-line); background: var(--sd-card); font-size: calc(12px * var(--sd-scale)); }\r\n.sd-classic:not(#sd-x) .sd-mb-list { list-style: none; margin: 0; padding: 0; }\r\n.sd-classic:not(#sd-x) .sd-mb-list li { display: flex; justify-content: space-between; gap: 8px; padding: 2px 0; border-bottom: 1px solid var(--sd-line); }\r\n.sd-classic:not(#sd-x) .sd-mb-list b.neg { color: #c53131; }\r\n.sd-classic:not(#sd-x) .sd-mb-charter { display: flex; align-items: center; gap: 10px; }\r\n.sd-classic:not(#sd-x) .sd-mb-crest { width: 40px; height: 40px; border-radius: 6px; object-fit: contain; border: none; }\r\n.sd-classic:not(#sd-x) .sd-mb-crest.blank { display: grid; place-items: center; background: var(--crest); color: #f3e7c9; font-size: 20px; }\r\n.sd-classic:not(#sd-x) .sd-sb-elite { margin: 12px 0 0; width: 100%; height: 30px; border-radius: 6px; border: 1px dashed var(--sd-border); background: transparent; color: var(--sd-muted); cursor: pointer; }\r\n.sd-classic:not(#sd-x) .sd-sb-elite.on { border-style: solid; border-color: var(--sd-accent); color: var(--sd-text); }\r\n\r\n/* =====================================================================================================================\r\n   Round 2 (3.10.0, \"Custom Sheets - Design.md\"): words on buttons, the details side panel, roll buttons, Notes.\r\n   ===================================================================================================================== */\r\n\r\n/* Rest and inspiration buttons with their words (pills instead of bare round icons). */\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header :is(.inspiration, .sheet-header-buttons > button).sd-labelled {\r\n  display: inline-flex; align-items: center; gap: 6px; width: auto; height: 28px; padding: 0 11px; border-radius: 99px;\r\n  color: var(--sd-text); font: 600 calc(12.5px * var(--sd-scale)) var(--sd-font-body); white-space: nowrap;\r\n}\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sheet-header-buttons > button.sd-labelled > i { color: var(--sd-accent); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .inspiration.sd-labelled::before { color: var(--sd-accent); }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .inspiration.sd-labelled[aria-pressed=\"true\"]::before { color: inherit; }\r\n.dnd5e2.sheet.actor.sd-classic:not(#sd-x) .sd-header .sd-btn-label { font-family: var(--sd-font-body); }\r\n\r\n/* Title bar: every button shows its word (Foundry's ⋮ menu excepted). */\r\n.sd-sheet.sd-classic > .window-header { gap: 4px; }\r\n.sd-sheet.sd-classic > .window-header > .header-control.sd-labelled,\r\n.sd-sheet.sd-classic > .window-header > .sd-title-btn {\r\n  display: inline-flex; align-items: center; gap: 5px; width: auto; min-width: 0; height: 24px; padding: 0 8px; margin: 0;\r\n  border: 1px solid var(--sd-border); border-radius: 6px; background: var(--sd-card); color: var(--sd-text); flex: none;\r\n}\r\n.sd-sheet.sd-classic > .window-header > .header-control.sd-labelled:hover,\r\n.sd-sheet.sd-classic > .window-header > .sd-title-btn:hover { border-color: var(--sd-accent); }\r\n.sd-sheet.sd-classic > .window-header > .sd-title-btn.active { background: var(--sd-accent); border-color: var(--sd-accent); color: var(--sd-accent-text); }\r\n.sd-sheet.sd-classic > .window-header .sd-btn-label {\r\n  font: 600 12px var(--sd-font-body, \"Signika\"), sans-serif; letter-spacing: 0; text-transform: none; line-height: 1;\r\n}\r\n.sd-sheet.sd-classic > .window-header .sd-mode-label { font: 600 12px var(--sd-font-body, \"Signika\"), sans-serif; color: var(--sd-text); margin-right: 6px; white-space: nowrap; }\r\n.sd-sheet.sd-classic.sd-statmode > .window-header > .sd-edit-layout { display: none; }\r\n\r\n/* Labelled roll buttons on rows (Attack, Cast, Use, Drink). */\r\n.sd-classic:not(#sd-x) .sd-use-btn {\r\n  display: inline-flex; align-items: center; justify-content: center; flex: none; width: auto; min-width: 52px; height: 24px; padding: 0 10px; margin: 0 4px 0 0;\r\n  border: 1px solid var(--sd-border); border-radius: 6px; background: var(--sd-card); color: var(--sd-text);\r\n  font: 600 calc(12px * var(--sd-scale)) var(--sd-font-body); line-height: 1; cursor: pointer; box-shadow: none; white-space: nowrap;\r\n}\r\n.sd-classic:not(#sd-x) .sd-use-btn:hover { border-color: var(--sd-accent); color: var(--sd-text); }\r\n.sd-classic:not(#sd-x) .sd-use-btn.is-primary { background: var(--sd-accent); border-color: var(--sd-accent); color: var(--sd-accent-text); }\r\n.sd-classic:not(#sd-x) .sd-use-btn.is-primary:hover { filter: brightness(1.08); color: var(--sd-accent-text); }\r\n.sd-classic:not(#sd-x) .item-controls:has(.sd-use-btn) { width: auto; display: flex; align-items: center; justify-content: flex-end; }\r\n.sd-classic:not(#sd-x) .sd-cv-tools .sd-cv-use { margin: 0; }\r\n/* With the side panel, a name reads as a link to its details. */\r\n.sd-classic.sd-desc-panel:not(#sd-x) :is(.sd-panel-row .item-name .name, .sd-panel-row .name-stacked, .sd-cv-name) { cursor: pointer; }\r\n.sd-classic.sd-desc-panel:not(#sd-x) :is(.sd-panel-row .item-name .title, .sd-panel-row .name-stacked .title, .sd-cv-item):hover { color: var(--sd-accent); text-decoration: underline; text-underline-offset: 2px; }\r\n\r\n/* The details side panel. */\r\n.sd-sheet > .sd-detail {\r\n  position: absolute; top: 36px; right: 0; bottom: 0; z-index: 40; width: min(360px, 90%);\r\n  display: flex; flex-direction: column; background: var(--sd-card); color: var(--sd-text); font-family: var(--sd-font-body);\r\n  border-left: 2px solid var(--sd-accent); box-shadow: -12px 0 30px rgba(0, 0, 0, 0.35);\r\n  transform: translateX(105%); visibility: hidden; transition: transform 0.18s ease, visibility 0s linear 0.18s;\r\n}\r\n.sd-sheet > .sd-detail.open { transform: none; visibility: visible; transition: transform 0.18s ease; }\r\n.sd-detail .sd-detail-head { display: flex; align-items: center; gap: 10px; padding: 10px 12px; background: var(--sd-header); border-bottom: 1px solid var(--sd-border); }\r\n.sd-detail .sd-detail-img { width: 40px; height: 40px; border: 0; border-radius: 8px; object-fit: cover; flex: none; }\r\n.sd-detail .sd-detail-titles { flex: 1; min-width: 0; display: flex; flex-direction: column; }\r\n.sd-detail h2 { margin: 0; padding: 0; border: 0; font: 700 calc(19px * var(--sd-title-scale, 1)) var(--sd-font-title); color: var(--sd-text); line-height: 1.15; }\r\n.sd-detail .sd-detail-sub { color: var(--sd-muted); font-size: 12px; }\r\n.sd-detail .sd-detail-body { flex: 1; min-height: 0; overflow-y: auto; padding: 12px; display: flex; flex-direction: column; gap: 10px; font-size: 13px; line-height: 1.45; }\r\n.sd-detail .sd-detail-facts { display: grid; grid-template-columns: auto 1fr; gap: 3px 12px; margin: 0; }\r\n.sd-detail .sd-detail-facts dt { color: var(--sd-muted); }\r\n.sd-detail .sd-detail-facts dd { margin: 0; color: var(--sd-text); }\r\n.sd-detail .sd-detail-props { list-style: none; display: flex; flex-wrap: wrap; gap: 4px; margin: 0; padding: 0; }\r\n.sd-detail .sd-detail-props li { padding: 1px 8px; border: 1px solid var(--sd-border); border-radius: 99px; font-size: 11.5px; color: var(--sd-muted); }\r\n.sd-detail .sd-detail-text p { margin: 0 0 0.6em; }\r\n.sd-detail .sd-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; padding: 10px 12px; border-top: 1px solid var(--sd-border); }\r\n\r\n/* Notes. */\r\n.sd-classic:not(#sd-x) .sd-notes { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; }\r\n.sd-classic:not(#sd-x) .sd-note { display: flex; flex-direction: column; gap: 4px; }\r\n.sd-classic:not(#sd-x) .sd-note-title { font: 700 calc(13px * var(--sd-title-scale, 1)) var(--sd-font-title); color: var(--sd-accent); text-transform: uppercase; letter-spacing: 0.04em; }\r\n.sd-classic:not(#sd-x) .sd-note textarea { min-height: 220px; resize: vertical; padding: 8px 10px; border: 1px solid var(--sd-border); border-radius: 8px; background: var(--sd-input); color: var(--sd-text); font: 13.5px/1.5 var(--sd-font-body); }\r\n\r\n/* Inventory: words beside the coin icons, the carrying bar and attunement. */\r\n.sd-classic:not(#sd-x) .currency label:has(> i.currency)::after { order: 3; font: 700 11px var(--sd-font-body); color: var(--sd-muted); text-transform: uppercase; margin-left: 2px; }\r\n.sd-classic:not(#sd-x) .currency label:has(> i.pp)::after { content: \"pp\"; }\r\n.sd-classic:not(#sd-x) .currency label:has(> i.gp)::after { content: \"gp\"; }\r\n.sd-classic:not(#sd-x) .currency label:has(> i.ep)::after { content: \"ep\"; }\r\n.sd-classic:not(#sd-x) .currency label:has(> i.sp)::after { content: \"sp\"; }\r\n.sd-classic:not(#sd-x) .currency label:has(> i.cp)::after { content: \"cp\"; }\r\n.sd-classic:not(#sd-x) .currency label { display: inline-flex; align-items: center; gap: 3px; }\r\n.sd-classic:not(#sd-x) .encumbrance .meter .label::before { content: \"Carrying\"; margin-right: 6px; font-weight: 600; }\r\n.sd-classic:not(#sd-x) .attunement::before { content: \"Attuned\"; margin-right: 4px; font: 600 12px var(--sd-font-body); color: var(--sd-muted); }\r\n.sd-classic:not(#sd-x) .currency [data-action=\"currency\"] { display: inline-flex; align-items: center; gap: 5px; width: auto; }\r\n.sd-classic:not(#sd-x) .currency .sd-btn-label { font: 600 12px var(--sd-font-body); color: var(--sd-text); }\r\n\r\n/* =====================================================================================================================\r\n   Block settings (3.11.0): Settings menu in Edit layout, folding any time, compact rows, height limits, hidden rows.\r\n   ===================================================================================================================== */\r\n.sd-classic:not(#sd-x) .sd-block { position: relative; }\r\n.sd-classic:not(#sd-x) .sd-block li[hidden], .sd-classic:not(#sd-x) .sd-block .items-section[hidden] { display: none !important; }\r\n\r\n/* The Settings button and menu (Edit layout). */\r\n.sd-classic:not(#sd-x) .sd-bset-wrap { position: relative; margin-left: auto; }\r\n.sd-classic:not(#sd-x) .sd-bset-btn {\r\n  display: inline-flex; align-items: center; gap: 5px; width: auto; height: 22px; padding: 0 8px; margin: 0 4px 0 0;\r\n  border: 1px solid var(--sd-border); border-radius: 6px; background: var(--sd-card); color: var(--sd-text);\r\n  font: 600 11.5px var(--sd-font-body); line-height: 1; cursor: pointer; box-shadow: none;\r\n}\r\n.sd-classic:not(#sd-x) .sd-bset-btn:hover { border-color: var(--sd-accent); }\r\n.sd-bset-menu.sd-floating {\r\n  position: fixed; z-index: 200; width: 250px; max-height: 70vh; overflow-y: auto; padding: 8px 10px 10px;\r\n  background: var(--sd-card); color: var(--sd-text); border: 1px solid var(--sd-border); border-radius: 10px;\r\n  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45); font: 400 12.5px var(--sd-font-body); text-transform: none; letter-spacing: 0; cursor: default;\r\n}\r\n.sd-bset-menu.sd-floating[hidden] { display: none; }\r\n.sd-bset-menu.sd-floating .sd-bset-title { font: 700 13px var(--sd-font-body); margin-bottom: 2px; }\r\n.sd-bset-menu.sd-floating h4 { margin: 8px 0 3px; padding: 0; border: 0; font: 700 10.5px var(--sd-font-body); text-transform: uppercase; letter-spacing: 0.06em; color: var(--sd-muted); }\r\n.sd-bset-menu.sd-floating label { display: flex; align-items: center; gap: 6px; margin: 2px 0; color: var(--sd-text); font-size: 12.5px; cursor: pointer; }\r\n.sd-bset-menu.sd-floating input { margin: 0; accent-color: var(--sd-accent); flex: none; }\r\n.sd-bset-menu.sd-floating .sd-bset-radios { display: flex; flex-direction: column; }\r\n.sd-bset-menu.sd-floating .sd-bset-reset { display: inline-flex; align-items: center; gap: 5px; width: auto; margin-top: 8px; padding: 2px 8px; height: 24px; border: 1px solid var(--sd-border); border-radius: 6px; background: transparent; color: var(--sd-muted); font: 600 11.5px var(--sd-font-body); }\r\n\r\n/* Folding: a small button at the corner of every block; a folded block is just its name. */\r\n.sd-classic:not(#sd-x) .sd-block > .sd-fold {\r\n  position: absolute; top: 4px; right: 4px; z-index: 3; width: 22px; height: 22px; padding: 0; margin: 0; display: grid; place-items: center;\r\n  border: 1px solid transparent; border-radius: 6px; background: transparent; color: var(--sd-muted); font-size: 11px; opacity: 0; transition: opacity 0.12s; box-shadow: none;\r\n}\r\n.sd-classic:not(#sd-x) .sd-block:hover > .sd-fold, .sd-classic:not(#sd-x) .sd-block > .sd-fold:focus-visible { opacity: 1; }\r\n.sd-classic:not(#sd-x) .sd-block > .sd-fold:hover { border-color: var(--sd-border); background: var(--sd-card); color: var(--sd-text); }\r\n.sd-classic:not(#sd-x) .sd-block.sd-collapsed > :not(.sd-fold-title) { display: none !important; }\r\n.sd-classic:not(#sd-x) .sd-block > .sd-fold-title {\r\n  display: flex; align-items: center; gap: 8px; width: 100%; height: auto; min-height: 30px; padding: 4px 10px; margin: 0;\r\n  border: 1px dashed var(--sd-border); border-radius: 8px; background: transparent; color: var(--sd-muted);\r\n  font: 700 calc(13px * var(--sd-title-scale, 1)) var(--sd-font-title); text-transform: uppercase; letter-spacing: 0.04em; text-align: left; box-shadow: none; cursor: pointer;\r\n}\r\n.sd-classic:not(#sd-x) .sd-block > .sd-fold-title:hover { color: var(--sd-text); border-color: var(--sd-accent); }\r\n\r\n/* Height limits: the block scrolls inside. */\r\n.sd-classic:not(#sd-x) .sd-block.sd-limited > .sd-block-body { max-height: var(--sd-block-max); overflow-y: auto; }\r\n\r\n/* Compact rows. */\r\n.sd-classic:not(#sd-x) .sd-block.sd-compact { font-size: 0.9em; }\r\n.sd-classic:not(#sd-x) .sd-block.sd-compact :is(li.item .item-row, li[data-key], li[data-ability], .sd-cv-row) { min-height: 0; padding-top: 1px; padding-bottom: 1px; }\r\n.sd-classic:not(#sd-x) .sd-block.sd-compact :is(.item-image, .sd-cv-img img, figure img) { width: 22px; height: 22px; }\r\n.sd-classic:not(#sd-x) .sd-block.sd-compact .subtitle, .sd-classic:not(#sd-x) .sd-block.sd-compact .sd-cv-sub { display: none; }\r\n\r\n.sd-bset-wrap > .sd-bset-menu { display: none; }\r\n.sd-bset-menu.sd-floating input[type=\"checkbox\"], .sd-bset-menu.sd-floating input[type=\"radio\"] {\n  appearance: auto; -webkit-appearance: auto; width: 14px; height: 14px; min-width: 0; margin: 0; padding: 0; border: 0; background: none; box-shadow: none; accent-color: var(--sd-accent);\n}\n.sd-bset-menu.sd-floating input[type=\"checkbox\"]::before, .sd-bset-menu.sd-floating input[type=\"checkbox\"]::after,\n.sd-bset-menu.sd-floating input[type=\"radio\"]::before, .sd-bset-menu.sd-floating input[type=\"radio\"]::after { content: none; display: none; }\n\n/* NPC statblock (3.13.0): labelled roll buttons, Heal / Damage, Roll recharge. */\n.sd-classic:not(#sd-x) .sd-statblock .sd-sb-btns { display: inline-flex; flex-wrap: wrap; gap: 4px; vertical-align: baseline; }\n.sd-classic:not(#sd-x) .sd-statblock .sd-sb-btn {\n  display: inline-flex; align-items: center; gap: 5px; width: auto; height: 24px; padding: 0 10px; margin: 0;\n  border: 1px solid var(--sd-border); border-radius: 6px; background: var(--sd-card); color: var(--sd-text);\n  font: 600 12px var(--sd-font-body); line-height: 1; cursor: pointer; box-shadow: none; white-space: nowrap; font-style: normal;\n}\n.sd-classic:not(#sd-x) .sd-statblock .sd-sb-btn:hover { border-color: var(--sd-accent); }\n.sd-classic:not(#sd-x) .sd-statblock .sd-sb-btn.heal { color: var(--sd-hp, #3aa35b); border-color: var(--sd-hp, #3aa35b); }\n.sd-classic:not(#sd-x) .sd-statblock .sd-sb-btn.dmg { color: var(--sd-accent); border-color: var(--sd-accent); }\n.sd-classic:not(#sd-x) .sd-statblock .sd-sb-hpadj { display: inline-flex; align-items: center; gap: 4px; margin-left: 10px; vertical-align: middle; }\n.sd-classic:not(#sd-x) .sd-statblock .sd-sb-hpamt { width: 48px; height: 24px; text-align: center; background: var(--sd-input); color: var(--sd-text); border: 1px solid var(--sd-border); border-radius: 6px; }\n.sd-classic:not(#sd-x) .sd-statblock .sd-sb-uses .sd-sb-btn { margin-left: 4px; vertical-align: middle; }\n.sd-classic:not(#sd-x) .sd-statblock .sd-sb-name { cursor: pointer; }\n.sd-classic:not(#sd-x) .sd-statblock .sd-sb-name:hover { text-decoration: underline; text-underline-offset: 2px; }\n\n/* Classic arrangement (3.15.0): two columns, stats and traits | actions; stacked when narrow. */\n.sd-classic:not(#sd-x) .sd-statblock .sd-sb-cols { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 28px; align-items: start; }\n.sd-classic:not(#sd-x) .sd-statblock .sd-sb-cols.one { grid-template-columns: minmax(0, 1fr); }\n.sd-classic:not(#sd-x) .sd-statblock .sd-sb-col { min-width: 0; }\n.sd-classic:not(#sd-x) .sd-statblock .sd-sb-col > .sd-sb-section:first-child { margin-top: 0; }\n.sd-classic:not(#sd-x) .sd-statblock .sd-sb-pair { display: flex; flex-wrap: wrap; column-gap: 26px; }\n.sd-classic:not(#sd-x) .sd-statblock .sd-sb-more:not(:empty) { margin-top: 14px; padding-top: 8px; border-top: 1px solid var(--sd-line); }\n.sd-classic:not(#sd-x) .sd-statblock .sd-sb-all > .sd-sb-lists { margin-top: 8px; }\n.sd-classic:not(#sd-x) .sd-statblock :is(.sd-sb-pill, .sd-sb-desc .roll-link-group:not([data-type=\"item\"]) a.roll-link, .sd-sb-desc a.roll-link-group:not([data-type=\"item\"]) .roll-link, .sd-sb-desc a.roll-link-group.roll-link:not([data-type=\"item\"])) { display: inline-block; height: auto; min-height: 0; width: auto; margin: 0; border: 1px solid var(--sd-accent); border-radius: 5px; padding: 0 5px; background: var(--sd-card); color: var(--sd-accent); font-family: var(--sd-font-title); font-weight: 700; font-size: .95em; line-height: 1.35; white-space: nowrap; cursor: pointer; text-decoration: none; }\n.sd-classic:not(#sd-x) .sd-statblock :is(.sd-sb-pill, .sd-sb-desc .roll-link-group:not([data-type=\"item\"]) a.roll-link, .sd-sb-desc a.roll-link-group:not([data-type=\"item\"]) .roll-link, .sd-sb-desc a.roll-link-group.roll-link:not([data-type=\"item\"])):hover { background: var(--sd-accent); color: var(--sd-accent-text); }\n.sd-classic:not(#sd-x) .sd-statblock .sd-sb-desc :is(.roll-link, .roll-link-group) > i { display: none; }\n@container sd-statblock (max-width: 600px) {\n  .sd-classic:not(#sd-x) .sd-statblock .sd-sb-cols { grid-template-columns: minmax(0, 1fr); }\n  .sd-classic:not(#sd-x) .sd-statblock .sd-sb-col + .sd-sb-col { margin-top: 14px; }\n}\n\r\n/* dnd5e's formula switches (λ) do nothing outside edit mode: hide them there. */\r\n.sd-classic:not(#sd-x) formula-input[disabled] > button, .sd-classic:not(#sd-x) formula-input > button[disabled] { display: none; }\r\n\n/* ---------- Passive senses block (any layout) ---------- */\n.sd-classic:not(#sd-x) .sd-senses-list { margin: 0; padding: 0; list-style: none; }\n.sd-classic:not(#sd-x) .sd-senses-list li { display: flex; align-items: center; gap: 8px; min-height: 26px; }\n.sd-classic:not(#sd-x) .sd-senses-num { display: grid; place-items: center; flex: none; width: 32px; height: 26px; border-right: 1px solid var(--sd-border); font-family: var(--sd-font-title); font-size: calc(15px * var(--sd-title-scale)); font-weight: 600; }\n.sd-classic:not(#sd-x) .sd-senses-lbl { min-width: 0; font-size: calc(11px * var(--sd-scale)); font-weight: 600; text-transform: uppercase; line-height: 1.15; color: var(--sd-text); }\n.sd-classic:not(#sd-x) .sd-senses-extra { margin: 7px 0 0; text-align: center; font-size: calc(12.5px * var(--sd-scale)); color: var(--sd-text); }\r\n\r\n/* Foundry's own icons (.svg) are white line art: on a light theme they need a dark tile to show */\r\n.sd-classic.theme-light:not(#sd-x) :is(.sd-cv-img, .items-section, .items-list, .item-list) img[src$=\".svg\"] { background: #3a3f46; border-radius: 4px; }\r\n","styles/ddb.css":"/* =====================================================================\n   The \"D&D Beyond\" frame (layout.frame === \"ddb\", blocks.js FRAMES).\n   Everything here is scoped to .sd-ddb, so other layouts are untouched.\n   Colours come from the player's look, like the rest of the sheet.\n   ===================================================================== */\n.sd-classic.sd-ddb:not(#sd-x) .sd-root { container: sd-root / inline-size; }\n\n/* The framed boxes everything sits in, with the title centred underneath */\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) :is(.sd-sidebar .sd-block, .sd-panelbox) {\n  background: var(--sd-card);\n  border: 1px solid var(--sd-border);\n  border-radius: 8px;\n}\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar .sd-block { display: flex; flex-direction: column; padding: 10px 10px 7px; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar .sd-block filigree-box { display: flex; flex-direction: column; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar :is(.sd-block-title, .sd-block filigree-box > h3) {\n  order: 9; justify-content: center; margin: 8px 0 0; padding: 0; border: none;\n  font-family: var(--sd-font-title); font-size: calc(13px * var(--sd-title-scale)); font-weight: 700; text-transform: uppercase; letter-spacing: .02em;\n}\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar :is(.sd-block-title, .sd-block filigree-box > h3) :is(i, dnd5e-icon) { display: none; }\n\n/* ---------- Header: name, rests, then the abilities row ---------- */\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-root > .sd-header { row-gap: 12px; padding-bottom: 12px; grid-template-areas: \"portrait identity identity\" \"abilities abilities abilities\"; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-root > .sd-header:has(> .sd-hrow-top > .sd-widget) { grid-template-areas: \"portrait identity vitals\" \"abilities abilities abilities\"; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-identity { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 3px 14px; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-identity > :is(.sd-name, .sd-meta-row, .sd-levelup) { grid-column: 1; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-identity > .sd-levelup { justify-self: start; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-identity > .sd-actions { grid-column: 2; grid-row: 1 / span 2; margin: 0; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-header .document-name { font-size: calc(26px * var(--sd-title-scale)); font-weight: 700; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-meta-row { gap: 6px; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-species { color: var(--sd-muted); font-size: calc(13px * var(--sd-scale)); font-weight: 600; white-space: nowrap; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-species::after { content: \"·\"; margin-left: 6px; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-header .sheet-header-buttons > button.sd-labelled {\n  border-color: var(--sd-accent); border-radius: 4px; text-transform: uppercase; font-size: calc(11.5px * var(--sd-scale)); font-weight: 700;\n}\n\n.sd-classic.sd-ddb:not(#sd-x) .sd-hrow-strip { --sd-box-h: 92px; align-items: stretch; gap: 8px; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-hrow-strip > .sd-w-abilities { flex: 1 1 510px; max-width: 580px; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-hrow-strip > .sd-stat:not(.sd-stat-hpBox, .is-medium) { flex: 0 1 84px; min-width: 76px; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-hrow-strip > .sd-stat { height: auto; min-height: var(--sd-box-h); }\n.sd-classic.sd-ddb:not(#sd-x) .sd-hrow-strip > .sd-stat-hpBox { flex: 1 1 290px; margin-left: auto; max-width: 370px; }\n\n/* Ability boxes: the word, the big modifier, the score in a pill on the bottom edge */\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-header .ability-score,\n.dnd5e2.sheet.actor.sd-classic.sd-ddb.sd-big-score:not(#sd-x) .sd-header .ability-score {\n  display: flex; flex-direction: column; align-items: center; justify-content: space-between;\n  height: calc(var(--sd-box-h, 92px) - 11px); margin-bottom: 11px; padding: 8px 4px 0;\n}\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-header .ability-score .label { align-self: stretch; width: 100%; font-size: 0; letter-spacing: 0; text-align: center; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-header .ability-score .label::after { content: attr(data-full); font-size: calc(10px * var(--sd-scale)); font-weight: 700; text-transform: uppercase; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-header .ability-score :is(.mod, .score) { align-self: center; justify-self: center; text-align: center; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x):not(.sd-big-score) .sd-header .ability-score .mod,\n.dnd5e2.sheet.actor.sd-classic.sd-ddb.sd-big-score:not(#sd-x) .sd-header .ability-score .score {\n  display: flex; align-items: center; justify-content: center; order: 1; flex: 1; width: auto; min-width: 0; height: auto; padding: 0; border: none; background: none;\n  font-family: var(--sd-font-title); font-size: calc(30px * var(--sd-title-scale)); font-weight: 500; line-height: 1;\n}\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x):not(.sd-big-score) .sd-header .ability-score .score,\n.dnd5e2.sheet.actor.sd-classic.sd-ddb.sd-big-score:not(#sd-x) .sd-header .ability-score .mod {\n  display: flex; align-items: center; justify-content: center; order: 2; flex: none; width: auto; min-width: 42px; height: 22px; margin: 0 0 -11px; padding: 0 8px;\n  border: 1px solid var(--sd-border); border-radius: 11px; background: var(--sd-bg);\n  font-family: var(--sd-font-title); font-size: calc(15px * var(--sd-title-scale)); font-weight: 600; line-height: 1;\n}\n\n/* Proficiency, speed, inspiration: a word above and a word below the number */\n.sd-classic.sd-ddb:not(#sd-x) .sd-stat:is(.sd-stat-proficiency, .sd-stat-speed, .sd-stat-inspiration, .sd-stat-initiative, .sd-stat-ac) { align-items: center; justify-content: space-between; text-align: center; padding: 8px 6px; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-stat:is(.sd-stat-proficiency, .sd-stat-speed, .sd-stat-inspiration, .sd-stat-initiative, .sd-stat-ac, .sd-stat-defenses, .sd-stat-conditions) > .sd-stat-label,\n.sd-classic.sd-ddb:not(#sd-x) .sd-stat:is(.sd-stat-proficiency, .sd-stat-speed, .sd-stat-inspiration, .sd-stat-ac)::after {\n  font-family: var(--sd-font-body); font-size: calc(10px * var(--sd-scale)); font-weight: 700; line-height: 1; text-transform: uppercase; letter-spacing: 0; color: var(--sd-muted);\n}\n.sd-classic.sd-ddb:not(#sd-x) .sd-stat-proficiency::after { content: \"Bonus\"; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-stat-speed::after { content: \"Speed\"; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-stat-speed .sd-wv { flex-wrap: wrap; justify-content: center; white-space: normal; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-stat-speed .sd-wv-extra { flex-basis: 100%; font-size: 9.5px; line-height: 1.1; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-stat-inspiration::after { content: \"Inspiration\"; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-header .sd-stat-inspiration .inspiration { width: 44px; height: 36px; padding: 0; justify-content: center; border-radius: 6px; background: var(--sd-bg); }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-header .sd-stat-inspiration .inspiration .sd-btn-label { display: none; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-header .sd-stat-inspiration .inspiration::before { font-size: 18px; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-header .sd-stat-inspiration .inspiration[aria-pressed=\"true\"] { background: var(--sd-accent); }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-stat-proficiency .sd-wv-num { font-weight: 500; }\n\n/* Hit points */\n.sd-classic.sd-ddb:not(#sd-x) .sd-hpbox { height: 100%; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-hpbox-ctl { justify-content: space-between; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-hpbox-nums { justify-content: space-evenly; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-hpbox-title { font-weight: 700; letter-spacing: 0; font-size: calc(11px * var(--sd-scale)); color: var(--sd-text); }\n.sd-classic.sd-ddb:not(#sd-x) .sd-hpbox.is-dying .sd-wdeath { flex: 1; justify-content: center; gap: 12px; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-hpbox.is-dying .sd-wdeath-roll { width: 38px; height: 38px; font-size: 17px; }\n\n/* ---------- Saves, senses and proficiencies ---------- */\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-body { padding: 10px 12px 12px; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar { padding: 0 4px 0 0; scrollbar-width: thin; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar > .sd-column { gap: 10px; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar.sd-side-two { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; align-items: start; }\n\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar .sd-block .saves > ul { gap: 6px; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar .sd-block .saves li {\n  grid-template-columns: 12px minmax(0, 1fr) auto; gap: 5px; min-height: 32px; padding: 0 3px 0 6px; border: 1px solid var(--sd-border); border-radius: 16px; background: var(--sd-bg);\n}\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar .sd-block .saves li .full.name { display: none; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar .sd-block .saves li .abbr { display: block; text-align: left; text-transform: uppercase; font-family: var(--sd-font-body); font-size: calc(12px * var(--sd-scale)); font-weight: 600; color: var(--sd-text); }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar .sd-block .saves li .bonus,\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar .sd-block :is(.skills, .tools) li .bonus {\n  display: inline-flex; align-items: center; justify-content: center; min-width: 32px; height: 24px; padding: 0 4px;\n  border: 1px solid var(--sd-border); border-radius: 5px; background: var(--sd-card); font-family: var(--sd-font-title); font-size: calc(15px * var(--sd-title-scale)); font-weight: 600;\n}\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar .sd-block .saves li .bonus { border-radius: 12px; }\n\n.sd-classic.sd-ddb:not(#sd-x) .sd-senses-list { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 5px; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-senses-list li { display: flex; align-items: center; gap: 8px; margin: 0; padding: 0 8px 0 0; border: 1px solid var(--sd-border); border-radius: 5px; background: var(--sd-bg); overflow: hidden; }\n\n/* Proficiencies and training: words separated by commas, as D&D Beyond writes them (boxes come back while editing) */\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x, .sd-editmode) .sd-block-traits .sd-shown-elsewhere { display: none; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar .sd-block-traits > .sd-block-body::after {\n  content: \"Proficiencies & Training\"; display: block; margin-top: 8px; text-align: center; font-family: var(--sd-font-title);\n  font-size: calc(13px * var(--sd-title-scale)); font-weight: 700; text-transform: uppercase; letter-spacing: .02em;\n}\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar .pills-group { margin: 0; padding: 7px 0; border-bottom: 1px solid var(--sd-line); }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar .sd-block .pills-group + .pills-group { margin-top: 0; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar .sd-block .pills-group > h3 {\n  margin: 0 0 3px; padding: 0; border: none; font-family: var(--sd-font-title); font-size: calc(12.5px * var(--sd-title-scale)); font-weight: 700; text-transform: uppercase;\n}\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar .sd-block .pills-group > h3 :is(i:not([data-action], button *), dnd5e-icon) { display: none; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x, .sd-editmode) .sd-sidebar .pills-group ul.pills { display: block; margin: 0; padding: 0; font-size: calc(12.5px * var(--sd-scale)); line-height: 1.4; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x, .sd-editmode) .sd-sidebar .pills-group .pill { display: inline; padding: 0; margin: 0; border: none; border-radius: 0; background: none; font-size: inherit; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x, .sd-editmode) .sd-sidebar .pills-group .pill .separator { font-size: 0; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x, .sd-editmode) .sd-sidebar .pills-group .pill .separator::after { content: \" \"; font-size: 12.5px; }\n\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x, .sd-editmode) .sd-sidebar .pills-group .pill > :not(i) { display: inline; font: inherit; font-weight: 400; text-transform: none; letter-spacing: 0; color: var(--sd-text); }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x, .sd-editmode) .sd-sidebar .pills-group .pill > i { display: inline-block; position: static; margin: 0 1px 0 0; font-size: 10px; color: var(--sd-accent); }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x, .sd-editmode) .sd-sidebar .pills-group .pill:not(:last-child) > :last-child::after { content: \",\"; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar .sd-block :is(filigree-box > h3, .pills-group > h3, .sd-block-title) span { text-transform: uppercase; }\n\n/* ---------- Skills ---------- */\n.sd-skill-head { display: none; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar .sd-block .skills :is(.sd-skill-head, li),\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar .sd-block .tools li {\n  display: grid; grid-template-columns: 26px 30px minmax(0, 1fr) auto; align-items: center; gap: 4px;\n}\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar .sd-block :is(.skills, .tools) li { min-height: 30px; padding: 2px 0; margin: 0; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar .sd-block .skills li > proficiency-cycle { justify-self: center; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar .sd-block :is(.skills, .tools) li .ability { font-size: calc(11px * var(--sd-scale)); }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar .sd-block :is(.skills, .tools) li .name { font-size: calc(13px * var(--sd-scale)); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; border-bottom: none; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-sidebar .sd-block .skills li .passive { display: none; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-skill-head { padding: 0 0 4px; border-bottom: 1px solid var(--sd-border); font-size: calc(9.5px * var(--sd-scale)); font-weight: 700; text-transform: uppercase; color: var(--sd-muted); }\n.sd-classic.sd-ddb:not(#sd-x) .sd-skill-head span:first-child { text-align: center; }\n\n/* Editing adds a gear to every row */\n.dnd5e2.sheet.actor.sd-classic.sd-ddb.sd-editmode:not(#sd-x) .sd-sidebar .sd-block .saves > ul { grid-template-columns: minmax(0, 1fr); }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb.sd-editmode:not(#sd-x) .sd-sidebar .sd-block .saves li { grid-template-columns: 12px minmax(0, 1fr) auto auto; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb.sd-editmode:not(#sd-x) .sd-sidebar .sd-block :is(.skills, .tools) li { grid-template-columns: 26px 30px minmax(0, 1fr) auto 16px; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb.sd-editmode:not(#sd-x) .sd-sidebar .sd-block :is(.saves, .skills, .tools) li .config-button { position: static; width: 16px; margin: 0; padding: 0; }\n\n/* ---------- Right side: initiative, armor, defenses, conditions; then the tabs in one framed panel ---------- */\n.sd-classic.sd-ddb:not(#sd-x) .sd-mainwrap { display: flex; flex-direction: column; gap: 10px; min-width: 0; height: 100%; min-height: 0; padding-left: 3px; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-header.sd-mainhead { display: block; padding: 0; background: none; border: none; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-header.sd-mainhead[hidden] { display: none; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-mainhead .sd-hrow-extra { align-items: stretch; flex-wrap: wrap; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-mainhead .sd-hrow-extra > .sd-stat { min-height: 74px; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-mainhead .sd-hrow-extra > :is(.sd-stat-initiative, .sd-stat-ac) { flex: 0 0 82px; min-width: 0; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-mainhead .sd-hrow-extra > :is(.sd-stat-defenses, .sd-stat-conditions) { flex: 1 1 170px; justify-content: flex-start; gap: 7px; padding: 8px 10px; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-stat-initiative .sd-wv { flex: 1; display: grid; place-items: center; }\n/* Armor class in a shield */\n.sd-classic.sd-ddb:not(#sd-x) .sd-stat-ac { isolation: isolate; border: none; background: none; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-stat-ac::before { content: \"\"; position: absolute; inset: 0; z-index: -1; background: linear-gradient(var(--sd-card), var(--sd-card)) padding-box; clip-path: polygon(50% 0, 62% 6%, 100% 12%, 98% 58%, 84% 82%, 50% 100%, 16% 82%, 2% 58%, 0 12%, 38% 6%); }\n.sd-classic.sd-ddb:not(#sd-x) .sd-stat-ac { background: var(--sd-border); clip-path: polygon(50% 0, 62% 6%, 100% 12%, 98% 58%, 84% 82%, 50% 100%, 16% 82%, 2% 58%, 0 12%, 38% 6%); }\n.sd-classic.sd-ddb:not(#sd-x) .sd-stat-ac::before { inset: 2px; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-stat-ac > .sd-stat-label { margin-top: 4px; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-mainhead .sd-hrow-extra > .sd-stat-ac::after { content: \"Class\"; font-size: calc(9.5px * var(--sd-scale)); margin-bottom: 9px; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-wdef { display: flex; flex-direction: column; gap: 3px; min-width: 0; font-size: calc(12.5px * var(--sd-scale)); }\n.sd-classic.sd-ddb:not(#sd-x) .sd-wdef-line { display: flex; align-items: baseline; gap: 6px; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-wdef-line i { color: var(--sd-accent); font-size: 11px; width: 13px; text-align: center; }\n\n.sd-classic.sd-ddb:not(#sd-x) .sd-panelbox { flex: 1; min-height: 0; display: flex; flex-direction: column; overflow: hidden; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-panelbox > .main-content { position: static; inset: auto; flex: 1; min-height: 0; height: auto; display: block; margin: 0; padding: 0; background: none; border: none; overflow: hidden; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-tabs { padding: 0 10px; background: none; border-bottom: 1px solid var(--sd-border); }\n.sd-classic.sd-ddb:not(#sd-x) .sd-tab { padding: 11px 8px 9px; font-family: var(--sd-font-title); font-size: calc(13px * var(--sd-title-scale)); font-weight: 700; text-transform: uppercase; }\n.sd-classic.sd-ddb:not(#sd-x, .sd-arranging) .sd-tab > i { display: none; }\n\n/* Actions: small square filters, boxed hit and damage, and D&D Beyond's column order */\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-block-actions > .sd-block-title { display: none; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-cv-chip { height: 24px; padding: 0 9px; border-radius: 4px; font-family: var(--sd-font-title); font-size: calc(11.5px * var(--sd-scale)); font-weight: 700; text-transform: uppercase; background: var(--sd-bg); }\n.sd-classic.sd-ddb:not(#sd-x) .sd-cv-chip.active { background: var(--sd-accent); }\n.sd-classic.sd-ddb:not(#sd-x) .sd-cv-count { display: none; }\n.sd-classic.sd-ddb:not(#sd-x) :is(.sd-cv-head, .sd-cv-row) { grid-template-columns: minmax(0, 1fr) 60px 96px 128px 54px 66px; }\n.sd-classic.sd-ddb:not(#sd-x) :is(.sd-cv-row > .rng, .sd-cv-head > :nth-child(4)) { order: 1; }\n.sd-classic.sd-ddb:not(#sd-x) :is(.sd-cv-row > .hit, .sd-cv-head > :nth-child(2)) { order: 2; }\n.sd-classic.sd-ddb:not(#sd-x) :is(.sd-cv-row > .dmg, .sd-cv-head > :nth-child(3)) { order: 3; }\n.sd-classic.sd-ddb:not(#sd-x) :is(.sd-cv-row > .uses, .sd-cv-head > :nth-child(5)) { order: 4; }\n.sd-classic.sd-ddb:not(#sd-x) :is(.sd-cv-row > .sd-cv-tools, .sd-cv-head > :nth-child(6)) { order: 5; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-cv-desc { order: 6; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-cv-head { border-bottom: 1px solid var(--sd-border); }\n.sd-classic.sd-ddb:not(#sd-x) .sd-cv-title { font-size: calc(14px * var(--sd-title-scale)); font-weight: 700; text-transform: uppercase; color: var(--sd-accent); }\n.sd-classic.sd-ddb:not(#sd-x) .sd-cv-col { font-size: 9.5px; font-weight: 700; text-transform: uppercase; }\n.sd-classic.sd-ddb:not(#sd-x) .sd-cv-val:is(.hit, .dmg):not([data-none]) { justify-self: center; max-width: 100%; padding: 4px 8px; border: 1px solid var(--sd-border); border-radius: 5px; background: var(--sd-bg); }\n.sd-classic.sd-ddb:not(#sd-x) .sd-cv-val.hit { font-size: calc(15px * var(--sd-title-scale)); font-weight: 600; }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-page .sd-block .items-header { border-bottom: 1px solid var(--sd-border); }\n.dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-page .sd-block .items-header h3 { font-size: calc(14px * var(--sd-title-scale)); font-weight: 700; text-transform: uppercase; color: var(--sd-accent); }\n\n/* ---------- Narrower windows: one side column, then everything stacked ---------- */\n@container sd-root (max-width: 1000px) {\n  .sd-classic.sd-ddb:not(#sd-x) .sd-sidebar.sd-side-two { grid-template-columns: minmax(0, 1fr); }\n  .dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-body.sd-has-sidebar { grid-template-columns: min(var(--sd-side-w, 250px), 250px) 7px minmax(0, 1fr); }\n  .sd-classic.sd-ddb:not(#sd-x) :is(.sd-cv-head, .sd-cv-row) { grid-template-columns: minmax(0, 1fr) 48px 82px 104px 46px 62px; column-gap: 5px; }\n}\n@container sd-root (max-width: 680px) {\n  .dnd5e2.sheet.actor.sd-classic.sd-ddb:not(#sd-x) .sd-body.sd-has-sidebar { grid-template-columns: minmax(0, 1fr); height: auto; overflow-y: auto; align-content: start; gap: 10px; }\n  .sd-classic.sd-ddb:not(#sd-x) .sd-divider { display: none; }\n  .sd-classic.sd-ddb:not(#sd-x) .sd-sidebar { order: 2; height: auto; overflow: visible; }\n  .sd-classic.sd-ddb:not(#sd-x) .sd-mainwrap { height: auto; }\n  .sd-classic.sd-ddb:not(#sd-x) .sd-page { height: auto; overflow: visible; }\n}\n/* The actions list itself gets narrow: range and uses drop out (sheet.css hides them) */\n@container (max-width: 560px) {\n  .sd-classic.sd-ddb:not(#sd-x) .sd-block-actions :is(.sd-cv-head, .sd-cv-row) { grid-template-columns: minmax(0, 1fr) 84px 118px 74px; }\n}\n","styles/config.css":"/* Classic Sheets — customization window */\n#sd-classic-sheets-config .window-content { padding: 0; }\n#sd-classic-sheets-config .sd-config-body { display: flex; flex-direction: column; height: 100%; min-height: 0; }\n#sd-classic-sheets-config .sd-panels { display: flex; flex-wrap: wrap; gap: 2px; padding: 8px 10px 0; border-bottom: 2px solid var(--color-warm-2, #ff6400); }\n#sd-classic-sheets-config .sd-panels a { padding: 5px 10px; border-radius: 4px 4px 0 0; background: rgb(127 127 127 / .12); cursor: pointer; white-space: nowrap; }\n#sd-classic-sheets-config .sd-panels a.active { background: var(--color-warm-2, #ff6400); color: #fff; }\n#sd-classic-sheets-config .sd-scope { display: flex; gap: 16px; padding: 8px 12px; background: rgb(127 127 127 / .08); border-bottom: 1px solid rgb(127 127 127 / .25); }\n#sd-classic-sheets-config .sd-scope label { display: flex; align-items: center; gap: 4px; }\n#sd-classic-sheets-config .sd-panel { flex: 1; min-height: 0; overflow-y: auto; padding: 10px 14px; }\n#sd-classic-sheets-config .sd-panel h3 { margin: 14px 0 6px; border-bottom: 1px solid rgb(127 127 127 / .4); font-size: 15px; }\n#sd-classic-sheets-config .sd-panel h3 small { font-weight: normal; opacity: .7; }\n#sd-classic-sheets-config .form-group { display: flex; align-items: center; gap: 8px; margin: 6px 0; }\n#sd-classic-sheets-config .form-group > label { flex: 0 0 140px; }\n#sd-classic-sheets-config .form-group > select, #sd-classic-sheets-config .form-group > input[type=text] { flex: 1; }\n#sd-classic-sheets-config .form-group > input[type=range] { flex: 1; }\n#sd-classic-sheets-config .sd-val { width: 48px; text-align: right; font-variant-numeric: tabular-nums; }\n#sd-classic-sheets-config .sd-colors { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px 14px; margin: 8px 0; }\n#sd-classic-sheets-config .sd-color { display: flex; align-items: center; gap: 8px; }\n#sd-classic-sheets-config .sd-color input[type=color] { width: 36px; height: 24px; padding: 0; border: 1px solid rgb(127 127 127 / .5); border-radius: 4px; background: none; flex: none; }\n#sd-classic-sheets-config .sd-check { display: flex; align-items: center; gap: 6px; margin: 4px 0; }\n#sd-classic-sheets-config .sd-own { padding: 6px 8px; border: 1px dashed rgb(127 127 127 / .5); border-radius: 4px; margin-bottom: 8px; }\n#sd-classic-sheets-config .sd-sections { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2px 14px; }\n#sd-classic-sheets-config .sd-tab-list { list-style: none; margin: 0; padding: 0; }\n#sd-classic-sheets-config .sd-tab-row { display: flex; align-items: center; gap: 8px; padding: 3px 0; border-bottom: 1px solid rgb(127 127 127 / .2); }\n#sd-classic-sheets-config .sd-tab-row.is-hidden input[type=text] { opacity: .5; text-decoration: line-through; }\n#sd-classic-sheets-config .sd-tab-row input[type=text] { flex: 1; }\n#sd-classic-sheets-config .sd-move { display: flex; gap: 2px; }\n#sd-classic-sheets-config .sd-move button { width: 26px; height: 24px; padding: 0; line-height: 1; }\n#sd-classic-sheets-config .sd-sizes { width: 100%; margin-top: 6px; }\n#sd-classic-sheets-config .sd-sizes input { width: 90px; }\n#sd-classic-sheets-config .sd-font-sample { font-size: 26px; margin: 12px 0 2px; }\n#sd-classic-sheets-config .sd-font-sample.small { font-size: 15px; margin-top: 0; }\n#sd-classic-sheets-config .hint { opacity: .75; font-size: 12px; }\n#sd-classic-sheets-config .sd-footer { display: flex; gap: 6px; padding: 8px 10px; border-top: 1px solid rgb(127 127 127 / .3); }\n#sd-classic-sheets-config .sd-footer button { flex: 0 0 auto; width: auto; padding: 0 10px; }\n#sd-classic-sheets-config .sd-spacer { flex: 1; }\n#sd-classic-sheets-config .sd-primary { background: var(--color-warm-2, #ff6400); color: #fff; border-color: transparent; }\n\n#sd-classic-sheets-config .sd-note { display: flex; gap: 8px; align-items: flex-start; margin: 0 0 10px; padding: 8px 10px; border-radius: 6px; border: 1px solid color-mix(in oklab, #e0a030 60%, transparent); background: color-mix(in oklab, #e0a030 12%, transparent); font-size: 12.5px; line-height: 1.4; }\n#sd-classic-sheets-config .sd-note i { margin-top: 2px; color: #e0a030; }\n\n/* ---------- Add items panel (3.2.0) ---------- */\n.custom-sheets-shop .window-content { padding: 0; }\n.custom-sheets-shop .shop { display: grid; grid-template-columns: minmax(0, 1fr) 280px; height: 100%; }\n.custom-sheets-shop .shop-find { display: flex; flex-direction: column; min-height: 0; padding: 10px; gap: 6px; }\n.custom-sheets-shop .shop-filters { display: grid; grid-template-columns: minmax(0, 2fr) 1fr 1fr 90px 1fr; gap: 6px; }\n.custom-sheets-shop .shop-count { margin: 0; font-size: 12px; opacity: .75; }\n.custom-sheets-shop .shop-list, .custom-sheets-shop .cart-list { list-style: none; margin: 0; padding: 0; overflow-y: auto; }\n.custom-sheets-shop .shop-list { flex: 1; min-height: 0; }\n.custom-sheets-shop .shop-row { display: grid; grid-template-columns: 32px minmax(0, 1fr) 90px 70px; align-items: center; gap: 8px; padding: 4px 2px; border-bottom: 1px solid rgba(127, 127, 127, .25); }\n.custom-sheets-shop .shop-row img, .custom-sheets-shop .cart-row img { width: 30px; height: 30px; border: none; border-radius: 4px; object-fit: cover; }\n.custom-sheets-shop .shop-name { display: flex; flex-direction: column; min-width: 0; }\n.custom-sheets-shop .shop-name a { font-weight: 600; cursor: pointer; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.custom-sheets-shop .shop-name span { font-size: 11px; opacity: .7; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.custom-sheets-shop .shop-price { text-align: right; font-size: 12px; }\n.custom-sheets-shop .shop-row button { width: auto; height: 26px; padding: 0 8px; font-size: 12px; }\n.custom-sheets-shop .shop-none { padding: 10px; opacity: .7; font-style: italic; }\n.custom-sheets-shop .shop-cart { display: flex; flex-direction: column; gap: 8px; padding: 10px; border-left: 1px solid rgba(127, 127, 127, .3); min-height: 0; }\n.custom-sheets-shop .shop-cart h3 { margin: 0; }\n.custom-sheets-shop .cart-list { flex: 1; min-height: 60px; }\n.custom-sheets-shop .cart-row { display: grid; grid-template-columns: 26px minmax(0, 1fr) 22px 22px 22px 62px 22px; align-items: center; gap: 4px; padding: 3px 0; font-size: 12px; }\n.custom-sheets-shop .cart-row img { width: 24px; height: 24px; }\n.custom-sheets-shop .cart-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.custom-sheets-shop .cart-row button { width: 22px; height: 22px; min-height: 0; padding: 0; line-height: 1; }\n.custom-sheets-shop .cart-qty, .custom-sheets-shop .cart-cost { text-align: center; }\n.custom-sheets-shop .cart-total { display: flex; justify-content: space-between; font-size: 15px; border-top: 1px solid rgba(127, 127, 127, .3); padding-top: 6px; }\n.custom-sheets-shop .cart-have { font-size: 12px; opacity: .8; }\n.custom-sheets-shop .cart-have.short { color: #c53131; opacity: 1; }\n.custom-sheets-shop .cart-send { height: 34px; font-weight: 600; }\n.custom-sheets-shop .cart-hint { margin: 0; font-size: 11px; opacity: .7; }\n/* The request card in chat */\n.cs-request h3 { margin: 0 0 4px; font-size: 14px; }\n.cs-request ul { margin: 4px 0; padding-left: 16px; }\n.cs-request li span { float: right; opacity: .8; }\n.cs-request .cs-total { margin: 4px 0; text-align: right; }\n.cs-request .cs-note { font-style: italic; opacity: .85; }\n.cs-request .cs-result.yes { color: #2e8b47; font-weight: 600; }\n.cs-request .cs-result.no { color: #c53131; font-weight: 600; }\n.cs-gm { display: flex; flex-direction: column; gap: 4px; margin-top: 6px; padding-top: 6px; border-top: 1px dashed rgba(127, 127, 127, .5); }\n.cs-gm label { display: flex; align-items: center; gap: 6px; }\n.cs-gm .cs-price { width: 90px; }\n.cs-gm .cs-btns { display: flex; gap: 4px; }\n\n/* Loot card */\n.cs-loot h3 { margin: 0 0 4px; font-size: 14px; }\n.cs-loot ul { list-style: none; margin: 0; padding: 0; }\n.cs-loot li { display: flex; align-items: center; gap: 6px; padding: 3px 0; border-bottom: 1px solid rgba(127, 127, 127, .25); }\n.cs-loot li img { width: 24px; height: 24px; border: none; border-radius: 3px; }\n.cs-loot li span { flex: 1; }\n.cs-loot li button { width: auto; height: 22px; padding: 0 8px; font-size: 12px; line-height: 1; }\n.cs-loot li em { font-size: 11px; opacity: .75; }\n.cs-loot-hint { margin: 4px 0 0; font-size: 11px; opacity: .7; }\n\n/* The UI kit preview (kit-preview.js) */\n.cs-kit-preview .window-content { padding: 0; }\n.cs-kit-root { display: grid; grid-template-columns: 1fr 1fr; height: 100%; }\n.cs-kit-pane { padding: 14px; overflow: auto; }\n.cs-kit-pick { margin-bottom: 8px; }\n\n/* Layouts window (3.12.0): starters, shared layouts, sharing. */\n.custom-sheets-layouts .window-content { padding: 12px 14px; overflow-y: auto; }\n.custom-sheets-layouts .cs-lib-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 8px; }\n.custom-sheets-layouts .cs-lib-name { margin: 0; text-transform: none; letter-spacing: 0; font-size: 1.05em; color: var(--cui-text); font-family: var(--cui-font-title); }\n.custom-sheets-layouts .cui-card .cui-btn { align-self: flex-start; }\n","styles/ui-kit.css":"/* ===================================================================================================================\n   Campaign UI kit (shared design system, \"Shared Design System - Design.md\", step 2).\n\n   THE SOURCE IS WoW/shared-ui/ui-kit.css. Install-Modules.ps1 copies it into every module that lists\n   \"styles/ui-kit.css\" in its module.json; don't edit the copies.\n\n   Tokens: Custom Sheets writes each player's look as --ui-* on :root. Without it, the campaign dark look below.\n   Put class \"cui\" on a window's content (or any container) and use the .cui-* components inside it.\n   Everything reads well in light and dark looks.\n   =================================================================================================================== */\n\n.cui {\n  --cui-bg: var(--ui-bg, #120e0a);\n  --cui-card: var(--ui-card, #1c1610);\n  --cui-header: var(--ui-header, #2a2117);\n  --cui-input: var(--ui-input, #0c0906);\n  --cui-text: var(--ui-text, #eadfc8);\n  --cui-muted: var(--ui-muted, #a99b82);\n  --cui-accent: var(--ui-accent, #c9a45c);\n  --cui-accent-text: var(--ui-accent-text, #1a1206);\n  --cui-border: var(--ui-border, #4a3c28);\n  --cui-line: var(--ui-line, rgba(234, 223, 200, 0.13));\n  --cui-good: var(--ui-good, #79b066);\n  --cui-bad: var(--ui-bad, #e0645a);\n  --cui-warn: var(--ui-warn, #e0a35a);\n  --cui-font: var(--ui-font-body, \"Signika\", sans-serif);\n  --cui-font-title: var(--ui-font-title, \"Palatino Linotype\", \"Book Antiqua\", Palatino, Georgia, serif);\n  --cui-radius: var(--ui-radius, 8px);\n  --cui-space: var(--ui-space, 1);\n  --cui-shadow: var(--ui-shadow, 0 6px 20px rgb(0 0 0 / .45));\n  --cui-texture: var(--ui-texture, linear-gradient(transparent, transparent));\n  --cui-gap: calc(8px * var(--cui-space));\n  --cui-soft: color-mix(in srgb, var(--cui-text) 7%, transparent);\n  --cui-softer: color-mix(in srgb, var(--cui-text) 4%, transparent);\n  color: var(--cui-text);\n  font-family: var(--cui-font);\n  font-size: calc(14px * var(--ui-scale, 1));\n  line-height: 1.4;\n}\n\n/* The window around it: give the app's .window-content the class \"cui cui-window\". */\n.cui.cui-window, .cui-window .window-content { background: var(--cui-texture), var(--cui-bg); }\n.application:has(> .window-content.cui) > .window-header, .application.cui-app > .window-header { background: var(--cui-header); color: var(--cui-text); border-bottom: 1px solid var(--cui-line); }\n\n/* Text */\n.cui h1, .cui h2, .cui h3, .cui h4, .cui .cui-title { font-family: var(--cui-font-title); color: var(--cui-text); border: 0; margin: 0; padding: 0; font-weight: 700; }\n.cui h2 { font-size: calc(1.35em * var(--ui-title-scale, 1)); }\n.cui h3 { font-size: calc(1.12em * var(--ui-title-scale, 1)); }\n.cui h4 { font-size: 0.82em; text-transform: uppercase; letter-spacing: .05em; color: var(--cui-muted); font-family: var(--cui-font); }\n.cui .cui-sub, .cui .cui-muted { color: var(--cui-muted); font-size: 0.9em; }\n.cui .cui-good { color: var(--cui-good); }\n.cui .cui-bad { color: var(--cui-bad); }\n.cui .cui-warn { color: var(--cui-warn); }\n.cui a.cui-link { color: var(--cui-accent); text-decoration: underline dotted; cursor: pointer; }\n.cui p { margin: 0; }\n.cui dd, .cui dt, .cui li, .cui td, .cui th, .cui label { color: inherit; }\n\n/* Layout helpers */\n.cui .cui-stack { display: flex; flex-direction: column; gap: var(--cui-gap); }\n.cui .cui-row { display: flex; align-items: center; gap: var(--cui-gap); flex-wrap: wrap; }\n.cui .cui-grow { flex: 1 1 auto; min-width: 0; }\n.cui .cui-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: var(--cui-gap); }\n.cui .cui-scroll { overflow: auto; min-height: 0; }\n.cui .cui-divider { height: 1px; background: var(--cui-line); border: 0; margin: 2px 0; }\n\n/* Tabs */\n.cui .cui-tabs { display: flex; gap: 2px; border-bottom: 1px solid var(--cui-border); flex-wrap: wrap; }\n.cui .cui-tab { display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: var(--cui-radius) var(--cui-radius) 0 0; cursor: pointer;\n  color: var(--cui-muted); font-family: var(--cui-font-title); background: transparent; border: 0; }\n.cui .cui-tab:hover { color: var(--cui-text); background: var(--cui-softer); }\n.cui .cui-tab.active { color: var(--cui-text); background: var(--cui-card); box-shadow: inset 0 -3px 0 var(--cui-accent); }\n\n/* Cards */\n.cui .cui-card { display: flex; flex-direction: column; gap: var(--cui-gap); padding: calc(10px * var(--cui-space)) calc(12px * var(--cui-space));\n  border-radius: calc(var(--cui-radius) + 4px); background: var(--cui-card); border: 1px solid var(--cui-line); }\n.cui .cui-card.raised { box-shadow: var(--cui-shadow); }\n.cui .cui-card.accent { border-color: var(--cui-accent); }\n.cui .cui-card-head { display: flex; align-items: center; gap: 10px; margin: calc(-10px * var(--cui-space)) calc(-12px * var(--cui-space)) 0; padding: 8px 12px;\n  background: var(--cui-header); border-radius: calc(var(--cui-radius) + 4px) calc(var(--cui-radius) + 4px) 0 0; border-bottom: 1px solid var(--cui-line); }\n.cui .cui-card-head > .cui-grow { display: flex; flex-direction: column; }\n.cui .cui-icon { flex: 0 0 auto; width: 38px; height: 38px; border-radius: var(--cui-radius); display: grid; place-items: center; font-size: 18px;\n  color: var(--cui-accent); background: color-mix(in srgb, var(--cui-accent) 14%, transparent); border: 1px solid color-mix(in srgb, var(--cui-accent) 40%, transparent); }\n.cui .cui-icon img { width: 100%; height: 100%; object-fit: cover; border: 0; border-radius: inherit; }\n\n/* Stat tiles */\n.cui .cui-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: var(--cui-gap); }\n.cui .cui-stat { padding: 8px 10px; border-radius: var(--cui-radius); background: var(--cui-soft); }\n.cui .cui-stat > span { display: block; font-size: 0.8em; color: var(--cui-muted); }\n.cui .cui-stat > b { display: block; font-size: 1.35em; font-family: var(--cui-font-title); }\n\n/* Buttons */\n.cui .cui-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; width: auto; min-height: 30px; padding: 0 12px; margin: 0;\n  border-radius: var(--cui-radius); border: 1px solid var(--cui-border); background: var(--cui-card); color: var(--cui-text);\n  font: inherit; font-weight: 600; font-size: 0.92em; line-height: 1; cursor: pointer; white-space: nowrap; text-transform: none; letter-spacing: normal; box-shadow: none; }\n.cui .cui-btn:hover { border-color: var(--cui-accent); background: color-mix(in srgb, var(--cui-accent) 10%, var(--cui-card)); }\n.cui .cui-btn:focus-visible { outline: 2px solid var(--cui-accent); outline-offset: 1px; }\n.cui .cui-btn.primary { background: var(--cui-accent); border-color: var(--cui-accent); color: var(--cui-accent-text); }\n.cui .cui-btn.primary:hover { filter: brightness(1.08); }\n.cui .cui-btn.danger:hover { border-color: var(--cui-bad); color: var(--cui-bad); background: color-mix(in srgb, var(--cui-bad) 10%, var(--cui-card)); }\n.cui .cui-btn.ghost { background: transparent; border-color: transparent; color: var(--cui-muted); }\n.cui .cui-btn.ghost:hover { color: var(--cui-text); background: var(--cui-soft); }\n.cui .cui-btn.big { min-height: 38px; font-size: 1em; padding: 0 16px; }\n.cui .cui-btn.small { min-height: 24px; padding: 0 8px; font-size: 0.82em; }\n.cui .cui-btn.wide { width: 100%; }\n.cui .cui-btn.icon { width: 30px; padding: 0; }\n.cui .cui-btn:disabled, .cui .cui-btn[aria-disabled=true] { opacity: .45; cursor: default; filter: none; }\n\n/* Pills, tags, chips */\n.cui .cui-pill { display: inline-flex; align-items: center; gap: 4px; padding: 1px 8px; border-radius: 99px; font-size: 0.8em; font-weight: 600;\n  background: var(--cui-soft); color: var(--cui-text); border: 1px solid var(--cui-line); white-space: nowrap; }\n.cui .cui-pill.accent { background: color-mix(in srgb, var(--cui-accent) 18%, transparent); border-color: color-mix(in srgb, var(--cui-accent) 50%, transparent); }\n.cui .cui-pill.good { background: color-mix(in srgb, var(--cui-good) 16%, transparent); border-color: color-mix(in srgb, var(--cui-good) 50%, transparent); color: var(--cui-good); }\n.cui .cui-pill.bad { background: color-mix(in srgb, var(--cui-bad) 14%, transparent); border-color: color-mix(in srgb, var(--cui-bad) 50%, transparent); color: var(--cui-bad); }\n.cui .cui-pill.warn { background: color-mix(in srgb, var(--cui-warn) 14%, transparent); border-color: color-mix(in srgb, var(--cui-warn) 50%, transparent); color: var(--cui-warn); }\n.cui .cui-chips { display: flex; flex-wrap: wrap; gap: 4px; }\n.cui .cui-chip { display: inline-flex; align-items: center; gap: 5px; padding: 3px 10px; border-radius: 99px; cursor: pointer; font-size: 0.88em;\n  border: 1px solid var(--cui-line); color: var(--cui-muted); background: transparent; }\n.cui .cui-chip:hover { color: var(--cui-text); }\n.cui .cui-chip.on { color: var(--cui-text); border-color: var(--cui-accent); background: color-mix(in srgb, var(--cui-accent) 14%, transparent); }\n\n/* Fields */\n.cui input[type=text], .cui input[type=number], .cui input[type=search], .cui input:not([type]), .cui select, .cui textarea {\n  background: var(--cui-input); color: var(--cui-text); border: 1px solid var(--cui-border); border-radius: calc(var(--cui-radius) - 2px); font: inherit; }\n.cui input:focus, .cui select:focus, .cui textarea:focus { outline: none; border-color: var(--cui-accent); box-shadow: 0 0 0 2px color-mix(in srgb, var(--cui-accent) 25%, transparent); }\n.cui input[type=checkbox], .cui input[type=radio], .cui input[type=range] { accent-color: var(--cui-accent); }\n.cui .cui-field { display: flex; flex-direction: column; gap: 3px; font-size: 0.9em; color: var(--cui-muted); }\n.cui .cui-field > input, .cui .cui-field > select, .cui .cui-field > textarea { color: var(--cui-text); }\n.cui .cui-form { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: var(--cui-gap); }\n.cui .cui-form .wide { grid-column: 1 / -1; }\n.cui .cui-check { display: inline-flex; align-items: center; gap: 6px; cursor: pointer; color: var(--cui-text); }\n\n/* Progress bars */\n.cui .cui-bar { position: relative; height: 8px; border-radius: 99px; background: var(--cui-soft); overflow: hidden; }\n.cui .cui-bar > i { display: block; height: 100%; border-radius: inherit; background: var(--cui-accent); }\n.cui .cui-bar.good > i { background: var(--cui-good); }\n.cui .cui-bar.bad > i { background: var(--cui-bad); }\n.cui .cui-bar.tall { height: 16px; }\n.cui .cui-bar.tall > span { position: absolute; inset: 0; display: grid; place-items: center; font-size: 11px; font-weight: 700; color: var(--cui-text); }\n\n/* Lists and rows */\n.cui .cui-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 4px; }\n.cui .cui-item { display: flex; align-items: center; gap: var(--cui-gap); padding: 6px 10px; border-radius: var(--cui-radius); background: var(--cui-card); border: 1px solid var(--cui-line); }\n.cui .cui-item.selectable { cursor: pointer; }\n.cui .cui-item.selectable:hover { border-color: var(--cui-border); }\n.cui .cui-item.on { border-color: var(--cui-accent); background: color-mix(in srgb, var(--cui-accent) 12%, var(--cui-card)); }\n.cui .cui-item > img { width: 30px; height: 30px; border: 0; border-radius: 6px; }\n\n/* Have / need rows */\n.cui .cui-need { display: flex; align-items: center; gap: 8px; padding: 5px 9px; border-radius: var(--cui-radius); background: var(--cui-soft); }\n.cui .cui-need > span { flex: 1; }\n.cui .cui-need.ok > b, .cui .cui-need.ok > .fa-check { color: var(--cui-good); }\n.cui .cui-need.no > b, .cui .cui-need.no > .fa-xmark { color: var(--cui-bad); }\n\n/* Key / value facts */\n.cui .cui-facts { display: grid; grid-template-columns: auto 1fr; gap: 3px 12px; margin: 0; font-size: 0.92em; }\n.cui .cui-facts dt { color: var(--cui-muted); }\n.cui .cui-facts dd { margin: 0; }\n\n/* Tables */\n.cui table.cui-table { width: 100%; border-collapse: collapse; background: transparent; border: 0; }\n.cui table.cui-table thead, .cui table.cui-table tbody, .cui table.cui-table tr { background: transparent; border: 0; text-shadow: none; }\n.cui table.cui-table th { text-align: left; font-size: 0.8em; text-transform: uppercase; letter-spacing: .04em; color: var(--cui-muted); background: transparent; border-bottom: 1px solid var(--cui-border); padding: 4px 8px; }\n.cui table.cui-table td { padding: 5px 8px; border-bottom: 1px solid var(--cui-line); }\n.cui table.cui-table tr:nth-child(even) td { background: var(--cui-softer); }\n\n/* Empty states and notices */\n.cui .cui-empty { display: flex; gap: 14px; align-items: flex-start; padding: 16px; border-radius: calc(var(--cui-radius) + 4px); border: 1px dashed var(--cui-border); background: var(--cui-softer); }\n.cui .cui-empty > i { font-size: 24px; color: var(--cui-accent); }\n.cui .cui-empty h3 { margin-bottom: 4px; }\n.cui .cui-empty p { color: var(--cui-muted); }\n.cui .cui-notice { display: flex; gap: 8px; align-items: flex-start; padding: 8px 12px; border-radius: var(--cui-radius); border-left: 4px solid var(--cui-accent); background: var(--cui-soft); }\n.cui .cui-notice.warn { border-left-color: var(--cui-warn); }\n.cui .cui-notice.bad { border-left-color: var(--cui-bad); }\n.cui .cui-notice.good { border-left-color: var(--cui-good); }\n\n/* Toolbars and footers */\n.cui .cui-toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 6px 0; }\n.cui .cui-toolbar > input[type=search] { flex: 1 1 160px; }\n.cui .cui-foot { display: flex; align-items: center; justify-content: flex-end; gap: 8px; padding-top: 8px; border-top: 1px solid var(--cui-line); }\n.cui .cui-foot > .cui-grow { color: var(--cui-warn); }\n\n/* Folding sections */\n.cui details.cui-fold { border-radius: var(--cui-radius); background: var(--cui-card); border: 1px solid var(--cui-line); }\n.cui details.cui-fold > summary { cursor: pointer; padding: 7px 12px; font-family: var(--cui-font-title); color: var(--cui-text); }\n.cui details.cui-fold > summary > i { color: var(--cui-accent); width: 1.2em; }\n.cui details.cui-fold > .cui-fold-body { padding: 4px 12px 10px; display: flex; flex-direction: column; gap: 6px; }\n\n/* Dialogs: give a DialogV2 the classes \"cui-app cui-dialog\" (and the kit root on its content, see \"cui-window\" above)\n   and its form fields and footer buttons follow the kit. */\n.cui-dialog .window-content.cui { padding: calc(12px * var(--cui-space)); gap: var(--cui-gap); }\n.cui-dialog .cui .form-group > label, .cui-dialog .cui .hint { color: var(--cui-muted); }\n.cui-dialog .cui fieldset { border: 1px solid var(--cui-line); border-radius: var(--cui-radius); }\n.cui-dialog .cui fieldset > legend { color: var(--cui-muted); }\n.cui-dialog .cui .form-footer { gap: 8px; }\n.cui-dialog .cui .form-footer button { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-height: 32px; padding: 0 14px;\n  border-radius: var(--cui-radius); border: 1px solid var(--cui-border); background: var(--cui-card); color: var(--cui-text);\n  font: inherit; font-weight: 600; text-transform: none; letter-spacing: normal; box-shadow: none; cursor: pointer; }\n.cui-dialog .cui .form-footer button:hover { border-color: var(--cui-accent); background: color-mix(in srgb, var(--cui-accent) 10%, var(--cui-card)); }\n.cui-dialog .cui .form-footer button[autofocus], .cui-dialog .cui .form-footer button.default, .cui-dialog .cui .form-footer button[data-action=\"ok\"], .cui-dialog .cui .form-footer button[data-action=\"yes\"] {\n  background: var(--cui-accent); border-color: var(--cui-accent); color: var(--cui-accent-text); }\n"});
(globalThis.__campaignLoaded ??= {})["custom-sheets"] = "3.15.1";