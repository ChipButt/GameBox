import {PIXEL_NOOK_CHARACTERS as characters} from './pixel-nook-characters.js';
import {PIXEL_NOOK_WORLD_ART as world} from './pixel-nook-world-art.js';
import {PIXEL_NOOK_TERRAIN as terrain} from './pixel-nook-terrain.js';
import {PIXEL_NOOK_BATTLE_BACKS as battleBacks} from './pixel-nook-battle-backs.js';
// All terrain and scenery come from the four authorized Pixel Nook free packs.
const surfaces={...terrain.surfaces,castle:{...terrain.surfaces.castle,ground:[terrain.motifs.fineGravel],path:[terrain.motifs.paleStone]}};
export const ART={...world,...terrain,surfaces,sprites:characters.sprites,battleBacks,source:'The Pixel Nook',atlases:[...characters.atlases,...world.atlases,...terrain.atlases,{src:'art/atlases/pixel-nook-battle-backs.png',w:325,h:70,bytes:3682}],credits:characters.credits};
