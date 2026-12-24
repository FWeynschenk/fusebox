# Fusebox

Bomb arena game in the browser for 1 to 8 players: online, on one screen, against bots, or a 20-level campaign with five bosses.

![Night Market](preview.jpg)

Static files, no build step. Run with `npx serve . --listen 3007` and open http://localhost:3007.

| Mode | Goal |
| --- | --- |
| Last Standing | Last runner alive wins the round |
| Squads | Last team alive wins the round |
| Heist | Collect 25 chips |
| Uplink | Hold the zone |
| Breach | Destroy the enemy core |
| Campaign | 20 levels in five districts, 1 to 4 players |

Eight fixed maps and one that is generated for each match. Each map has its own rule: conveyors, trains, ice, pits and jump pads, teleporters and gates, darkness, falling cargo.

## Online play

There is no game server. Players connect to each other over WebRTC, one player's browser runs the match, and if that player leaves another one takes over. Public Nostr relays are used only to find each other; the list is in `src/net.js`. If rooms are not found, check that those relays still work. Players behind very strict networks may fail to connect, because there is no TURN relay.

## Publishing

Live at https://flwe.nl/fusebox/. Copy everything except `tools/`, `README.md`, `package.json` and `src/dev.js` to `Fweynschenk.github.io/astro/public/fusebox/`, run `npm run build` in `astro/`, then commit and push `astro/public/fusebox` and `docs/fusebox`.

## Files

- `src/data.js` runners, pickups, modes, machines, bosses (balance lives here), `src/maps.js` maps and campaign levels
- `src/sim.js` match simulation, `src/foes.js` machines and bosses, `src/bots.js` bot players
- `src/session.js` solo, hosting, joining, quick match, host handover; `src/snap.js` snapshots; `src/net.js` connections
- `src/gfx.js` renderer (light field, reflections, haze, bloom), `src/models.js` procedural models, `src/arena.js` map view, `src/stage.js` events to effects, `src/fx.js` particles
- `src/phys.js` debris and ragdolls (Rapier); for looks only, never affects the match
- `src/audio.js` synthesised sound and music, `src/input.js` keyboard, gamepad, touch, `src/ui.js`, `src/main.js` menus

## Tools

- `npm test` syntax, snapshots, prediction, whole online sessions with host handover
- `bash tools/batch.sh [count] [level] [players]` bot matches for all modes and maps
- `bash tools/campaign.sh [tries] [players]` bots play the campaign
- `?dev` in the address exposes `window.__fb`; `src/dev.js` has helpers. `?local` connects tabs of one browser without the internet.
