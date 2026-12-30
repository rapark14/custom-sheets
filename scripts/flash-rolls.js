/**
 * Keeps the GM's rolls in chat while a Flash Rolls 5e group roll is unfinished.
 *
 * Flash Rolls (seen in 1.30.5) marks every message with dice from a creature in an unfinished group roll as part of
 * that group roll, whatever was rolled. An attack or damage roll then replaces the creature's result on the group card
 * and its own message is deleted. Rolls the group roll really asked for carry the mark from the start (in `data`), and
 * Flash Rolls also matches unmarked rolls by type, so a mark added on the way in can be dropped.
 */
const FLASH = "flash-rolls-5e";

export function dropWrongGroupMark(message, data) {
  const added = message.flags?.[FLASH]?.groupRollId;
  if (!added || foundry.utils.getProperty(data ?? {}, `flags.${FLASH}.groupRollId`)) return false;
  message.updateSource({ [`flags.${FLASH}.groupRollId`]: null });
  return true;
}

// Flash Rolls announces this right after adding its own hooks (later than Foundry's "ready"), so this one runs after them.
Hooks.once(`${FLASH}.ready`, () => {
  if (!game.user.isGM) return;
  Hooks.on("preCreateChatMessage", (message, data) => { dropWrongGroupMark(message, data); });
});
