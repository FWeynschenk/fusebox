// Bot matches: node tools/match.mjs [mode|all] [map|all] [count] [level] [players]
import { Sim, DT } from '../src/sim.js'; import { Bots } from '../src/bots.js'; import { MODES, MODE_KEYS, RUNNER_KEYS } from '../src/data.js'; import { ARENA_KEYS } from '../src/maps.js';
const [mode = 'all', map = 'all', count = 4, level = 2, n = 6] = process.argv.slice(2), modes = mode === 'all' ? MODE_KEYS : [mode], maps = map === 'all' ? ARENA_KEYS : [map]; const abil = {}, causes = {}, runs = Object.fromEntries(RUNNER_KEYS.map(k => [k, [0, 0]])); let slow = 0;
for (const m of modes) for (const a of maps) {
  const len = [], win = Array(8).fill(0); let draws = 0, self = 0, kills = 0, other = 0, items = 0, bombs = 0;
  for (let s = 0; s < count; s++) {
    const cfg = { mode: m, map: a, seed: s * 31 + 7, rounds: 1, level: +level, ghosts: true, players: Array.from({ length: +n }, (_, i) => ({ team: MODES[m].teams ? i % 2 : i, run: RUNNER_KEYS[(i + s) % 6] })) }, w = new Sim(cfg), b = new Bots(w); let rounds = 0, t0 = performance.now(), steps = 0;
    while (w.phase !== 'end' && w.t < 600) { w.step(w.players.map(p => b.input(p, DT))); steps++; for (const e of w.events) { if (e[0] === 'die') { causes[e[3]] = (causes[e[3]] || 0) + 1; if (e[2] === e[1]) self++; else if (e[2] >= 0) kills++; else other++; } if (e[0] === 'win' && e[1] < 0) draws++; if (e[0] === 'win') rounds++; if (e[0] === 'abil') abil[e[2]] = (abil[e[2]] || 0) + 1; if (e[0] === 'pick') items++; if (e[0] === 'place') bombs++; } w.events.length = 0; for (const p of w.players) if (!Number.isFinite(p.x + p.y)) throw Error('NaN'); for (const p of w.players) if (p.alive && p.air <= 0 && w.at(Math.round(p.x), Math.round(p.y)) === 1) throw Error('in wall ' + m + a); }
    slow = Math.max(slow, (performance.now() - t0) / steps); len.push(w.t / Math.max(1, rounds || 1)); if (w.winner >= 0) { win[w.winner]++; for (const p of w.players) { runs[p.run][1]++; if (p.team === w.winner) runs[p.run][0]++; } }
  }
  len.sort((x, y) => x - y); console.log(m.padEnd(9), a.padEnd(9), 'length', len.map(Math.round).join(' ').padEnd(24), 'kills', kills, 'self', self, 'other', other, 'draws', draws, 'bombs', bombs, 'items', items, 'wins', win.slice(0, MODES[m].teams ? 2 : +n).join('/'));
}
console.log('abilities', abil, 'causes', causes); console.log('runner win rate', Object.entries(runs).map(([k, [a, b]]) => k + ' ' + Math.round((100 * a) / (b || 1)) + '%').join('  ')); console.log('ms per step', slow.toFixed(3));
