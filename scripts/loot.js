/**
 * Custom Sheets — looting a defeated NPC.
 *
 * The GM's "Let the party loot" button (statblock, at 0 HP) posts a public card listing the creature's gear and coins.
 * Each player sees Take buttons; taking moves the whole stack (or all the coins) to the player's own character (the one
 * set in their User Configuration). Players can't change NPCs, so a Take is a small chat request that the lead GM's
 * client carries out; the card then shows who took what.
 */
const MOD = "custom-sheets";
const PHYSICAL = ["weapon", "equipment", "consumable", "tool", "loot", "container"];
const esc = (s) => foundry.utils.escapeHTML(String(s ?? ""));
const leadGM = () => game.user.isGM && game.users.activeGM?.id === game.user.id;

function cardHTML(name, loot) {
  const rows = loot.items.map((i) => `<li data-loot-item="${i.id}"><img src="${esc(i.img)}" alt=""><span>${esc(i.name)}${i.qty > 1 ? ` ×${i.qty}` : ""}</span>
    ${i.taken ? `<em>taken by ${esc(i.taken)}</em>` : `<button type="button" data-take="${i.id}">Take</button>`}</li>`).join("");
  const c = loot.coins;
  const coinText = Object.entries(c.amounts ?? {}).filter(([, n]) => n > 0).map(([k, n]) => `${n} ${k}`).join(", ");
  const coinRow = coinText ? `<li class="coins"><i class="fa-solid fa-coins"></i><span>${coinText}</span>${c.taken ? `<em>taken by ${esc(c.taken)}</em>` : `<button type="button" data-take="coins">Take</button>`}</li>` : "";
  return `<div class="cs-loot"><h3><i class="fa-solid fa-sack-dollar"></i> Loot: ${esc(name)}</h3><ul>${rows}${coinRow}</ul>
    <p class="cs-loot-hint">Take moves it to your character.</p></div>`;
}

export async function postLootCard(actor) {
  const items = actor.items.filter((i) => PHYSICAL.includes(i.type) && !i.system.container)
    .map((i) => ({ id: i.id, name: i.name, img: i.img, qty: Number(i.system.quantity) || 1, taken: null }));
  const amounts = Object.fromEntries(Object.entries(actor.system.currency ?? {}).map(([k, n]) => [k, Number(n) || 0]));
  const loot = { actorUuid: actor.uuid, items, coins: { amounts, taken: null } };
  if (!items.length && !Object.values(amounts).some((n) => n > 0)) return ui.notifications.info(`${actor.name} has nothing to loot.`);
  return ChatMessage.create({ content: cardHTML(actor.name, loot), flags: { [MOD]: { loot } } });
}

/** The lead GM moves what was taken. */
async function carryOut(request) {
  const { cardId, what, targetUuid } = request;
  const card = game.messages.get(cardId);
  const loot = foundry.utils.deepClone(card?.getFlag(MOD, "loot"));
  const from = loot ? await fromUuid(loot.actorUuid) : null;
  const to = await fromUuid(targetUuid);
  if (!loot || !from || !to) return;
  if (what === "coins") {
    if (loot.coins.taken) return;
    const update = {}, back = {};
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
  await card.update({ content: cardHTML(from.name, loot), [`flags.${MOD}.loot`]: loot });
}

export function registerLoot() {
  Hooks.on("renderChatMessageHTML", (message, html) => {
    if (!message.getFlag(MOD, "loot")) return;
    const mine = game.user.character;
    for (const b of html.querySelectorAll("[data-take]")) {
      if (!mine) { b.disabled = true; b.dataset.tooltip = game.user.isGM ? "Players take from here" : "Set your character in User Configuration to take loot"; continue; }
      b.addEventListener("click", async (e) => {
        e.preventDefault();
        b.disabled = true;
        await ChatMessage.create({ whisper: game.users.filter((u) => u.isGM).map((u) => u.id),
          content: `<p><strong>${esc(mine.name)}</strong> takes ${b.dataset.take === "coins" ? "the coins" : "an item"} from the loot.</p>`,
          flags: { [MOD]: { lootTake: { cardId: message.id, what: b.dataset.take, targetUuid: mine.uuid } } } });
      });
    }
  });
  Hooks.on("createChatMessage", async (message) => {
    const req = message.getFlag(MOD, "lootTake");
    if (!req || !leadGM()) return;
    try { await carryOut(req); } catch (e) { console.error(`${MOD} | loot`, e); }
    await message.delete();
  });
}
