/* Avatar pixel layers, 16×20. "." is transparent, "," erases what is below. Keys are resolved by avatarPalette(). */
export type Layer = { y: number; rows: readonly string[] };

export const BASE: Layer = {
  y: 1,
  rows: [
    "....kkkkkkkk....",
    "...kssssssssk...",
    "..kssssssssssk..",
    "..kssssssssssk..",
    "..kssssssssssk..",
    "..kssssssssssk..",
    "..kssssssssssk..",
    "...kssssssssk...",
    "....kkSSSSkk....",
  ],
};

export const LASHES: Layer = {
  y: 5,
  rows: [
    "....k......k....",
  ],
};

export const SKIRT: Layer = {
  y: 14,
  rows: [
    "...kppppppppk...",
    "..kppppppppppk..",
    "..kkkkkkkkkkkk..",
  ],
};

export const FACES: Record<"neutral" | "blink" | "happy" | "sad" | "think", Layer> = {
  neutral: {
    y: 5,
    rows: [
      ".....k....k.....",
      ".....k....k.....",
      "....r.k..k.r....",
      ".......kk.......",
    ],
  },
  blink: {
    y: 6,
    rows: [
      "....kk....kk....",
      "....r.k..k.r....",
      ".......kk.......",
    ],
  },
  happy: {
    y: 5,
    rows: [
      ".....k....k.....",
      "....k.k..k.k....",
      "....r.kmmk.r....",
      ".......kk.......",
    ],
  },
  sad: {
    y: 4,
    rows: [
      "..............b.",
      "....k......k.bb.",
      ".....k....k.....",
      "....r..kk..r....",
      "......k..k......",
    ],
  },
  think: {
    y: 4,
    rows: [
      "......k....k....",
      "......k....k....",
      "......k....k....",
      "................",
      ".......kk.......",
    ],
  },
};

export const HAIR: Record<"pendek" | "jabrik" | "panjang" | "bob" | "kuncir", Layer> = {
  pendek: {
    y: 2,
    rows: [
      "....hhhhhhhh....",
      "...hhhhhhhhhh...",
      "...hhhh.....h...",
      "...h........h...",
    ],
  },
  jabrik: {
    y: 0,
    rows: [
      ".....k...k......",
      "....khk.khk.k...",
      "....hhhhhhhhhk..",
      "...hhhhhhhhhh...",
      "...hhh.h.hhhh...",
      "...h........h...",
    ],
  },
  panjang: {
    y: 2,
    rows: [
      "....hhhhhhhh....",
      "..khhhhhhhhhhk..",
      ".khhhh....hhhhk.",
      ".khh........hhk.",
      ".khh........hhk.",
      ".khh........hhk.",
      ".khh........hhk.",
      ".khh........hhk.",
      ".khh........hhk.",
      ".kkk........kkk.",
    ],
  },
  bob: {
    y: 2,
    rows: [
      "....hhhhhhhh....",
      "..khhhhhhhhhhk..",
      ".khhhh....hhhhk.",
      ".khh........hhk.",
      ".khh........hhk.",
      ".khh........hhk.",
      ".kkk........kkk.",
    ],
  },
  kuncir: {
    y: 2,
    rows: [
      "....hhhhhhhh.kk.",
      "...hhhhhhhhhhahk",
      "...hhh....hhh.hk",
      "...h........h.hk",
      "..............hk",
      "..............k.",
    ],
  },
};

export const HATS: Record<"none" | "cap" | "beanie" | "wizard" | "crown" | "headband", Layer | null> = {
  none: null,
  cap: {
    y: 1,
    rows: [
      "....kkkkkkkk....",
      "....aaawwaaa....",
      "...aaaaaaaaaa...",
      ".kAAAAAAAAAAAAk.",
    ],
  },
  beanie: {
    y: 0,
    rows: [
      "......kaak......",
      "....kkkaakkk....",
      "....aAaaAaaA....",
      "...AaaAaaAaaA...",
      "...AAAAAAAAAA...",
    ],
  },
  wizard: {
    y: 0,
    rows: [
      "........kk,.....",
      "....,,kaak,,....",
      "...,,kayaak,,...",
      "....kaaaaaak....",
      ".kAAAAAAAAAAAAk.",
    ],
  },
  crown: {
    y: 0,
    rows: [
      "....k..kk..k....",
      "...kykkyykkyk...",
      "...kyyyrryyyk...",
      "...kYYYYYYYYk...",
    ],
  },
  headband: {
    y: 3,
    rows: [
      "..............k.",
      "..kaaaaaaaaaakak",
      "..............ak",
    ],
  },
};

export const SHIRTS: Record<"kaos" | "hoodie" | "jaket" | "kemeja", Layer> = {
  kaos: {
    y: 10,
    rows: [
      "...kttttttttk...",
      "....TttwwttT....",
      "....TttttttT....",
      "....TttttttT....",
    ],
  },
  hoodie: {
    y: 10,
    rows: [
      "...ktTttttTtk...",
      "....TtwttwtT....",
      "....TtwttwtT....",
      "....TTTTTTTT....",
    ],
  },
  jaket: {
    y: 10,
    rows: [
      "...ktTwwwwTtk...",
      "....TTwkwwTT....",
      "....TTwkwwTT....",
      "....TTwkwwTT....",
    ],
  },
  kemeja: {
    y: 10,
    rows: [
      "...ktwwttwwtk...",
      "....TtwktwtT....",
      "....TtttkttT....",
      "....TttttttT....",
    ],
  },
};

export const ARMS: Record<"down" | "up" | "wave" | "out" | "carry", Layer> = {
  down: {
    y: 11,
    rows: [
      "..kt........tk..",
      ".kst........tsk.",
      "..kt........tk..",
    ],
  },
  up: {
    y: 8,
    rows: [
      ".ksk........ksk.",
      ".ks..........sk.",
      ".ktk........ktk.",
      ".kkt........tkk.",
      "..kt........tk..",
      "..kt........tk..",
    ],
  },
  wave: {
    y: 8,
    rows: [
      "............ksk.",
      ".............sk.",
      "............ktk.",
      "..kt........tkk.",
      ".kst........tk..",
      "..kt........tk..",
    ],
  },
  out: {
    y: 10,
    rows: [
      ".............kk.",
      "..kt........ttsk",
      ".kst........tkk.",
      "..kt........tk..",
    ],
  },
  carry: {
    y: 10,
    rows: [
      "....kkkkkkkk....",
      "..ktkggllggktk..",
      "..kskggggggksk..",
      "...kkkkkkkkkk...",
    ],
  },
};

export const LEGS: Record<"stand" | "walkA" | "walkB", Layer> = {
  stand: {
    y: 14,
    rows: [
      "...kppppppppk...",
      "...kpppkkpppk...",
      "...kqqqkkqqqk...",
      "...kQQQkkQQQk...",
      "..koozokkozook..",
      "..kkkkkkkkkkkk..",
    ],
  },
  walkA: {
    y: 14,
    rows: [
      "...kppppppppk...",
      "...kpppkkpppk...",
      "...kqqqkkqqqk...",
      "..koozokkQQQk...",
      "..kkkkkkkozook..",
      "........kkkkkk..",
    ],
  },
  walkB: {
    y: 14,
    rows: [
      "...kppppppppk...",
      "...kpppkkpppk...",
      "...kqqqkkqqqk...",
      "...kQQQkkozook..",
      "..koozokkkkkkk..",
      "..kkkkkk........",
    ],
  },
};

