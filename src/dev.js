// Helpers for testing in the browser console with ?dev in the address: const D = await import('/src/dev.js')
const A = () => window.__fb;
// Start a solo match and let bots play everybody for some seconds. With hold = true the clock then stops.
export function view(map, secs = 12, { mode = 'standing', size = 8, stage = 0, hold = true, level = 3 } = {}) {
  const a = A(); a.hold = false; if (a.step0) a.step = a.step0; a.me = a.me.slice(0, 1); a.play = { ...a.play, mode, map, size, level, rounds: 3, ghosts: true, stage, partners: 0 }; if (mode === 'campaign') a.go('level', { i: stage }); else a.go('start'); auto(true); run(secs + 3); if (hold) freeze(); return info();
}
export function auto(on) { const s = A().s; s.inputs = on ? k => { const r = s.roster.find(r => r.peer === s.self && r.k === k), p = r && s.world.players[r.slot]; return p ? (s.ab ??= new s.bots.constructor(s.world)).w === s.world ? s.ab.input(p, 1 / 60) : (s.ab = new s.bots.constructor(s.world)).input(p, 1 / 60) : { mx: 0, my: 0, b: 0, a: 0 }; } : s.inputs; }
export function run(secs) { const a = A(); for (let t = 0; t < secs; t += 1 / 30) (a.step0 || a.step)(1 / 30, t > secs - 0.7); }
export function freeze() { const a = A(); a.step0 ??= a.step; a.step = () => a.gfx.render(1e-4); }
export function thaw() { const a = A(); if (a.step0) a.step = a.step0; }
export function until(f, max = 60) { for (let t = 0; t < max; t += 1 / 30) { run(1 / 30); if (f(A().s.world)) return true; } return false; }
export const info = () => { const a = A(), w = a.s.world; return { theme: w.lay.theme, mode: w.cfg.mode, phase: w.phase, time: +w.time.toFixed(1), alive: w.players.filter(p => p.alive).length, bombs: w.bombs.length, foes: w.foes.length, ms: +(a.gfx.ms || 0).toFixed(1), calls: a.gfx.r.info.render.calls, bodies: a.stage.phys.solid.list.length }; };
