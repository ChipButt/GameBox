import {PIXEL_NOOK_CHARACTERS as characters} from './pixel-nook-characters.js';
import {PIXEL_NOOK_WORLD_ART as world} from './pixel-nook-world-art.js';
import {PIXEL_NOOK_SCENES as scenes} from './pixel-nook-scenes.js';
// The grass and paved route are distinct in the actual opening square.
const surfaces={...world.surfaces,marketSquare:{...world.surfaces.marketSquare,ground:world.surfaces.garden.ground,path:world.surfaces.stone.ground}};
export const ART={...world,surfaces,sprites:characters.sprites,scenes,source:'The Pixel Nook',atlases:[...characters.atlases,...world.atlases],credits:characters.credits};
