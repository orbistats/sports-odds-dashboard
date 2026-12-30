import { test } from 'node:test';
import assert from 'node:assert/strict';
import { implied, normalizeMarket, applyMessages } from '../lib/odds.js';
test('handles string prices, bad prices and bets arrays', () => {
  assert.equal(implied('2.00'), 0.5);
  assert.equal(implied(0), null);
  assert.equal(normalizeMarket({ bets: [{ name: 'Home', price: 4 }] }).selections[0].probability, 0.25);
});
test('ignores stale updates and keeps other markets', () => {
  const m = (id, name) => ({ id, data: { orbistatsId: 'A', markets: [{ providerMarket: name, selections: [] }] } });
  const s = applyMessages(new Map(), [m(1, 'x'), m(2, 'y'), m(1, 'z')]);
  assert.deepEqual([...s.get('A').markets.keys()], ['x', 'y']);
});
