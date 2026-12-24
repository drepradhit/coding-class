import type { CSSProperties, ReactNode } from "react";
import type { BuddyAction } from "@/components/illustrations/Buddy";
import { pixelRects, type Palette } from "@/lib/pixel";
import type { TrackSlug } from "@/lib/tracks";
import css from "./CourseScene.module.css";

type Move = {
  k: Exclude<keyof typeof css, "still">;
  /** seconds for one round, and a head start so that parts do not move in step */
  d: number;
  w?: number;
  from?: [number, number];
  to?: [number, number];
  r?: number;
  s?: [number, number];
  e?: string;
  /** the point it turns or grows around, in scene pixels */
  at?: [number, number];
};

export function moveStyle({ d, w, from, to, r, s, e, at }: Omit<Move, "k">): CSSProperties {
  return {
    "--d": `${d}s`,
    "--w": w && `${-w}s`,
    "--fx": from && `${from[0]}px`,
    "--fy": from && `${from[1]}px`,
    "--tx": to && `${to[0]}px`,
    "--ty": to && `${to[1]}px`,
    "--r": r && `${r}deg`,
    "--sx": s?.[0],
    "--sy": s?.[1],
    "--e": e,
    transformOrigin: at && `${at[0]}px ${at[1]}px`,
  } as CSSProperties;
}

function A({ k, children, ...move }: Move & { children: ReactNode }) {
  return (
    <g className={css[k]} style={moveStyle(move)}>
      {children}
    </g>
  );
}

type Box = [x: number, y: number, w: number, h: number];
function B({ f, d, o }: { f: string; d: Box[]; o?: number }) {
  return <path fill={f} opacity={o} d={d.map(([x, y, w, h]) => `M${x} ${y}h${w}v${h}h${-w}z`).join("")} />;
}

function Px({ rows, pal, x, y, s = 1 }: { rows: string; pal: Palette; x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {pixelRects(rows.split("/"), pal).map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={1} fill={r.fill} />
      ))}
    </g>
  );
}

const FLOOR = 90;
/** A skyline: one height per column, standing on the bottom edge. */
const cols = (heights: number[], w: number, x = 0): Box[] => heights.map((h, i) => [x + i * w, FLOOR - h, w, h]);
/** A stepped mountain with its top at (x, y). */
const peak = (x: number, y: number, step = 6, wide = 8): Box[] =>
  Array.from({ length: Math.ceil((FLOOR - y) / step) }, (_, i) => [x - (i + 1) * wide, y + i * step, (i + 1) * 2 * wide, step]);
/** A stepped disc. */
const disc = (cx: number, cy: number, r: number): Box[] => [
  [cx - r, cy - r / 2, r * 2, r],
  [cx - r * 0.85, cy - r * 0.7, r * 1.7, r * 1.4],
  [cx - r * 0.5, cy - r, r, r * 2],
];
const every = <T,>(n: number, f: (i: number) => T) => Array.from({ length: n }, (_, i) => f(i));

const K = "#1f2040";
const CLOUD = ".....wwww....../...wwwwwwww..../.wwwwwwwwwwwww./wwwwwwwwwwwwwww/.bbbbbbbbbbbbb.";
const BIRD = "k...k/.k.k./..k..";
const FLOWER = ".r./ryr/.r./.g./.g.";
const GOPHER = ".cc..cc./cccccccc/cwwccwwc/cwkcckwc/cccnnccc/ccswwscc/cccwwccc/cccccccc/cccccccc/cccccccc";
const CRAB = "r.........r/rr.......rr/r..k...k..r/rr.r...r.rr/.rrrrrrrrr./..rrkrkrr../..rrrrrrr../.r.r...r.r.";
const ELEPHANT = "....ppppppp..../..ppppppppppp../.ppppppppppvppp/.ppppppppppvpkp/pppppppppppvppp/p.pppppppppppwp/..pppppppppp.pp/..ppp...ppp...p/..ppp...ppp..pp/..kkk...kkk....";
const NOTE = "..kkkk/..k..k/..k..k/.kk.kk/kkkkkk/.kk.kk";
const PALM = ".ggg.ggg./ggggggggg/gg.ggg.gg/g..bb...g/...bb..../...b...../...bb..../....b..../....bb.../....bb...";
const PALM_COLORS = { g: "#2f8f4e", b: "#7a4a2a" };
const CURSOR = "k...../kk..../kwk.../kwwk../kwwwk./kwwwwk/kwwkkk/kwkwk./kk.kwk/....kk";

function Gear({ x, y, r, f, d, back }: { x: number; y: number; r: number; f: string; d: number; back?: boolean }) {
  return (
    <A k="turn" d={d} r={back ? -360 : 360} at={[x, y]}>
      {[0, 45, 90, 135].map((a) => (
        <rect key={a} x={x - r * 0.2} y={y - r} width={r * 0.4} height={r * 2} fill={f} transform={`rotate(${a} ${x} ${y})`} />
      ))}
      <circle cx={x} cy={y} r={r * 0.76} fill={f} />
      <circle cx={x} cy={y} r={r * 0.3} fill="#dfe7f7" />
    </A>
  );
}

export type Scene = {
  sky: string;
  grass: string;
  soil: string;
  pose: BuddyAction;
  /** how the character moves on this stage */
  body?: Move;
  /** how the logo arrives on the podium */
  logo: Omit<Move, "k">;
  art: ReactNode;
};

const SPRING = "cubic-bezier(0.2, 1.5, 0.4, 1)";
const SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";

/** The stage is 320 x 90 scene pixels. Phones see x 67 to 320; on a laptop the text box covers x 0 to 160. */
export const SCENES: Record<TrackSlug, Scene> = {
  // Sunrise over the first village
  "mulai-ngoding": {
    sky: "#cfe8ff", grass: "#5fbf4f", soil: "#b07a45", pose: "wave",
    logo: { d: 0.4, from: [0, -60], e: SOFT },
    art: (
      <>
        <A k="sway" d={16} from={[0, 26]} to={[0, 0]}><B f="#ffe79a" d={disc(178, 26, 21)} /><B f="#ffc93c" d={disc(178, 26, 15)} /></A>
        <B f="#b9e3ae" d={cols([24, 30, 38, 44, 48, 44, 38, 30, 26, 30, 40, 48, 54, 58, 54, 46, 38, 30, 26, 32], 16)} />
        <B f="#8fd183" d={cols([34, 30, 24, 20, 18, 22, 28, 32, 28, 22, 18, 20, 26, 32, 36, 40, 38, 32, 28, 30], 16)} />
        <B f="#fffbf0" d={[[293, 54, 20, 25]]} /><B f="#e85a4a" d={[[289, 50, 28, 5], [293, 46, 20, 4], [298, 42, 10, 4]]} /><B f="#7a4a2a" d={[[300, 66, 7, 12]]} />
        <A k="go" d={15} from={[-190, 6]} to={[190, -8]}>{[[190, 12], [200, 17], [210, 11]].map(([x, y]) => <A key={x} k="grow" d={0.5} s={[1, 0.3]} at={[x!, y! + 2]}><Px rows={BIRD} pal={{ k: K }} x={x!} y={y!} /></A>)}</A>
        {[74, 88, 104, 166, 178].map((x, i) => <A key={x} k="tilt" d={2.4} w={i * 0.5} r={9} at={[x + 3, 79]}><Px rows={FLOWER} pal={{ r: i % 2 ? "#ffffff" : "#ff87c7", y: "#ffc93c", g: "#23702a" }} x={x} y={69} s={2} /></A>)}
      </>
    ),
  },
  // A railway where the branches join the main line again
  git: {
    sky: "#ffe0d0", grass: "#d8c3a5", soil: "#7d6a5b", pose: "walk",
    logo: { d: 0.55, from: [180, 0], e: SOFT },
    art: (
      <>
        <B f="#f6bfa8" d={every(9, (i) => [i * 38, 46, 38, 44])} />
        <B f="#ffe0d0" d={every(9, (i): Box[] => [[i * 38 + 8, 60, 22, 30], [i * 38 + 12, 55, 14, 5]]).flat()} />
        <B f="#d8543f" d={[[0, 24, 320, 3]]} />
        <B f="#3d8bfd" d={[[96, 24, 3, 3], [99, 18, 3, 9], [102, 9, 3, 12], [102, 9, 88, 3], [187, 9, 3, 12], [190, 18, 3, 9]]} />
        <B f="#43a63a" d={[[212, 18, 3, 9], [215, 12, 3, 9], [215, 12, 78, 3], [290, 12, 3, 9], [293, 18, 3, 9]]} />
        {([[80, 25], [118, 10], [146, 10], [172, 10], [203, 25], [234, 13], [262, 13], [306, 25]] as const).map(([x, y], i) => (
          <A key={x} k="grow" d={3.2} w={3.2 - i * 0.4} s={[1.5, 1.5]} at={[x, y]}><B f={K} d={[[x - 4, y - 4, 8, 8]]} /><B f="#ffc93c" d={[[x - 2, y - 2, 4, 4]]} /></A>
        ))}
        <A k="go" d={9} from={[-300, 0]} to={[260, 0]}>
          {[60, 98, 136].map((x) => <g key={x}><B f={K} d={[[x, 58, 36, 18], [x + 36, 70, 3, 3]]} /><B f="#e85a4a" d={[[x + 2, 60, 32, 12]]} /><B f="#fff4cf" d={[[x + 5, 62, 6, 5], [x + 15, 62, 6, 5], [x + 25, 62, 6, 5]]} /></g>)}
          <B f={K} d={[[174, 54, 30, 22], [192, 48, 7, 6]]} /><B f="#ffc93c" d={[[176, 56, 26, 14]]} /><B f="#cfe8ff" d={[[178, 58, 9, 7]]} />
        </A>
      </>
    ),
  },
  // Columns that sort themselves
  dsa: {
    sky: "#e3f0ff", grass: "#9db9e8", soil: "#5b76b0", pose: "think",
    logo: { d: 0.5, s: [1, 0], e: SPRING },
    art: (
      <>
        <B f="#cfe1fb" d={every(6, (i) => [0, 12 + i * 12, 320, 1])} />
        {([[70, 24, 0], [82, 56, -1], [94, 34, 1], [106, 70, 0], [118, 46, 3], [130, 62, 0], [142, 40, 0], [154, 76, -3], [166, 50, 1], [178, 66, -1], [190, 80, 0], [202, 58, 2], [214, 72, 0], [226, 84, -2], [238, 66, 0], [250, 78, 1], [262, 70, -1], [274, 82, 0], [286, 38, 2], [298, 64, 0], [310, 26, -2]] as const).map(([x, h, by], i) => {
          const bar = <B key={x} f={by ? ["#ffc93c", "#f47c6b", "#5fbf4f"][Math.abs(by) - 1]! : "#8fb8f5"} d={[[x, FLOOR - h, 10, h]]} />;
          return by ? <A key={x} k="swap" d={5} w={Math.abs(by) * 1.4 + (i > 12 ? 0.6 : 0)} to={[by * 12, 0]}>{bar}</A> : bar;
        })}
      </>
    ),
  },
  // A building site: the crane brings the next tag
  html: {
    sky: "#ffd9b8", grass: "#e9a15c", soil: "#9a5f38", pose: "carry",
    logo: { d: 0.7, from: [0, -190], e: "cubic-bezier(0.5, 0, 0.6, 1.25)" },
    art: (
      <>
        <B f="#f3b98a" d={cols([40, 40, 0, 56, 56, 56, 0, 48, 48, 0, 62, 62, 62, 0, 44, 44], 20)} />
        <B f="#ffd9b8" d={every(8, (i): Box[] => [[i * 40 + 8, 52, 6, 7], [i * 40 + 22, 52, 6, 7], [i * 40 + 8, 66, 6, 7], [i * 40 + 22, 66, 6, 7]]).flat()} />
        <B f="#c25a2e" d={[[302, 6, 3, 84], [312, 6, 3, 84], ...every(10, (i): Box => [302, 8 + i * 8, 13, 2]), [140, 6, 180, 2], [140, 12, 162, 2], ...every(16, (i): Box => [142 + i * 10, 6, 2, 8])]} />
        <A k="sway" d={8} from={[-34, 0]} to={[52, 0]}>
          <B f={K} d={[[206, 13, 12, 4], [211, 17, 2, 7]]} />
          <A k="tilt" d={2} r={3} at={[212, 17]}><B f={K} d={[[197, 23, 30, 14]]} /><B f="#ff943e" d={[[199, 25, 26, 10]]} /><Px rows="..w...w.w../.w...w...w./w....w....w/.w..w....w./..w.w...w.." pal={{ w: "#ffffff" }} x={206} y={27} /></A>
        </A>
        {([[70, 64, "#3d8bfd"], [96, 64, "#5fbf4f"], [83, 50, "#e85a4a"]] as const).map(([x, y, f]) => <g key={x}><B f={K} d={[[x, y, 26, 14]]} /><B f={f} d={[[x + 2, y + 2, 22, 10]]} /><B f="#ffffff" d={[[x + 6, y + 6, 14, 2]]} /></g>)}
      </>
    ),
  },
  // Wet paint runs down the wall
  css: {
    sky: "#fbfaf5", grass: "#ff87c7", soil: "#7b6fd0", pose: "happy",
    logo: { d: 0.6, r: -200, s: [0.2, 0.2], e: SPRING },
    art: (["#f47c6b", "#ff943e", "#ffc93c", "#5fbf4f", "#28c6b8", "#3d8bfd", "#8a6df0", "#ff87c7"] as const).map((f, i) => (
      <g key={f}>
        {[0, 1].map((n) => {
          const x = i * 20 + n * 160;
          return <A key={n} k="grow" d={5 + ((i * 3) % 4)} w={i * 1.3 + n} s={[1, 0.45 + ((i * 5) % 4) / 10]} at={[x, 0]}><B f={f} d={[[x, 0, 20, 44], [x + 2, 44, 7, 16], [x + 12, 44, 5, 26], [x + 3, 60, 5, 2], [x + 13, 70, 3, 2]]} /><B f="#ffffff" o={0.45} d={[[x + 3, 0, 2, 40]]} /></A>;
        })}
      </g>
    )),
  },
  // Thunder and rain
  javascript: {
    sky: "#55509a", grass: "#ffc93c", soil: "#3b3768", pose: "ready",
    logo: { d: 0.35, from: [0, -120], s: [0.5, 1.8], e: "cubic-bezier(0.9, 0, 0.9, 1)" },
    art: (
      <>
        <B f="#474287" d={cols([30, 40, 52, 40, 30, 24, 34, 46, 58, 46, 34, 26, 36, 50, 40, 28], 20)} />
        {([[90, 0], [178, 1.7], [292, 0.9]] as const).map(([x, w]) => <A key={x} k="flash" d={3.6} w={w}><Px rows="...yyy/..yyy./..yyy./.yyy../yyyyyy/..yyy./..yy../.yy.../.y..../y....." pal={{ y: "#ffdd51" }} x={x} y={18} s={4} /></A>)}
        <A k="go" d={0.55} from={[9, -30]} to={[0, 0]}><B f="#a9b6f2" o={0.75} d={every(56, (i) => [(i * 37) % 330, -30 + ((i * 23) % 120), 1, 7])} /></A>
        {([[62, 0], [120, 3], [176, 1], [236, 4], [284, 2]] as const).map(([x, w]) => <A key={x} k="sway" d={7} w={w} to={[10, 0]}><Px rows={CLOUD} pal={{ w: "#2c2958", b: "#3b3768" }} x={x} y={2} s={4} /></A>)}
      </>
    ),
  },
  // A blueprint with a conveyor that checks every shape
  typescript: {
    sky: "#1f5fc4", grass: "#a9d0ff", soil: "#184c9e", pose: "carry",
    logo: { d: 0.6, from: [-160, 0], e: "steps(8)" },
    art: (
      <>
        <B f="#3a78da" d={[...every(22, (i): Box => [i * 15, 0, 1, 90]), ...every(6, (i): Box => [0, i * 15 + 3, 320, 1])]} />
        <path d="M70 90V48h40v42M80 48V36h20v12M150 90V56h28v34M288 90V42h28v48M296 42V32h12v10" fill="none" stroke="#a9d0ff" strokeWidth="2" strokeDasharray="4 2" />
        <A k="go" d={6} from={[-44, 0]} to={[0, 0]}>
          {every(9, (i) => <g key={i}>{i % 2 ? <B f="#ffc93c" d={[[i * 44, 12, 12, 10]]} /> : <B f="#ffffff" d={[[i * 44 + 4, 10, 4, 4], [i * 44 + 2, 14, 8, 4], [i * 44, 18, 12, 4]]} />}</g>)}
        </A>
        <B f={K} d={[[0, 22, 320, 5]]} />
        <A k="go" d={1.1} from={[-8, 0]} to={[0, 0]}><B f="#a9d0ff" d={every(42, (i) => [i * 8, 24, 4, 1])} /></A>
        <B f={K} d={[[212, 0, 34, 9], [212, 9, 4, 13], [242, 9, 4, 13]]} /><B f="#5b8df0" d={[[216, 9, 26, 13]]} o={0.35} />
        <B f="#5fbf4f" d={[[232, 3, 6, 4]]} /><A k="blink" d={1.5}><B f="#ffc93c" d={[[220, 3, 6, 4]]} /></A>
      </>
    ),
  },
  // Weightless among orbits
  react: {
    sky: "#14152e", grass: "#b9bfe0", soil: "#7a80ab", pose: "idle", body: { k: "sway", d: 3.6, from: [0, -4], to: [0, -26] },
    logo: { d: 0.9, r: 360, s: [0, 0], e: SOFT },
    art: (
      <>
        {[0, 1].map((n) => <A key={n} k="blink" d={2.6} w={n * 1.3}><B f={n ? "#ffffff" : "#ffdd51"} d={every(16, (i) => [(i * 53 + n * 29) % 318, (i * 31 + n * 17) % 74, i % 3 ? 1 : 2, i % 3 ? 1 : 2])} /></A>)}
        {([[30, 5, "#ff87c7", 4], [48, 8, "#ffc93c", 6], [72, 13, "#28c68e", 8], [98, 19, "#f47c6b", 9]] as const).map(([r, d, f, s]) => (
          <g key={r}><circle cx={222} cy={48} r={r} fill="none" stroke="#65dafa" strokeOpacity="0.45" strokeWidth="1.5" /><A k="turn" d={d} at={[222, 48]}><B f={f} d={disc(222 - r * 0.7, 48 - r * 0.71, s)} /></A></g>
        ))}
        <B f="#65dafa" d={disc(222, 48, 14)} />
        <B f="#8f95c0" d={cols([14, 18, 22, 18, 14, 14, 16, 20, 24, 20, 14, 14, 18, 22, 18, 15], 20)} />
      </>
    ),
  },
  // The server hall
  node: {
    sky: "#0e3436", grass: "#28c68e", soil: "#0a2527", pose: "walk",
    logo: { d: 0.5, s: [0, 1], e: SPRING },
    art: (
      <>
        <B f="#1a4c4e" d={every(9, (i) => [i * 36, 18, 32, 72])} />
        <B f="#0a2527" d={every(9, (i) => every(7, (j): Box => [i * 36 + 3, 22 + j * 8, 26, 5])).flat()} />
        {[0, 1, 2, 3].map((n) => <A key={n} k="blink" d={0.7 + n * 0.45} w={n * 0.3}><B f={["#28c68e", "#7cfaea", "#ffc93c", "#28c68e"][n]!} d={every(16, (i) => [((i * 4 + n) % 9) * 36 + 6 + ((i * 2 + n) % 5) * 4, 23 + ((i * 3 + n) % 7) * 8, 3, 3])} /></A>)}
        <B f="#2c6b6d" d={[[0, 6, 320, 6]]} />
        {[0, 1, 2, 3].map((n) => <A key={n} k="go" d={4} w={n} from={[-190, 0]} to={[150, 0]}><B f="#7cfaea" d={[[180, 7, 12, 4], [174, 8, 4, 2]]} /></A>)}
      </>
    ),
  },
  // An elephant crosses the savanna at sunset
  php: {
    sky: "#ffb06a", grass: "#d99034", soil: "#8a4b26", pose: "victory",
    logo: { d: 0.5, from: [0, 90], e: SPRING },
    art: (
      <>
        <B f="#ffc98a" d={[[0, 30, 320, 5], [0, 42, 320, 8]]} /><B f="#ffe08a" d={disc(178, 46, 34)} /><B f="#fff1bd" d={disc(178, 46, 24)} />
        <B f="#e08a4a" d={cols([22, 24, 26, 24, 22, 20, 20, 22, 26, 28, 26, 22, 20, 22, 24, 22], 20)} />
        {[284, 64].map((x) => <g key={x}><B f="#5b2e1e" d={[[x + 14, 40, 4, 50], [x + 8, 44, 6, 3], [x + 18, 46, 6, 3], [x + 2, 30, 32, 6], [x - 4, 34, 44, 5], [x + 9, 26, 18, 4]]} /></g>)}
        <A k="go" d={22} w={11} from={[-250, 0]} to={[170, 0]}><A k="tilt" d={1.4} r={1.5} at={[180, 78]}><Px rows={ELEPHANT} pal={{ p: "#8f86d0", v: "#6c62b0", k: "#4a4290", w: "#ffffff" }} x={160} y={40} s={4} /></A><Px rows=".pppp./pppppp/pppppp/pp.pp./kk.kk." pal={{ p: "#a89fe0", k: "#6c62b0" }} x={128} y={63} s={3} /></A>
      </>
    ),
  },
  // A castle with banners and torches
  laravel: {
    sky: "#6b3050", grass: "#c9675a", soil: "#4a2030", pose: "ready",
    logo: { d: 0.7, from: [0, 0], r: 25, s: [1.6, 1.6], e: SOFT },
    art: (
      <>
        <B f="#ffe0b0" d={disc(176, 18, 11)} /><B f="#6b3050" d={disc(181, 15, 9)} />
        <B f="#8f3d4d" d={[[0, 46, 320, 44], ...every(20, (i): Box => [i * 16, 40, 9, 6])]} />
        <B f="#a94b54" d={[...every(12, (i): Box => [i * 28 + 4, 54, 12, 3]), ...every(12, (i): Box => [i * 28 + 18, 64, 12, 3])]} />
        {[72, 284].map((x) => <g key={x}><B f="#c25a56" d={[[x, 28, 32, 62], [x - 3, 22, 9, 8], [x + 11, 22, 10, 8], [x + 26, 22, 9, 8]]} /><B f="#ffc93c" d={[[x + 13, 36, 6, 10]]} /><B f={K} d={[[x + 15, 2, 2, 20]]} />
          <A k="grow" d={1.1} w={x / 100} s={[0.75, 1.25]} at={[x + 17, 7]}><B f="#ff5b4d" d={[[x + 17, 3, 14, 4], [x + 17, 7, 11, 4]]} /></A></g>)}
        {[124, 172, 226, 268].map((x, i) => <g key={x}><B f="#3a1a28" d={[[x, 58, 3, 12]]} /><A k="grow" d={0.45 + i * 0.07} s={[1.2, 0.65]} at={[x + 1, 58]}><B f="#ff943e" d={[[x - 2, 50, 7, 8], [x, 46, 3, 4]]} /><B f="#ffdd51" d={[[x, 53, 3, 5]]} /></A></g>)}
      </>
    ),
  },
  // A snake in the jungle canopy
  python: {
    sky: "#c4ecb0", grass: "#2f8f4e", soil: "#5d4427", pose: "think", body: { k: "tilt", d: 2.8, r: 4 },
    logo: { d: 0.7, from: [90, -90], r: 90, e: SOFT },
    art: (
      <>
        <B f="#a3d98e" d={every(11, (i) => [i * 30 + 6, 0, 9, 90])} /><B f="#6bb36a" d={every(6, (i) => [i * 58 + 14, 0, 13, 90])} />
        <B f="#2f8f4e" d={every(20, (i) => [i * 16, 0, 16, 5 + ((i * 7) % 4) * 3])} /><B f="#23702a" d={every(20, (i) => [i * 16 + 6, 0, 10, 3 + ((i * 5) % 3) * 3])} />
        {[78, 170, 306].map((x, i) => <A key={x} k="tilt" d={3.4 + i * 0.5} w={i} r={8} at={[x, 4]}><B f="#23702a" d={[[x, 4, 2, 42 + i * 6], [x - 4, 18, 4, 3], [x + 2, 28, 4, 3], [x - 4, 38, 4, 3]]} /></A>)}
        <B f="#7a4a2a" d={[[150, 27, 170, 4]]} />
        {every(17, (i) => <A key={i} k="sway" d={1.6} w={(17 - i) * 0.16} from={[0, 3]} to={[0, -3]}><B f={i % 4 < 2 ? "#3d7fd0" : "#ffd23c"} d={[[176 + i * 7, 17, 8, 8]]} /></A>)}
        <A k="sway" d={1.6} from={[0, 3]} to={[0, -3]}><B f="#ffd23c" d={[[295, 14, 15, 12]]} /><B f={K} d={[[303, 17, 3, 3]]} /><A k="blink" d={0.8}><B f="#e85a4a" d={[[310, 21, 7, 2]]} /></A></A>
        {[92, 164, 232, 290].map((x, i) => <A key={x} k="rise" d={5 + i} w={i * 1.6} from={[0, 0]} to={[i % 2 ? 22 : -22, 78]}><B f="#43a63a" d={[[x, 6, 6, 3], [x + 2, 4, 3, 6]]} /></A>)}
      </>
    ),
  },
  // Signals across the motherboard
  c: {
    sky: "#0f5a43", grass: "#ffc93c", soil: "#0a3a2c", pose: "idle",
    logo: { d: 0.45, from: [0, -70], e: "steps(6)" },
    art: (
      <>
        <path d="M0 14H200V6H320M0 34H110V52H180V90M320 22H270V60H300V90M60 90V66H84V20H150V34H320" fill="none" stroke="#2fa37a" strokeWidth="3" />
        <B f="#ffc93c" d={[[108, 32, 7, 7], [178, 50, 7, 7], [268, 20, 7, 7], [82, 64, 7, 7], [198, 12, 7, 7]]} />
        {([[116, 54, 30, 24], [284, 40, 30, 20]] as Box[]).map(([x, y, w, h]) => <g key={x}><B f="#cfd6e8" d={every(5, (i): Box[] => [[x + 3 + i * 5, y - 3, 2, 3], [x + 3 + i * 5, y + h, 2, 3]]).flat()} /><B f={K} d={[[x, y, w, h]]} /><B f="#4b4f7a" d={[[x + 4, y + 4, w - 8, 2]]} /></g>)}
        <A k="go" d={2.6} from={[-200, 0]} to={[0, 0]}><B f="#fff59a" d={[[188, 12, 12, 5]]} /></A>
        <A k="go" d={1.7} w={0.6} from={[-160, 0]} to={[10, 0]}><B f="#7cfaea" d={[[310, 32, 10, 5]]} /></A>
        <A k="go" d={2.1} w={1} from={[0, -4]} to={[0, 40]}><B f="#ff9c8a" d={[[179, 52, 5, 9]]} /></A>
        <A k="go" d={1.9} from={[0, 42]} to={[0, 0]}><B f="#fff59a" d={[[83, 22, 5, 9]]} /></A>
        {[0, 1, 2].map((n) => <A key={n} k="blink" d={1} w={n * 0.33}><B f={["#ff5b4d", "#ffdd51", "#5fff9c"][n]!} d={[[224 + n * 10, 12, 6, 6]]} /></A>)}
      </>
    ),
  },
  // Gears and pistons
  cpp: {
    sky: "#c6d3ec", grass: "#8b98b8", soil: "#4d5875", pose: "carry", body: { k: "sway", d: 0.9, from: [-3, 0], to: [3, 0] },
    logo: { d: 0.8, r: -360, from: [120, 0], e: SOFT },
    art: (
      <>
        <Gear x={226} y={30} r={44} f="#a3b4d8" d={18} /><Gear x={164} y={14} r={26} f="#7f95c4" d={10.6} back /><Gear x={302} y={16} r={28} f="#7f95c4" d={11.5} back /><Gear x={98} y={42} r={40} f="#a3b4d8" d={16} />
        <B f="#5d6b8f" d={[[150, 58, 26, 32], [284, 58, 34, 32]]} />
        {[288, 304].map((x, i) => <A key={x} k="sway" d={1} w={i * 0.5} from={[0, 8]} to={[0, -8]}><B f={K} d={[[x + 3, 50, 4, 24], [x, 44, 10, 7]]} /></A>)}
        <B f="#f47c6b" d={[[284, 72, 34, 4], [150, 72, 26, 4]]} />
      </>
    ),
  },
  // The volcano island
  java: {
    sky: "#ffdcc4", grass: "#7ccf6a", soil: "#c08a52", pose: "happy",
    logo: { d: 0.6, from: [0, 70], s: [1, 0.3], e: SPRING },
    art: (
      <>
        {[0, 1, 2, 3].map((n) => <A key={n} k="rise" d={4.8} w={n * 1.2} from={[0, 0]} to={[n % 2 ? 46 : 28, -26]}><B f="#a68f95" d={disc(212, 12, 7 + n)} /></A>)}
        {([[-26, 0], [-12, 0.5], [10, 0.9], [26, 0.3]] as const).map(([x, w]) => <A key={x} k="rise" d={1.4} w={w} from={[0, 6]} to={[x, -16]}><B f="#ff7a2e" d={[[210, 16, 4, 4]]} /></A>)}
        <B f="#a8604a" d={peak(212, 18, 6, 9)} />
        <B f="#ff7a2e" d={[[203, 18, 18, 4], [206, 22, 5, 16], [215, 22, 4, 26]]} /><A k="blink" d={1.6}><B f="#ffdd51" d={[[208, 18, 8, 2], [207, 24, 2, 9]]} /></A>
        <B f="#4aa5d8" d={[[0, 64, 320, 26]]} />
        <A k="sway" d={4} from={[-6, 0]} to={[6, 0]}><B f="#bfe6f7" d={every(15, (i) => [i * 24 - 8, 66 + (i % 3) * 4, 11, 2])} /></A>
        {[84, 296].map((x, i) => <A key={x} k="tilt" d={3} w={i} r={4} at={[x + 9, 80]}><Px rows={PALM} pal={PALM_COLORS} x={x - 4} y={40} s={4} /></A>)}
      </>
    ),
  },
  // Concert night: C sharp is also a note
  csharp: {
    sky: "#32194f", grass: "#ff5fa8", soil: "#1f0f33", pose: "victory",
    logo: { d: 0.55, from: [0, -40], r: 20, s: [0.3, 0.3], e: SPRING },
    art: (
      <>
        {([[110, "#ffdd51", 5, 14], [206, "#ff87c7", 6, -16], [286, "#65dafa", 4.4, 13]] as const).map(([x, f, d, r]) => <A key={x} k="tilt" d={d} r={r} at={[x, 0]}><path d={`M${x - 3} 0h6l22 100h-50z`} fill={f} opacity="0.32" /></A>)}
        <B f={K} d={[[0, 0, 320, 5], [104, 4, 12, 6], [200, 4, 12, 6], [280, 4, 12, 6]]} />
        {every(26, (i) => <A key={i} k="grow" d={0.7 + ((i * 7) % 5) * 0.13} w={(i * 0.37) % 1} s={[1, 0.35 + ((i * 3) % 4) * 0.12]} at={[0, 90]}><B f={i % 2 ? "#ad80ff" : "#7a4fd0"} d={[[i * 12.6, 90 - 26 - ((i * 11) % 5) * 7, 9, 60]]} /></A>)}
        {[72, 292].map((x) => <g key={x}><B f="#0f0820" d={[[x, 34, 26, 56]]} />{[46, 66].map((y) => <A key={y} k="grow" d={0.6} s={[1.25, 1.25]} at={[x + 13, y]}><B f="#ff5fa8" d={disc(x + 13, y, 7)} /><B f="#0f0820" d={disc(x + 13, y, 3)} /></A>)}</g>)}
        {[124, 176, 228, 268].map((x, i) => <A key={x} k="rise" d={3.2} w={i * 0.8} from={[0, 20]} to={[i % 2 ? 12 : -12, -16]}><Px rows={NOTE} pal={{ k: i % 2 ? "#ffdd51" : "#7cfaea" }} x={x} y={14} s={2} /></A>)}
      </>
    ),
  },
  // Gophers look out of their holes
  go: {
    sky: "#bdeaf7", grass: "#7ed07a", soil: "#a9743f", pose: "wave", body: { k: "pop", d: 2.6, to: [0, -14] },
    logo: { d: 0.45, from: [0, 110], e: "cubic-bezier(0.3, 1.8, 0.5, 1)" },
    art: (
      <>
        <A k="go" d={30} from={[-120, 0]} to={[120, 0]}><Px rows={CLOUD} pal={{ w: "#ffffff", b: "#dff5fb" }} x={190} y={4} s={3} /><Px rows={CLOUD} pal={{ w: "#ffffff", b: "#dff5fb" }} x={110} y={12} s={2} /></A>
        <B f="#a5e0b4" d={cols([26, 30, 34, 38, 42, 44, 42, 38, 34, 30, 28, 32, 38, 44, 48, 46, 40, 34, 28, 26], 16)} />
        {([[68, 0, 3], [98, 1.4, 3], [166, 2.2, 3], [290, 0.7, 3]] as const).map(([x, w, s]) => (
          <g key={x}><A k="pop" d={3.4} w={w} to={[0, 32]}><Px rows={GOPHER} pal={{ c: "#4cc3e8", w: "#ffffff", k: K, n: "#7a4a2a", s: "#f3d3a8" }} x={x} y={48} s={s} /></A><B f="#8a5a30" d={[[x - 5, 74, 34, 16], [x - 1, 71, 26, 3]]} /></g>
        ))}
        <B f="#7ed07a" d={every(10, (i) => [i * 34, 76, 12, 14])} />
      </>
    ),
  },
  // Crabs on the beach
  rust: {
    sky: "#aee3f5", grass: "#f7e0a0", soil: "#dcb167", pose: "happy", body: { k: "sway", d: 1.8, from: [-10, 0], to: [10, 0], e: "steps(6)" },
    logo: { d: 0.6, from: [-90, 0], r: -45, e: "steps(9)" },
    art: (
      <>
        <B f="#fff1bd" d={disc(178, 16, 12)} />
        <B f="#2f9fc4" d={[[0, 38, 320, 52]]} />
        {[0, 1, 2].map((n) => <A key={n} k="sway" d={3 + n} w={n} from={[-9, 0]} to={[9, 0]}><B f={["#5cc0dc", "#8ad6e8", "#ffffff"][n]!} d={every(13, (i) => [i * 28 - 10 + n * 9, 42 + n * 9, 18, 3])} /></A>)}
        <A k="sway" d={5} from={[0, 5]} to={[0, 0]}><B f="#f7e0a0" d={[[0, 68, 320, 22]]} /><B f="#ffffff" d={every(16, (i) => [i * 20, 66 + (i % 2) * 2, 20, 3])} /></A>
        <B f="#ffffff" d={[[303, 36, 3, 50]]} /><B f="#e85a4a" d={[[284, 32, 40, 6], [290, 27, 28, 5], [298, 23, 13, 4]]} /><B f="#fff4cf" d={[[294, 27, 7, 11], [308, 27, 7, 11]]} />
        <A k="sway" d={4} from={[-14, 0]} to={[26, 0]} e="steps(12)"><Px rows={CRAB} pal={{ r: "#e8582e", k: K }} x={76} y={60} s={2.4} /></A>
        <A k="sway" d={2.6} from={[8, 0]} to={[-16, 0]} e="steps(9)"><Px rows={CRAB} pal={{ r: "#f58a4a", k: K }} x={294} y={66} s={1.8} /></A>
      </>
    ),
  },
  // Kotlin island and its lighthouse
  kotlin: {
    sky: "#3a2f6b", grass: "#ff943e", soil: "#4a3580", pose: "idle", body: { k: "tilt", d: 4, r: 3 },
    logo: { d: 0.8, from: [140, -40], e: SOFT },
    art: (
      <>
        <B f="#4d3f86" d={[[0, 24, 320, 10], [0, 40, 320, 24]]} /><B f="#fff4cf" d={every(14, (i) => [(i * 47) % 300 + 6, (i * 13) % 36 + 3, 2, 2])} />
        <A k="tilt" d={7} r={24} at={[304, 20]}><path d="M304 17L40 -8V52L304 23z" fill="#ffe79a" opacity="0.5" /></A>
        <B f="#2a3f8f" d={[[0, 60, 320, 30]]} />
        <A k="sway" d={5} from={[-8, 0]} to={[8, 0]}><B f="#5b78d0" d={every(14, (i) => [i * 26 - 6, 63 + (i % 3) * 5, 13, 2])} /></A>
        <A k="sway" d={3.2} from={[-4, 2]} to={[4, -1]}><A k="tilt" d={3.2} r={5} at={[94, 72]}><B f="#7a4a2a" d={[[76, 64, 38, 5], [80, 69, 30, 5]]} /><B f="#fffbf0" d={[[94, 38, 5, 24], [99, 44, 7, 18], [106, 52, 5, 10]]} /><B f="#ff87c7" d={[[82, 46, 9, 16]]} /></A></A>
        <B f="#241c4a" d={[[286, 68, 34, 22], [292, 62, 28, 6]]} /><B f="#fffbf0" d={[[297, 26, 14, 40]]} /><B f="#e85a4a" d={[[297, 34, 14, 7], [297, 49, 14, 7], [294, 11, 20, 4]]} /><B f="#ffdd51" d={[[298, 15, 12, 10]]} /><B f={K} d={[[294, 25, 20, 3]]} />
      </>
    ),
  },
  // Swifts dive past the snowy peaks
  swift: {
    sky: "#ffcfc2", grass: "#ffffff", soil: "#b7c6e4", pose: "victory", body: { k: "sway", d: 1.3, from: [0, 0], to: [0, -12] },
    logo: { d: 0.45, from: [-200, -90], r: -20, e: SOFT },
    art: (
      <>
        {[96, 176, 262].map((x, i) => <B key={x} f={["#e79a90", "#f0ada2", "#e79a90"][i]!} d={peak(x, 14 + (i % 2) * 8, 6, 7)} />)}
        <B f="#ffffff" d={[96, 176, 262].flatMap((x, i): Box[] => { const y = 14 + (i % 2) * 8; return [[x - 7, y, 14, 6], [x - 14, y + 6, 28, 6], [x - 21, y + 12, 9, 5], [x - 4, y + 12, 10, 6], [x + 13, y + 12, 8, 4]]; })} />
        <B f="#8f6f98" d={cols([18, 22, 28, 22, 18, 16, 20, 26, 20, 16, 18, 24, 30, 36, 30, 24], 20)} />
        {([[0, 0, 2.6], [1.1, 18, 3.4], [2, -12, 4.1]] as const).map(([w, y, d]) => <A key={d} k="go" d={d} w={w} from={[-230, -46]} to={[190, 40]}><Px rows="k........../kkk......../.kkkk...kk./..kkkkkkkkr/....kkkk.../...kkk...../..kk......." pal={{ k: "#3a2f5b", r: "#ff6a3c" }} x={196} y={18 + y} s={2} /></A>)}
        {[8, 26, 40].map((y, i) => <A key={y} k="go" d={1.8 + i * 0.4} w={i} from={[-340, 0]} to={[340, 0]}><B f="#ffffff" o={0.8} d={[[120, y, 40, 1.5]]} /></A>)}
      </>
    ),
  },
  // Darts at the fair
  dart: {
    sky: "#8fdcf0", grass: "#5fbf4f", soil: "#9c6a3e", pose: "ready", body: { k: "tilt", d: 1.6, r: 6 },
    logo: { d: 0.4, from: [-240, 0], e: "cubic-bezier(0.3, 0, 0.2, 1.1)" },
    art: (
      <>
        {[62, 140, 222].map((x, i) => <g key={x}><B f="#fffbf0" d={[[x, 50, 66, 40], ...peak(x + 33, 24, 5, 6).slice(0, 6)]} /><B f={["#e85a4a", "#8a6df0", "#ff943e"][i]!} d={[...every(4, (n): Box => [x + 3 + n * 17, 52, 9, 38]), [x + 30, 24, 6, 28], [x + 13, 42, 7, 10], [x + 46, 42, 7, 10]]} /></g>)}
        {every(21, (i) => <A key={i} k="tilt" d={1.5} w={i * 0.13} r={12} at={[i * 16 + 5, 2]}><B f={["#e85a4a", "#ffc93c", "#3d8bfd", "#5fbf4f"][i % 4]!} d={[[i * 16, 2, 11, 4], [i * 16 + 2, 6, 7, 3], [i * 16 + 4, 9, 3, 3]]} /></A>)}
        <B f={K} d={[[0, 0, 320, 2], [299, 42, 5, 48]]} />
        <circle cx={301} cy={34} r={18} fill={K} /><circle cx={301} cy={34} r={16} fill="#fffbf0" /><circle cx={301} cy={34} r={11} fill="#e85a4a" /><circle cx={301} cy={34} r={6} fill="#fffbf0" /><circle cx={301} cy={34} r={2.5} fill="#e85a4a" />
        {([[0, 34], [1.1, 27], [2.2, 41]] as const).map(([w, y]) => <A key={y} k="hit" d={3.3} w={w} from={[-230, 6]} at={[301, y]}><B f={K} d={[[289, y - 1, 12, 2]]} /><B f="#3d8bfd" d={[[279, y - 3, 10, 6]]} /><B f="#ffc93c" d={[[275, y - 5, 5, 4], [275, y + 1, 5, 4]]} /></A>)}
      </>
    ),
  },
  // A query runs through the table
  sql: {
    sky: "#e2f6ee", grass: "#28c68e", soil: "#1b6656", pose: "carry",
    logo: { d: 0.6, from: [0, -100], s: [1.3, 0.2], e: "steps(7)" },
    art: (
      <>
        <B f="#1b6656" d={[[60, 4, 260, 10]]} /><B f="#e2f6ee" d={every(7, (i) => [66 + i * 38, 7, 20, 4])} />
        <B f="#ffffff" d={every(6, (i) => [60, 16 + i * 12, 260, 10])} />
        <A k="go" d={5.4} from={[0, 0]} to={[0, 72]} e="steps(6)"><B f="#ffc93c" d={[[60, 16, 260, 10]]} /></A>
        <B f="#8ccdb9" d={every(42, (i) => [66 + (i % 7) * 38, 19 + Math.floor(i / 7) * 12, 12 + ((i * 7) % 4) * 4, 4])} />
        <B f="#c3e8dc" d={every(7, (i) => [96 + i * 38, 14, 1, 76])} />
        {[70, 290].map((x, n) => <A key={x} k="sway" d={2.4} w={n * 1.2} to={[0, -5]}>{[0, 1, 2].map((i) => <g key={i}><B f={K} d={[[x, 44 + i * 12, 28, 11], [x + 3, 42 + i * 12, 22, 15]]} /><B f={["#7cfaea", "#28c68e", "#1a9a78"][i]!} d={[[x + 2, 45 + i * 12, 24, 8]]} /><B f="#ffffff" d={[[x + 5, 47 + i * 12, 4, 3]]} /></g>)}</A>)}
      </>
    ),
  },
  // The artboard: a cursor lays out a screen
  uiux: {
    sky: "#efeaf9", grass: "#ad80ff", soil: "#4a3f78", pose: "think",
    logo: { d: 0.5, s: [0.4, 0.4], from: [-60, 50], e: SPRING },
    art: (
      <>
        <B f="#cfc5ea" d={every(135, (i) => [(i % 27) * 12 + 2, Math.floor(i / 27) * 14 + 5, 2, 2])} />
        <B f="#ffffff" d={[[72, 26, 44, 64], [156, 6, 118, 84], [288, 22, 28, 60]]} /><path d="M72 26h44v64h-44zM156 6h118v84h-118zM288 22h28v60h-28z" fill="none" stroke={K} strokeWidth="2" />
        <B f="#f47c6b" d={[[76, 30, 36, 16]]} /><B f="#cfc5ea" d={[[76, 50, 30, 3], [76, 56, 36, 3], [76, 62, 22, 3], [162, 32, 20, 3], [162, 38, 14, 3]]} /><B f="#5fbf4f" d={[[76, 69, 18, 6]]} />
        <A k="grow" d={5} s={[0.55, 1]} at={[162, 0]}><B f="#ffc93c" d={[[162, 11, 104, 14]]} /></A>
        {["#f47c6b", "#ffc93c", "#5fbf4f", "#3d8bfd"].map((f, i) => <A key={f} k="grow" d={2.4} w={2.4 - i * 0.6} s={[1.35, 1.35]} at={[302, 31 + i * 13]}><B f={f} d={[[297, 26 + i * 13, 10, 10]]} /></A>)}
        <A k="sway" d={5} from={[0, 0]} to={[-47, 0]}><B f="#8a6df0" d={[[263, 8, 6, 6], [263, 22, 6, 6]]} /><Px rows={CURSOR} pal={{ k: K, w: "#ffffff" }} x={268} y={14} s={1.8} /></A>
      </>
    ),
  },
  // Code rain over the night city
  cyber: {
    sky: "#090d1c", grass: "#23702a", soil: "#0d1a18", pose: "ready", body: { k: "sway", d: 0.6, from: [0, 0], to: [0, 3], e: "steps(2)" },
    logo: { d: 0.7, from: [14, 0], s: [1.4, 0.05], e: "steps(5)" },
    art: (
      <>
        {every(22, (i) => <A key={i} k="go" d={2.4 + ((i * 5) % 7) * 0.45} w={(i * 1.7) % 5} from={[0, -46]} to={[0, 120]} e="steps(28)"><B f="#1d7a3a" d={every(9, (n) => [i * 15 + (n % 2), n * 7 - 28, n % 3 ? 3 : 5, 4])} /><B f="#8dffb0" d={[[i * 15, 35, 5, 5]]} /></A>)}
        <B f="#1b2440" d={cols([34, 34, 20, 52, 52, 26, 44, 44, 16, 60, 60, 30, 40, 40, 22, 56, 56, 34, 48, 48], 16)} />
        {[0, 1, 2].map((n) => <A key={n} k="blink" d={2 + n * 1.3} w={n}><B f={["#ffdd51", "#ff5b8a", "#65dafa"][n]!} d={([[52, 44], [70, 50], [102, 52], [150, 36], [166, 44], [246, 40], [262, 48], [292, 48], [308, 56]] as const).filter((_, i) => i % 3 === n).flatMap(([x, y]): Box[] => [[x, y, 4, 5], [x, y + 14, 4, 5], [x + 6, y + 7, 4, 5]])} /></A>)}
      </>
    ),
  },
};

/** Everything behind the character. Draw it inside a positioned box; it fills the box and keeps the right side in view. */
export function CourseScene({ track, still }: { track: TrackSlug; still?: boolean }) {
  const scene = SCENES[track];
  return (
    <svg viewBox="0 0 320 90" preserveAspectRatio="xMaxYMax slice" shapeRendering="crispEdges" data-scene={track} className={`absolute inset-0 size-full ${still ? css.still : ""}`} style={{ backgroundColor: scene.sky }} aria-hidden="true" focusable="false">
      {scene.art}
    </svg>
  );
}

export const moveClass = (k: Move["k"]) => css[k];
