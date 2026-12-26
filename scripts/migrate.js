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
import { MOD, OLD_MOD, PRESETS } from "./theme.js";

const isEmpty = v => v === undefined || v === null || (typeof v === "object" && !Object.keys(v).length);

/** The old module's stored world setting, read straight from the settings store (the module needn't be active). */
function oldWorld(key) {
  const doc = game.settings.storage.get("world")?.find?.(s => s.key === `${OLD_MOD}.${key}`)
    ?? game.settings.storage.get("world")?.getName?.(`${OLD_MOD}.${key}`);
  if (!doc) return undefined;
  try { return typeof doc.value === "string" ? JSON.parse(doc.value) : doc.value; } catch { return doc.value; }
}

async function copyUserFlags(user) {
  const old = user.flags?.[OLD_MOD];
  if (isEmpty(old)) return false;
  const mine = user.flags?.[MOD] ?? {};
  // Once per person: an empty slot later on means they (or the new default layout) cleared it.
  if (mine.copiedOld) return false;
  const add = {};
  for (const [k, v] of Object.entries(old)) {
    if (k === "layouts" && !isEmpty(mine.layoutsOld)) continue;
    if (isEmpty(mine[k]) && !isEmpty(v)) add[`flags.${MOD}.${k}`] = v;
  }
  const copied = Object.keys(add).length > 0;
  await user.update({ ...add, [`flags.${MOD}.copiedOld`]: true });
  return copied;
}

export async function migrateFromStormdagger() {
  // 3.8: the look moved from this browser to the player. Bring this browser's choice along once.
  try {
    const mine = localStorage.getItem(`${MOD}.personal`);
    if (mine && isEmpty(game.settings.get(MOD, "personal"))) {
      const v = JSON.parse(mine);
      if (!isEmpty(v)) await game.settings.set(MOD, "personal", typeof v === "string" ? JSON.parse(v) : v);
    }
  } catch (e) { console.warn(`${MOD} | this browser's look not copied`, e); }
  // This browser's own theme choice from the old module.
  try {
    const raw = localStorage.getItem(`${OLD_MOD}.personal`);
    if (raw && isEmpty(game.settings.get(MOD, "personal"))) {
      const v = JSON.parse(raw);
      if (!isEmpty(v)) await game.settings.set(MOD, "personal", typeof v === "string" ? JSON.parse(v) : v);
    }
  } catch (e) { console.warn(`${MOD} | personal theme not copied`, e); }

  // This user's layouts (players can write their own user flags).
  await copyUserFlags(game.user).catch(() => {});

  const lead = game.user.isGM && game.users.activeGM?.id === game.user.id;
  if (!lead || game.settings.get(MOD, "migrated")) return;
  let n = 0;
  for (const key of ["world", "defaultLayouts"]) {
    const v = oldWorld(key);
    if (!isEmpty(v) && isEmpty(game.settings.get(MOD, key))) { await game.settings.set(MOD, key, v); n++; }
  }
  for (const u of game.users) if (await copyUserFlags(u).catch(() => false)) n++;
  // A world that used the old sheets without ever saving a theme was on its default look (Deep Sea): keep that look
  // rather than switching to the new D&D Beyond default.
  const usedOld = game.modules.get(OLD_MOD)?.active || game.users.some(u => !isEmpty(u.flags?.[OLD_MOD]));
  if (usedOld && isEmpty(oldWorld("world")?.theme) && isEmpty(game.settings.get(MOD, "world")?.theme)) {
    await game.settings.set(MOD, "world", { ...(game.settings.get(MOD, "world") ?? {}), theme: { preset: "stormdagger", mode: "dark", texture: true,
      colors: Object.fromEntries(Object.entries(PRESETS.stormdagger).filter(([k]) => !["label", "mode", "texture"].includes(k))),
      fonts: { body: "Signika", title: "Modesto Condensed", scale: 100, titleScale: 100 } } });
    n++;
  }
  await game.settings.set(MOD, "migrated", true);
  if (n) ui.notifications.info(`Custom Sheets: settings and layouts carried over from Stormdagger: Classic Sheets (${n}). Switch the old module off so the two don't compete for the default sheet.`);
}
