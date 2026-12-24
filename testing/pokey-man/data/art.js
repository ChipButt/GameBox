import {PIXEL_NOOK_CHARACTERS as characters} from './pixel-nook-characters.js';
import {PIXEL_NOOK_WORLD_ART as world} from './pixel-nook-world-art.js';
import {PIXEL_NOOK_SCENES as scenes} from './pixel-nook-scenes.js';
export const ART={...world,sprites:characters.sprites,scenes,source:'The Pixel Nook',atlases:[...characters.atlases,...world.atlases],credits:characters.credits};
