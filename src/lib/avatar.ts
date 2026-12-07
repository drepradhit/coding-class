import { z } from "zod";
import { ARMS, BASE, FACES, HAIR, HATS, LASHES, LEGS, SHIRTS, SKIRT, type Layer } from "./avatar-parts";
import type { Palette, PixelMap } from "./pixel";

export const AVATAR_W = 16;
export const AVATAR_H = 20;

/** Clothing and hair colors: [main, shade]. */
export const COLORS = {
  hijau: ["var(--teal-500)", "var(--teal-700)"],
  merah: ["var(--coral-500)", "var(--coral-700)"],
  kuning: ["var(--sun-400)", "#d99a12"],
  biru: ["var(--sky-500)", "var(--sky-700)"],
  ungu: ["#8b6cf0", "#5b3fc4"],
  pink: ["#f08bb4", "#c4507f"],
  cokelat: ["#8a5a32", "#5e3b1e"],
  hitam: ["#3b3d5c", "#1f2040"],
  putih: ["#f4f1e6", "#c9c2a8"],
  oranye: ["#f59036", "#c2651a"],
  toska: ["#2bb3a3", "#1b7d71"],
  abu: ["#9aa1b0", "#6b7280"],
} as const satisfies Record<string, readonly [string, string]>;
export type ColorId = keyof typeof COLORS;

export const SKINS = {
  terang: ["#f6d3b3", "#e0b38f"],
  kuning: ["#e8b48a", "#cf9467"],
  sawo: ["#c68a5e", "#a56e48"],
  cokelat: ["#9a6440", "#7a4c2e"],
  gelap: ["#6b4128", "#4f2d1a"],
} as const satisfies Record<string, readonly [string, string]>;

export const HAIR_COLORS = {
  hitam: "#2a1f24",
  cokelat: "#6b3f22",
  pirang: "#d9a441",
  merah: "#c2452f",
  pink: "#e86aa6",
  biru: "#3d8bfd",
  putih: "#e8e4dc",
} as const;

/** Labels for every part, in the order the editor shows them. */
export const OPTIONS = {
  gender: { cowo: "Cowok", cewe: "Cewek" },
  skin: { terang: "Terang", kuning: "Kuning langsat", sawo: "Sawo matang", cokelat: "Cokelat", gelap: "Gelap" },
  hair: { pendek: "Pendek", jabrik: "Jabrik", panjang: "Panjang", bob: "Bob", kuncir: "Kuncir" },
  hairColor: { hitam: "Hitam", cokelat: "Cokelat", pirang: "Pirang", merah: "Merah", pink: "Pink", biru: "Biru", putih: "Putih" },
  hat: { none: "Tanpa topi", cap: "Topi", beanie: "Kupluk", wizard: "Penyihir", crown: "Mahkota", headband: "Ikat kepala" },
  shirt: { kaos: "Kaos", hoodie: "Hoodie", jaket: "Jaket", kemeja: "Kemeja" },
  pants: { panjang: "Celana panjang", pendek: "Celana pendek", rok: "Rok" },
  shoes: { sneakers: "Sneakers", boots: "Bot" },
} as const;

const keys = <T extends object>(o: T) => Object.keys(o) as [keyof T & string, ...(keyof T & string)[]];
const color = z.enum(keys(COLORS));

export const avatarSchema = z.object({
  gender: z.enum(keys(OPTIONS.gender)),
  skin: z.enum(keys(SKINS)),
  hair: z.enum(keys(OPTIONS.hair)),
  hairColor: z.enum(keys(HAIR_COLORS)),
  hat: z.enum(keys(OPTIONS.hat)),
  hatColor: color,
  shirt: z.enum(keys(OPTIONS.shirt)),
  shirtColor: color,
  pants: z.enum(keys(OPTIONS.pants)),
  pantsColor: color,
  shoes: z.enum(keys(OPTIONS.shoes)),
  shoesColor: color,
});
export type Avatar = z.infer<typeof avatarSchema>;

/** Bit, the default buddy: green cap and tee, blue jeans, red sneakers. */
export const DEFAULT_AVATAR: Avatar = {
  gender: "cowo",
  skin: "sawo",
  hair: "pendek",
  hairColor: "hitam",
  hat: "cap",
  hatColor: "hijau",
  shirt: "kaos",
  shirtColor: "hijau",
  pants: "panjang",
  pantsColor: "biru",
  shoes: "sneakers",
  shoesColor: "merah",
};

/** Ready-made characters for anyone who would rather pick than tinker. Each is a full, valid avatar. */
export const TEMPLATES = {
  jagoan: { gender: "cowo", skin: "sawo", hair: "pendek", hairColor: "hitam", hat: "cap", hatColor: "hijau", shirt: "kaos", shirtColor: "hijau", pants: "panjang", pantsColor: "biru", shoes: "sneakers", shoesColor: "merah" },
  penyihir: { gender: "cowo", skin: "terang", hair: "panjang", hairColor: "putih", hat: "wizard", hatColor: "ungu", shirt: "jaket", shirtColor: "ungu", pants: "panjang", pantsColor: "hitam", shoes: "boots", shoesColor: "cokelat" },
  ratu: { gender: "cewe", skin: "terang", hair: "panjang", hairColor: "pirang", hat: "crown", hatColor: "kuning", shirt: "kemeja", shirtColor: "pink", pants: "rok", pantsColor: "pink", shoes: "sneakers", shoesColor: "putih" },
  ninja: { gender: "cowo", skin: "kuning", hair: "pendek", hairColor: "hitam", hat: "beanie", hatColor: "hitam", shirt: "hoodie", shirtColor: "hitam", pants: "panjang", pantsColor: "hitam", shoes: "sneakers", shoesColor: "merah" },
  pantai: { gender: "cowo", skin: "sawo", hair: "jabrik", hairColor: "cokelat", hat: "none", hatColor: "kuning", shirt: "kaos", shirtColor: "kuning", pants: "pendek", pantsColor: "biru", shoes: "sneakers", shoesColor: "putih" },
  hacker: { gender: "cewe", skin: "cokelat", hair: "kuncir", hairColor: "biru", hat: "beanie", hatColor: "toska", shirt: "hoodie", shirtColor: "toska", pants: "panjang", pantsColor: "hitam", shoes: "boots", shoesColor: "hitam" },
  peri: { gender: "cewe", skin: "terang", hair: "panjang", hairColor: "merah", hat: "headband", hatColor: "hijau", shirt: "kemeja", shirtColor: "hijau", pants: "rok", pantsColor: "hijau", shoes: "sneakers", shoesColor: "putih" },
  robo: { gender: "cowo", skin: "terang", hair: "jabrik", hairColor: "biru", hat: "cap", hatColor: "biru", shirt: "jaket", shirtColor: "biru", pants: "panjang", pantsColor: "abu", shoes: "boots", shoesColor: "biru" },
  ceria: { gender: "cewe", skin: "kuning", hair: "bob", hairColor: "pink", hat: "cap", hatColor: "oranye", shirt: "kaos", shirtColor: "merah", pants: "pendek", pantsColor: "kuning", shoes: "sneakers", shoesColor: "putih" },
  petualang: { gender: "cowo", skin: "gelap", hair: "pendek", hairColor: "hitam", hat: "cap", hatColor: "cokelat", shirt: "jaket", shirtColor: "oranye", pants: "panjang", pantsColor: "cokelat", shoes: "boots", shoesColor: "cokelat" },
} as const satisfies Record<string, Avatar>;
export type TemplateId = keyof typeof TEMPLATES;

type Face = keyof typeof FACES;
type Arms = keyof typeof ARMS;
type Legs = keyof typeof LEGS;

/** Every frame the buddy can show. Animations are sequences of these. */
export const POSES = {
  idle: ["neutral", "down", "stand"],
  blink: ["blink", "down", "stand"],
  happy: ["happy", "up", "stand"],
  sad: ["sad", "down", "stand"],
  think: ["think", "down", "stand"],
  wave1: ["happy", "wave", "stand"],
  wave2: ["happy", "out", "stand"],
  point: ["happy", "out", "stand"],
  walk1: ["neutral", "down", "walkA"],
  walk2: ["neutral", "down", "walkB"],
  carry1: ["neutral", "carry", "walkA"],
  carry2: ["neutral", "carry", "walkB"],
} as const satisfies Record<string, readonly [Face, Arms, Legs]>;
export type Pose = keyof typeof POSES;

function stack(layers: (Layer | null)[]): PixelMap {
  const g = Array.from({ length: AVATAR_H }, () => Array<string>(AVATAR_W).fill("."));
  for (const l of layers) {
    l?.rows.forEach((row, dy) => {
      [...row].forEach((c, x) => {
        if (c === ",") g[l.y + dy]![x] = ".";
        else if (c !== ".") g[l.y + dy]![x] = c;
      });
    });
  }
  return g.map((r) => r.join(""));
}

export function avatarRows(a: Avatar, pose: Pose): PixelMap {
  const [face, arms, legs] = POSES[pose];
  return stack([
    BASE,
    LEGS[legs],
    a.pants === "rok" ? SKIRT : null,
    SHIRTS[a.shirt],
    HAIR[a.hair],
    FACES[face],
    a.gender === "cewe" ? LASHES : null,
    HATS[a.hat],
    ARMS[arms],
  ]);
}

export function avatarPalette(a: Avatar): Palette {
  const [s, S] = SKINS[a.skin];
  const [t, T] = COLORS[a.shirtColor];
  const [p] = COLORS[a.pantsColor];
  const [o] = COLORS[a.shoesColor];
  const [hat, hatShade] = COLORS[a.hatColor];
  const leg = a.pants === "panjang" ? p : s;
  return {
    k: "var(--ink)",
    s,
    S,
    r: "var(--coral-400)",
    m: "var(--coral-700)",
    w: "#ffffff",
    b: "var(--sky-500)",
    h: HAIR_COLORS[a.hairColor],
    a: hat,
    A: hatShade,
    y: "var(--sun-400)",
    Y: "#d99a12",
    t,
    T,
    p,
    q: leg,
    Q: a.shoes === "boots" ? o : leg,
    o,
    z: "#ffffff",
    g: "var(--border-strong)",
    l: "var(--sky-500)",
  };
}

/** Random look for the "Acak" button; `rand` is injectable for tests. */
export function randomAvatar(rand = Math.random): Avatar {
  const pick = <T extends object>(o: T) => {
    const k = Object.keys(o);
    return k[Math.floor(rand() * k.length)] as keyof T & string;
  };
  return avatarSchema.parse({
    gender: pick(OPTIONS.gender),
    skin: pick(SKINS),
    hair: pick(OPTIONS.hair),
    hairColor: pick(HAIR_COLORS),
    hat: pick(OPTIONS.hat),
    hatColor: pick(COLORS),
    shirt: pick(OPTIONS.shirt),
    shirtColor: pick(COLORS),
    pants: pick(OPTIONS.pants),
    pantsColor: pick(COLORS),
    shoes: pick(OPTIONS.shoes),
    shoesColor: pick(COLORS),
  });
}
