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
import { STARTERS } from "./blocks.js";

const MOD = "custom-sheets";
const { ApplicationV2 } = foundry.applications.api;
const esc = (s) => foundry.utils.escapeHTML(String(s ?? ""));
const clone = (o) => foundry.utils.deepClone(o);

function blockOptsFor(actorId) { return clone(game.user.getFlag(MOD, `blockOpts.${actorId}`) ?? null); }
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
      out.push({ ...e, owner: u, mine });
    }
  }
  return out.sort((a, b) => (b.when ?? 0) - (a.when ?? 0));
}

export class LayoutLibrary extends ApplicationV2 {
  static DEFAULT_OPTIONS = {
    id: "custom-sheets-layouts", classes: ["custom-sheets-layouts", "cui-app"],
    window: { title: "Layouts", icon: "fa-solid fa-table-columns", resizable: true },
    position: { width: 560, height: 640 }
  };

  /** `ctx` = { type, actor, current(): layout, apply(layout): Promise }. */
  static open(ctx) {
    const existing = foundry.applications.instances.get("custom-sheets-layouts");
    if (existing) { existing.ctx = ctx; return existing.render({ force: true }); }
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
          ${e.mine || game.user.isGM ? `<button type="button" class="cui-btn small ghost" data-act="remove" data-owner="${e.owner.id}" data-id="${e.id}">Remove</button>` : ""}</li>`).join("")}</ul>`
        : `<p class="cui-sub">Nothing shared yet. Share yours below and it shows here for everyone.</p>`}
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
    content.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", (ev) => { ev.preventDefault(); this.#act(b); }));
  }

  /** Keep what's there now (one step back), then put a layout in place (and block settings, if it brings them). */
  async #apply(layout, blockOpts) {
    const { type, actor, current, apply } = this.ctx;
    await setUndo(type, { layout: clone(current()), actorId: actor?.id ?? null, blockOpts: actor ? blockOptsFor(actor.id) : null });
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
        const name = form.querySelector('[name="name"]').value.trim();
        if (!name) { ui.notifications.warn("Give the layout a name first."); return; }
        const to = form.querySelector('[name="to"]').value || null;
        const withOpts = form.querySelector('[name="opts"]').checked;
        const list = clone(game.user.getFlag(MOD, "sharedLayouts") ?? []);
        list.push({ id: foundry.utils.randomID(), name, to, type, layout: clone(current()), blockOpts: withOpts && actor ? blockOptsFor(actor.id) : null, actorName: actor?.name ?? "", when: Date.now() });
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
}

/** Re-render the Layouts window when someone shares or removes a layout. */
Hooks.on("updateUser", (user, change) => {
  if (!foundry.utils.hasProperty(change, `flags.${MOD}.sharedLayouts`) && !foundry.utils.hasProperty(change, `flags.${MOD}.layoutUndo`)) return;
  foundry.applications.instances.get("custom-sheets-layouts")?.render();
});
