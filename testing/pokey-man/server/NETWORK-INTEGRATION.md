# Pokey Man private-session multiplayer (Testing candidate)

No live environment or database was changed by this module. The directory is an
isolated adaptation of GameBox's authenticated, admin-only Super Gario room
admission. Never use the Gario table or app ID for Pokey Man.

## Candidate Worker wiring

1. Copy `pokey-directory.mjs` to the candidate GameBox Worker source directory
   (next to `gario-directory.mjs`).
2. Add `import {directory as pokeyDirectory} from "./pokey-directory.mjs";`.
3. Add the following alongside (not in place of) the existing Gario route,
   before generic API routing:
   ```js
   if(p.startsWith("/api/pokey-directory/"))return await pokeyDirectory(r,e,await session(r,db));
   ```
4. Apply `pokey-directory.sql` only to the isolated candidate/test D1 database
   after its existing players schema. Uses the existing Worker
   `GARIO_DIRECTORY_KEY` binding to derive a separate
   `pokey-network-v1:` HMAC; raw IP addresses, directory keys and game state are
   not retained. No production secret needs exposing or reissuing.
5. Preserve the existing session/admin permissions and existing Testing-only
   game route authorization. Before canonical deployment separately verify route
   allowlisting and actual two-phone tests with user-approved accounts.
   The directory accepts same-origin JSON POST only. Its response is no-store.

## Client integration

```js
import {PokeyNetwork} from './engine/network.js';
const net=new PokeyNetwork({
  heroes:['GARIO','LUCI'],
  makeState:orderedHeroes=>makeCoopGame(orderedHeroes),
  applyAction:(state,action,heroId)=>reduce(state,action,heroId),
  validateState:state=>checkValidState(state), // must return true
  onLobby:lobby=>renderLobby(lobby),
  onState:(viewerState,info)=>renderGame(viewerState,info),
  onStatus:info=>renderConnectionStatus(info)
});
await net.restore(); // false if no stored room on this browser tab
window.addEventListener('pagehide',()=>net.suspend()); // keep same-tab session on reload
```

* `list('local'|'online')` => available room labels/codes.
* `create(mode)` => host status including 8-character room code.
* `join(code,mode)` => guest status; room reservation is atomic.
* `choose(hero)` => boolean accepted for sending; guest choice is authoritative
  only after next lobby callback. Opposite occupied character is rejected.
* `start()` => host only, once both distinct heroes connected; reducer receives
  ordered IDs [host, guest], not fixed avatar order.
* `action(action)` => boolean accepted locally/queued; no speculative guest
  mutations. Host receives the real seat ID separately. Nested battle actorId is
  assigned to that seat. Other seat spoofing and stale sequences are discarded.
* `getStatus()` => {role,mode,code,phase,connected,paused,message,hero,peerHero,
  persistentOnThisTab}; phases idle/waiting/playing.
* `getLobby()` => {host,guest,connected,ready,playing}.
* `getState()` returns a copy of the viewer's snapshot, not the authority.
* `close()` explicitly leaves, removes private same-tab recoverability, closes
  a waiting host row or releases its guest reservation. Playing partner pauses.
* `suspend()` preserves same-tab private state for reload, leaves transport.
* `pending` on each viewer snapshot contains only their own choice. A
  separate `pendingReady` map gives readiness without exact other choice.

## Honest scope

Private two-device data uses the pinned existing Trystero 0.27 WebRTC
implementation; fresh per-admission random secret, derived peer proof
verification, one verified peer per seat. Authoritative gameplay and full state
are hosted in the host tab. Guests receive only state snapshots and submit
ordered actions. No continuing game if host closes; no host migration or server
persistence. Tab-local sessionStorage can resume both ends after reload, not
after clearing storage, switching devices, or losing the original tab. Local
discovery uses a probable same network (public IPv4 or IPv6 /64) plus no-STUN
host-only ICE; VPN, device isolation, strict NAT, or inaccessible signalling can
block. Online uses the existing public signalling service and STUN, not paid
TURN. Local/Online neither promise offline play nor all network combinations.
On interruption, both sides pause and reject actions until reunited.

## Verification

`node --test tests/network.test.mjs` tests actual isolated SQLite admission,
atomic reservation, network separation, peer proof verifier separation, expiry,
two independently modeled clients in each mode, character exclusivity,
host-authoritative input, pending redaction, replay, actor spoofing, pause and
same-tab restore. `node tests/network-browser.mjs` runs real isolated Chromium
profiles with the actual pinned Trystero signalling; fixture accounts and
network addresses are synthetic, not physical devices.

