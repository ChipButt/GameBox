# Super Gario · original top-down RPG candidate
This branch is an isolated first playable chapter, Willowbrook Crossing. It does not publish to GameBox Testing or replace the existing game. The former scrolling platformer concept is intentionally retired; existing private room discovery, exclusive character reservations, local/online connections, reconnect and session authorisation are retained.

## Play
Explore a real 38×26 tile map on a four-way handheld D-pad. In solo, find a bridge crank and rescue the other hero; in co-op, both players use separate rune stones, choose battle moves independently, and reach the mountain pass together. A interacts/confirms, B quick-guards/cancels an uncommitted battle choice, D-pad selects moves. Both heroes must commit before a co-op battle turn resolves. Real terrain collisions, locked crossing and gate, two roaming battle encounters, tonic caches, individual health, shared camera and a deliberate 134px co-op tether are authoritative host state. Five-world expansion (Greenlands, Caverns, Sandlands, Castle, Mount Climax) is proposed, but this isolated build contains one complete chapter only for design verification.

## Actual artwork & licences
- Puny World 16×16 Overworld Tileset by Kurt Gabriel Sotelo (Shade), CC0: https://merchant-shade.itch.io/16x16-puny-world . Source is the creator-supplied PUNY_WORLD_v1 ZIP in Chip's uploaded Jeff Silverbow bundle. Atlas cropped only to nonblank rows. Tiles drive all ground, paths, waters, trees, structures and bridges.
- Rooster/chicken sprites from Shade's CC0 Philippine Mythological Creature pack: https://merchant-shade.itch.io/ph-myth-creatures . Authentic 24px four-direction sprite sheet, sourced from the uploaded PUNY_MYTH-CREATURES-RPGMAKER_v1 ZIP. No Pokémon graphics.
- Gario/Luci use Chip's own Jeff Silverbow 16px four-direction original PNG walk frames, distinct recolours (not an imported Pokémon or randomly generated character).
- Chest sprites from the supplied CC0 16×16 asset collection, unchanged artwork.
Framework, characters, story, route and battle mechanics are original. No external runtime downloads or new music.
 
## Verification
Run `node --test tools/super-gario.test.mjs cloudflare/gario-directory.test.mjs`. Candidate CI also runs each hero through the actual browser with keyboard input, and two separate network browser contexts through room listing, exclusive characters, shared movement, rejoin, co-op bridge and both battles. Existing D1/Worker/directory authorisation remains unchanged. Snapshot version 4 restores this candidate's own persisted gameplay only.
