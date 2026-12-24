// Lets bots play campaign levels: node tools/campaign.mjs [first] [last] [tries] [players]
import { Sim, DT } from '../src/sim.js'; import { Bots } from '../src/bots.js'; import { CAMPAIGN } from '../src/maps.js';
const [first = 0, last = 19, tries = 5, n = 1] = process.argv.slice(2).map(Number);
for (let s = first; s <= last; s++) {
  const lv = CAMPAIGN[s], out = [], causes = {}; let won = 0, stars = 0; for (let k = 0; k < tries; k++) {
    const w = new Sim({ mode: 'campaign', stage: s, seed: k * 77 + 1, level: 3, players: Array.from({ length: n }, (_, i) => ({ team: 0, run: ['vex', 'rook', 'hex', 'mako'][(i + k) % 4] })) }), b = new Bots(w);
    while (w.phase !== 'end' && w.t < 400) { w.step(w.players.map(p => b.input(p, DT))); for (const e of w.events) if (e[0] === 'die') { const c = e[2] === e[1] ? 'self' : e[3]; causes[c] = (causes[c] || 0) + 1; } w.events.length = 0; } if (w.winner === 0) { won++; stars += w.stars(); } out.push((w.winner === 0 ? '' : w.phase === 'end' ? 'x' : 't') + Math.round(w.time)); }
  console.log(String(s + 1).padStart(2), lv.name.padEnd(13), lv.goal.padEnd(8), `won ${won}/${tries}`, 'stars', (stars / (won || 1)).toFixed(1), 'par', lv.par, 'times', out.join(' '), JSON.stringify(causes));
}
