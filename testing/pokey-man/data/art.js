import {PIXEL_NOOK_CHARACTERS as characters} from './pixel-nook-characters.js';
import {PIXEL_NOOK_WORLD_ART as world} from './pixel-nook-world-art.js';
import {PIXEL_NOOK_TERRAIN as terrain} from './pixel-nook-terrain.js';
// All terrain and scenery come from the four authorized Pixel Nook free packs.
const surfaces={...terrain.surfaces,castle:{...terrain.surfaces.castle,ground:[terrain.motifs.fineGravel],path:[terrain.motifs.paleStone]}};
export const ART={...world,...terrain,surfaces,sprites:characters.sprites,source:'The Pixel Nook',atlases:[...characters.atlases,...world.atlases,...terrain.atlases],credits:characters.credits};
