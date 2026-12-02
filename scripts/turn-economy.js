/**
 * Custom Sheets — this turn's Action / Bonus action / Reaction pips and movement, at the top of the Combat block.
 *
 * Stored on the actor (flags.custom-sheets.turn = { action, bonus, reaction, move }) so everyone sees the same thing.
 *   - Using an activity marks its cost: dnd5e's activation type "action", "bonus" or "reaction".
 *   - Moving the creature's token during its turn in combat adds the distance to "move".
 *   - Everything resets at the start of the creature's turn in combat (the lead GM's client does it).
 *   - Pips can be clicked to set them by hand; the reset button clears them (handy outside combat).
 */
const MOD = "custom-sheets";
const KINDS = [["action", "Action"], ["bonus", "Bonus"], ["reaction", "Reaction"]];
const EMPTY = { action: false, bonus: false, reaction: false, move: 0 };

const h = (tag, cls, attrs = {}) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "text") e.textContent = v;
    else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v === true ? "" : v);
  }
  return e;
};

export const turnState = (actor) => ({ ...EMPTY, ...(actor?.getFlag(MOD, "turn") ?? {}) });
const setTurn = (actor, patch) => actor?.isOwner ? actor.setFlag(MOD, "turn", { ...turnState(actor), ...patch }) : null;

/** The bar drawn at the top of the Combat block. */
export function renderTurnBar(actor, editable) {
  const st = turnState(actor);
  const bar = h("div", "sd-turn");
  const inCombat = !!game.combat?.started && game.combat.combatants.some((c) => c.actor?.id === actor.id);
  const myTurn = inCombat && game.combat.combatant?.actor?.id === actor.id;
  bar.append(h("span", "sd-turn-lbl", { text: myTurn ? "Your turn" : "This turn" }));
  for (const [key, label] of KINDS) {
    const used = !!st[key];
    const b = h("button", `sd-turn-pip ${used ? "used" : ""}`, { type: "button", disabled: !editable, "aria-pressed": String(used),
      "data-tooltip": `${label}: ${used ? "used. Click to give it back." : "available. Click to mark it used."}` });
    b.append(h("i", null), h("span", null, { text: label }));
    b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); setTurn(actor, { [key]: !used }); });
    bar.append(b);
  }
  const speed = Number(actor.system.attributes?.movement?.walk) || 0;
  const moved = Math.round(Number(st.move) || 0);
  const mv = h("span", `sd-turn-move ${speed && moved > speed ? "over" : ""}`, { "data-tooltip": "Distance this creature's token moved this turn (counted during its turn in combat)" });
  mv.textContent = speed ? `Move ${moved} / ${speed} ft` : `Moved ${moved} ft`;
  bar.append(mv);
  const reset = h("button", "sd-turn-reset", { type: "button", disabled: !editable, "data-tooltip": "Clear this turn (it also clears by itself at the start of the turn in combat)" });
  reset.append(h("i", "fa-solid fa-rotate-left", { inert: true }));
  reset.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); setTurn(actor, { ...EMPTY }); });
  bar.append(reset);
  return bar;
}

/* ---------- automatic marking ---------- */

export function registerTurnEconomy() {
  // Using something marks what it cost.
  Hooks.on("dnd5e.postUseActivity", (activity) => {
    const actor = activity?.actor;
    const type = activity?.activation?.type;
    if ( !actor?.isOwner || !["action", "bonus", "reaction"].includes(type) ) return;
    if ( turnState(actor)[type] ) return;
    setTurn(actor, { [type]: true });
  });

  // Movement during the creature's own turn in combat: Foundry's movement system reports the distance moved.
  Hooks.on("moveToken", (token, movement, operation, user) => {
    if ( user?.id !== game.user.id || !token.actor?.isOwner ) return;
    const c = game.combat;
    if ( !c?.started || c.combatant?.tokenId !== token.id ) return;
    const dist = Number(movement?.passed?.distance) || 0;
    if ( dist > 0 ) setTurn(token.actor, { move: (Number(turnState(token.actor).move) || 0) + dist });
  });

  // A creature's turn starts: clear its pips and movement (lead GM only, so it happens once).
  const startTurn = (combat) => {
    if ( !game.user.isGM || game.users.activeGM?.id !== game.user.id || !combat?.started ) return;
    const actor = combat.combatant?.actor;
    if ( actor && actor.getFlag(MOD, "turn") ) actor.setFlag(MOD, "turn", { ...EMPTY });
  };
  Hooks.on("combatTurnChange", (combat) => startTurn(combat));
  Hooks.on("combatStart", (combat) => startTurn(combat));
}
