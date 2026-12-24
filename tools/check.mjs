// All automatic checks, run side by side: npm test
import { execFile } from 'node:child_process'; import { readdirSync } from 'node:fs';
const run = a => new Promise(r => execFile(process.execPath, a, { timeout: 120000 }, (e, out, err) => { const ok = !e; console.log((ok ? 'ok    ' : 'FAIL  ') + a.join(' ')); if (!ok) console.log(out + err); r(ok); }));
const all = await Promise.all([...readdirSync('src').filter(f => f.endsWith('.js')).map(f => run(['--check', 'src/' + f])), run(['tools/net.mjs']), ...['standing', 'squads', 'heist', 'uplink', 'breach', 'campaign'].map(m => run(['tools/online.mjs', m]))]);
process.exit(all.every(Boolean) ? 0 : 1);
