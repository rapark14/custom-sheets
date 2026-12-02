/**
 * Custom Sheets — the details side panel (round 2, "Custom Sheets - Design.md"). D&D Beyond style: clicking a name on
 * any list opens that thing's details beside the sheet; a separate labelled button (Attack, Cast, Use) rolls it.
 *
 * openDetails(app, doc) shows an item, an activity or an active effect in a panel docked to the sheet's right edge.
 * useLabel(item) is the word on a row's roll button. rowUse(item, activities, ev) rolls a row.
 */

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

const enrich = (html, doc) => {
  const TE = foundry.applications?.ux?.TextEditor?.implementation ?? globalThis.TextEditor;
  return TE?.enrichHTML ? TE.enrichHTML(html ?? "", { relativeTo: doc, secrets: doc?.isOwner }) : Promise.resolve(html ?? "");
};

/** Activities a person can start from a row or the panel. */
export function usableActivities(item) {
  return [...(item?.system?.activities ?? [])].filter((a) => a.activation?.type || a.type);
}

/** The word on a roll button: Attack for anything that attacks, Cast for spells, Use otherwise. */
export function useLabel(item, activity = null) {
  if (!item) return "Use";
  const acts = activity ? [activity] : usableActivities(item);
  if (item.type === "spell") return "Cast";
  if (acts.some((a) => a.type === "attack")) return "Attack";
  if (item.type === "consumable" && /potion/i.test(item.system?.type?.value ?? "")) return "Drink";
  return "Use";
}

/** Whether a row should get a roll button at all. */
export function canUse(item) {
  if (!item || item.documentName !== "Item") return false;
  if (usableActivities(item).length) return true;
  return ["consumable"].includes(item.type);
}

/** Roll a row: its only activity, else the item (dnd5e asks which activity when there are several). */
export function rowUse(item, ev) {
  ev?.preventDefault?.(); ev?.stopPropagation?.();
  const acts = usableActivities(item);
  if (acts.length === 1 && acts[0].use) return acts[0].use({ event: ev });
  return item.use?.({ event: ev });
}

/** A labelled roll button for a row. */
export function useButton(item, extraClass = "") {
  const b = h("button", `sd-use-btn ${item.type === "spell" || useLabel(item) === "Attack" ? "is-primary" : ""} ${extraClass}`, { type: "button" });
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
    if (L.components?.vsm ?? L.components) out.push(["Components", typeof L.components === "string" ? L.components : (L.components.vsm ?? "")]);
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
    p = h("aside", "sd-detail cui", { role: "complementary", "aria-label": "Details" });
    app.element.append(p);
  }
  return p;
}

export function closeDetails(app) {
  const p = app?.element?.querySelector(":scope > .sd-detail");
  if (p) { p.classList.remove("open"); app._sdDetail = null; }
}

/** Re-open the panel on the same document after the sheet re-renders (so using a charge updates it). */
export function refreshDetails(app) {
  const doc = app?._sdDetail;
  if (doc && app.element?.querySelector(":scope > .sd-detail.open")) openDetails(app, doc, { keepScroll: true });
}

export async function openDetails(app, doc, { keepScroll = false } = {}) {
  const p = panelOf(app);
  if (!p || !doc) return;
  // An activity opens its item, with that activity's button first.
  const activity = doc.documentName === "Activity" || (doc.item && doc.activation) ? doc : null;
  const item = activity ? doc.item : doc.documentName === "Item" ? doc : null;
  const effect = doc.documentName === "ActiveEffect" ? doc : null;
  app._sdDetail = doc;
  const token = (app._sdDetailToken = (app._sdDetailToken ?? 0) + 1);
  const scroll = keepScroll ? p.querySelector(".sd-detail-body")?.scrollTop ?? 0 : 0;

  const head = h("header", "sd-detail-head");
  const img = (item ?? effect)?.img;
  if (img) head.append(h("img", "sd-detail-img", { src: img, alt: "" }));
  const titles = h("div", "sd-detail-titles");
  titles.append(h("h2", null, { text: (item ?? effect ?? doc).name }));
  let sub = "";
  if (item) sub = [item.labels?.level, item.labels?.school, item.system?.type?.label, game.i18n.localize(CONFIG.Item.typeLabels?.[item.type] ?? "")].filter(Boolean)[0] ?? "";
  if (effect) sub = effect.parent?.documentName === "Item" ? `From ${effect.parent.name}` : "Effect";
  if (sub) titles.append(h("span", "sd-detail-sub", { text: sub }));
  head.append(titles);
  const close = h("button", "cui-btn ghost sd-detail-close", { type: "button" });
  close.append(icon("fa-solid fa-xmark"), document.createTextNode(" Close"));
  close.addEventListener("click", (ev) => { ev.preventDefault(); closeDetails(app); });
  head.append(close);

  const body = h("div", "sd-detail-body");
  body.append(h("p", "sd-detail-loading", { text: "Loading…" }));
  const foot = h("footer", "sd-detail-actions");
  p.replaceChildren(head, body, foot);
  p.classList.add("open");

  try {
    let html = "", props = [];
    if (item) {
      const data = await item.getChatData({ secrets: item.isOwner });
      html = data?.description ?? "";
      props = (data?.properties ?? []).map((x) => (typeof x === "string" ? x : x?.label)).filter(Boolean);
    } else if (effect) {
      html = await enrich(effect.description, effect);
      const d = effect.duration;
      if (d?.label) props.push(d.label); else if (d?.remaining) props.push(`${d.remaining} left`);
      if (effect.disabled) props.push("Turned off");
    }
    if (token !== app._sdDetailToken) return;
    body.replaceChildren();
    if (item) {
      const facts = itemFacts(item);
      if (facts.length) {
        const dl = h("dl", "sd-detail-facts");
        for (const [k, v] of facts) dl.append(h("dt", null, { text: k }), h("dd", null, { text: v }));
        body.append(dl);
      }
    }
    if (props.length) {
      const ul = h("ul", "sd-detail-props");
      for (const x of props) ul.append(h("li", null, { text: x }));
      body.append(ul);
    }
    const text = h("div", "sd-detail-text");
    text.innerHTML = html;
    if (!text.textContent.trim()) text.append(h("p", "sd-empty", { text: "No description." }));
    body.append(text);
    body.scrollTop = scroll;

    // Buttons: each activity by name (the one clicked first), then Edit.
    if (item) {
      const acts = usableActivities(item);
      const ordered = activity ? [activity, ...acts.filter((a) => a !== activity)] : acts;
      if (ordered.length > 1) {
        ordered.forEach((a, i) => {
          const b = h("button", `cui-btn ${i === 0 ? "primary" : ""}`, { type: "button" });
          b.textContent = a.name || useLabel(item, a);
          if (a.labels?.activation) b.dataset.tooltip = a.labels.activation;
          b.addEventListener("click", (ev) => { ev.preventDefault(); a.use?.({ event: ev }); });
          foot.append(b);
        });
      } else if (canUse(item)) {
        const b = h("button", "cui-btn primary", { type: "button" });
        b.textContent = useLabel(item);
        b.addEventListener("click", (ev) => rowUse(item, ev));
        foot.append(b);
      }
      if (item.isOwner) {
        const ed = h("button", "cui-btn", { type: "button" });
        ed.append(icon("fa-solid fa-pen"), document.createTextNode(" Edit"));
        ed.addEventListener("click", (ev) => { ev.preventDefault(); item.sheet?.render(true); });
        foot.append(ed);
      }
    } else if (effect?.isOwner) {
      const t = h("button", "cui-btn", { type: "button" });
      t.textContent = effect.disabled ? "Turn on" : "Turn off";
      t.addEventListener("click", async (ev) => { ev.preventDefault(); await effect.update({ disabled: !effect.disabled }); openDetails(app, effect); });
      const ed = h("button", "cui-btn", { type: "button" });
      ed.append(icon("fa-solid fa-pen"), document.createTextNode(" Edit"));
      ed.addEventListener("click", (ev) => { ev.preventDefault(); effect.sheet?.render(true); });
      foot.append(t, ed);
    }
    foot.hidden = !foot.children.length;
  } catch (e) {
    console.warn("custom-sheets | couldn't load details", e);
    body.replaceChildren(h("p", "sd-empty", { text: "Couldn't load the details." }));
  }
}
