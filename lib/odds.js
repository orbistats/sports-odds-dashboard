// Implied probability assumes decimal odds. Prices may be numbers or strings.
export const toPrice = v => { const n = Number(v); return Number.isFinite(n) && n > 1 ? n : null; };
export const implied = v => toPrice(v) ? 1 / toPrice(v) : null;

export function normalizeMarket(m) {
  const list = (m.selections ?? m.bets ?? []).map(s => ({
    name: s.name, line: s.line ?? null, status: s.status ?? null, price: toPrice(s.price), probability: implied(s.price) }));
  return { name: m.providerMarket ?? 'Unnamed market', selections: list };
}

export function applyMessages(store, messages = []) {
  for (const m of messages) {
    const d = m.data, order = m.version ?? m.id;
    if (!d?.orbistatsId || !Array.isArray(d.markets)) continue;
    const old = store.get(d.orbistatsId);
    if (old && order <= old.order) continue;
    if (d.status === 'finished') { store.delete(d.orbistatsId); continue; }
    const markets = new Map(old?.markets);                       // updates may be partial
    for (const x of d.markets.map(normalizeMarket)) markets.set(x.name, x);
    store.set(d.orbistatsId, { order, id: d.orbistatsId, markets,
      sport: d.sport ?? old?.sport,
      title: d.homeParticipantName ? `${d.homeParticipantName} vs ${d.awayParticipantName}` : old?.title ?? d.orbistatsId });
  }
  return store;
}
export const toJSON = store => [...store.values()].map(e => ({ ...e, markets: [...e.markets.values()] }));
