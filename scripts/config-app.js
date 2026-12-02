/**
 * Custom Sheets — colours, fonts & options window. Changes preview live on open sheets and are only kept on Save.
 * Layout (tabs, columns, blocks) is arranged on the sheet itself with its Arrange button.
 */
import { MOD, PRESETS, COLOR_KEYS, BASE_FONTS, DENSITY, SHAPES, normalizeWorld, normalizeTheme, pickColors, defaultTheme } from "./theme.js";
import { setPreview } from "./sheets.js";
import { DESC_MODES, DEFAULT_DESC_MODE } from "./descriptions.js";

const { ApplicationV2 } = foundry.applications.api;
const esc = (s) => foundry.utils.escapeHTML(String(s ?? ""));
const clone = (o) => foundry.utils.deepClone(o);
const cap = (s) => s[0].toUpperCase() + s.slice(1);

const PANELS = { theme: ["Colours", "fa-solid fa-palette"], look: ["Fonts & spacing", "fa-solid fa-font"], general: ["Options", "fa-solid fa-sliders"] };

export class ClassicSheetsConfig extends ApplicationV2 {
  static DEFAULT_OPTIONS = {
    id: "sd-classic-sheets-config",
    classes: ["sd-config"],
    window: { title: "Custom Sheets", icon: "fa-solid fa-palette", resizable: true },
    position: { width: 600, height: 680 }
  };

  constructor(options = {}) {
    super(options);
    const world = normalizeWorld(game.settings.get(MOD, "world"));
    const p = game.settings.get(MOD, "personal") ?? {};
    this.draft = {
      world,
      personal: {
        enabled: p.enabled !== false, useOwnTheme: !!p.useOwnTheme, theme: normalizeTheme(p.theme ?? world.theme),
        descriptions: p.descriptions in DESC_MODES ? p.descriptions : DEFAULT_DESC_MODE,
        bigNumber: p.bigNumber === "score" ? "score" : "mod"
      }
    };
    // "Your look" opens on the player's own look; the GM's usual window opens on the default look.
    this.scope = options.scope ?? (game.user.isGM ? "world" : "personal");
    this.panel = options.panel ?? "theme";
    if (this.scope === "personal" && options.panel === "theme") this.draft.personal.useOwnTheme = true;
    this.saved = false;
  }

  get canTheme() { return true; }   // every player picks their own look (shared design system)
  get title() { return this.options.scope === "personal" ? "Your look" : "Custom Sheets"; }
  get theme() { return this.scope === "world" ? this.draft.world.theme : this.draft.personal.theme; }

  #preview() {
    const p = this.draft.personal;
    // While the GM edits the world look, show the world look even if they also have a personal one.
    const personal = this.scope === "world" ? { ...p, useOwnTheme: false } : p;
    setPreview({ world: this.draft.world, personal });
  }

  async _onFirstRender(context, options) { await super._onFirstRender?.(context, options); this.#preview(); }
  async close(options) { if (!this.saved) setPreview(null); return super.close(options); }

  async _renderHTML() {
    const panels = Object.keys(PANELS).filter((k) => k === "general" || this.canTheme);
    if (!panels.includes(this.panel)) this.panel = panels[0];
    const root = document.createElement("div");
    root.className = "sd-config-body";
    const scope = (this.panel !== "general" && game.user.isGM) ? `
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
  _replaceHTML(result, content) { content.replaceChildren(result); this.#bind(content); }

  _themeHTML() {
    const t = this.theme;
    const own = this.scope === "personal"
      ? `<label class="sd-check sd-own"><input type="checkbox" data-personal="useOwnTheme" ${this.draft.personal.useOwnTheme ? "checked" : ""}> Use my own look (every campaign window, not just sheets, on any device)</label>`
      : (this.draft.personal.useOwnTheme
        ? `<p class="sd-note"><i class="fa-solid fa-circle-info"></i> You use your own look, which hides the default look from you. Saving here turns that off so you see what you save.</p>`
        : "");
    const custom = this.draft.world.customPresets ?? {};
    const opts = `${["dark", "light"].map((mode) => `<optgroup label="${mode === "dark" ? "Dark" : "Light"}">${Object.entries(PRESETS).filter(([, p]) => p.mode === mode).map(([k, p]) => `<option value="${k}" ${t.preset === k ? "selected" : ""}>${esc(p.label)}</option>`).join("")}</optgroup>`).join("")}
      ${Object.keys(custom).length ? `<optgroup label="Saved">${Object.keys(custom).map((k) => `<option value="custom:${esc(k)}" ${t.preset === `custom:${k}` ? "selected" : ""}>${esc(k)}</option>`).join("")}</optgroup>` : ""}
      <option value="custom" ${t.preset === "custom" ? "selected" : ""}>Custom</option>`;
    return `${own}
      <div class="form-group"><label>Preset</label><select data-sd="preset">${opts}</select>
        ${t.preset?.startsWith("custom:") && game.user.isGM ? `<button type="button" data-sd="delete-preset" data-tooltip="Delete this saved preset"><i class="fa-solid fa-trash"></i></button>` : ""}</div>
      <div class="form-group"><label>Base style</label><select data-theme="mode">
        <option value="light" ${t.mode === "light" ? "selected" : ""}>Light</option><option value="dark" ${t.mode === "dark" ? "selected" : ""}>Dark</option></select></div>
      <div class="sd-colors">${Object.entries(COLOR_KEYS).map(([k, l]) => `<label class="sd-color"><input type="color" data-color="${k}" value="${esc(t.colors[k])}"><span>${esc(l)}</span></label>`).join("")}</div>
      <label class="sd-check"><input type="checkbox" data-theme="texture" ${t.texture ? "checked" : ""}> Soft paper shading</label>
      ${game.user.isGM ? `<div class="form-group"><label>Save as preset</label><input type="text" data-sd="preset-name" placeholder="Preset name"><button type="button" data-sd="save-preset"><i class="fa-solid fa-plus"></i> Save preset</button></div>` : ""}
      <p class="hint">Open a character sheet next to this window to see changes as you make them.</p>`;
  }

  _lookHTML() {
    const t = this.theme;
    const fonts = [...new Set([...BASE_FONTS, ...Object.keys(CONFIG.fontDefinitions ?? {})])].sort((a, b) => a.localeCompare(b));
    const sel = (key, cur) => `<select data-font="${key}">${fonts.map((n) => `<option value="${esc(n)}" ${n === cur ? "selected" : ""}>${esc(n)}</option>`).join("")}</select>`;
    const range = (attr, key, min, max, step, val, unit) => `<input type="range" ${attr}="${key}" min="${min}" max="${max}" step="${step}" value="${val}"><span class="sd-val" data-unit="${unit}">${val}${unit}</span>`;
    return `
      <div class="form-group"><label>Names & headings</label>${sel("title", t.fonts.title)}</div>
      <div class="form-group"><label>Body text</label>${sel("body", t.fonts.body)}</div>
      <div class="form-group"><label>Text size</label>${range("data-font", "scale", 70, 150, 5, t.fonts.scale, "%")}</div>
      <div class="form-group"><label>Heading size</label>${range("data-font", "titleScale", 60, 180, 5, t.fonts.titleScale, "%")}</div>
      <p class="sd-font-sample" style="font-family:'${esc(t.fonts.title)}'">Valr Blktyde</p>
      <p class="sd-font-sample small" style="font-family:'${esc(t.fonts.body)}'">Harpoon +1 · +5 to hit · 1d8 + 4 piercing</p>
      <div class="form-group"><label>Spacing</label><select data-theme="density">${Object.keys(DENSITY).map((k) => `<option value="${k}" ${t.density === k ? "selected" : ""}>${cap(k)}</option>`).join("")}</select></div>
      <div class="form-group"><label>Portrait size</label>${range("data-theme", "portraitSize", 56, 200, 4, t.portraitSize, "px")}</div>
      <div class="form-group"><label>Portrait shape</label><select data-theme="portraitShape">${Object.keys(SHAPES).map((k) => `<option value="${k}" ${t.portraitShape === k ? "selected" : ""}>${cap(k)}</option>`).join("")}</select></div>`;
  }

  _generalHTML() {
    const w = this.draft.world, p = this.draft.personal;
    const mine = `<label class="sd-check"><input type="checkbox" data-personal="enabled" ${p.enabled ? "checked" : ""}> Use Custom Sheets on this device</label>
      <p class="hint">Turn off to see dnd5e's normal layout on this device only. Your arranged layouts are kept.</p>
      ${this.canTheme ? `<label class="sd-check"><input type="checkbox" data-personal="useOwnTheme" ${p.useOwnTheme ? "checked" : ""}> Use my own look</label>
      <p class="hint">Off: you see the default look. On: your own, in every campaign window. Also: Game Settings → Your look.</p>` : ""}
      <div class="form-group"><label>Item descriptions</label><select data-personal-select="descriptions">${Object.entries(DESC_MODES).map(([k, l]) => `<option value="${k}" ${(p.descriptions in DESC_MODES ? p.descriptions : DEFAULT_DESC_MODE) === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>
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
    root.querySelectorAll("[data-panel]").forEach((a) => a.addEventListener("click", () => { this.panel = a.dataset.panel; this.render(); }));
    root.querySelectorAll("input[name=sd-scope]").forEach((r) => r.addEventListener("change", () => { this.scope = r.value; this.#preview(); this.render(); }));
    const changed = (rerender = false) => { this.#preview(); if (rerender) this.render(); };
    // Editing colours or fonts for "only me" switches your own look on.
    const ownLook = () => { if (this.scope === "personal" && !this.draft.personal.useOwnTheme) { this.draft.personal.useOwnTheme = true; const c = root.querySelector("[data-personal=useOwnTheme]"); if (c) c.checked = true; } };
    const markCustom = () => { if (!this.theme.preset?.startsWith("custom")) { this.theme.preset = "custom"; const s = root.querySelector("[data-sd=preset]"); if (s) s.value = "custom"; } };

    root.querySelectorAll("[data-theme]").forEach((input) => input.addEventListener(input.type === "range" ? "input" : "change", () => {
      const k = input.dataset.theme;
      this.theme[k] = input.type === "checkbox" ? input.checked : input.type === "range" ? Number(input.value) : input.value;
      if (k === "mode" || k === "texture") markCustom();
      ownLook();
      const v = input.parentElement.querySelector(".sd-val"); if (v) v.textContent = `${input.value}${v.dataset.unit}`;
      changed();
    }));
    root.querySelectorAll("[data-font]").forEach((input) => input.addEventListener(input.type === "range" ? "input" : "change", () => {
      const k = input.dataset.font;
      this.theme.fonts[k] = input.type === "range" ? Number(input.value) : input.value;
      const v = input.parentElement.querySelector(".sd-val"); if (v) v.textContent = `${input.value}${v.dataset.unit}`;
      if (k === "title") root.querySelector(".sd-font-sample:not(.small)").style.fontFamily = `'${input.value}'`;
      if (k === "body") root.querySelector(".sd-font-sample.small").style.fontFamily = `'${input.value}'`;
      ownLook();
      changed();
    }));
    root.querySelectorAll("[data-color]").forEach((input) => input.addEventListener("input", () => { this.theme.colors[input.dataset.color] = input.value; markCustom(); ownLook(); changed(); }));
    root.querySelectorAll("[data-world]").forEach((input) => input.addEventListener("change", () => { this.draft.world[input.dataset.world] = input.checked; changed(input.dataset.world === "allowPlayerTheme"); }));
    root.querySelectorAll("[data-personal]").forEach((input) => input.addEventListener("change", () => { this.draft.personal[input.dataset.personal] = input.checked; changed(); }));
    root.querySelectorAll("[data-personal-select]").forEach((input) => input.addEventListener("change", () => { this.draft.personal[input.dataset.personalSelect] = input.value; changed(); }));

    root.querySelector("[data-sd=preset]")?.addEventListener("change", (e) => {
      const v = e.currentTarget.value;
      const p = v.startsWith("custom:") ? this.draft.world.customPresets[v.slice(7)] : PRESETS[v];
      this.theme.preset = v;
      ownLook();
      if (p) { this.theme.colors = { ...this.theme.colors, ...pickColors(p.colors ?? p) }; if (p.mode) this.theme.mode = p.mode; if (p.texture !== undefined) this.theme.texture = p.texture; }
      changed(true);
    });
    root.querySelector("[data-sd=save-preset]")?.addEventListener("click", () => {
      const name = root.querySelector("[data-sd=preset-name]").value.trim();
      if (!name) return ui.notifications.warn("Name the preset first.");
      this.draft.world.customPresets[name] = { label: name, mode: this.theme.mode, texture: this.theme.texture, colors: { ...this.theme.colors } };
      this.theme.preset = `custom:${name}`;
      ui.notifications.info(`Preset "${name}" added. Save to keep it.`);
      this.render();
    });
    root.querySelector("[data-sd=delete-preset]")?.addEventListener("click", () => { delete this.draft.world.customPresets[this.theme.preset.slice(7)]; this.theme.preset = "custom"; this.render(); });

    root.querySelector("[data-sd=cancel]").addEventListener("click", () => this.close());
    root.querySelector("[data-sd=save]").addEventListener("click", () => this.#save());
    root.querySelector("[data-sd=reset]").addEventListener("click", () => {
      const d = defaultTheme();
      if (this.panel === "theme") Object.assign(this.theme, { preset: d.preset, mode: d.mode, colors: { ...d.colors }, texture: d.texture });
      else if (this.panel === "look") Object.assign(this.theme, { fonts: { ...d.fonts }, density: d.density, portraitSize: d.portraitSize, portraitShape: d.portraitShape });
      else { Object.assign(this.draft.world, { enabled: true, skinOtherTypes: true, allowPlayerTheme: true }); this.draft.personal.enabled = true; this.draft.personal.descriptions = "both"; }
      changed(true);
    });
  }

  async #save() {
    try {
      if (game.user.isGM && this.scope === "world" && this.panel !== "general" && this.draft.personal.useOwnTheme) {
        this.draft.personal.useOwnTheme = false;
        ui.notifications.info("Your own colours on this device were switched off, so you now see the world look you saved.");
      }
      if (game.user.isGM) await game.settings.set(MOD, "world", clone(this.draft.world));
      await game.settings.set(MOD, "personal", clone(this.draft.personal));
      this.saved = true;
      setPreview(null);
      ui.notifications.info("Custom Sheets saved.");
      await this.close();
    } catch (e) {
      console.error(`${MOD} | save failed`, e);
      ui.notifications.error("Custom Sheets couldn't save. Open the console (F12) for details.");
    }
  }
}
