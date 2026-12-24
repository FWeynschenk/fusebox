// Snapshot round trip, client prediction and host handover, without a browser.
import assert from 'node:assert'; import { Sim, DT, move } from '../src/sim.js'; import { Bots } from '../src/bots.js'; import { encode, apply, takeOver } from '../src/snap.js'; import { MODES, RUNNER_KEYS } from '../src/data.js';
for (const [mode, map] of [['standing', 'vault'], ['breach', 'foundry'], ['uplink', 'cold'], ['heist', 'roofs'], ['campaign', 0]]) {
  const cfg = { mode, map, stage: 9, seed: 5, rounds: 3, level: 2, players: [0, 1, 2, 3].map(i => ({ team: mode === 'campaign' ? 0 : MODES[mode].teams ? i % 2 : i, run: RUNNER_KEYS[i] })) };
  const w = new Sim(cfg), b = new Bots(w), c = new Sim(cfg, false); let seq = 0, max = 0, err = 0, n = 0;
  for (let k = 0; k < 60 * 50; k++) {
    const inp = w.players.map(p => b.input(p, DT)); w.step(inp); w.events.length = 0; if (k % 3) continue; const s = encode(w, ++seq); max = Math.max(max, s.byteLength); assert(apply(c, s)); assert.equal(apply(c, s), null);
    for (const p of w.players) { const q = c.players[p.id]; assert(Math.abs(p.x - q.x) < 1e-3 && p.curse === q.curse && p.special === q.special && p.alive === q.alive && p.bombs === q.bombs && p.range === q.range); }
    assert.deepEqual([...c.occ], [...w.occ]); assert.deepEqual([...c.item], [...w.item]); assert.equal(c.bombs.length, w.bombs.length); assert.equal(c.foes.length, w.foes.length);
    // predict one tick on the client and compare with the host's next tick
    const i2 = w.players.map(p => b.input(p, DT)); for (const p of c.players) if (p.alive && w.phase === 'play') { move(c, p, i2[p.id], DT); } w.step(i2); k++; for (const p of w.players) if (p.alive && c.players[p.id].alive && w.phase === 'play') { n++; err += Math.hypot(p.x - c.players[p.id].x, p.y - c.players[p.id].y) > 0.02 ? 1 : 0; }
  }
  takeOver(c); const cb = new Bots(c); for (let k = 0; k < 60 * 30; k++) { c.step(c.players.map(p => cb.input(p, DT))); c.events.length = 0; } console.log(mode, 'ok, largest snapshot', max, 'bytes, mispredicted', ((100 * err) / n).toFixed(2) + '%', 'after handover', c.phase, 'round', c.round);
}
