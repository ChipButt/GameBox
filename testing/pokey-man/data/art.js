import {PIXEL_NOOK_CHARACTERS as characters} from './pixel-nook-characters.js';
import {PIXEL_NOOK_WORLD_ART as world} from './pixel-nook-world-art.js';
import {PIXEL_NOOK_TERRAIN as terrain} from './pixel-nook-terrain.js';
import {PIXEL_NOOK_BATTLE_BACKS as battleBacks} from './pixel-nook-battle-backs.js';
import {PIXEL_NOOK_BATTLE_FRONTS as battleFronts} from './pixel-nook-battle-fronts.js';
// All terrain and scenery come from the four authorized Pixel Nook free packs.
const surfaces={...terrain.surfaces,castle:{...terrain.surfaces.castle,ground:[terrain.motifs.fineGravel],path:[terrain.motifs.paleStone]}};
export const ART={...world,...terrain,surfaces,sprites:characters.sprites,battleBacks,battleFronts,titleArt:'art/atlases/pixel-nook-title-couple.png',source:'The Pixel Nook',atlases:[...characters.atlases,...world.atlases,...terrain.atlases,{src:'art/atlases/pixel-nook-battle-backs.png',w:445,h:82,bytes:6119},{src:'art/atlases/pixel-nook-battle-fronts.png',w:1024,h:340,bytes:31182},{src:'art/atlases/pixel-nook-title-couple.png',w:178,h:126,bytes:5891}],credits:characters.credits};
