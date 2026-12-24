// Native-led outdoor map registry. All coordinates are tile-space, stable NPC/quest positions retained.
export const PIXEL_NOOK_OUTDOORS={
 "O01": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xggggggggwwwwwwwpdpggggggggggggggx",
   "xggggggggwwwwwwwpppggggggggggggggx",
   "xggfffgggwwwwwwwpppggggggggggffggx",
   "xggfffgggwwwwwwwpppggggggggggffggx",
   "xggfffgggwwwwwwwpppwwwwwwggggffggx",
   "xggfffgggwwwwwwwpppwwwwwwggggffggx",
   "xggfffgggwwwwwwwpppwwwwwwggggffggx",
   "xggfffgggwwwwwwwpppwwwwwwggggffggx",
   "xggfffgggwwwwwwwpppwwwwwwggggffggx",
   "xggggggggwwwwwwwpppwwwwwwggggffggx",
   "xggggggggwwwwwwwpppwwwwwwggggffggx",
   "xgggggggggggdppopppoppdggggggggggx",
   "xgggggggggggpppppppppppgoggggggggx",
   "xgggggggggppppppppppppggoggggggggx",
   "xggggggggggogpppppppppggoggggggggx",
   "xggggggggggooopppppppooggggggggggx",
   "xggggggggggogppppppppppggggggggggx",
   "xgggggggooooooopggggpgggggoooggggx",
   "xgggggggooooooopggggpgggggoooggggx",
   "xgggggggooooooopggggpgggggoooggggx",
   "xgggggggooooooopggggpppppppppggggx",
   "xggfffffooooooopgggggggggggggggggx",
   "xgggggggooooooopggggggggggfffffggx",
   "xgggggggooooooopgggggggggggggggggx",
   "xgggggggggppppppgggggggggggggggggx",
   "xggggggggggggggggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O01>O02": {
    "x": 17,
    "y": 1
   },
   "O01>I101": {
    "x": 22,
    "y": 12
   },
   "O01>I104": {
    "x": 12,
    "y": 12
   }
  },
  "scenes": [
   {
    "x": 9,
    "y": 1,
    "refId": "hotel",
    "theme": "market",
    "portalId": "O01>I104"
   },
   {
    "x": 19,
    "y": 5,
    "refId": "smallApartment",
    "theme": "market",
    "portalId": "O01>I101"
   },
   {
    "x": 8,
    "y": 18,
    "refId": "restaurant",
    "theme": "market"
   },
   {
    "x": 26,
    "y": 18,
    "refId": "hotdog",
    "theme": "market"
   },
   {
    "x": 12,
    "y": 16,
    "refId": "bench",
    "theme": "market"
   },
   {
    "x": 11,
    "y": 15,
    "refId": "lamp",
    "theme": "market"
   },
   {
    "x": 21,
    "y": 16,
    "refId": "bench",
    "theme": "market"
   },
   {
    "x": 24,
    "y": 13,
    "refId": "lamp",
    "theme": "market"
   },
   {
    "x": 15,
    "y": 12,
    "refId": "plant",
    "theme": "interior"
   },
   {
    "x": 19,
    "y": 12,
    "refId": "plant",
    "theme": "interior"
   }
  ],
  "sceneryZones": [
   {
    "x": 9,
    "y": 1,
    "width": 7,
    "height": 11,
    "glyph": "w",
    "kind": "building",
    "artTheme": "market",
    "motif": "hotel",
    "mask": [
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 19,
    "y": 5,
    "width": 6,
    "height": 7,
    "glyph": "w",
    "kind": "building",
    "artTheme": "market",
    "motif": "smallApartment",
    "mask": [
     "111111",
     "111111",
     "111111",
     "111111",
     "111111",
     "111111",
     "111111"
    ]
   },
   {
    "x": 3,
    "y": 3,
    "width": 3,
    "height": 7,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market",
    "mask": [
     "111",
     "111",
     "111",
     "111",
     "111",
     "111",
     "111"
    ]
   },
   {
    "x": 29,
    "y": 3,
    "width": 2,
    "height": 9,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market",
    "mask": [
     "11",
     "11",
     "11",
     "11",
     "11",
     "11",
     "11",
     "11",
     "11"
    ]
   },
   {
    "x": 3,
    "y": 22,
    "width": 5,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market",
    "mask": [
     "11111"
    ]
   },
   {
    "x": 26,
    "y": 23,
    "width": 5,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market",
    "mask": [
     "11111"
    ]
   },
   {
    "x": 8,
    "y": 18,
    "width": 7,
    "height": 7,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "restaurant",
    "mask": [
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 26,
    "y": 18,
    "width": 3,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "hotdog",
    "mask": [
     "111",
     "111",
     "111"
    ]
   },
   {
    "x": 12,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "bench",
    "mask": [
     "11"
    ]
   },
   {
    "x": 11,
    "y": 15,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "lamp",
    "mask": [
     "1",
     "1",
     "1"
    ]
   },
   {
    "x": 21,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "bench",
    "mask": [
     "11"
    ]
   },
   {
    "x": 24,
    "y": 13,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "lamp",
    "mask": [
     "1",
     "1",
     "1"
    ]
   },
   {
    "x": 15,
    "y": 12,
    "width": 1,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "interior",
    "motif": "plant",
    "mask": [
     "1"
    ]
   },
   {
    "x": 19,
    "y": 12,
    "width": 1,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "interior",
    "motif": "plant",
    "mask": [
     "1"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 9,
    "y": 1,
    "width": 7,
    "height": 11,
    "glyph": "w",
    "kind": "building",
    "artTheme": "market",
    "motif": "hotel"
   },
   {
    "x": 19,
    "y": 5,
    "width": 6,
    "height": 7,
    "glyph": "w",
    "kind": "building",
    "artTheme": "market",
    "motif": "smallApartment"
   },
   {
    "x": 3,
    "y": 3,
    "width": 3,
    "height": 7,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market"
   },
   {
    "x": 29,
    "y": 3,
    "width": 2,
    "height": 9,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market"
   },
   {
    "x": 3,
    "y": 22,
    "width": 5,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market"
   },
   {
    "x": 26,
    "y": 23,
    "width": 5,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market"
   },
   {
    "x": 8,
    "y": 18,
    "width": 7,
    "height": 7,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "restaurant"
   },
   {
    "x": 26,
    "y": 18,
    "width": 3,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "hotdog"
   },
   {
    "x": 12,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "bench"
   },
   {
    "x": 11,
    "y": 15,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "lamp"
   },
   {
    "x": 21,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "bench"
   },
   {
    "x": 24,
    "y": 13,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "lamp"
   },
   {
    "x": 15,
    "y": 12,
    "width": 1,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "interior",
    "motif": "plant"
   },
   {
    "x": 19,
    "y": 12,
    "width": 1,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "interior",
    "motif": "plant"
   }
  ]
 },
 "O02": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xgfgfffffgggggpdpggggggggggggx",
   "xggpwwwwwwggggpppppppppppggggx",
   "xggpwwwwwwggggpppggggggggggggx",
   "xggpwwwwwwwwwwpppggggggggggggx",
   "xggpwwwwwwwwwwpppgggggwwwwgggx",
   "xggpwwwwwwwwwwpppppgggwwwwgggx",
   "xggpwwwwwwwwwwpppgggggwwwwgggx",
   "xggppggdppppdppppppgggpdpggggx",
   "xggppppppppppppppgggggpppggggx",
   "xgggggggpppppppppppppppppppppx",
   "xgggggggggopppppppppppppppppdx",
   "xgggggggggoppppppppppppppppppx",
   "xgggggggggogppppppppppppgggggx",
   "xggoooogggggpppppppggggpgggggx",
   "xggooooppppppgpppggggggggggggx",
   "xggoooopggggggpppgggoogggggggx",
   "xgfffffppggggpppppppppfffffggx",
   "xgggggggggggggpppggggggggggggx",
   "xgggggggggggggpppggggggggggggx",
   "xggggggggggggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O02>O01": {
    "x": 15,
    "y": 1
   },
   "O02>O03": {
    "x": 28,
    "y": 11
   },
   "O02>I103": {
    "x": 7,
    "y": 8
   },
   "O02>I105": {
    "x": 12,
    "y": 8
   },
   "O02>I106": {
    "x": 23,
    "y": 8
   }
  },
  "scenes": [
   {
    "x": 4,
    "y": 2,
    "refId": "store",
    "theme": "market",
    "portalId": "O02>I103"
   },
   {
    "x": 10,
    "y": 4,
    "refId": "house",
    "theme": "market",
    "portalId": "O02>I105"
   },
   {
    "x": 22,
    "y": 5,
    "refId": "woodcutter",
    "theme": "market",
    "portalId": "O02>I106"
   },
   {
    "x": 3,
    "y": 14,
    "refId": "fruitStall",
    "theme": "market"
   },
   {
    "x": 20,
    "y": 16,
    "refId": "bench",
    "theme": "market"
   },
   {
    "x": 10,
    "y": 11,
    "refId": "lamp",
    "theme": "market"
   }
  ],
  "sceneryZones": [
   {
    "x": 4,
    "y": 2,
    "width": 6,
    "height": 6,
    "glyph": "w",
    "kind": "building",
    "artTheme": "market",
    "motif": "store",
    "mask": [
     "111111",
     "111111",
     "111111",
     "111111",
     "111111",
     "111111"
    ]
   },
   {
    "x": 10,
    "y": 4,
    "width": 4,
    "height": 4,
    "glyph": "w",
    "kind": "building",
    "artTheme": "market",
    "motif": "house",
    "mask": [
     "1111",
     "1111",
     "1111",
     "1111"
    ]
   },
   {
    "x": 22,
    "y": 5,
    "width": 4,
    "height": 3,
    "glyph": "w",
    "kind": "building",
    "artTheme": "market",
    "motif": "woodcutter",
    "mask": [
     "1111",
     "1111",
     "1111"
    ]
   },
   {
    "x": 2,
    "y": 17,
    "width": 5,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market",
    "mask": [
     "11111"
    ]
   },
   {
    "x": 22,
    "y": 17,
    "width": 5,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market",
    "mask": [
     "11111"
    ]
   },
   {
    "x": 2,
    "y": 1,
    "width": 7,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market",
    "mask": [
     "1011111"
    ]
   },
   {
    "x": 3,
    "y": 14,
    "width": 4,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "fruitStall",
    "mask": [
     "1111",
     "1111",
     "1111"
    ]
   },
   {
    "x": 20,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "bench",
    "mask": [
     "11"
    ]
   },
   {
    "x": 10,
    "y": 11,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "lamp",
    "mask": [
     "1",
     "1",
     "1"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 4,
    "y": 2,
    "width": 6,
    "height": 6,
    "glyph": "w",
    "kind": "building",
    "artTheme": "market",
    "motif": "store"
   },
   {
    "x": 10,
    "y": 4,
    "width": 4,
    "height": 4,
    "glyph": "w",
    "kind": "building",
    "artTheme": "market",
    "motif": "house"
   },
   {
    "x": 22,
    "y": 5,
    "width": 4,
    "height": 3,
    "glyph": "w",
    "kind": "building",
    "artTheme": "market",
    "motif": "woodcutter"
   },
   {
    "x": 2,
    "y": 17,
    "width": 5,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market"
   },
   {
    "x": 22,
    "y": 17,
    "width": 5,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market"
   },
   {
    "x": 2,
    "y": 1,
    "width": 7,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market"
   },
   {
    "x": 3,
    "y": 14,
    "width": 4,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "fruitStall"
   },
   {
    "x": 20,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "bench"
   },
   {
    "x": 10,
    "y": 11,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "lamp"
   }
  ]
 },
 "O03": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xgggggggggggggggggggdggggggggggggggggggx",
   "xgggggggggggggggggggpggggggggggggggggggx",
   "xggpgfffffffffggggggpgggfffffffffffffggx",
   "xgfpffffffffffggggggpgggfffffffffffffggx",
   "xgfpffffffffffggggggpgggfffffffffffffggx",
   "xgfpfffffffffffffgggpgggfffffffffffffggx",
   "xgfpfffffffffffffgggpgggfffffffffffffggx",
   "xggpggggggggggfffgggpggggggggggggggggggx",
   "xggpggggggggggggggggpggggggggggggggggggx",
   "xggpggggpggggggpggggpggggpgggggggggggggx",
   "xggpggggpggggggpggggpggggpgggggggggggggx",
   "xqppppppppppppppppppppppppppppppppppppqx",
   "xgggggggggggggggggggpggggggggggggggggggx",
   "xgggggggggggggggggggpgggoggggggggggggggx",
   "xgggggggggggggooggggpgggoggggggggggggggx",
   "xgffffffffffgggpggggpgggoggffffffffffggx",
   "xgffffffffffgggppppppggggggffffffffffggx",
   "xgffffffffffggggggggpggggggffffffffffggx",
   "xgffffffffffggggggggpggggggffffffffffggx",
   "xgffffffffffggggggggpggggggffffffffffggx",
   "xgggggggggggggggggggpggggggggggggggggggx",
   "xgggggggggggggggggggqggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O03>O02": {
    "x": 20,
    "y": 1
   },
   "O03>O04": {
    "x": 38,
    "y": 12
   },
   "O03>O08": {
    "x": 1,
    "y": 12
   },
   "O03>O28": {
    "x": 20,
    "y": 22
   }
  },
  "scenes": [
   {
    "x": 14,
    "y": 15,
    "refId": "bench",
    "theme": "market"
   },
   {
    "x": 24,
    "y": 14,
    "refId": "lamp",
    "theme": "market"
   }
  ],
  "sceneryZones": [
   {
    "x": 2,
    "y": 3,
    "width": 12,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market",
    "mask": [
     "000111111111",
     "101111111111",
     "101111111111",
     "101111111111",
     "101111111111"
    ]
   },
   {
    "x": 24,
    "y": 3,
    "width": 13,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market",
    "mask": [
     "1111111111111",
     "1111111111111",
     "1111111111111",
     "1111111111111",
     "1111111111111"
    ]
   },
   {
    "x": 2,
    "y": 16,
    "width": 10,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market",
    "mask": [
     "1111111111",
     "1111111111",
     "1111111111",
     "1111111111",
     "1111111111"
    ]
   },
   {
    "x": 27,
    "y": 16,
    "width": 10,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market",
    "mask": [
     "1111111111",
     "1111111111",
     "1111111111",
     "1111111111",
     "1111111111"
    ]
   },
   {
    "x": 14,
    "y": 6,
    "width": 3,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market",
    "mask": [
     "111",
     "111",
     "111"
    ]
   },
   {
    "x": 14,
    "y": 15,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "bench",
    "mask": [
     "11"
    ]
   },
   {
    "x": 24,
    "y": 14,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "lamp",
    "mask": [
     "1",
     "1",
     "1"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 2,
    "y": 3,
    "width": 12,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market"
   },
   {
    "x": 24,
    "y": 3,
    "width": 13,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market"
   },
   {
    "x": 2,
    "y": 16,
    "width": 10,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market"
   },
   {
    "x": 27,
    "y": 16,
    "width": 10,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market"
   },
   {
    "x": 14,
    "y": 6,
    "width": 3,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market"
   },
   {
    "x": 14,
    "y": 15,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "bench"
   },
   {
    "x": 24,
    "y": 14,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "lamp"
   }
  ]
 },
 "O04": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xgggggggggggggggpdpggggggggggggggx",
   "xggpggggggggggggpppggggggggggggggx",
   "xggpggggggggfffgppwwwwwwgwwwwggggx",
   "xggpfffffgggfffgppwwwwwwgwwwwggggx",
   "xggpggggggggfffgppwwwwwwgwwwwggggx",
   "xggpggggggggggggppwwwwwwgwwwwggggx",
   "xgppggggggggggggppwwwwwwggpdpggggx",
   "xgpgggggggggggggppwwwwwwggpppggggx",
   "xgpgggggggggggggppwwwwwwggpppggggx",
   "xgpgggggggggggggppppdgggggpppggggx",
   "xgpgggggggggggggpppppgggggpppggggx",
   "xgpgggggogpppppppppgggggggpppggggx",
   "xgpgggoopppppppppppppgggggpppggggx",
   "xpppppppppwwwwwwwppppppppppppppppx",
   "xqppppppppwwwwwwwpppppppppppppppdx",
   "xpppppppppwwwwwwwppppppppppppppppx",
   "xggfffffggwwwwwwwppppggogpgggggggx",
   "xggfffffggwwwwwwwppggggooogggggggx",
   "xggfffffgggdpppppppggggofffffffggx",
   "xggfffffgggppppppppgggggfffffffggx",
   "xggggggggggggpggpppgggggfffffffggx",
   "xggggggggggggpggpppgggggfffffffggx",
   "xgggggggggggggggpppggggggggggggggx",
   "xgggggggggggggggpppggggggggggggggx",
   "xgggggggggggggggpppggggggggggggggx",
   "xgggggggggggggggpppggggggggggggggx",
   "xgggggggggggggggpppggggggggggggggx",
   "xggggggggggggggggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O04>O05": {
    "x": 17,
    "y": 1
   },
   "O04>O07": {
    "x": 32,
    "y": 15
   },
   "O04>O03": {
    "x": 1,
    "y": 15
   },
   "O04>I201": {
    "x": 11,
    "y": 19
   },
   "O04>I203": {
    "x": 27,
    "y": 7
   },
   "O04>I204": {
    "x": 20,
    "y": 10
   }
  },
  "scenes": [
   {
    "x": 10,
    "y": 14,
    "refId": "doubleHouse",
    "theme": "garden",
    "portalId": "O04>I201"
   },
   {
    "x": 25,
    "y": 3,
    "refId": "house",
    "theme": "garden",
    "portalId": "O04>I203"
   },
   {
    "x": 18,
    "y": 3,
    "refId": "woodhouse",
    "theme": "garden",
    "portalId": "O04>I204"
   },
   {
    "x": 6,
    "y": 13,
    "refId": "bench",
    "theme": "garden"
   },
   {
    "x": 8,
    "y": 12,
    "refId": "plant",
    "theme": "interior"
   },
   {
    "x": 24,
    "y": 18,
    "refId": "bench",
    "theme": "garden"
   },
   {
    "x": 23,
    "y": 17,
    "refId": "lamp",
    "theme": "garden"
   }
  ],
  "sceneryZones": [
   {
    "x": 10,
    "y": 14,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "garden",
    "motif": "doubleHouse",
    "mask": [
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 25,
    "y": 3,
    "width": 4,
    "height": 4,
    "glyph": "w",
    "kind": "building",
    "artTheme": "garden",
    "motif": "house",
    "mask": [
     "1111",
     "1111",
     "1111",
     "1111"
    ]
   },
   {
    "x": 18,
    "y": 3,
    "width": 6,
    "height": 7,
    "glyph": "w",
    "kind": "building",
    "artTheme": "garden",
    "motif": "woodhouse",
    "mask": [
     "111111",
     "111111",
     "111111",
     "111111",
     "111111",
     "111111",
     "111111"
    ]
   },
   {
    "x": 3,
    "y": 4,
    "width": 6,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden",
    "mask": [
     "011111"
    ]
   },
   {
    "x": 3,
    "y": 17,
    "width": 5,
    "height": 4,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden",
    "mask": [
     "11111",
     "11111",
     "11111",
     "11111"
    ]
   },
   {
    "x": 24,
    "y": 19,
    "width": 7,
    "height": 4,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden",
    "mask": [
     "1111111",
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 12,
    "y": 3,
    "width": 3,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden",
    "mask": [
     "111",
     "111",
     "111"
    ]
   },
   {
    "x": 6,
    "y": 13,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "garden",
    "motif": "bench",
    "mask": [
     "11"
    ]
   },
   {
    "x": 8,
    "y": 12,
    "width": 1,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "interior",
    "motif": "plant",
    "mask": [
     "1"
    ]
   },
   {
    "x": 24,
    "y": 18,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "garden",
    "motif": "bench",
    "mask": [
     "11"
    ]
   },
   {
    "x": 23,
    "y": 17,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "garden",
    "motif": "lamp",
    "mask": [
     "1",
     "1",
     "1"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 10,
    "y": 14,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "garden",
    "motif": "doubleHouse"
   },
   {
    "x": 25,
    "y": 3,
    "width": 4,
    "height": 4,
    "glyph": "w",
    "kind": "building",
    "artTheme": "garden",
    "motif": "house"
   },
   {
    "x": 18,
    "y": 3,
    "width": 6,
    "height": 7,
    "glyph": "w",
    "kind": "building",
    "artTheme": "garden",
    "motif": "woodhouse"
   },
   {
    "x": 3,
    "y": 4,
    "width": 6,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden"
   },
   {
    "x": 3,
    "y": 17,
    "width": 5,
    "height": 4,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden"
   },
   {
    "x": 24,
    "y": 19,
    "width": 7,
    "height": 4,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden"
   },
   {
    "x": 12,
    "y": 3,
    "width": 3,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden"
   },
   {
    "x": 6,
    "y": 13,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "garden",
    "motif": "bench"
   },
   {
    "x": 8,
    "y": 12,
    "width": 1,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "interior",
    "motif": "plant"
   },
   {
    "x": 24,
    "y": 18,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "garden",
    "motif": "bench"
   },
   {
    "x": 23,
    "y": 17,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "garden",
    "motif": "lamp"
   }
  ]
 },
 "O05": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xggggggggggggggggggggdgggggggggggggggggggx",
   "xggggggggggggggggggggpgggggggggggggggggggx",
   "xggpggggggggggggggpppppppggggggggggggggggx",
   "xggpgggggggggggggggggpgggggggggggggggggggx",
   "xggpfffffffffffggggggpgggffffffffffffffggx",
   "xggpfffffffffffggggggpgggffffffffffffffggx",
   "xggpgggggggggggggggggpgggggggggggggggggggx",
   "xggpgggggggggggggggggpgggggggggggggggggggx",
   "xggpgggggggggggggggggpgggggggggggggggggggx",
   "xggpggggpgggggggppppppggggpggggggggggggggx",
   "xggpggggpggggggggggggpggggpggggggggggggggx",
   "xggpggggpggggggggggggpggggpggggggggggggggx",
   "xggpffffpffggggggggggpggggpgffffffffffgggx",
   "xggpffffpffgggoogggggpggggpgffffffffffgggx",
   "xqppppppppppppppppppppppppppppppppppppppdx",
   "xgggggpgggggpggggggggpgggoggggggggggpggggx",
   "xgggggpgggggpggggggggpggggggggggggggpggggx",
   "xgggggpggggggggggggggpggggggggggggggpggggx",
   "xggggggggggggggggggggpggggggggggggggpggggx",
   "xggggggggggggggggggggpggggggggggggggpggggx",
   "xgggggggggffffffffgggpggggggggggggggpggggx",
   "xgggggggggffffffffgggpgggfffffffffffpggggx",
   "xgggggggggffffffffgggpgggfffffffffffpggggx",
   "xgggggggggffffffffgggpgggffffffffffgpggggx",
   "xggggggggggggggggggggpgggggggggggggggggggx",
   "xggggggggggggggggggggpgggggggggggggggggggx",
   "xggggggggggggggggggggpgggggggggggggggggggx",
   "xggggggggggggggggggggggggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O05>O04": {
    "x": 21,
    "y": 1
   },
   "O05>O06": {
    "x": 40,
    "y": 15
   },
   "O05>O14": {
    "x": 1,
    "y": 15
   }
  },
  "scenes": [
   {
    "x": 14,
    "y": 14,
    "refId": "bench",
    "theme": "garden"
   },
   {
    "x": 25,
    "y": 16,
    "refId": "plant",
    "theme": "interior"
   }
  ],
  "sceneryZones": [
   {
    "x": 3,
    "y": 5,
    "width": 12,
    "height": 2,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden",
    "mask": [
     "011111111111",
     "011111111111"
    ]
   },
   {
    "x": 25,
    "y": 5,
    "width": 14,
    "height": 2,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden",
    "mask": [
     "11111111111111",
     "11111111111111"
    ]
   },
   {
    "x": 3,
    "y": 13,
    "width": 8,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden",
    "mask": [
     "01111011",
     "01111011",
     "00000000"
    ]
   },
   {
    "x": 28,
    "y": 13,
    "width": 10,
    "height": 2,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden",
    "mask": [
     "1111111111",
     "1111111111"
    ]
   },
   {
    "x": 10,
    "y": 21,
    "width": 8,
    "height": 4,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden",
    "mask": [
     "11111111",
     "11111111",
     "11111111",
     "11111111"
    ]
   },
   {
    "x": 25,
    "y": 22,
    "width": 12,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden",
    "mask": [
     "111111111110",
     "111111111110",
     "111111111100"
    ]
   },
   {
    "x": 14,
    "y": 14,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "garden",
    "motif": "bench",
    "mask": [
     "11"
    ]
   },
   {
    "x": 25,
    "y": 16,
    "width": 1,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "interior",
    "motif": "plant",
    "mask": [
     "1"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 3,
    "y": 5,
    "width": 12,
    "height": 2,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden"
   },
   {
    "x": 25,
    "y": 5,
    "width": 14,
    "height": 2,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden"
   },
   {
    "x": 3,
    "y": 13,
    "width": 8,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden"
   },
   {
    "x": 28,
    "y": 13,
    "width": 10,
    "height": 2,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden"
   },
   {
    "x": 10,
    "y": 21,
    "width": 8,
    "height": 4,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden"
   },
   {
    "x": 25,
    "y": 22,
    "width": 12,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden"
   },
   {
    "x": 14,
    "y": 14,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "garden",
    "motif": "bench"
   },
   {
    "x": 25,
    "y": 16,
    "width": 1,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "interior",
    "motif": "plant"
   }
  ]
 },
 "O06": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xgggggggggggggggggdggggggggggggggggx",
   "xggppppppppppppppppggggggggggggggggx",
   "xgggggggggggggggggpggggggggggggggggx",
   "xggffffffffffffgggpggggggggggggggggx",
   "xgggggggggggggggggpggggwwwwwwggggggx",
   "xgggggggggggggggggpggggwwwwwwggggggx",
   "xggffffgggggggggggpggggwwwwwwggggggx",
   "xggffffgggggggggggpggggwwwwwwggggggx",
   "xggffffgggggggggggpggggwwwwwwggggggx",
   "xggffffgggggggggggpggggwwwwwwggggggx",
   "xggffffgggggggggggpggggwwwwwwggggggx",
   "xggffffgggggggggggpggggggdgggggggggx",
   "xggffffggggggggggpppppppppppppppppqx",
   "xggffffgggggggggggpgggggoggggggggggx",
   "xggffffgggggggggggpgggggoggggggggggx",
   "xggffffggggggoogggpgggggoggggggggggx",
   "xgggggggggggggpppppggggggggggggggggx",
   "xggggggggffffgggggpggggggggggggggggx",
   "xggggggggffffgggggpggggggggfffffgggx",
   "xggggggggffffgggggpggggggggfffffgggx",
   "xggggggggffffgggggpggggggggfffffgggx",
   "xgggggggggggggggggpggggggggggggggggx",
   "xgggggggggggggggggpggggggggggggggggx",
   "xggggggggggggggggggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O06>O05": {
    "x": 18,
    "y": 1
   },
   "O06>O13": {
    "x": 34,
    "y": 13
   },
   "O06>I205": {
    "x": 25,
    "y": 12
   }
  },
  "scenes": [
   {
    "x": 23,
    "y": 5,
    "refId": "woodhouse",
    "theme": "garden",
    "portalId": "O06>I205"
   },
   {
    "x": 13,
    "y": 16,
    "refId": "bench",
    "theme": "garden"
   },
   {
    "x": 24,
    "y": 14,
    "refId": "lamp",
    "theme": "garden"
   }
  ],
  "sceneryZones": [
   {
    "x": 23,
    "y": 5,
    "width": 6,
    "height": 7,
    "glyph": "w",
    "kind": "building",
    "artTheme": "garden",
    "motif": "woodhouse",
    "mask": [
     "111111",
     "111111",
     "111111",
     "111111",
     "111111",
     "111111",
     "111111"
    ]
   },
   {
    "x": 3,
    "y": 4,
    "width": 12,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden",
    "mask": [
     "111111111111"
    ]
   },
   {
    "x": 3,
    "y": 7,
    "width": 4,
    "height": 10,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden",
    "mask": [
     "1111",
     "1111",
     "1111",
     "1111",
     "1111",
     "1111",
     "1111",
     "1111",
     "1111",
     "1111"
    ]
   },
   {
    "x": 9,
    "y": 18,
    "width": 4,
    "height": 4,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden",
    "mask": [
     "1111",
     "1111",
     "1111",
     "1111"
    ]
   },
   {
    "x": 27,
    "y": 19,
    "width": 5,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden",
    "mask": [
     "11111",
     "11111",
     "11111"
    ]
   },
   {
    "x": 13,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "garden",
    "motif": "bench",
    "mask": [
     "11"
    ]
   },
   {
    "x": 24,
    "y": 14,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "garden",
    "motif": "lamp",
    "mask": [
     "1",
     "1",
     "1"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 23,
    "y": 5,
    "width": 6,
    "height": 7,
    "glyph": "w",
    "kind": "building",
    "artTheme": "garden",
    "motif": "woodhouse"
   },
   {
    "x": 3,
    "y": 4,
    "width": 12,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden"
   },
   {
    "x": 3,
    "y": 7,
    "width": 4,
    "height": 10,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden"
   },
   {
    "x": 9,
    "y": 18,
    "width": 4,
    "height": 4,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden"
   },
   {
    "x": 27,
    "y": 19,
    "width": 5,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden"
   },
   {
    "x": 13,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "garden",
    "motif": "bench"
   },
   {
    "x": 24,
    "y": 14,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "garden",
    "motif": "lamp"
   }
  ]
 },
 "O07": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xggggggggggggggdgggggggggggggx",
   "xggpppppppppppppgggggggggggggx",
   "xggggggggggggggpgffffffffggggx",
   "xggggggggggggggpgggggggggggggx",
   "xggwwwwwwwgggggpgggggggggggggx",
   "xggwwwwwwwgggppppppppggggggggx",
   "xggwwwwwwwgggggpgggggggggggggx",
   "xggwwwwwwwgggggpgggggggggggggx",
   "xggwwwwwwwgggggpgggggggggggggx",
   "xgggggdpppppppppgggggggggggggx",
   "xgggggggggggggppgggggggggggggx",
   "xggggggggggggggpgggggggggggggx",
   "xggggggggggggggppgggggfffffggx",
   "xgggggggggoggggppggoogfffffggx",
   "xgffffffggoggggppppppgfffffggx",
   "xgffffffggoggggpggggggfffffggx",
   "xgffffffgggggpppggggggfffffggx",
   "xggggggggggggggpgggggggggggggx",
   "xggggggggggggggpgggggggggggggx",
   "xggggggggggggggpgggggggggggggx",
   "xggggggggggggggpgggggggggggggx",
   "xggggggggggggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O07>O04": {
    "x": 15,
    "y": 1
   },
   "O07>I206": {
    "x": 6,
    "y": 10
   }
  },
  "scenes": [
   {
    "x": 3,
    "y": 5,
    "refId": "lodge",
    "theme": "garden",
    "portalId": "O07>I206"
   },
   {
    "x": 10,
    "y": 14,
    "refId": "lamp",
    "theme": "garden"
   },
   {
    "x": 19,
    "y": 14,
    "refId": "bench",
    "theme": "garden"
   }
  ],
  "sceneryZones": [
   {
    "x": 3,
    "y": 5,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "garden",
    "motif": "lodge",
    "mask": [
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 2,
    "y": 15,
    "width": 6,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden",
    "mask": [
     "111111",
     "111111",
     "111111"
    ]
   },
   {
    "x": 22,
    "y": 13,
    "width": 5,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden",
    "mask": [
     "11111",
     "11111",
     "11111",
     "11111",
     "11111"
    ]
   },
   {
    "x": 17,
    "y": 3,
    "width": 8,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden",
    "mask": [
     "11111111"
    ]
   },
   {
    "x": 10,
    "y": 14,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "garden",
    "motif": "lamp",
    "mask": [
     "1",
     "1",
     "1"
    ]
   },
   {
    "x": 19,
    "y": 14,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "garden",
    "motif": "bench",
    "mask": [
     "11"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 3,
    "y": 5,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "garden",
    "motif": "lodge"
   },
   {
    "x": 2,
    "y": 15,
    "width": 6,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden"
   },
   {
    "x": 22,
    "y": 13,
    "width": 5,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden"
   },
   {
    "x": 17,
    "y": 3,
    "width": 8,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "garden"
   },
   {
    "x": 10,
    "y": 14,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "garden",
    "motif": "lamp"
   },
   {
    "x": 19,
    "y": 14,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "garden",
    "motif": "bench"
   }
  ]
 },
 "O08": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xggggggggggggggggpdpgggggggggggggggx",
   "xggpgggggggggggggpppggggwwwwwwwggggx",
   "xggpgggggggggggggpppggggwwwwwwwggggx",
   "xggpgggggggggggggpppggggwwwwwwwggggx",
   "xggpgggggggggggggpppggggwwwwwwwggggx",
   "xggpgggggggggggggpppggggwwwwwwwggggx",
   "xggpgggggggggggggpppggggwwwwwwwggggx",
   "xggpgggwwwwwwwgggpppggggwwwwwwwggggx",
   "xggpgggwwwwwwwgggpppggggwwwwwwwggggx",
   "xggpgggwwwwwwwgggpppggggwwwwwwwggggx",
   "xggpgggwwwwwwwgggpppggggwwwwwwwggggx",
   "xggpgggwwwwwwwppppppppppwwwwwwwggggx",
   "xpppppppdppppppppppppppppppdpppppppx",
   "xqppppppppppppppppppppppppppppppppdx",
   "xppppppppppppppppppppppppppppppppppx",
   "xgggggggggogoogpppppppgggpoogggggggx",
   "xgggggggggoggpppppppppgggpppgggggggx",
   "xggfffffggoggggggpppgggggggggggggggx",
   "xggfffffggggffffgpppggoooogggggggggx",
   "xggfffffgggggggggpppggoooofffffffggx",
   "xggggggggggggggggpppggoooogggggggggx",
   "xggggggggggggggggpppppppppgggggggggx",
   "xggggggggggggggggpppgggggggggggggggx",
   "xggggggggggggggggpppgggggggggggggggx",
   "xggggggggggggggggpppgggggggggggggggx",
   "xggggggggggggggggggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O08>O09": {
    "x": 18,
    "y": 1
   },
   "O08>O10": {
    "x": 34,
    "y": 14
   },
   "O08>O03": {
    "x": 1,
    "y": 14
   },
   "O08>I301": {
    "x": 8,
    "y": 13
   },
   "O08>I304": {
    "x": 27,
    "y": 13
   }
  },
  "scenes": [
   {
    "x": 24,
    "y": 2,
    "refId": "hotel",
    "theme": "stone",
    "portalId": "O08>I304"
   },
   {
    "x": 7,
    "y": 8,
    "refId": "doubleHouse",
    "theme": "stone",
    "portalId": "O08>I301"
   },
   {
    "x": 12,
    "y": 16,
    "refId": "bench",
    "theme": "stone"
   },
   {
    "x": 10,
    "y": 16,
    "refId": "lamp",
    "theme": "stone"
   },
   {
    "x": 22,
    "y": 19,
    "refId": "fruitStall",
    "theme": "stone"
   },
   {
    "x": 26,
    "y": 16,
    "refId": "bench",
    "theme": "stone"
   }
  ],
  "sceneryZones": [
   {
    "x": 24,
    "y": 2,
    "width": 7,
    "height": 11,
    "glyph": "w",
    "kind": "building",
    "artTheme": "stone",
    "motif": "hotel",
    "mask": [
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 7,
    "y": 8,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "stone",
    "motif": "doubleHouse",
    "mask": [
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 3,
    "y": 18,
    "width": 5,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone",
    "mask": [
     "11111",
     "11111",
     "11111"
    ]
   },
   {
    "x": 26,
    "y": 20,
    "width": 7,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone",
    "mask": [
     "1111111"
    ]
   },
   {
    "x": 12,
    "y": 19,
    "width": 4,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 12,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "bench",
    "mask": [
     "11"
    ]
   },
   {
    "x": 10,
    "y": 16,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "lamp",
    "mask": [
     "1",
     "1",
     "1"
    ]
   },
   {
    "x": 22,
    "y": 19,
    "width": 4,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "fruitStall",
    "mask": [
     "1111",
     "1111",
     "1111"
    ]
   },
   {
    "x": 26,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "bench",
    "mask": [
     "11"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 24,
    "y": 2,
    "width": 7,
    "height": 11,
    "glyph": "w",
    "kind": "building",
    "artTheme": "stone",
    "motif": "hotel"
   },
   {
    "x": 7,
    "y": 8,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "stone",
    "motif": "doubleHouse"
   },
   {
    "x": 3,
    "y": 18,
    "width": 5,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone"
   },
   {
    "x": 26,
    "y": 20,
    "width": 7,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone"
   },
   {
    "x": 12,
    "y": 19,
    "width": 4,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone"
   },
   {
    "x": 12,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "bench"
   },
   {
    "x": 10,
    "y": 16,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "lamp"
   },
   {
    "x": 22,
    "y": 19,
    "width": 4,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "fruitStall"
   },
   {
    "x": 26,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "bench"
   }
  ]
 },
 "O09": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xggggggggggggggpdpgggggggggggggx",
   "xggpgggggggggggpppgggggggggggggx",
   "xggpgggggggggggpppgggggggfffgggx",
   "xggpwwwwwwgggggpppgggggggfffgggx",
   "xggpwwwwwwgggggpppgggggggfffgggx",
   "xggpwwwwwwgggggpppgggggggfffgggx",
   "xggpwwwwwwgggggpppgggggggfffgggx",
   "xggpwwwwwwgggggpppgggggggggggggx",
   "xgppwwwwwwppppgpppggggggoggggggx",
   "xgppgggdppppppgpppggggggoggggggx",
   "xgppppppppppppppppppggggoggggggx",
   "xgggggggggggpppppppppppppppppppx",
   "xgggggggggggppppppppppppppppppdx",
   "xggggggggggooppppppppppppppppppx",
   "xgggggggggggpppppppppggggggggggx",
   "xgfffffggggggggpppppwwwwgggggggx",
   "xgfffffggggffffpppppwwwwgggggggx",
   "xgfffffggggggggpppppwwwwgggggggx",
   "xggggggggggggggpppgppdgggggggggx",
   "xggggggggggggggpppgpppgggggggggx",
   "xggggggggggggggpppgggggggggggggx",
   "xggggggggggggggpppgggggggggggggx",
   "xggggggggggggggpppgggggggggggggx",
   "xggggggggggggggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O09>O08": {
    "x": 16,
    "y": 1
   },
   "O09>O11": {
    "x": 30,
    "y": 13
   },
   "O09>I303": {
    "x": 7,
    "y": 10
   },
   "O09>I306": {
    "x": 21,
    "y": 19
   }
  },
  "scenes": [
   {
    "x": 4,
    "y": 4,
    "refId": "store",
    "theme": "stone",
    "portalId": "O09>I303"
   },
   {
    "x": 20,
    "y": 16,
    "refId": "woodcutter",
    "theme": "stone",
    "portalId": "O09>I306"
   },
   {
    "x": 11,
    "y": 14,
    "refId": "bench",
    "theme": "stone"
   },
   {
    "x": 24,
    "y": 9,
    "refId": "lamp",
    "theme": "stone"
   }
  ],
  "sceneryZones": [
   {
    "x": 4,
    "y": 4,
    "width": 6,
    "height": 6,
    "glyph": "w",
    "kind": "building",
    "artTheme": "stone",
    "motif": "store",
    "mask": [
     "111111",
     "111111",
     "111111",
     "111111",
     "111111",
     "111111"
    ]
   },
   {
    "x": 20,
    "y": 16,
    "width": 4,
    "height": 3,
    "glyph": "w",
    "kind": "building",
    "artTheme": "stone",
    "motif": "woodcutter",
    "mask": [
     "1111",
     "1111",
     "1111"
    ]
   },
   {
    "x": 2,
    "y": 16,
    "width": 5,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone",
    "mask": [
     "11111",
     "11111",
     "11111"
    ]
   },
   {
    "x": 25,
    "y": 3,
    "width": 3,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone",
    "mask": [
     "111",
     "111",
     "111",
     "111",
     "111"
    ]
   },
   {
    "x": 11,
    "y": 17,
    "width": 6,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone",
    "mask": [
     "111100"
    ]
   },
   {
    "x": 11,
    "y": 14,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "bench",
    "mask": [
     "11"
    ]
   },
   {
    "x": 24,
    "y": 9,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "lamp",
    "mask": [
     "1",
     "1",
     "1"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 4,
    "y": 4,
    "width": 6,
    "height": 6,
    "glyph": "w",
    "kind": "building",
    "artTheme": "stone",
    "motif": "store"
   },
   {
    "x": 20,
    "y": 16,
    "width": 4,
    "height": 3,
    "glyph": "w",
    "kind": "building",
    "artTheme": "stone",
    "motif": "woodcutter"
   },
   {
    "x": 2,
    "y": 16,
    "width": 5,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone"
   },
   {
    "x": 25,
    "y": 3,
    "width": 3,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone"
   },
   {
    "x": 11,
    "y": 17,
    "width": 6,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone"
   },
   {
    "x": 11,
    "y": 14,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "bench"
   },
   {
    "x": 24,
    "y": 9,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "lamp"
   }
  ]
 },
 "O10": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xggggggggggggggggggggdgggggggggggggggggggx",
   "xggggggggggggggggggggpgggggggggggggggggggx",
   "xggrrrrrrrrrrrrggggggpggggggggrrrrrrrrrggx",
   "xggrrrrrrrrrrrrggggggpgggwwwwgrrrrrrrrrggx",
   "xggrrrrrrrrrrrrggggggpgggwwwwgrrrrrrrrrggx",
   "xggrrrrrrrrrrrrggggggpgggwwwwgrrrrrrrrrggx",
   "xggggggggggggggggggggpgggwwwwggggggggggggx",
   "xggggggggggggggggggggpgggggdgggggggggggggx",
   "xggggggggggggggggggggpgggggpgggggggggggggx",
   "xggggggggggggggggggggpgggggpgggggggggggggx",
   "xggggggggggggggggggggpgggggpgggggggggggggx",
   "xqppppppppppppppppppppppppppppppppppppppqx",
   "xgggggggggggggggggggppgggggggogggggggggggx",
   "xgggggggggggggggggggppgggggggogggggggggggx",
   "xgggggggggggggggooggppgggggggorrrrrrrrgggx",
   "xggrrrrrrrrrrggggpppppggggggggrrrrrrrrgggx",
   "xggrrrrrrrrrrggggggggpggggggggrrrrrrrrgggx",
   "xggrrrrrrrrrrggggggggpggggggggrrrrrrrrgggx",
   "xggrrrrrrrrrrggggggggpggggggggrrrrrrrrgggx",
   "xggrrrrrrrrrrggggggggpgggggggggggggggggggx",
   "xggggggggggggggggggggpgggggggggggggggggggx",
   "xggggggggggggggggggggggggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O10>O08": {
    "x": 21,
    "y": 1
   },
   "O10>O25": {
    "x": 40,
    "y": 12
   },
   "O10>O27": {
    "x": 1,
    "y": 12
   },
   "O10>I305": {
    "x": 27,
    "y": 8
   }
  },
  "scenes": [
   {
    "x": 25,
    "y": 4,
    "refId": "house",
    "theme": "stone",
    "portalId": "O10>I305"
   },
   {
    "x": 16,
    "y": 15,
    "refId": "bench",
    "theme": "stone"
   },
   {
    "x": 29,
    "y": 13,
    "refId": "lamp",
    "theme": "stone"
   }
  ],
  "sceneryZones": [
   {
    "x": 25,
    "y": 4,
    "width": 4,
    "height": 4,
    "glyph": "w",
    "kind": "building",
    "artTheme": "stone",
    "motif": "house",
    "mask": [
     "1111",
     "1111",
     "1111",
     "1111"
    ]
   },
   {
    "x": 3,
    "y": 3,
    "width": 12,
    "height": 4,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "111111111111",
     "111111111111",
     "111111111111",
     "111111111111"
    ]
   },
   {
    "x": 30,
    "y": 3,
    "width": 9,
    "height": 4,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "111111111",
     "111111111",
     "111111111",
     "111111111"
    ]
   },
   {
    "x": 3,
    "y": 16,
    "width": 10,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "1111111111",
     "1111111111",
     "1111111111",
     "1111111111",
     "1111111111"
    ]
   },
   {
    "x": 30,
    "y": 15,
    "width": 8,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "11111111",
     "11111111",
     "11111111",
     "11111111",
     "11111111"
    ]
   },
   {
    "x": 16,
    "y": 15,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "bench",
    "mask": [
     "11"
    ]
   },
   {
    "x": 29,
    "y": 13,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "lamp",
    "mask": [
     "1",
     "1",
     "1"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 25,
    "y": 4,
    "width": 4,
    "height": 4,
    "glyph": "w",
    "kind": "building",
    "artTheme": "stone",
    "motif": "house"
   },
   {
    "x": 3,
    "y": 3,
    "width": 12,
    "height": 4,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 30,
    "y": 3,
    "width": 9,
    "height": 4,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 3,
    "y": 16,
    "width": 10,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 30,
    "y": 15,
    "width": 8,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 16,
    "y": 15,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "bench"
   },
   {
    "x": 29,
    "y": 13,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "lamp"
   }
  ]
 },
 "O11": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xggggggggggggggggggdgggggggggggggggggx",
   "xggpggggggggggppppgpgggggggggggggggggx",
   "xgrprrrrrrrrrggggppppppppgrrrrrrrrrggx",
   "xgrprrrrrrrrrggggggpggggggrrrrrrrrrggx",
   "xgrprrrrrrrrrggggggpggggggrrrrrrrrrggx",
   "xgrprrrrrrrrrggggggpggggggrrrrrrrrrggx",
   "xgrprrrrrrrrrggggggpggggggrrrrrrrrrggx",
   "xggpgggggggggggggggpgggggggggggggggggx",
   "xggpgggggggggggggggpgggggggggggggggggx",
   "xggpggggpggggggggggpgggggggggggggggggx",
   "xggpggggpggggggggggpgggggggggggggggggx",
   "xggpggggpggggggggggpgggggggggggggggggx",
   "xggpggggpggggggggggpgggggooggggggggggx",
   "xqppppppppppppppppppppppppppppppppppqx",
   "xggggggggggggppggggpggggpggggggggggggx",
   "xggggggggggggppggggpggggpggggggggggggx",
   "xgrrrrrggggggppggggpggggpggggggggggggx",
   "xgrrrrrggggggggggggpggggggrrrrrrrrrggx",
   "xgrrrrrggggggggggggpggggggrrrrrrrrrggx",
   "xgrrrrrggggggggggggpggggggrrrrrrrrrggx",
   "xgrrrrrggggggggggggpggggggrrrrrrrrrggx",
   "xgrrrrrggggggggggggpggggggrrrrrrrrrggx",
   "xgrrrrrggggggggggggpgggggggggggggggggx",
   "xggggggggggggggggggpgggggggggggggggggx",
   "xggggggggggggggggggpgggggggggggggggggx",
   "xggggggggggggggggggggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O11>O09": {
    "x": 19,
    "y": 1
   },
   "O11>O12": {
    "x": 36,
    "y": 14
   },
   "O11>O22": {
    "x": 1,
    "y": 14
   }
  },
  "scenes": [
   {
    "x": 25,
    "y": 13,
    "refId": "bench",
    "theme": "stone"
   }
  ],
  "sceneryZones": [
   {
    "x": 2,
    "y": 3,
    "width": 11,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "10111111111",
     "10111111111",
     "10111111111",
     "10111111111",
     "10111111111"
    ]
   },
   {
    "x": 26,
    "y": 3,
    "width": 9,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "111111111",
     "111111111",
     "111111111",
     "111111111",
     "111111111"
    ]
   },
   {
    "x": 2,
    "y": 17,
    "width": 5,
    "height": 7,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "11111",
     "11111",
     "11111",
     "11111",
     "11111",
     "11111",
     "11111"
    ]
   },
   {
    "x": 26,
    "y": 18,
    "width": 9,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "111111111",
     "111111111",
     "111111111",
     "111111111",
     "111111111"
    ]
   },
   {
    "x": 25,
    "y": 13,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "bench",
    "mask": [
     "11"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 2,
    "y": 3,
    "width": 11,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 26,
    "y": 3,
    "width": 9,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 2,
    "y": 17,
    "width": 5,
    "height": 7,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 26,
    "y": 18,
    "width": 9,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 25,
    "y": 13,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "bench"
   }
  ]
 },
 "O12": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xggggggggggggggggpdpgggggggggggggggx",
   "xggggggggggggggggpppgggggggggggggggx",
   "xgrrrrgggggggggggpppgggggggggggggggx",
   "xgrrrrggwwwwwwwggpppgggggggggggggggx",
   "xgrrrrggwwwwwwwggpppgggwwwwwwwgggggx",
   "xgrrrrggwwwwwwwggpppgggwwwwwwwgggggx",
   "xgrrrrggwwwwwwwggpppgggwwwwwwwgggggx",
   "xgrrrrggwwwwwwwggpppgggwwwwwwwgggggx",
   "xgggggggpdpggggggpppoggwwwwwwwgggggx",
   "xgggggggpppggggggpppoggggpdpgggggggx",
   "xgggggggpppggggggpppoggggpppgggggggx",
   "xppppppppppppppppppppppppppppppppppx",
   "xqppppppppppppppppppppppppppppppppdx",
   "xppppppppppppppppppppppppppppppppppx",
   "xgggggggggppppppppppppppppgggggggggx",
   "xgggggggggggoogpppppppgggggggggggggx",
   "xgrrrrrrgggggpppgpppgggggrrrrrrrgggx",
   "xgrrrrrrgggggggggpppgggggrrrrrrrgggx",
   "xgrrrrrrgggggggpppppgggggrrrrrrrgggx",
   "xgrrrrrrgggggggggpppgggggrrrrrrrgggx",
   "xgrrrrrrgggggggggpppgggggrrrrrrrgggx",
   "xggggggggggggggggpppgggggggggggggggx",
   "xggggggggggggggggpppgggggggggggggggx",
   "xggggggggggggggggggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O12>O13": {
    "x": 18,
    "y": 1
   },
   "O12>O14": {
    "x": 34,
    "y": 13
   },
   "O12>O11": {
    "x": 1,
    "y": 13
   },
   "O12>I401": {
    "x": 9,
    "y": 9
   },
   "O12>I404": {
    "x": 26,
    "y": 10
   }
  },
  "scenes": [
   {
    "x": 8,
    "y": 4,
    "refId": "doubleHouse",
    "theme": "stone",
    "portalId": "O12>I401"
   },
   {
    "x": 23,
    "y": 5,
    "refId": "lodge",
    "theme": "stone",
    "portalId": "O12>I404"
   },
   {
    "x": 12,
    "y": 16,
    "refId": "bench",
    "theme": "stone"
   },
   {
    "x": 20,
    "y": 9,
    "refId": "lamp",
    "theme": "stone"
   }
  ],
  "sceneryZones": [
   {
    "x": 8,
    "y": 4,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "stone",
    "motif": "doubleHouse",
    "mask": [
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 23,
    "y": 5,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "stone",
    "motif": "lodge",
    "mask": [
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 2,
    "y": 17,
    "width": 6,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "111111",
     "111111",
     "111111",
     "111111",
     "111111"
    ]
   },
   {
    "x": 25,
    "y": 17,
    "width": 7,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 2,
    "y": 3,
    "width": 4,
    "height": 6,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "1111",
     "1111",
     "1111",
     "1111",
     "1111",
     "1111"
    ]
   },
   {
    "x": 12,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "bench",
    "mask": [
     "11"
    ]
   },
   {
    "x": 20,
    "y": 9,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "lamp",
    "mask": [
     "1",
     "1",
     "1"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 8,
    "y": 4,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "stone",
    "motif": "doubleHouse"
   },
   {
    "x": 23,
    "y": 5,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "stone",
    "motif": "lodge"
   },
   {
    "x": 2,
    "y": 17,
    "width": 6,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 25,
    "y": 17,
    "width": 7,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 2,
    "y": 3,
    "width": 4,
    "height": 6,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 12,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "bench"
   },
   {
    "x": 20,
    "y": 9,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "lamp"
   }
  ]
 },
 "O13": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xgggggggggggggggggggggdggggggggggggggggggggx",
   "xggggggpggggggggggggggpggggggggggggggggggggx",
   "xgrrrrrprrrrrrrgggggggpgggggrrrrrrrrrrrrgggx",
   "xgrrrrrprrrrrrrgggggggpgggggrrrrrrrrrrrrgggx",
   "xgrrrrrprrrrrrrgggggggpgggggrrrrrrrrrrrrgggx",
   "xgrrrrrprrrrrrrgrrrgggpgggggrrrrrrrrrrrrgggx",
   "xgrrrrrprrrrrrrgrrrgggpgggggrrrrrrrrrrrrgggx",
   "xgrrrrrprrrrrrrgrrrgggpgggggrrrrrrrrrrrrgggx",
   "xgrrrrrprrrrrrrgrrrgggpgggggrrrrrrrrrrrrgggx",
   "xgrrrrrprrrrrrrgggggggpggggggggggggggggggggx",
   "xggggggpggggggggggggggpggggggggggggggggggggx",
   "xggggggpgggggggggffgggpggggggggggggggggggggx",
   "xggggggpggggggggggggggpggggggggggggggggggggx",
   "xggggggpggggggggggggggpggggggggggggggggggggx",
   "xqppppppppppppppppppppppppppppppppppppppppdx",
   "xgggggggggggggggggggggpgggggggggggpggggggggx",
   "xgggggggggggggggggggggpgggggggggggpggggggggx",
   "xgggggggggggggggggggggpgggggggggggpggggggggx",
   "xgrrrrrrrrrrrrggggggggpgggggggggggpggggggggx",
   "xgrrrrrrrrrrrrggggggggpgffggggggggpggggggggx",
   "xgrrrrrrrrrrrrggggggggpgggggrrrrrrprrrrrgggx",
   "xgrrrrrrrrrrrrggggggggpppgggrrrrrrprrrrrgggx",
   "xgrrrrrrrrrrrrggggggggpgggggrrrrrrprrrrrgggx",
   "xgrrrrrrrrrrrrggggggggpgggggrrrrrrprrrrrgggx",
   "xgrrrrrrrrrrrrggggggggpgggggrrrrrrprrrrrgggx",
   "xgggggggggggggggggggggpgggggggggggpggggggggx",
   "xgggggggggggggggggggggpgggggggggggpggggggggx",
   "xgggggggggggggggggggggqggggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O13>O12": {
    "x": 22,
    "y": 1
   },
   "O13>O14": {
    "x": 42,
    "y": 15
   },
   "O13>O06": {
    "x": 1,
    "y": 15
   },
   "O13>O16": {
    "x": 22,
    "y": 28
   }
  },
  "scenes": [
   {
    "x": 17,
    "y": 12,
    "refId": "fence",
    "theme": "stone"
   },
   {
    "x": 24,
    "y": 20,
    "refId": "fence",
    "theme": "stone"
   }
  ],
  "sceneryZones": [
   {
    "x": 2,
    "y": 3,
    "width": 13,
    "height": 8,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "1111101111111",
     "1111101111111",
     "1111101111111",
     "1111101111111",
     "1111101111111",
     "1111101111111",
     "1111101111111",
     "1111101111111"
    ]
   },
   {
    "x": 28,
    "y": 3,
    "width": 12,
    "height": 7,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "111111111111",
     "111111111111",
     "111111111111",
     "111111111111",
     "111111111111",
     "111111111111",
     "111111111111"
    ]
   },
   {
    "x": 2,
    "y": 19,
    "width": 12,
    "height": 7,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "111111111111",
     "111111111111",
     "111111111111",
     "111111111111",
     "111111111111",
     "111111111111",
     "111111111111"
    ]
   },
   {
    "x": 28,
    "y": 21,
    "width": 12,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "111111011111",
     "111111011111",
     "111111011111",
     "111111011111",
     "111111011111"
    ]
   },
   {
    "x": 16,
    "y": 6,
    "width": 3,
    "height": 4,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "111",
     "111",
     "111",
     "111"
    ]
   },
   {
    "x": 17,
    "y": 12,
    "width": 2,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone",
    "motif": "fence",
    "mask": [
     "11"
    ]
   },
   {
    "x": 24,
    "y": 20,
    "width": 2,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone",
    "motif": "fence",
    "mask": [
     "11"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 2,
    "y": 3,
    "width": 13,
    "height": 8,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 28,
    "y": 3,
    "width": 12,
    "height": 7,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 2,
    "y": 19,
    "width": 12,
    "height": 7,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 28,
    "y": 21,
    "width": 12,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 16,
    "y": 6,
    "width": 3,
    "height": 4,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 17,
    "y": 12,
    "width": 2,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone",
    "motif": "fence"
   },
   {
    "x": 24,
    "y": 20,
    "width": 2,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone",
    "motif": "fence"
   }
  ]
 },
 "O14": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xgggggggggggggggggdggggggggggggggggx",
   "xggpgggggggggpppppppppppppppppgggggx",
   "xgrprrggggggggggggpggggpgggggggggggx",
   "xgrprrggwwwwwwwgggpggggggggggggggggx",
   "xgrprrggwwwwwwwgggpgggggwwwwgggggggx",
   "xgrprrggwwwwwwwgggpgggggwwwwgggggggx",
   "xgrprrggwwwwwwwoogpgggggwwwwgggggggx",
   "xggpggggwwwwwwwgggpggggggdgggggggggx",
   "xggpgggggdggggggggpggggggpgggggggggx",
   "xggpggggppgggpggggpggggpgpgggggggggx",
   "xggpgggggpgggpggggpggggpgpgggggggggx",
   "xggpgggggpgggpggggpggggpgpgggggggggx",
   "xggpgggggpgggpggggpggggpgpgggggggggx",
   "xdppppppppppppppppppppppppppppppppdx",
   "xggggggggggggpggggpggpoogggggggggggx",
   "xgrrrrrrrrgggpggggpggpppgggggggggggx",
   "xgrrrrrrrrgggpggggpggggggrrrrrrrrggx",
   "xgrrrrrrrrggggggggpggggggrrrrrrrrggx",
   "xgrrrrrrrrggggggggpggggggrrrrrrrrggx",
   "xgrrrrrrrrggggggggpggggggrrrrrrrrggx",
   "xgrrrrrrrrggggggggpggggggrrrrrrrrggx",
   "xgggggggggggggggggpggggggggggggggggx",
   "xgggggggggggggggggpggggggggggggggggx",
   "xgggggggggggggggggpggggggggggggggggx",
   "xgggggggggggggggggpggggggggggggggggx",
   "xgggggggggggggggggqggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O14>O13": {
    "x": 18,
    "y": 1
   },
   "O14>O15": {
    "x": 34,
    "y": 14
   },
   "O14>O12": {
    "x": 1,
    "y": 14
   },
   "O14>O05": {
    "x": 18,
    "y": 26
   },
   "O14>I403": {
    "x": 9,
    "y": 9
   },
   "O14>I405": {
    "x": 25,
    "y": 8
   }
  },
  "scenes": [
   {
    "x": 8,
    "y": 4,
    "refId": "doubleHouse",
    "theme": "stone",
    "portalId": "O14>I403"
   },
   {
    "x": 24,
    "y": 5,
    "refId": "woodcutter",
    "theme": "stone",
    "portalId": "O14>I405"
   },
   {
    "x": 15,
    "y": 7,
    "refId": "crate",
    "theme": "stone"
   },
   {
    "x": 16,
    "y": 7,
    "refId": "barrel",
    "theme": "stone"
   },
   {
    "x": 22,
    "y": 15,
    "refId": "bench",
    "theme": "stone"
   }
  ],
  "sceneryZones": [
   {
    "x": 8,
    "y": 4,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "stone",
    "motif": "doubleHouse",
    "mask": [
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 24,
    "y": 5,
    "width": 4,
    "height": 3,
    "glyph": "w",
    "kind": "building",
    "artTheme": "stone",
    "motif": "woodcutter",
    "mask": [
     "1111",
     "1111",
     "1111"
    ]
   },
   {
    "x": 2,
    "y": 16,
    "width": 8,
    "height": 6,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "11111111",
     "11111111",
     "11111111",
     "11111111",
     "11111111",
     "11111111"
    ]
   },
   {
    "x": 25,
    "y": 17,
    "width": 8,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "11111111",
     "11111111",
     "11111111",
     "11111111",
     "11111111"
    ]
   },
   {
    "x": 2,
    "y": 3,
    "width": 4,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "1011",
     "1011",
     "1011",
     "1011",
     "1011"
    ]
   },
   {
    "x": 15,
    "y": 7,
    "width": 1,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "crate",
    "mask": [
     "1"
    ]
   },
   {
    "x": 16,
    "y": 7,
    "width": 1,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "barrel",
    "mask": [
     "1"
    ]
   },
   {
    "x": 22,
    "y": 15,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "bench",
    "mask": [
     "11"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 8,
    "y": 4,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "stone",
    "motif": "doubleHouse"
   },
   {
    "x": 24,
    "y": 5,
    "width": 4,
    "height": 3,
    "glyph": "w",
    "kind": "building",
    "artTheme": "stone",
    "motif": "woodcutter"
   },
   {
    "x": 2,
    "y": 16,
    "width": 8,
    "height": 6,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 25,
    "y": 17,
    "width": 8,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 2,
    "y": 3,
    "width": 4,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 15,
    "y": 7,
    "width": 1,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "crate"
   },
   {
    "x": 16,
    "y": 7,
    "width": 1,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "barrel"
   },
   {
    "x": 22,
    "y": 15,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "bench"
   }
  ]
 },
 "O15": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xggggggggggggggggdgggggggggggggggx",
   "xggpgggggggggggggpgggggggggggggggx",
   "xgrprrrrrrrrrrgggpggggrrrrrrrrrggx",
   "xgrprrrrrrrrrrgggpggggrrrrrrrrrggx",
   "xgrprrrrrrrrrrgggpggggrrrrrrrrrggx",
   "xgrprrrrgrrrrrgggpggggrrrrrrrrrggx",
   "xgrprrrgpgrrrrgggpggggrrrrrrrrrggx",
   "xgrprrrrprrrrrgggpggggrrrrrrrrrggx",
   "xgrprrrrprrrrrgggpgggggggggggggggx",
   "xggprrrrprrrrrgggpgggggggggggggggx",
   "xgppppppppppppppppgggggggggggggggx",
   "xggggggggggggggggpggggggggwwwwwggx",
   "xggggggggggggggggpgggggggggpdpgggx",
   "xggggggggggggggggpgggggggggpppgggx",
   "xggggggggggggggggpppppppppppppgggx",
   "xgggggggggggpggggpggggpffggggggggx",
   "xgrrrrrrrrggppppppggggpggggggggggx",
   "xgrrrrrrrrgggggggpgggggggggggggggx",
   "xgrrrrrrrrgggggggpgggggggrrrrrrggx",
   "xgrrrrrrrrgggggggpgggggggrrrrrrggx",
   "xgrrrrrrrrgggggggpgggggggrrrrrrggx",
   "xgrrrrrrrrgggggggpgggggggrrrrrrggx",
   "xgrrrrrrrrgggggggpgggggggrrrrrrggx",
   "xgrrrrrrrrgggggggpgggggggrrrrrrggx",
   "xggggggggggggggggpgggggggggggggggx",
   "xggggggggggggggggpgggggggggggggggx",
   "xggggggggggggggggpgggggggggggggggx",
   "xggggggggggggggggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O15>O14": {
    "x": 17,
    "y": 1
   },
   "O15>I406": {
    "x": 28,
    "y": 13
   }
  },
  "scenes": [
   {
    "x": 23,
    "y": 16,
    "refId": "fence",
    "theme": "stone"
   }
  ],
  "sceneryZones": [
   {
    "x": 26,
    "y": 12,
    "width": 5,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "stone",
    "mask": [
     "11111"
    ]
   },
   {
    "x": 2,
    "y": 3,
    "width": 12,
    "height": 8,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "101111111111",
     "101111111111",
     "101111111111",
     "101111011111",
     "101110001111",
     "101111011111",
     "101111011111",
     "001111011111"
    ]
   },
   {
    "x": 22,
    "y": 3,
    "width": 9,
    "height": 6,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "111111111",
     "111111111",
     "111111111",
     "111111111",
     "111111111",
     "111111111"
    ]
   },
   {
    "x": 2,
    "y": 17,
    "width": 8,
    "height": 8,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "11111111",
     "11111111",
     "11111111",
     "11111111",
     "11111111",
     "11111111",
     "11111111",
     "11111111"
    ]
   },
   {
    "x": 25,
    "y": 19,
    "width": 6,
    "height": 6,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "111111",
     "111111",
     "111111",
     "111111",
     "111111",
     "111111"
    ]
   },
   {
    "x": 23,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone",
    "motif": "fence",
    "mask": [
     "11"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 26,
    "y": 12,
    "width": 5,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "stone"
   },
   {
    "x": 2,
    "y": 3,
    "width": 12,
    "height": 8,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 22,
    "y": 3,
    "width": 9,
    "height": 6,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 2,
    "y": 17,
    "width": 8,
    "height": 8,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 25,
    "y": 19,
    "width": 6,
    "height": 6,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 23,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone",
    "motif": "fence"
   }
  ]
 },
 "O16": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xgggggggggggggggpdpggggggggggggggx",
   "xgggggggggggggggpppggggggggggggggx",
   "xgffggggggggggggpppggggggggggggggx",
   "xgffgwwwwwwwggggpppggggggggggggggx",
   "xgffgwwwwwwwggggpppggggggggggggggx",
   "xgffgwwwwwwwgpggpppggggggggggggggx",
   "xgffgwwwwwwwgpggpppggggggggggggggx",
   "xggggwwwwwwwpppppppgggwwwwgggggggx",
   "xgggggggdppppppppppgggwwwwgggggggx",
   "xgggggggpppppppppppgggwwwwgggggggx",
   "xggppppppgggggggppppppwwwwgggggggx",
   "xgggggggggggggppppppppppdppppppppx",
   "xgggggggggggggppppppppppppppppppqx",
   "xgggggggggggggpppppppppppppppppppx",
   "xgggggggggooogpppppppogggggggggggx",
   "xggggggggggppppppppppogggggggggggx",
   "xgffffffggggggggpppggogggffffffggx",
   "xgffffffggggggggpppggggggffffffggx",
   "xgffffffggggggggpppggggggffffffggx",
   "xgffffffggggggggpppggggggffffffggx",
   "xgggggggggggggggpppggggggggggggggx",
   "xgggggggggggggggpppggggggggggggggx",
   "xgggggggggggggggpppggggggggggggggx",
   "xggggggggggggggggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O16>O17": {
    "x": 17,
    "y": 1
   },
   "O16>O13": {
    "x": 32,
    "y": 13
   },
   "O16>I501": {
    "x": 8,
    "y": 9
   },
   "O16>I503": {
    "x": 24,
    "y": 12
   }
  },
  "scenes": [
   {
    "x": 5,
    "y": 4,
    "refId": "lodge",
    "theme": "cemetery",
    "portalId": "O16>I501"
   },
   {
    "x": 22,
    "y": 8,
    "refId": "house",
    "theme": "cemetery",
    "portalId": "O16>I503"
   },
   {
    "x": 10,
    "y": 15,
    "refId": "bench",
    "theme": "cemetery"
   },
   {
    "x": 21,
    "y": 15,
    "refId": "lamp",
    "theme": "cemetery"
   },
   {
    "x": 12,
    "y": 15,
    "refId": "plant",
    "theme": "interior"
   }
  ],
  "sceneryZones": [
   {
    "x": 5,
    "y": 4,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "cemetery",
    "motif": "lodge",
    "mask": [
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 22,
    "y": 8,
    "width": 4,
    "height": 4,
    "glyph": "w",
    "kind": "building",
    "artTheme": "cemetery",
    "motif": "house",
    "mask": [
     "1111",
     "1111",
     "1111",
     "1111"
    ]
   },
   {
    "x": 2,
    "y": 17,
    "width": 6,
    "height": 4,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "cemetery",
    "mask": [
     "111111",
     "111111",
     "111111",
     "111111"
    ]
   },
   {
    "x": 25,
    "y": 17,
    "width": 6,
    "height": 4,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "cemetery",
    "mask": [
     "111111",
     "111111",
     "111111",
     "111111"
    ]
   },
   {
    "x": 2,
    "y": 3,
    "width": 2,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "cemetery",
    "mask": [
     "11",
     "11",
     "11",
     "11",
     "11"
    ]
   },
   {
    "x": 10,
    "y": 15,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "cemetery",
    "motif": "bench",
    "mask": [
     "11"
    ]
   },
   {
    "x": 21,
    "y": 15,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "cemetery",
    "motif": "lamp",
    "mask": [
     "1",
     "1",
     "1"
    ]
   },
   {
    "x": 12,
    "y": 15,
    "width": 1,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "interior",
    "motif": "plant",
    "mask": [
     "1"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 5,
    "y": 4,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "cemetery",
    "motif": "lodge"
   },
   {
    "x": 22,
    "y": 8,
    "width": 4,
    "height": 4,
    "glyph": "w",
    "kind": "building",
    "artTheme": "cemetery",
    "motif": "house"
   },
   {
    "x": 2,
    "y": 17,
    "width": 6,
    "height": 4,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "cemetery"
   },
   {
    "x": 25,
    "y": 17,
    "width": 6,
    "height": 4,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "cemetery"
   },
   {
    "x": 2,
    "y": 3,
    "width": 2,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "cemetery"
   },
   {
    "x": 10,
    "y": 15,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "cemetery",
    "motif": "bench"
   },
   {
    "x": 21,
    "y": 15,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "cemetery",
    "motif": "lamp"
   },
   {
    "x": 12,
    "y": 15,
    "width": 1,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "interior",
    "motif": "plant"
   }
  ]
 },
 "O17": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xgggggggggggggggggggdggggggggggggggggggx",
   "xggpggggggggggggggggpggggggggggggggggggx",
   "xggpggggggggggggggggpgwwwwwwwggggggggggx",
   "xggpggggggggggggggggpgwwwwwwwggggggggggx",
   "xggpwwwwgggggfffggggpgwwwwwwwggggggggggx",
   "xggpwwwwgggggfffggggpgwwwwwwwggggggggggx",
   "xggpwwwwgggggfffggggpgwwwwwwwggggggggggx",
   "xggpwwwwgggggfffggggpgwwwwwwwggggggggggx",
   "xggpppdppppppppppppppgwwwwwwwggggggggggx",
   "xggfffgfffffffggggggpgwwwwwwwggggggggggx",
   "xgggggggggggggggggggpgwwwwwwwggggggggggx",
   "xgggggggggggggggggogpgwwwwwwwggggggggggx",
   "xgggggggggggggggggggpggggdgggggggggggggx",
   "xgggggpppppppppppppppggggpgggggggggggggx",
   "xggggggggggggpggggggppppppppppppppppppdx",
   "xggggggggggoopggggggpgggogpggggggggggggx",
   "xgggggggggggppggggggpgggoggggggggggggggx",
   "xgggggggggggggggggggpgggoggggggggggggggx",
   "xggffffffffffffgggggpggggggggggggggggggx",
   "xgggggggggggggggggggpggggggggggggggggggx",
   "xgggggggggggggggggggpggggggggggggggggggx",
   "xgggggggggggggggggggpggggggggggggggggggx",
   "xgggggggggggggggggggppppppppgfffffffgggx",
   "xgggggggggggggggggggpggggggggggggggggggx",
   "xggggggggggggppppppppggggggggggggggggggx",
   "xgggggggggggggggggggpggggggggggggggggggx",
   "xgggggggggggggggggggpggggggggggggggggggx",
   "xggggggggggggggggggggggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O17>O16": {
    "x": 20,
    "y": 1
   },
   "O17>O18": {
    "x": 38,
    "y": 15
   },
   "O17>I504": {
    "x": 6,
    "y": 9
   },
   "O17>I505": {
    "x": 25,
    "y": 13
   }
  },
  "scenes": [
   {
    "x": 22,
    "y": 3,
    "refId": "church",
    "theme": "cemetery",
    "portalId": "O17>I505"
   },
   {
    "x": 4,
    "y": 5,
    "refId": "house",
    "theme": "cemetery",
    "portalId": "O17>I504"
   },
   {
    "x": 11,
    "y": 16,
    "refId": "bench",
    "theme": "cemetery"
   },
   {
    "x": 24,
    "y": 16,
    "refId": "lamp",
    "theme": "cemetery"
   },
   {
    "x": 18,
    "y": 12,
    "refId": "plant",
    "theme": "interior"
   }
  ],
  "sceneryZones": [
   {
    "x": 22,
    "y": 3,
    "width": 7,
    "height": 10,
    "glyph": "w",
    "kind": "building",
    "artTheme": "cemetery",
    "motif": "church",
    "mask": [
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 4,
    "y": 5,
    "width": 4,
    "height": 4,
    "glyph": "w",
    "kind": "building",
    "artTheme": "cemetery",
    "motif": "house",
    "mask": [
     "1111",
     "1111",
     "1111",
     "1111"
    ]
   },
   {
    "x": 3,
    "y": 10,
    "width": 11,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "cemetery",
    "mask": [
     "11101111111"
    ]
   },
   {
    "x": 3,
    "y": 19,
    "width": 12,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "cemetery",
    "mask": [
     "111111111111"
    ]
   },
   {
    "x": 24,
    "y": 23,
    "width": 12,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "cemetery",
    "mask": [
     "000001111111"
    ]
   },
   {
    "x": 13,
    "y": 5,
    "width": 3,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "cemetery",
    "mask": [
     "111",
     "111",
     "111",
     "111",
     "000"
    ]
   },
   {
    "x": 11,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "cemetery",
    "motif": "bench",
    "mask": [
     "11"
    ]
   },
   {
    "x": 24,
    "y": 16,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "cemetery",
    "motif": "lamp",
    "mask": [
     "1",
     "1",
     "1"
    ]
   },
   {
    "x": 18,
    "y": 12,
    "width": 1,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "interior",
    "motif": "plant",
    "mask": [
     "1"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 22,
    "y": 3,
    "width": 7,
    "height": 10,
    "glyph": "w",
    "kind": "building",
    "artTheme": "cemetery",
    "motif": "church"
   },
   {
    "x": 4,
    "y": 5,
    "width": 4,
    "height": 4,
    "glyph": "w",
    "kind": "building",
    "artTheme": "cemetery",
    "motif": "house"
   },
   {
    "x": 3,
    "y": 10,
    "width": 11,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "cemetery"
   },
   {
    "x": 3,
    "y": 19,
    "width": 12,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "cemetery"
   },
   {
    "x": 24,
    "y": 23,
    "width": 12,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "cemetery"
   },
   {
    "x": 13,
    "y": 5,
    "width": 3,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "cemetery"
   },
   {
    "x": 11,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "cemetery",
    "motif": "bench"
   },
   {
    "x": 24,
    "y": 16,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "cemetery",
    "motif": "lamp"
   },
   {
    "x": 18,
    "y": 12,
    "width": 1,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "interior",
    "motif": "plant"
   }
  ]
 },
 "O18": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xgggggggggggggggdggggggggggggggx",
   "xggpppppppppppppppppppgggggggggx",
   "xgggggggggggggggpgggwwwwwwwggggx",
   "xgggggggggggggggpgggwwwwwwwggggx",
   "xgggggggggggggggpgggwwwwwwwggggx",
   "xgggggggggggggggpgggwwwwwwwggggx",
   "xgggggggggggggggpgggwwwwwwwggggx",
   "xgggggggggggggggpgggwwwwwwwggggx",
   "xgggggggggggggggpgggwwwwwwwggggx",
   "xgggggggpppppppppgggwwwwwwwggggx",
   "xggfffffggggggggpgggwwwwwwwggggx",
   "xggfffffggggggggpgggwwwwwwwggggx",
   "xggfffffooggggggpggggggdgggggggx",
   "xggfffffgpppppppppppppppppppppqx",
   "xggfffffggggggggpggggggggggggggx",
   "xggfffffggggggggpgggoggggggggggx",
   "xgggggggggggggggpgggoggggggggggx",
   "xgggggggggggggggpgggoggggggggggx",
   "xggggggggfffffggpgggggggfffffggx",
   "xggggggggfffffggpgggggggfffffggx",
   "xggggggggfffffggpgggggggfffffggx",
   "xggggggggfffffggpgggggggfffffggx",
   "xgggggggggggggggpgggggggfffffggx",
   "xgggggggggggggggpggggggggggggggx",
   "xgggggggggggggggpggggggggggggggx",
   "xggggggggggggggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O18>O17": {
    "x": 16,
    "y": 1
   },
   "O18>O27": {
    "x": 30,
    "y": 14
   },
   "O18>I506": {
    "x": 23,
    "y": 13
   }
  },
  "scenes": [
   {
    "x": 20,
    "y": 3,
    "refId": "church",
    "theme": "cemetery",
    "portalId": "O18>I506"
   },
   {
    "x": 8,
    "y": 13,
    "refId": "bench",
    "theme": "cemetery"
   },
   {
    "x": 20,
    "y": 16,
    "refId": "lamp",
    "theme": "cemetery"
   }
  ],
  "sceneryZones": [
   {
    "x": 20,
    "y": 3,
    "width": 7,
    "height": 10,
    "glyph": "w",
    "kind": "building",
    "artTheme": "cemetery",
    "motif": "church",
    "mask": [
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 3,
    "y": 11,
    "width": 5,
    "height": 6,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "cemetery",
    "mask": [
     "11111",
     "11111",
     "11111",
     "11111",
     "11111",
     "11111"
    ]
   },
   {
    "x": 24,
    "y": 19,
    "width": 5,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "cemetery",
    "mask": [
     "11111",
     "11111",
     "11111",
     "11111",
     "11111"
    ]
   },
   {
    "x": 9,
    "y": 19,
    "width": 5,
    "height": 4,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "cemetery",
    "mask": [
     "11111",
     "11111",
     "11111",
     "11111"
    ]
   },
   {
    "x": 8,
    "y": 13,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "cemetery",
    "motif": "bench",
    "mask": [
     "11"
    ]
   },
   {
    "x": 20,
    "y": 16,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "cemetery",
    "motif": "lamp",
    "mask": [
     "1",
     "1",
     "1"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 20,
    "y": 3,
    "width": 7,
    "height": 10,
    "glyph": "w",
    "kind": "building",
    "artTheme": "cemetery",
    "motif": "church"
   },
   {
    "x": 3,
    "y": 11,
    "width": 5,
    "height": 6,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "cemetery"
   },
   {
    "x": 24,
    "y": 19,
    "width": 5,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "cemetery"
   },
   {
    "x": 9,
    "y": 19,
    "width": 5,
    "height": 4,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "cemetery"
   },
   {
    "x": 8,
    "y": 13,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "cemetery",
    "motif": "bench"
   },
   {
    "x": 20,
    "y": 16,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "cemetery",
    "motif": "lamp"
   }
  ]
 },
 "O19": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xwwwwwwwwwwwwwwwpdpwwwwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwwwpppwwwwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwppppppppwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwppppppppwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwppppppppwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwppppppppwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwppppppppwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwppppppppwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwppppppppppppppppppwx",
   "xwwpppppppppppppppppppppppppppppwx",
   "xwwpppppppppppppppppppppppppppppwx",
   "xwwpppppppppppppppppppppppppppppwx",
   "xwwpppppppppppppppppppppppppppqpwx",
   "xwwpppppppppppppppppppppppppppppwx",
   "xwwpppppppppppppppppppppppppppppwx",
   "xwwpppppppppppppppppppppppppppppwx",
   "xwwpppppppppppppppppppppppppppppwx",
   "xwwpppppppppppppppppppppppppppppwx",
   "xwwpppppppppppppppppppwwwwwwwwwwwx",
   "xwwpppppppppppppppppppwwwwwwwwwwwx",
   "xwwpppppppppppppppppppwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwppppppppwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwwwpppwwwwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwwwpppwwwwwwwwwwwwwwx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O19>O20": {
    "x": 17,
    "y": 1
   },
   "O19>I506": {
    "x": 30,
    "y": 13
   }
  },
  "scenes": [],
  "sceneryZones": [
   {
    "x": 28,
    "y": 12,
    "width": 5,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "00001"
    ]
   },
   {
    "x": 1,
    "y": 1,
    "width": 15,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111111111111111"
    ]
   },
   {
    "x": 19,
    "y": 1,
    "width": 14,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111"
    ]
   },
   {
    "x": 1,
    "y": 2,
    "width": 15,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111111111111111"
    ]
   },
   {
    "x": 19,
    "y": 2,
    "width": 14,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111"
    ]
   },
   {
    "x": 1,
    "y": 3,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111111"
    ]
   },
   {
    "x": 22,
    "y": 3,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111"
    ]
   },
   {
    "x": 1,
    "y": 4,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111111"
    ]
   },
   {
    "x": 22,
    "y": 4,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111"
    ]
   },
   {
    "x": 1,
    "y": 5,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111111"
    ]
   },
   {
    "x": 22,
    "y": 5,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111"
    ]
   },
   {
    "x": 1,
    "y": 6,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111111"
    ]
   },
   {
    "x": 22,
    "y": 6,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111"
    ]
   },
   {
    "x": 1,
    "y": 7,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111111"
    ]
   },
   {
    "x": 22,
    "y": 7,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111"
    ]
   },
   {
    "x": 1,
    "y": 8,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111111"
    ]
   },
   {
    "x": 22,
    "y": 8,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111"
    ]
   },
   {
    "x": 1,
    "y": 9,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111111"
    ]
   },
   {
    "x": 32,
    "y": 9,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 1,
    "y": 10,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 32,
    "y": 10,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 1,
    "y": 11,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 32,
    "y": 11,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 1,
    "y": 12,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 32,
    "y": 12,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 1,
    "y": 13,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 32,
    "y": 13,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 1,
    "y": 14,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 32,
    "y": 14,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 1,
    "y": 15,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 32,
    "y": 15,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 1,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 32,
    "y": 16,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 1,
    "y": 17,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 32,
    "y": 17,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 1,
    "y": 18,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 32,
    "y": 18,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 1,
    "y": 19,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 22,
    "y": 19,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111"
    ]
   },
   {
    "x": 1,
    "y": 20,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 22,
    "y": 20,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111"
    ]
   },
   {
    "x": 1,
    "y": 21,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 22,
    "y": 21,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111"
    ]
   },
   {
    "x": 1,
    "y": 22,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111111"
    ]
   },
   {
    "x": 22,
    "y": 22,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111"
    ]
   },
   {
    "x": 1,
    "y": 23,
    "width": 15,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111111111111111"
    ]
   },
   {
    "x": 19,
    "y": 23,
    "width": 14,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111"
    ]
   },
   {
    "x": 1,
    "y": 24,
    "width": 15,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111111111111111"
    ]
   },
   {
    "x": 19,
    "y": 24,
    "width": 14,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 28,
    "y": 12,
    "width": 5,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 1,
    "width": 15,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 19,
    "y": 1,
    "width": 14,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 2,
    "width": 15,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 19,
    "y": 2,
    "width": 14,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 3,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 22,
    "y": 3,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 4,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 22,
    "y": 4,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 5,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 22,
    "y": 5,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 6,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 22,
    "y": 6,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 7,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 22,
    "y": 7,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 8,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 22,
    "y": 8,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 9,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 32,
    "y": 9,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 10,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 32,
    "y": 10,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 11,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 32,
    "y": 11,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 12,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 32,
    "y": 12,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 13,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 32,
    "y": 13,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 14,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 32,
    "y": 14,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 15,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 32,
    "y": 15,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 32,
    "y": 16,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 17,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 32,
    "y": 17,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 18,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 32,
    "y": 18,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 19,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 22,
    "y": 19,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 20,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 22,
    "y": 20,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 21,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 22,
    "y": 21,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 22,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 22,
    "y": 22,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 23,
    "width": 15,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 19,
    "y": 23,
    "width": 14,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 24,
    "width": 15,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 19,
    "y": 24,
    "width": 14,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   }
  ]
 },
 "O20": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xwwwwwwwwwwwwwwwwwwpdppppwwwwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwwwwwwppppppwwwwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwwwwwwwwpppppwwwwwwwwwwwwwx",
   "xwwwwppppppppppwwwwwwwwppppppppppppwwwwx",
   "xwwwwppppppppppwwwwwwwwppppppppppppwwwwx",
   "xwwwwppppppppppwwwwwwwwppppppppppppwwwwx",
   "xwwwwppppppppppwwwwwwwwpppppppppwppwwwwx",
   "xwwwwppppppppppwwwwwwwwpppppppdppppwwwwx",
   "xwwwwppppppppppwwwwwwwpppppppppppppwwwwx",
   "xwwwwppppppppppppppppppppppppppppppwwwwx",
   "xwwwwppppppppppppppppppppppppppppppwwwwx",
   "xwwwwppppppppppppppppppppppppppppppppwwx",
   "xwwwwwwwwwwwwwpppppppppppppppppppppppppx",
   "xppwwwwwwwwwwppppppppppppppppppppppppppx",
   "xdpwwwwwwwwwwpppppppppppppppwwwwwwwwwpdx",
   "xpppwwwwwwwwwpppppppppppppppwwwwwwwwwppx",
   "xpppppppppppppppppppppppppppwwwwwwwwwwwx",
   "xppppppppppppppppppppppppppppppppppwwwwx",
   "xwwppppppppppppppppppppppppppppppppwwwwx",
   "xwwwwppppppppppppppppppppppppppppppwwwwx",
   "xwwwwppppppppppppppppppppppppppppppwwwwx",
   "xwwwwppppppppppwwwwpppwwwpppwppppppwwwwx",
   "xwwwwppppppppppwwwwpppwwppdppppppppwwwwx",
   "xwwwwppppppppppwwwwpppwwpppppppppppwwwwx",
   "xwwwwppppppppppwwwwpppwwpppppppppppwwwwx",
   "xwwwwwwwwwwwwwwwwwwpppwwwwwwwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwwwwwwpppwwwwwwwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwwwwwwpppwwwwwwwwwwwwwwwwwx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O20>O19": {
    "x": 20,
    "y": 1
   },
   "O20>O21": {
    "x": 38,
    "y": 15
   },
   "O20>O22": {
    "x": 1,
    "y": 15
   },
   "O20>I603": {
    "x": 26,
    "y": 23
   },
   "O20>I604": {
    "x": 30,
    "y": 8
   }
  },
  "scenes": [],
  "sceneryZones": [
   {
    "x": 24,
    "y": 22,
    "width": 5,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "10001"
    ]
   },
   {
    "x": 28,
    "y": 7,
    "width": 5,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "00001"
    ]
   },
   {
    "x": 1,
    "y": 1,
    "width": 18,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111111111111111111"
    ]
   },
   {
    "x": 25,
    "y": 1,
    "width": 14,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111"
    ]
   },
   {
    "x": 1,
    "y": 2,
    "width": 18,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111111111111111111"
    ]
   },
   {
    "x": 25,
    "y": 2,
    "width": 14,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111"
    ]
   },
   {
    "x": 1,
    "y": 3,
    "width": 20,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111111111"
    ]
   },
   {
    "x": 26,
    "y": 3,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111111"
    ]
   },
   {
    "x": 1,
    "y": 4,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 15,
    "y": 4,
    "width": 8,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111"
    ]
   },
   {
    "x": 35,
    "y": 4,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 1,
    "y": 5,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 15,
    "y": 5,
    "width": 8,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111"
    ]
   },
   {
    "x": 35,
    "y": 5,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 1,
    "y": 6,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 15,
    "y": 6,
    "width": 8,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111"
    ]
   },
   {
    "x": 35,
    "y": 6,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 1,
    "y": 7,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 15,
    "y": 7,
    "width": 8,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111"
    ]
   },
   {
    "x": 32,
    "y": 7,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 35,
    "y": 7,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 1,
    "y": 8,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 15,
    "y": 8,
    "width": 8,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111"
    ]
   },
   {
    "x": 35,
    "y": 8,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 1,
    "y": 9,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 15,
    "y": 9,
    "width": 7,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111"
    ]
   },
   {
    "x": 35,
    "y": 9,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 1,
    "y": 10,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 35,
    "y": 10,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 1,
    "y": 11,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 35,
    "y": 11,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 1,
    "y": 12,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 37,
    "y": 12,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 1,
    "y": 13,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111111"
    ]
   },
   {
    "x": 3,
    "y": 14,
    "width": 10,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111"
    ]
   },
   {
    "x": 3,
    "y": 15,
    "width": 10,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111"
    ]
   },
   {
    "x": 28,
    "y": 15,
    "width": 9,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111111111"
    ]
   },
   {
    "x": 4,
    "y": 16,
    "width": 9,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111111111"
    ]
   },
   {
    "x": 28,
    "y": 16,
    "width": 9,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111111111"
    ]
   },
   {
    "x": 28,
    "y": 17,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111"
    ]
   },
   {
    "x": 35,
    "y": 18,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 1,
    "y": 19,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 35,
    "y": 19,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 1,
    "y": 20,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 35,
    "y": 20,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 1,
    "y": 21,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 35,
    "y": 21,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 1,
    "y": 22,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 15,
    "y": 22,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 22,
    "y": 22,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111"
    ]
   },
   {
    "x": 28,
    "y": 22,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 35,
    "y": 22,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 1,
    "y": 23,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 15,
    "y": 23,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 22,
    "y": 23,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 35,
    "y": 23,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 1,
    "y": 24,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 15,
    "y": 24,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 22,
    "y": 24,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 35,
    "y": 24,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 1,
    "y": 25,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 15,
    "y": 25,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 22,
    "y": 25,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 35,
    "y": 25,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 1,
    "y": 26,
    "width": 18,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111111111111111111"
    ]
   },
   {
    "x": 22,
    "y": 26,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111111"
    ]
   },
   {
    "x": 1,
    "y": 27,
    "width": 18,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111111111111111111"
    ]
   },
   {
    "x": 22,
    "y": 27,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111111"
    ]
   },
   {
    "x": 1,
    "y": 28,
    "width": 18,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111111111111111111"
    ]
   },
   {
    "x": 22,
    "y": 28,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111111"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 24,
    "y": 22,
    "width": 5,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 28,
    "y": 7,
    "width": 5,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 1,
    "width": 18,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 25,
    "y": 1,
    "width": 14,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 2,
    "width": 18,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 25,
    "y": 2,
    "width": 14,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 3,
    "width": 20,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 26,
    "y": 3,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 4,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 15,
    "y": 4,
    "width": 8,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 35,
    "y": 4,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 5,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 15,
    "y": 5,
    "width": 8,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 35,
    "y": 5,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 6,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 15,
    "y": 6,
    "width": 8,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 35,
    "y": 6,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 7,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 15,
    "y": 7,
    "width": 8,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 32,
    "y": 7,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 35,
    "y": 7,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 8,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 15,
    "y": 8,
    "width": 8,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 35,
    "y": 8,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 9,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 15,
    "y": 9,
    "width": 7,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 35,
    "y": 9,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 10,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 35,
    "y": 10,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 11,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 35,
    "y": 11,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 12,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 37,
    "y": 12,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 13,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 3,
    "y": 14,
    "width": 10,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 3,
    "y": 15,
    "width": 10,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 28,
    "y": 15,
    "width": 9,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 4,
    "y": 16,
    "width": 9,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 28,
    "y": 16,
    "width": 9,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 28,
    "y": 17,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 35,
    "y": 18,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 19,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 35,
    "y": 19,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 20,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 35,
    "y": 20,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 21,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 35,
    "y": 21,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 22,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 15,
    "y": 22,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 22,
    "y": 22,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 28,
    "y": 22,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 35,
    "y": 22,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 23,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 15,
    "y": 23,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 22,
    "y": 23,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 35,
    "y": 23,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 24,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 15,
    "y": 24,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 22,
    "y": 24,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 35,
    "y": 24,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 25,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 15,
    "y": 25,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 22,
    "y": 25,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 35,
    "y": 25,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 26,
    "width": 18,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 22,
    "y": 26,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 27,
    "width": 18,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 22,
    "y": 27,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 28,
    "width": 18,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 22,
    "y": 28,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   }
  ]
 },
 "O21": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xwwwwwwwwwwwwwwwwpdpwwwwwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwwwppppwwwwwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwwwppppwwwwwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwppppppppppwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwppppppppppwwwwwwwwwwwx",
   "xwwppppppppppwppppppppppwwwwwwwwwwwx",
   "xwwppppppppppwppppppppppwwwwwwwwwwwx",
   "xwwppppppppppwppppppppppwwwwwwwwwwwx",
   "xwwppppppppppwppppppppppwwwwwwwwwwwx",
   "xwwppppppppppwppppppppppppppppppwwwx",
   "xwwppwppppppppppppppppppppppppppwwwx",
   "xwwppppdppppppppppppppppppppppppwwwx",
   "xwwppppppppppppppppppppppppppppppppx",
   "xwwppppppppppwppppppppppppppppppppdx",
   "xwwppppppppppwpppppppppppppppppppppx",
   "xwwppppppppppwppppppppppppppppppwwwx",
   "xwwppppppppppwppppppppppppppppppwwwx",
   "xwwwwwwwwwwwwwppppppppppppppppppwwwx",
   "xwwwwwwwwwwwwwppppppppppppppppppwwwx",
   "xwwwwwwwwwwwwwppppppppppppppppppwwwx",
   "xwwwwwwwwwwwwwppppppwpppwpppppppwwwx",
   "xwwwwwwwwwwwwwppppppppdpwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwwwwpppwpppwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwwwwpppwpppwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwwwwpppwwwwwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwwwwpppwwwwwwwwwwwwwwwx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O21>O20": {
    "x": 18,
    "y": 1
   },
   "O21>O22": {
    "x": 34,
    "y": 14
   },
   "O21>I601": {
    "x": 7,
    "y": 12
   },
   "O21>I605": {
    "x": 22,
    "y": 22
   }
  },
  "scenes": [],
  "sceneryZones": [
   {
    "x": 5,
    "y": 11,
    "width": 5,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "10000"
    ]
   },
   {
    "x": 20,
    "y": 21,
    "width": 5,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "10001"
    ]
   },
   {
    "x": 1,
    "y": 1,
    "width": 16,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111111111"
    ]
   },
   {
    "x": 20,
    "y": 1,
    "width": 15,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111111111111111"
    ]
   },
   {
    "x": 1,
    "y": 2,
    "width": 15,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111111111111111"
    ]
   },
   {
    "x": 20,
    "y": 2,
    "width": 15,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111111111111111"
    ]
   },
   {
    "x": 1,
    "y": 3,
    "width": 15,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111111111111111"
    ]
   },
   {
    "x": 20,
    "y": 3,
    "width": 15,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111111111111111"
    ]
   },
   {
    "x": 1,
    "y": 4,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111111"
    ]
   },
   {
    "x": 24,
    "y": 4,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111"
    ]
   },
   {
    "x": 1,
    "y": 5,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111111"
    ]
   },
   {
    "x": 24,
    "y": 5,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111"
    ]
   },
   {
    "x": 1,
    "y": 6,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 13,
    "y": 6,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 24,
    "y": 6,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111"
    ]
   },
   {
    "x": 1,
    "y": 7,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 13,
    "y": 7,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 24,
    "y": 7,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111"
    ]
   },
   {
    "x": 1,
    "y": 8,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 13,
    "y": 8,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 24,
    "y": 8,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111"
    ]
   },
   {
    "x": 1,
    "y": 9,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 13,
    "y": 9,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 24,
    "y": 9,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111"
    ]
   },
   {
    "x": 1,
    "y": 10,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 13,
    "y": 10,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 32,
    "y": 10,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111"
    ]
   },
   {
    "x": 1,
    "y": 11,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 5,
    "y": 11,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 32,
    "y": 11,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111"
    ]
   },
   {
    "x": 1,
    "y": 12,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 32,
    "y": 12,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111"
    ]
   },
   {
    "x": 1,
    "y": 13,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 1,
    "y": 14,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 13,
    "y": 14,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 1,
    "y": 15,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 13,
    "y": 15,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 1,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 13,
    "y": 16,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 32,
    "y": 16,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111"
    ]
   },
   {
    "x": 1,
    "y": 17,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 13,
    "y": 17,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 32,
    "y": 17,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111"
    ]
   },
   {
    "x": 1,
    "y": 18,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111111"
    ]
   },
   {
    "x": 32,
    "y": 18,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111"
    ]
   },
   {
    "x": 1,
    "y": 19,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111111"
    ]
   },
   {
    "x": 32,
    "y": 19,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111"
    ]
   },
   {
    "x": 1,
    "y": 20,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111111"
    ]
   },
   {
    "x": 32,
    "y": 20,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111"
    ]
   },
   {
    "x": 1,
    "y": 21,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111111"
    ]
   },
   {
    "x": 20,
    "y": 21,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 24,
    "y": 21,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 32,
    "y": 21,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111"
    ]
   },
   {
    "x": 1,
    "y": 22,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111111"
    ]
   },
   {
    "x": 24,
    "y": 22,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111"
    ]
   },
   {
    "x": 1,
    "y": 23,
    "width": 16,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111111111"
    ]
   },
   {
    "x": 20,
    "y": 23,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 24,
    "y": 23,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111"
    ]
   },
   {
    "x": 1,
    "y": 24,
    "width": 16,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111111111"
    ]
   },
   {
    "x": 20,
    "y": 24,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 24,
    "y": 24,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111"
    ]
   },
   {
    "x": 1,
    "y": 25,
    "width": 16,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111111111"
    ]
   },
   {
    "x": 20,
    "y": 25,
    "width": 15,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111111111111111"
    ]
   },
   {
    "x": 1,
    "y": 26,
    "width": 16,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111111111"
    ]
   },
   {
    "x": 20,
    "y": 26,
    "width": 15,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111111111111111"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 5,
    "y": 11,
    "width": 5,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 20,
    "y": 21,
    "width": 5,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 1,
    "width": 16,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 20,
    "y": 1,
    "width": 15,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 2,
    "width": 15,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 20,
    "y": 2,
    "width": 15,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 3,
    "width": 15,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 20,
    "y": 3,
    "width": 15,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 4,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 24,
    "y": 4,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 5,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 24,
    "y": 5,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 6,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 13,
    "y": 6,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 24,
    "y": 6,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 7,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 13,
    "y": 7,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 24,
    "y": 7,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 8,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 13,
    "y": 8,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 24,
    "y": 8,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 9,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 13,
    "y": 9,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 24,
    "y": 9,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 10,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 13,
    "y": 10,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 32,
    "y": 10,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 11,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 5,
    "y": 11,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 32,
    "y": 11,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 12,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 32,
    "y": 12,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 13,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 14,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 13,
    "y": 14,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 15,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 13,
    "y": 15,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 13,
    "y": 16,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 32,
    "y": 16,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 17,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 13,
    "y": 17,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 32,
    "y": 17,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 18,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 32,
    "y": 18,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 19,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 32,
    "y": 19,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 20,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 32,
    "y": 20,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 21,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 20,
    "y": 21,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 24,
    "y": 21,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 32,
    "y": 21,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 22,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 24,
    "y": 22,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 23,
    "width": 16,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 20,
    "y": 23,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 24,
    "y": 23,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 24,
    "width": 16,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 20,
    "y": 24,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 24,
    "y": 24,
    "width": 11,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 25,
    "width": 16,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 20,
    "y": 25,
    "width": 15,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 26,
    "width": 16,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 20,
    "y": 26,
    "width": 15,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   }
  ]
 },
 "O22": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xwpppwwwwwwwwwwwwwwwwwpdpwwwwwwwwwwwwwwwwwwwwx",
   "xwpppwwwwwwwwwwwwwwwwwpppwwwwwwwwwwwwwwwwwwwwx",
   "xwpppwwwwwwwwwwwwwppppppppppwwwwwwwwwwwwwwwwwx",
   "xwwpwwwwwwwwwwwwwwppppppppppwwwwwwwwwwwwwwwwwx",
   "xwwpwwwwwwwwwwwwwwppppppppppwwwwwwwwwwwwwwwwwx",
   "xwwpppppppppppppppppppppppppppppppppppwpppwwwx",
   "xwwpppppppppppppppppppppppppppppppppdpppppwwwx",
   "xwwpppppppppppppppppppppppppppppppppppppppwwwx",
   "xwwpppppppppppppppppppppppppppppppppppppppwwwx",
   "xwwpppppppppppppppppppppppppppppppppppppppwwwx",
   "xwwwwwwpppwppppppwwwwpppppwwwwppppppwwwwwwwwwx",
   "xppwwwwwwwwppppppwwwwpppppwwwwppppppwwwwwwwppx",
   "xqpwwwwwwwwppppppwwwwpppppwwwwppppppwwwwwwwpdx",
   "xppppppppppppppppppppppppppppppppppppppppppppx",
   "xppppppppppppppppppppppppppppppppppppppppppppx",
   "xwwppppppppppppppppppppppppppppppppppppppppwwx",
   "xwwpppppppppppppppppppppppppppppppppppppppwwwx",
   "xwwpppppppppppppppppppppppppppppppppppppppwwwx",
   "xwwpppppppppppppppppppppppppppppppppppppppwwwx",
   "xwwwwwwwwwwwwwwwwwppppppppppwwwwwwwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwwwwwppppppppppwwwwwwwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwwwwwppppppppppwwwwwwwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwwwwwwwwwpppwwwwwwwwwwwwwwwwwwwwx",
   "xwwwwwwwwwwwwwwwwwwwwwpqpwwwwwwwwwwwwwwwwwwwwx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O22>O21": {
    "x": 23,
    "y": 1
   },
   "O22>O20": {
    "x": 44,
    "y": 13
   },
   "O22>O23": {
    "x": 1,
    "y": 13
   },
   "O22>O11": {
    "x": 23,
    "y": 24
   },
   "O22>I606": {
    "x": 36,
    "y": 7
   }
  },
  "scenes": [],
  "sceneryZones": [
   {
    "x": 34,
    "y": 6,
    "width": 5,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "00001"
    ]
   },
   {
    "x": 1,
    "y": 1,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 5,
    "y": 1,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111111"
    ]
   },
   {
    "x": 25,
    "y": 1,
    "width": 20,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111111111"
    ]
   },
   {
    "x": 1,
    "y": 2,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 5,
    "y": 2,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111111"
    ]
   },
   {
    "x": 25,
    "y": 2,
    "width": 20,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111111111"
    ]
   },
   {
    "x": 1,
    "y": 3,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 5,
    "y": 3,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111111"
    ]
   },
   {
    "x": 28,
    "y": 3,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111111"
    ]
   },
   {
    "x": 1,
    "y": 4,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 4,
    "y": 4,
    "width": 14,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111"
    ]
   },
   {
    "x": 28,
    "y": 4,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111111"
    ]
   },
   {
    "x": 1,
    "y": 5,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 4,
    "y": 5,
    "width": 14,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111"
    ]
   },
   {
    "x": 28,
    "y": 5,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111111"
    ]
   },
   {
    "x": 1,
    "y": 6,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 38,
    "y": 6,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 42,
    "y": 6,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111"
    ]
   },
   {
    "x": 1,
    "y": 7,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 42,
    "y": 7,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111"
    ]
   },
   {
    "x": 1,
    "y": 8,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 42,
    "y": 8,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111"
    ]
   },
   {
    "x": 1,
    "y": 9,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 42,
    "y": 9,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111"
    ]
   },
   {
    "x": 1,
    "y": 10,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 42,
    "y": 10,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111"
    ]
   },
   {
    "x": 1,
    "y": 11,
    "width": 6,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111111"
    ]
   },
   {
    "x": 10,
    "y": 11,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1"
    ]
   },
   {
    "x": 17,
    "y": 11,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 26,
    "y": 11,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 36,
    "y": 11,
    "width": 9,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111111111"
    ]
   },
   {
    "x": 3,
    "y": 12,
    "width": 8,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111"
    ]
   },
   {
    "x": 17,
    "y": 12,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 26,
    "y": 12,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 36,
    "y": 12,
    "width": 7,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111"
    ]
   },
   {
    "x": 3,
    "y": 13,
    "width": 8,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111"
    ]
   },
   {
    "x": 17,
    "y": 13,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 26,
    "y": 13,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111"
    ]
   },
   {
    "x": 36,
    "y": 13,
    "width": 7,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111"
    ]
   },
   {
    "x": 1,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 43,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 1,
    "y": 17,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 42,
    "y": 17,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111"
    ]
   },
   {
    "x": 1,
    "y": 18,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 42,
    "y": 18,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111"
    ]
   },
   {
    "x": 1,
    "y": 19,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11"
    ]
   },
   {
    "x": 42,
    "y": 19,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111"
    ]
   },
   {
    "x": 1,
    "y": 20,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111111"
    ]
   },
   {
    "x": 28,
    "y": 20,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111111"
    ]
   },
   {
    "x": 1,
    "y": 21,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111111"
    ]
   },
   {
    "x": 28,
    "y": 21,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111111"
    ]
   },
   {
    "x": 1,
    "y": 22,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111111"
    ]
   },
   {
    "x": 28,
    "y": 22,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111111"
    ]
   },
   {
    "x": 1,
    "y": 23,
    "width": 21,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111111111111111111111"
    ]
   },
   {
    "x": 25,
    "y": 23,
    "width": 20,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111111111"
    ]
   },
   {
    "x": 1,
    "y": 24,
    "width": 21,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "111111111111111111111"
    ]
   },
   {
    "x": 25,
    "y": 24,
    "width": 20,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111111111111111111"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 34,
    "y": 6,
    "width": 5,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 1,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 5,
    "y": 1,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 25,
    "y": 1,
    "width": 20,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 2,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 5,
    "y": 2,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 25,
    "y": 2,
    "width": 20,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 3,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 5,
    "y": 3,
    "width": 13,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 28,
    "y": 3,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 4,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 4,
    "y": 4,
    "width": 14,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 28,
    "y": 4,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 5,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 4,
    "y": 5,
    "width": 14,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 28,
    "y": 5,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 6,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 38,
    "y": 6,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 42,
    "y": 6,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 7,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 42,
    "y": 7,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 8,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 42,
    "y": 8,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 9,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 42,
    "y": 9,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 10,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 42,
    "y": 10,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 11,
    "width": 6,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 10,
    "y": 11,
    "width": 1,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 17,
    "y": 11,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 26,
    "y": 11,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 36,
    "y": 11,
    "width": 9,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 3,
    "y": 12,
    "width": 8,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 17,
    "y": 12,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 26,
    "y": 12,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 36,
    "y": 12,
    "width": 7,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 3,
    "y": 13,
    "width": 8,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 17,
    "y": 13,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 26,
    "y": 13,
    "width": 4,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 36,
    "y": 13,
    "width": 7,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 43,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 17,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 42,
    "y": 17,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 18,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 42,
    "y": 18,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 19,
    "width": 2,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 42,
    "y": 19,
    "width": 3,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 20,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 28,
    "y": 20,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 21,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 28,
    "y": 21,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 22,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 28,
    "y": 22,
    "width": 17,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 23,
    "width": 21,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 25,
    "y": 23,
    "width": 20,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 1,
    "y": 24,
    "width": 21,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 25,
    "y": 24,
    "width": 20,
    "height": 1,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   }
  ]
 },
 "O23": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xggggggggggggggggpdpgggggggggggggggx",
   "xggggggggggggggggpppgggwwwwwwwgggggx",
   "xgfffggggggggggggpppgggwwwwwwwgggggx",
   "xgfffggggggggggggpppgggwwwwwwwgggggx",
   "xgfffggwwwwwwggggpppgggwwwwwwwgggggx",
   "xgfffggwwwwwwggggpppgggwwwwwwwgggggx",
   "xgfffggwwwwwwggggpppgggwwwwwwwgggggx",
   "xggggggwwwwwwggggpppgggwwwwwwwgggggx",
   "xggggggwwwwwwgggopppgggwwwwwwwgggggx",
   "xggggggwwwwwwgggopppgggwwwwwwwgggggx",
   "xggggggwwwwwwgggopppgggwwwwwwwgggggx",
   "xggggggggpdpgggppppppppwwwwwwwgggggx",
   "xpppppppppppppppppppppppppdppppppppx",
   "xqppppppppppppppppppppppppppppppppdx",
   "xppppppppppppppppppppppppppppppppppx",
   "xggggggggggoopgpppppppoggoooopgggggx",
   "xgggggggggggppgggpppgggggoooopgggggx",
   "xggggggggggggggggpppgggggooooppggggx",
   "xgffffffffgggggggpppggggffffffffgggx",
   "xgffffffffgggggggpppggggffffffffgggx",
   "xgffffffffgggggggpppggggffffffffgggx",
   "xggggggggggggggggpppgggggggggggggggx",
   "xggggggggggggggggpppgggggggggggggggx",
   "xggggggggggggggggpppgggggggggggggggx",
   "xggggggggggggggggpppgggggggggggggggx",
   "xggggggggggggggggggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O23>O24": {
    "x": 18,
    "y": 1
   },
   "O23>O25": {
    "x": 34,
    "y": 14
   },
   "O23>O22": {
    "x": 1,
    "y": 14
   },
   "O23>I701": {
    "x": 10,
    "y": 12
   },
   "O23>I703": {
    "x": 26,
    "y": 13
   }
  },
  "scenes": [
   {
    "x": 23,
    "y": 2,
    "refId": "hotel",
    "theme": "market",
    "portalId": "O23>I703"
   },
   {
    "x": 7,
    "y": 5,
    "refId": "smallApartment",
    "theme": "market",
    "portalId": "O23>I701"
   },
   {
    "x": 11,
    "y": 16,
    "refId": "bench",
    "theme": "market"
   },
   {
    "x": 16,
    "y": 9,
    "refId": "lamp",
    "theme": "market"
   },
   {
    "x": 25,
    "y": 16,
    "refId": "fruitStall",
    "theme": "market"
   },
   {
    "x": 22,
    "y": 16,
    "refId": "plant",
    "theme": "interior"
   }
  ],
  "sceneryZones": [
   {
    "x": 23,
    "y": 2,
    "width": 7,
    "height": 11,
    "glyph": "w",
    "kind": "building",
    "artTheme": "market",
    "motif": "hotel",
    "mask": [
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 7,
    "y": 5,
    "width": 6,
    "height": 7,
    "glyph": "w",
    "kind": "building",
    "artTheme": "market",
    "motif": "smallApartment",
    "mask": [
     "111111",
     "111111",
     "111111",
     "111111",
     "111111",
     "111111",
     "111111"
    ]
   },
   {
    "x": 2,
    "y": 3,
    "width": 3,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market",
    "mask": [
     "111",
     "111",
     "111",
     "111",
     "111"
    ]
   },
   {
    "x": 2,
    "y": 19,
    "width": 8,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market",
    "mask": [
     "11111111",
     "11111111",
     "11111111"
    ]
   },
   {
    "x": 24,
    "y": 19,
    "width": 8,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market",
    "mask": [
     "11111111",
     "11111111",
     "11111111"
    ]
   },
   {
    "x": 11,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "bench",
    "mask": [
     "11"
    ]
   },
   {
    "x": 16,
    "y": 9,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "lamp",
    "mask": [
     "1",
     "1",
     "1"
    ]
   },
   {
    "x": 25,
    "y": 16,
    "width": 4,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "fruitStall",
    "mask": [
     "1111",
     "1111",
     "1111"
    ]
   },
   {
    "x": 22,
    "y": 16,
    "width": 1,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "interior",
    "motif": "plant",
    "mask": [
     "1"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 23,
    "y": 2,
    "width": 7,
    "height": 11,
    "glyph": "w",
    "kind": "building",
    "artTheme": "market",
    "motif": "hotel"
   },
   {
    "x": 7,
    "y": 5,
    "width": 6,
    "height": 7,
    "glyph": "w",
    "kind": "building",
    "artTheme": "market",
    "motif": "smallApartment"
   },
   {
    "x": 2,
    "y": 3,
    "width": 3,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market"
   },
   {
    "x": 2,
    "y": 19,
    "width": 8,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market"
   },
   {
    "x": 24,
    "y": 19,
    "width": 8,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market"
   },
   {
    "x": 11,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "bench"
   },
   {
    "x": 16,
    "y": 9,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "lamp"
   },
   {
    "x": 25,
    "y": 16,
    "width": 4,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "fruitStall"
   },
   {
    "x": 22,
    "y": 16,
    "width": 1,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "interior",
    "motif": "plant"
   }
  ]
 },
 "O24": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xgggggggggggggpdpggggggggggggx",
   "xggppppppppppppppggggggggggggx",
   "xgfgfffffgggggpppggggggggggggx",
   "xgggggggggggggpppggggggggggggx",
   "xgggggggggggggpppggwwwwwwwgggx",
   "xgggggggggggggpppggwwwwwwwgggx",
   "xgggggggggggggpppggwwwwwwwgggx",
   "xgggggggggggggpppggwwwwwwwgggx",
   "xgggggggggggggpppggwwwwwwwgggx",
   "xgggggggggggggpppggpdpgggggggx",
   "xgggggggggggpppppppppppppppppx",
   "xgggggggggggppppppppppppppppdx",
   "xgggggggggogpppppppppppppppppx",
   "xgggggggggogppppppppoogggggggx",
   "xgggggggggogppppppppppgggggggx",
   "xgggggggggggggpppggggggggggggx",
   "xggfffffffgggppppggggfffffgggx",
   "xggfffffffggggpppggggfffffgggx",
   "xggfffffffggggpppggggfffffgggx",
   "xgggggggggggggpppggggggggggggx",
   "xgggggggggggggpppggggggggggggx",
   "xggggggggggggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O24>O23": {
    "x": 15,
    "y": 1
   },
   "O24>O25": {
    "x": 28,
    "y": 12
   },
   "O24>I705": {
    "x": 20,
    "y": 10
   }
  },
  "scenes": [
   {
    "x": 19,
    "y": 5,
    "refId": "doubleHouse",
    "theme": "market",
    "portalId": "O24>I705"
   },
   {
    "x": 10,
    "y": 13,
    "refId": "lamp",
    "theme": "market"
   },
   {
    "x": 20,
    "y": 14,
    "refId": "bench",
    "theme": "market"
   }
  ],
  "sceneryZones": [
   {
    "x": 19,
    "y": 5,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "market",
    "motif": "doubleHouse",
    "mask": [
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 2,
    "y": 3,
    "width": 7,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market",
    "mask": [
     "1011111"
    ]
   },
   {
    "x": 3,
    "y": 17,
    "width": 7,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market",
    "mask": [
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 21,
    "y": 17,
    "width": 5,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market",
    "mask": [
     "11111",
     "11111",
     "11111"
    ]
   },
   {
    "x": 10,
    "y": 13,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "lamp",
    "mask": [
     "1",
     "1",
     "1"
    ]
   },
   {
    "x": 20,
    "y": 14,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "bench",
    "mask": [
     "11"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 19,
    "y": 5,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "market",
    "motif": "doubleHouse"
   },
   {
    "x": 2,
    "y": 3,
    "width": 7,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market"
   },
   {
    "x": 3,
    "y": 17,
    "width": 7,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market"
   },
   {
    "x": 21,
    "y": 17,
    "width": 5,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market"
   },
   {
    "x": 10,
    "y": 13,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "lamp"
   },
   {
    "x": 20,
    "y": 14,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "bench"
   }
  ]
 },
 "O25": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xgggggggggggggggggpdpggggggggggggggggx",
   "xggpggggggggggggggpppggggggggggggggggx",
   "xggpggggggggggggggpppggggggggggggggggx",
   "xggpggggggggggggggpppggggggggggggggggx",
   "xggpggggwwwwwwggggpppgggwwwwwwgggggggx",
   "xggpggggwwwwwwggggpppgggwwwwwwgggggggx",
   "xggpggggwwwwwwggggpppgggwwwwwwgggggggx",
   "xggpggggwwwwwwggggpppgggwwwwwwgggggggx",
   "xggpggggwwwwwwggggpppgggwwwwwwgggggggx",
   "xgfpffggwwwwwwggggpppgggwwwwwwgggggggx",
   "xgfpffggwwwwwwggggpppgggggpdpggggggggx",
   "xgfpffggggpdpgggpppppppgggpppggggggggx",
   "xppppppppppppppppppppppppppppppppppppx",
   "xqppppppppppppppppppppppppppppppppppdx",
   "xppppppppppppppppppppppppppppppppppppx",
   "xgggggggogggggggpppppppooggggggggggggx",
   "xgggggggogggggggggpppgpppggggggggggggx",
   "xgggggggogggooooggpppggggggggggggggggx",
   "xgfffffffgggooooggpppgggffffffffgggggx",
   "xgfffffffgggooooggpppgggffffffffgggggx",
   "xgfffffffggggppppppppgggffffffffgggggx",
   "xgggggggggggggggggpppggggggggggggggggx",
   "xgggggggggggggggggpppggggggggggggggggx",
   "xgggggggggggggggggpppggggggggggggggggx",
   "xgggggggggggggggggpppggggggggggggggggx",
   "xgggggggggggggggggpqpggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O25>O24": {
    "x": 19,
    "y": 1
   },
   "O25>O23": {
    "x": 36,
    "y": 14
   },
   "O25>O10": {
    "x": 1,
    "y": 14
   },
   "O25>O26": {
    "x": 19,
    "y": 26
   },
   "O25>I704": {
    "x": 27,
    "y": 11
   },
   "O25>I706": {
    "x": 11,
    "y": 12
   }
  },
  "scenes": [
   {
    "x": 24,
    "y": 5,
    "refId": "store",
    "theme": "market",
    "portalId": "O25>I704"
   },
   {
    "x": 8,
    "y": 5,
    "refId": "smallApartment",
    "theme": "market",
    "portalId": "O25>I706"
   },
   {
    "x": 12,
    "y": 18,
    "refId": "fruitStall",
    "theme": "market"
   },
   {
    "x": 23,
    "y": 16,
    "refId": "bench",
    "theme": "market"
   },
   {
    "x": 8,
    "y": 16,
    "refId": "lamp",
    "theme": "market"
   }
  ],
  "sceneryZones": [
   {
    "x": 24,
    "y": 5,
    "width": 6,
    "height": 6,
    "glyph": "w",
    "kind": "building",
    "artTheme": "market",
    "motif": "store",
    "mask": [
     "111111",
     "111111",
     "111111",
     "111111",
     "111111",
     "111111"
    ]
   },
   {
    "x": 8,
    "y": 5,
    "width": 6,
    "height": 7,
    "glyph": "w",
    "kind": "building",
    "artTheme": "market",
    "motif": "smallApartment",
    "mask": [
     "111111",
     "111111",
     "111111",
     "111111",
     "111111",
     "111111",
     "111111"
    ]
   },
   {
    "x": 2,
    "y": 10,
    "width": 4,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market",
    "mask": [
     "1011",
     "1011",
     "1011"
    ]
   },
   {
    "x": 2,
    "y": 19,
    "width": 7,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market",
    "mask": [
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 24,
    "y": 19,
    "width": 8,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market",
    "mask": [
     "11111111",
     "11111111",
     "11111111"
    ]
   },
   {
    "x": 12,
    "y": 18,
    "width": 4,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "fruitStall",
    "mask": [
     "1111",
     "1111",
     "1111"
    ]
   },
   {
    "x": 23,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "bench",
    "mask": [
     "11"
    ]
   },
   {
    "x": 8,
    "y": 16,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "lamp",
    "mask": [
     "1",
     "1",
     "1"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 24,
    "y": 5,
    "width": 6,
    "height": 6,
    "glyph": "w",
    "kind": "building",
    "artTheme": "market",
    "motif": "store"
   },
   {
    "x": 8,
    "y": 5,
    "width": 6,
    "height": 7,
    "glyph": "w",
    "kind": "building",
    "artTheme": "market",
    "motif": "smallApartment"
   },
   {
    "x": 2,
    "y": 10,
    "width": 4,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market"
   },
   {
    "x": 2,
    "y": 19,
    "width": 7,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market"
   },
   {
    "x": 24,
    "y": 19,
    "width": 8,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "market"
   },
   {
    "x": 12,
    "y": 18,
    "width": 4,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "fruitStall"
   },
   {
    "x": 23,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "bench"
   },
   {
    "x": 8,
    "y": 16,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "market",
    "motif": "lamp"
   }
  ]
 },
 "O26": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xgggggggggggggggggggpdpggggggggggggggggggx",
   "xggppppppgggggggggggpppppppppppggggggggggx",
   "xgwgwwwgpgggggggggggpppgggggggggggwwwwwggx",
   "xgwwwwwgpgggggggggggpppgggggggggggwwwwwggx",
   "xgwwwwwgpgggggggggggpppggggwwwwwwwwwwwwggx",
   "xgwwwwwgpgwwwwwwwgggpppggggwwwwwwwwwwwwggx",
   "xgwwwwwgpgwwwwwwwgggpppggggwwwwwwwwwwwwggx",
   "xgwwwwwgpgwwwwwwwgggpppggggwwwwwwwwwwwwggx",
   "xgwwwwwgpgwwwwwwwgggpppggggwwwwwwwwwwwwggx",
   "xgwwwwwgpgwwwwwwwgggpppggggggpdpggwwwwwggx",
   "xgggggggpppdpggoggggpppgggggopppgggggggggx",
   "xgggggggggpppggoggggpppgggggopppgggggggggx",
   "xgggggggggpppggoggpppppppgggopppgggggggggx",
   "xppppppppppppppppppppppppppppppppppppppppx",
   "xqppppppppppppppppppppppppppppppppppppppqx",
   "xppppppppppppppppppppppppppppppppppppppppx",
   "xgggggggggggggggoopppppppggggggggggggggggx",
   "xggggggggggggggggppgpppggggggggggggggggggx",
   "xgggggggggggggggggggpppggggggggggggggggggx",
   "xgwwwwwwwwwwggggggggpppggggggwwwwwwwwwwggx",
   "xgwwwwwwwwwwggggggggpppggggggwwwwwwwwwwggx",
   "xgwwwwwwwwwwggggggggpppggggggwwwwwwwwwwggx",
   "xgggggggggggggggggggpppggggggggggggggggggx",
   "xgggggggggggggggggggpppggggggggggggggggggx",
   "xgggggggggggggggggggpppggggggggggggggggggx",
   "xgggggggggggggggggggpppggggggggggggggggggx",
   "xgggggggggggggggggggpppggggggggggggggggggx",
   "xggggggggggggggggggggggggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O26>O27": {
    "x": 21,
    "y": 1
   },
   "O26>O25": {
    "x": 40,
    "y": 15
   },
   "O26>O28": {
    "x": 1,
    "y": 15
   },
   "O26>I801": {
    "x": 11,
    "y": 11
   },
   "O26>I803": {
    "x": 30,
    "y": 10
   }
  },
  "scenes": [
   {
    "x": 10,
    "y": 6,
    "refId": "doubleHouse",
    "theme": "castle",
    "portalId": "O26>I801"
   },
   {
    "x": 27,
    "y": 5,
    "refId": "lodge",
    "theme": "castle",
    "portalId": "O26>I803"
   },
   {
    "x": 15,
    "y": 11,
    "refId": "lamp",
    "theme": "castle"
   },
   {
    "x": 16,
    "y": 17,
    "refId": "bench",
    "theme": "castle"
   },
   {
    "x": 28,
    "y": 11,
    "refId": "lamp",
    "theme": "castle"
   }
  ],
  "sceneryZones": [
   {
    "x": 10,
    "y": 6,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "castle",
    "motif": "doubleHouse",
    "mask": [
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 27,
    "y": 5,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "castle",
    "motif": "lodge",
    "mask": [
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 2,
    "y": 3,
    "width": 5,
    "height": 8,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "10111",
     "11111",
     "11111",
     "11111",
     "11111",
     "11111",
     "11111",
     "11111"
    ]
   },
   {
    "x": 34,
    "y": 3,
    "width": 5,
    "height": 8,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "11111",
     "11111",
     "11111",
     "11111",
     "11111",
     "11111",
     "11111",
     "11111"
    ]
   },
   {
    "x": 2,
    "y": 20,
    "width": 10,
    "height": 3,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111",
     "1111111111",
     "1111111111"
    ]
   },
   {
    "x": 29,
    "y": 20,
    "width": 10,
    "height": 3,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111111",
     "1111111111",
     "1111111111"
    ]
   },
   {
    "x": 15,
    "y": 11,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "castle",
    "motif": "lamp",
    "mask": [
     "1",
     "1",
     "1"
    ]
   },
   {
    "x": 16,
    "y": 17,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "castle",
    "motif": "bench",
    "mask": [
     "11"
    ]
   },
   {
    "x": 28,
    "y": 11,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "castle",
    "motif": "lamp",
    "mask": [
     "1",
     "1",
     "1"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 10,
    "y": 6,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "castle",
    "motif": "doubleHouse"
   },
   {
    "x": 27,
    "y": 5,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "castle",
    "motif": "lodge"
   },
   {
    "x": 2,
    "y": 3,
    "width": 5,
    "height": 8,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 34,
    "y": 3,
    "width": 5,
    "height": 8,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 2,
    "y": 20,
    "width": 10,
    "height": 3,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 29,
    "y": 20,
    "width": 10,
    "height": 3,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 15,
    "y": 11,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "castle",
    "motif": "lamp"
   },
   {
    "x": 16,
    "y": 17,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "castle",
    "motif": "bench"
   },
   {
    "x": 28,
    "y": 11,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "castle",
    "motif": "lamp"
   }
  ]
 },
 "O27": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xggggggggggggggggpdpgggggggggggggggx",
   "xggpgggggggggggggpppgggggggggggggggx",
   "xgwpwggggggggpppppppppppgggggggggggx",
   "xgwpwwwwwwgggggggpppgggggggggggggggx",
   "xgwpwwwwwwgggggggpppgggggggggggggggx",
   "xgwpwwwwwwgggggggpppggggwwwwwwwggggx",
   "xgwpwwwwwwgggggggpppggggwwwwwwwggggx",
   "xgwpwwwwwwgggggggpppggggwwwwwwwggggx",
   "xgwpwwwwwwgggggggpppggggwwwwwwwggggx",
   "xgwpwwwwwwgggggggpppggggwwwwwwwggggx",
   "xggpgpdpgggggggggpppggggpdpggggggggx",
   "xggpgppppggggggpppppppggpppggwwwwggx",
   "xppppppppppppppppppppppppppppppppppx",
   "xqppppppppppppppppppppppppppppppppqx",
   "xppppppppppppppppppppppppppppppppppx",
   "xggggggggggggoopppppppgggogggwwwwggx",
   "xgggggggggggggppgpppgggggogggwwwwggx",
   "xggggggggggggggggpppgggggogggwwwwggx",
   "xggwwwwwwwgggggggpppgggggggggggggggx",
   "xggwwwwwwwgggggggpppgggggggggggggggx",
   "xggwwwwwwwgggggggpppgggggggggggggggx",
   "xggggggggggggggggpppgggggggggggggggx",
   "xggggggggggggggggpppgggggggggggggggx",
   "xggggggggggggggggpppgggggggggggggggx",
   "xggggggggggggggggpppgggggggggggggggx",
   "xggggggggggggggggggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O27>O26": {
    "x": 18,
    "y": 1
   },
   "O27>O18": {
    "x": 34,
    "y": 14
   },
   "O27>O10": {
    "x": 1,
    "y": 14
   },
   "O27>I804": {
    "x": 6,
    "y": 11
   },
   "O27>I805": {
    "x": 25,
    "y": 11
   }
  },
  "scenes": [
   {
    "x": 4,
    "y": 4,
    "refId": "woodhouse",
    "theme": "castle",
    "portalId": "O27>I804"
   },
   {
    "x": 24,
    "y": 6,
    "refId": "doubleHouse",
    "theme": "castle",
    "portalId": "O27>I805"
   },
   {
    "x": 13,
    "y": 16,
    "refId": "bench",
    "theme": "castle"
   },
   {
    "x": 25,
    "y": 16,
    "refId": "lamp",
    "theme": "castle"
   }
  ],
  "sceneryZones": [
   {
    "x": 4,
    "y": 4,
    "width": 6,
    "height": 7,
    "glyph": "w",
    "kind": "building",
    "artTheme": "castle",
    "motif": "woodhouse",
    "mask": [
     "111111",
     "111111",
     "111111",
     "111111",
     "111111",
     "111111",
     "111111"
    ]
   },
   {
    "x": 24,
    "y": 6,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "castle",
    "motif": "doubleHouse",
    "mask": [
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 2,
    "y": 3,
    "width": 3,
    "height": 8,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "101",
     "101",
     "101",
     "101",
     "101",
     "101",
     "101",
     "101"
    ]
   },
   {
    "x": 29,
    "y": 12,
    "width": 4,
    "height": 7,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111",
     "0000",
     "0000",
     "0000",
     "1111",
     "1111",
     "1111"
    ]
   },
   {
    "x": 3,
    "y": 19,
    "width": 7,
    "height": 3,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle",
    "mask": [
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 13,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "castle",
    "motif": "bench",
    "mask": [
     "11"
    ]
   },
   {
    "x": 25,
    "y": 16,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "castle",
    "motif": "lamp",
    "mask": [
     "1",
     "1",
     "1"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 4,
    "y": 4,
    "width": 6,
    "height": 7,
    "glyph": "w",
    "kind": "building",
    "artTheme": "castle",
    "motif": "woodhouse"
   },
   {
    "x": 24,
    "y": 6,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "castle",
    "motif": "doubleHouse"
   },
   {
    "x": 2,
    "y": 3,
    "width": 3,
    "height": 8,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 29,
    "y": 12,
    "width": 4,
    "height": 7,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 3,
    "y": 19,
    "width": 7,
    "height": 3,
    "glyph": "w",
    "kind": "wall",
    "artTheme": "castle"
   },
   {
    "x": 13,
    "y": 16,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "castle",
    "motif": "bench"
   },
   {
    "x": 25,
    "y": 16,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "castle",
    "motif": "lamp"
   }
  ]
 },
 "O28": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xgggggggggggggggggggggdggggggggggggggggggggx",
   "xggppppppppppppppppppppggggggggggggggggggggx",
   "xgrgrrrrrrrrrrrgggggggpgggggrrrrrrrrrrrrrggx",
   "xgrrrrrrrrrrrrrgggggggpgggggrrrrrrrrrrrrrggx",
   "xgrrrrrrrrrrrrrgggggggpgggggrrrrrrrrrrrgrggx",
   "xgrrrrrrrrrrrrrgggggggpgggggrrrrrrrrrrgpgggx",
   "xgrrrrrrrrrrrrrgggggggpgggggrrrrrrrrrrrprggx",
   "xgrrrrrrrrrrrrrgggggggpgggggrrrrrrrrrrrprggx",
   "xgrrrrrrrrrrrrrgggggggpggggggggggggggggpgggx",
   "xgggggggggggggggggggggpggggggggggggggggpgggx",
   "xgggggggggggggggggggggpggggggggggggggggpgggx",
   "xgggggggggggggggggggggpgggggggggrrrrrrrprggx",
   "xgggggggggggggggggggggpgggggggggrrrrrrrprggx",
   "xgrrrrrrrrrggggffgggggpgggggggggrrrrrrrprggx",
   "xqppppppppppppppppppppppppppppppppppppppppqx",
   "xgrrrrrrprrgggggggggggpgggggggggrrrrrrrrrggx",
   "xgrrrrrrprrgggggggggggpgggggggggrrrrrrrrrggx",
   "xgrrrrrgpgrgggggggggggpggggggggggggggggggggx",
   "xgggggggggggggggggggggpggggggggggggggggggggx",
   "xgggggggggggggggggggggpgggffgggggggggggggggx",
   "xgggggggggggggggggggggpggggggggggggggggggggx",
   "xgggggggggggggggggggggpggggggggggggggggggggx",
   "xgrrrrrrrrrrrrggggggggpgggggrrrrrrrrrrrrgggx",
   "xgrrrrrrrrrrrrggggggggpgggggrrrrrrrrrrrrgggx",
   "xgrrrrrrrrrrrrggggggggpgggggrrrrrrrrrrrrgggx",
   "xgrrrrrrrrrrrrggggggggpgggggrrrrrrrrrrrrgggx",
   "xgggggggggggggggggggggpggggggggggggggggggggx",
   "xggggggggggggggggggggggggggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O28>O29": {
    "x": 22,
    "y": 1
   },
   "O28>O26": {
    "x": 42,
    "y": 15
   },
   "O28>O03": {
    "x": 1,
    "y": 15
   }
  },
  "scenes": [
   {
    "x": 15,
    "y": 14,
    "refId": "fence",
    "theme": "stone"
   },
   {
    "x": 26,
    "y": 20,
    "refId": "fence",
    "theme": "stone"
   }
  ],
  "sceneryZones": [
   {
    "x": 2,
    "y": 3,
    "width": 13,
    "height": 7,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "1011111111111",
     "1111111111111",
     "1111111111111",
     "1111111111111",
     "1111111111111",
     "1111111111111",
     "1111111111111"
    ]
   },
   {
    "x": 28,
    "y": 3,
    "width": 13,
    "height": 6,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "1111111111111",
     "1111111111111",
     "1111111111101",
     "1111111111000",
     "1111111111101",
     "1111111111101"
    ]
   },
   {
    "x": 2,
    "y": 14,
    "width": 9,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "111111111",
     "000000000",
     "111111011",
     "111111011",
     "111110001"
    ]
   },
   {
    "x": 32,
    "y": 12,
    "width": 9,
    "height": 6,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "111111101",
     "111111101",
     "111111101",
     "000000000",
     "111111111",
     "111111111"
    ]
   },
   {
    "x": 2,
    "y": 23,
    "width": 12,
    "height": 4,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "111111111111",
     "111111111111",
     "111111111111",
     "111111111111"
    ]
   },
   {
    "x": 28,
    "y": 23,
    "width": 12,
    "height": 4,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "111111111111",
     "111111111111",
     "111111111111",
     "111111111111"
    ]
   },
   {
    "x": 15,
    "y": 14,
    "width": 2,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone",
    "motif": "fence",
    "mask": [
     "11"
    ]
   },
   {
    "x": 26,
    "y": 20,
    "width": 2,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone",
    "motif": "fence",
    "mask": [
     "11"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 2,
    "y": 3,
    "width": 13,
    "height": 7,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 28,
    "y": 3,
    "width": 13,
    "height": 6,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 2,
    "y": 14,
    "width": 9,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 32,
    "y": 12,
    "width": 9,
    "height": 6,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 2,
    "y": 23,
    "width": 12,
    "height": 4,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 28,
    "y": 23,
    "width": 12,
    "height": 4,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 15,
    "y": 14,
    "width": 2,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone",
    "motif": "fence"
   },
   {
    "x": 26,
    "y": 20,
    "width": 2,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone",
    "motif": "fence"
   }
  ]
 },
 "O29": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xgggggggggggggggggpdpggggggggggggggggx",
   "xgggggggggggggggggpppggggggggggggggggx",
   "xggffffffgggggggggpppggggggggfffffgggx",
   "xggffffffgggggggggpppggggggggfffffgggx",
   "xggffffffgggggggggpppggggggggfffffgggx",
   "xggffffffgggggggggpppggggggggfffffgggx",
   "xggffffffggwwwwwwwpppggggggggfffffgggx",
   "xggggggggggwwwwwwwpppggggggggggggggggx",
   "xggggggggggwwwwwwwpppggggggggggggggggx",
   "xggggggggggwwwwwwwpppggggggggggggggggx",
   "xggggggggggwwwwwwwpppggggggggggggggggx",
   "xgggggggggggggqppppppggggggggggggggggx",
   "xgggggggggggggpppppppggggggggggggggggx",
   "xgggggggggggggggpppppppppppppppppppppx",
   "xgggggggggggggggppppppppppppppppppppdx",
   "xgggggggggggggggpppppppppppppppppppppx",
   "xggggggggggggoogpppppppogggggggggggggx",
   "xgggggggggggggpppppppppogggggggggggggx",
   "xgggggggggggggggggpppogogggggggggggggx",
   "xggfffffffffggggggpppggggggfffffffgggx",
   "xggfffffffffggggggpppggggggfffffffgggx",
   "xggfffffffffggggggpppggggggfffffffgggx",
   "xgggggggggggggggggpppggggggggggggggggx",
   "xgggggggggggggggggpppggggggggggggggggx",
   "xgggggggggggggggggpppggggggggggggggggx",
   "xgggggggggggggggggpppggggggggggggggggx",
   "xgggggggggggggggggpppggggggggggggggggx",
   "xggggggggggggggggggggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O29>O28": {
    "x": 19,
    "y": 1
   },
   "O29>O30": {
    "x": 36,
    "y": 15
   },
   "O29>I901": {
    "x": 14,
    "y": 12
   }
  },
  "scenes": [
   {
    "x": 11,
    "y": 7,
    "refId": "lodge",
    "theme": "stone",
    "portalId": "O29>I901"
   },
   {
    "x": 13,
    "y": 17,
    "refId": "bench",
    "theme": "stone"
   },
   {
    "x": 23,
    "y": 17,
    "refId": "lamp",
    "theme": "stone"
   },
   {
    "x": 21,
    "y": 19,
    "refId": "plant",
    "theme": "interior"
   }
  ],
  "sceneryZones": [
   {
    "x": 11,
    "y": 7,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "stone",
    "motif": "lodge",
    "mask": [
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 3,
    "y": 3,
    "width": 6,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone",
    "mask": [
     "111111",
     "111111",
     "111111",
     "111111",
     "111111"
    ]
   },
   {
    "x": 29,
    "y": 3,
    "width": 5,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone",
    "mask": [
     "11111",
     "11111",
     "11111",
     "11111",
     "11111"
    ]
   },
   {
    "x": 3,
    "y": 20,
    "width": 9,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone",
    "mask": [
     "111111111",
     "111111111",
     "111111111"
    ]
   },
   {
    "x": 27,
    "y": 20,
    "width": 7,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone",
    "mask": [
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 13,
    "y": 17,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "bench",
    "mask": [
     "11"
    ]
   },
   {
    "x": 23,
    "y": 17,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "lamp",
    "mask": [
     "1",
     "1",
     "1"
    ]
   },
   {
    "x": 21,
    "y": 19,
    "width": 1,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "interior",
    "motif": "plant",
    "mask": [
     "1"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 11,
    "y": 7,
    "width": 7,
    "height": 5,
    "glyph": "w",
    "kind": "building",
    "artTheme": "stone",
    "motif": "lodge"
   },
   {
    "x": 3,
    "y": 3,
    "width": 6,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone"
   },
   {
    "x": 29,
    "y": 3,
    "width": 5,
    "height": 5,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone"
   },
   {
    "x": 3,
    "y": 20,
    "width": 9,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone"
   },
   {
    "x": 27,
    "y": 20,
    "width": 7,
    "height": 3,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone"
   },
   {
    "x": 13,
    "y": 17,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "bench"
   },
   {
    "x": 23,
    "y": 17,
    "width": 1,
    "height": 3,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "lamp"
   },
   {
    "x": 21,
    "y": 19,
    "width": 1,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "interior",
    "motif": "plant"
   }
  ]
 },
 "O30": {
  "tiles": [
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   "xgggggggggggggggpdpggggggggggggggx",
   "xggppppppppppppppppggggggggggggggx",
   "xgrgrrrrrrrgggggpppggggwwwwwwwgggx",
   "xgrrrrrrrrrgggggpppggggwwwwwwwgggx",
   "xgrrrrrrrrrgggggpppggggwwwwwwwgggx",
   "xgrrrrrrrrrgggggpppggggwwwwwwwgggx",
   "xgrrrrrrrrrgggggpppggggwwwwwwwgggx",
   "xgrrrrrrrrrgggggpppggggwwwwwwwgggx",
   "xgggggggggggggggpppggggwwwwwwwgggx",
   "xgggggggggggggggpppggggwwwwwwwgggx",
   "xgggggggpppppppppppgpggwwwwwwwgggx",
   "xgggggggggggggggpppgpppwwwwwwwgggx",
   "xggggggggggggffgpppgppppppqggggggx",
   "xgggggggggggggpppppppppppppggggggx",
   "xgggggggggggggppppppppgggggggggggx",
   "xgggggggggggggppppppppgggggggggggx",
   "xgggggggggggggpppppppggggggggggggx",
   "xgrrrrrrrrggggpppppppggggggggggggx",
   "xgrrrrrrrrggggggpppoogggrrrrrrrggx",
   "xgrrrrrrrrggggggpppppgggrrrrrrrggx",
   "xgrrrrrrrrggggggpppgggggrrrrrrrggx",
   "xgrrrrrrrrggggggpppgggggrrrrrrrggx",
   "xgggggggggggggggpppggggggggggggggx",
   "xgggggggggggggggpppggggggggggggggx",
   "xgggggggggggggggpppggggggggggggggx",
   "xggggggggggggggggggggggggggggggggx",
   "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  ],
  "portals": {
   "O30>O29": {
    "x": 17,
    "y": 1
   },
   "O30>I906": {
    "x": 26,
    "y": 13
   }
  },
  "scenes": [
   {
    "x": 23,
    "y": 3,
    "refId": "church",
    "theme": "stone",
    "portalId": "O30>I906"
   },
   {
    "x": 13,
    "y": 13,
    "refId": "fence",
    "theme": "stone"
   },
   {
    "x": 19,
    "y": 19,
    "refId": "bench",
    "theme": "stone"
   }
  ],
  "sceneryZones": [
   {
    "x": 23,
    "y": 3,
    "width": 7,
    "height": 10,
    "glyph": "w",
    "kind": "building",
    "artTheme": "stone",
    "motif": "church",
    "mask": [
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 2,
    "y": 3,
    "width": 9,
    "height": 6,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "101111111",
     "111111111",
     "111111111",
     "111111111",
     "111111111",
     "111111111"
    ]
   },
   {
    "x": 2,
    "y": 18,
    "width": 8,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "11111111",
     "11111111",
     "11111111",
     "11111111",
     "11111111"
    ]
   },
   {
    "x": 24,
    "y": 19,
    "width": 7,
    "height": 4,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone",
    "mask": [
     "1111111",
     "1111111",
     "1111111",
     "1111111"
    ]
   },
   {
    "x": 13,
    "y": 13,
    "width": 2,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone",
    "motif": "fence",
    "mask": [
     "11"
    ]
   },
   {
    "x": 19,
    "y": 19,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "bench",
    "mask": [
     "11"
    ]
   }
  ],
  "scenicIslands": [
   {
    "x": 23,
    "y": 3,
    "width": 7,
    "height": 10,
    "glyph": "w",
    "kind": "building",
    "artTheme": "stone",
    "motif": "church"
   },
   {
    "x": 2,
    "y": 3,
    "width": 9,
    "height": 6,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 2,
    "y": 18,
    "width": 8,
    "height": 5,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 24,
    "y": 19,
    "width": 7,
    "height": 4,
    "glyph": "r",
    "kind": "rock",
    "artTheme": "stone"
   },
   {
    "x": 13,
    "y": 13,
    "width": 2,
    "height": 1,
    "glyph": "f",
    "kind": "hedge",
    "artTheme": "stone",
    "motif": "fence"
   },
   {
    "x": 19,
    "y": 19,
    "width": 2,
    "height": 1,
    "glyph": "o",
    "kind": "prop",
    "artTheme": "stone",
    "motif": "bench"
   }
  ]
 }
};
export default PIXEL_NOOK_OUTDOORS;
