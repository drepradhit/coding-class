import type { TrackSlug } from "@/lib/tracks";

// Hand-drawn pixels, top to bottom. Each item gets a common one-pixel ink edge.
const palette: Record<string, string> = {
  k: "#20213e",
  w: "#fffdf1",
  s: "#becce2",
  g: "#28c68e",
  t: "#126668",
  a: "#7cfaea",
  b: "#4587f8",
  n: "#244995",
  c: "#65dafa",
  p: "#ad80ff",
  v: "#623caa",
  r: "#fa5650",
  d: "#af3046",
  o: "#ff943e",
  y: "#ffdd51",
  h: "#fff59a",
  m: "#ff87c7",
};
export const sprites = {
  // CRT terminal
  "mulai-ngoding":
    "ssssssssssss/swkkkkkkkksn/skgkkkkkkksn/skkgkkkkkksn/skkkgkkkkksn/skkgkkkkkksn/skgkkkaaaksn/skkkkkkkkksn/sssssssskggn/nnnnnnnnnnnn/....ssnn/...ssssnn",
  git: "..ooo/..oyo....ooo/..ooo....oyo/...r.....ooo/...r.....dd/...r...ddd/...r.ddd/...rrd/...r/..ooo/..oyo/..rrr",
  dsa: ".....hhhy/.....hyyo/.....oyoo/......ww/..wwwwwwwwww/..ws......ws/.aaa.....ccc/.agg.....cbb/.ttt.....nnn/..s.....s..s/.ss....ss..ss",
  html: "oooooooooooo/orrrrrrrrrrd/orwwwwwwwwrd/orwsrrrrrrrd/.rwrrrrrrrd/.rwwwwwssrd/.rdddddwsrd/.rwsrrrwsrd/.drwwwwwsdd/..dddwdddd/....dddd",
  css: "..........cc/.........cwb/........cwb/.......cwb/......cwb/.....ssn/....wws/...ssn/..aaab/.acccb/.cbbn/ccbn/bnn",
  javascript:
    ".......hhhy/......hhyy/.....hyyy/....hyyy/...hyyyyyyy/..hyyyyyyo/.yyyyyyoo/....yyyo/...yyyo/...yyo/..yo/.o",
  typescript:
    "...ccccc/..cwwwwbb/.cwwwwwbbb/cbbbbbbbbbb/bwwwwwkwwwb/bbbwkbbwkkb/bbbwkbkwwwb/bbbwkbkkkwb/nbbwkbwwwkb/.nbbbbbbbn/..nnnnnnn",
  react:
    "..cc....cc/.c..c..c..c/.c...cc...c/..c..cc..c/.cccccccccc/c..c.ww.c..c/c..c.aa.c..c/.cccccccccc/..c..cc..c/.c...cc...c/.c..c..c..c/..cc....cc",
  node: ".....aa/...aagggg/.aaggkkgggg/agggkwwkgggt/gggkwwwwkggt/gggkwkkwkggt/gggkwkkwkggt/tggkwkkwkggt/.ttggggggtt/...ttggtt/.....tt",
  php: "..ppp..pppp/.pwwpppwwppv/pwpppppppppv/pppppppppppv/pppkppppkppv/pppwppppwppv/vpwwpsspwwvv/.vwvpsspvwv/...vpssp..pp/....pssppppv/.....ppppvv",
  laravel:
    "rrr.....ooo/rwwrr..owwo/rkd.rrrookd/rkd..dkdk.d/rkd..dkd.rr/rkd..ddrr.d/rkd.rrr..dd/rkdr...dd/.rr..dd/...rrd",
  python:
    "...ccbbb/..cwbbbb/..bbbbbb/.....bbb.yyy/.bbbbbbb.yyo/cbbbbbb.yyyoc/cbb..yyyyyyoc/cbbyyyyyyyoo/.nnyyy/...yyyyyyo/...yyykwyo/....ooooo",
  c: "....s.s.s.s/..bbbbbbbbbb/.bccccccccbn/sscbwwwwwcbns/.bcbwbbbbcbn/sscbwbbbbcbns/.bcbwbbbbcbn/sscbwwwwwcbns/.bccccccccbn/..nnnnnnnnn/....s.s.s.s",
  cpp: "...cccccc/..cbbbbbbn/.cbwwwwbbbn/cbbwbbbbbbbn/cbbwbbbwbbwb/cbbwbbwwwwww/cbbwbbbwbbwb/.cbwwwwbbbn/..bbbbbbbn/...nnnnnn",
  java: ".....r/....oo/..o..oo.o/.rr.oo.r/..r...o/.wwwwwwwww/.sdddddddsww/.wwwwwwwws.w/.sssssssssww/..sssssss/....nnn/cccccccccccc/.bbbbbbbbbb",
  csharp:
    "...ppppppp/..pmmmmmmvp/.pmvwwwwvvvp/.pvvvvvvvvvp/.pvvwvvwvvvp/.pvwwwwwwvvp/.pvvwvvwvvvp/.pvwwwwwwvvp/.pvvwvvwvvvp/.pvvvvvvvvvp/..vvvvvvvvv/...vv...vv",
  go: ".....cc..cc/....cwwccwwc/....ckwcckwc/..cccccccccc/.cccwwkkwwcb/bbccwwwwwwcb/..ccckwwkccb/bbbcccsscccb/..cbccccccbb/....bbbbbb/....oo..oo",
  rust: ".....oo/..oo.oo.oo/..oooooooo/.ooookkkkoo/ooooowwwwroo/..orowkkwro/..orowwwrro/ooooowkwrroo/.ooookkkkoo/..oooooooo/..oo.oo.oo/.....oo",
  kotlin:
    "..ppppppppp/..pwwwwwwpv/..pmmmmoopv/..pmmmooopv/..pmmooo.pv/..pmmoo..pv/..pmmpp..pv/..pmpvpp.pv/..ppvvvpppv/..pkkkkkkpv/..ppppwpppv/..vvvvvvvvv",
  swift:
    "w..........o/.wo..o.....o/.woo.oo...or/..woo.oo..or/...woooooorr/.o..wooooor/..or..ooorr/...orrrroorr/.oooorrro..r/..rrrrr",
  dart: "..........cc/.......cccb/.....ccwcb/...cccwcb/..cccwcb/..bcwcb/..bwcbn/.bwcbnn/bcbn..n/bn....n",
  sql: "...aaaaaa/.aawwwwwwaa/accccccccccgb/ggaaaaaaaaggt/ttggggggggttt/ga.tttttt.ggt/ggaaaaaaaaggt/ttggggggggttt/ga.tttttt.ggt/ggaaaaaaaaggt/.ttgggggggtt/...ttttttt",
  uiux: ".rrr.ooo/rwrr.ohho/rrrr.oooo/.ddd.ooo/.ppp.ccc/pwpp.cwwb/pppp.cccb/.vvv.bbb/.agg/gaag/gggg/.tt",
  cyber:
    ".....aa/..aaaggggg/aggggggggggt/gggttttttggt/ggttwwwwttgt/ggttwttwttgt/tgtthhhhttgt/.gtthykyttt/.tttoyyott/..ttttttt/....tttt/.....tt",
  google:
    "....rrrrr/..rrrrrrrrr/.rrr.....rr/.rr.......r/yy/yy....bbbbbb/yy....bbbbbb/yy........bb/.gg......bb/.ggg....bbb/..ggggggbb/....gggg",
  github:
    "..kk......kk/..kkk....kkk/..kkkkkkkkkk/.kkkkkkkkkkkk/kkkwwwwwwwwkkk/kkwwkkwwkkwwkk/kkwwkkwwkkwwkk/.kkwwwwwwwwkk/..kkkkkkkkkk/k....kkkk/kk..kkkkkk/.kkkkkkkkk/....kk..kk",
} satisfies Record<TrackSlug | "google" | "github", string>;

function draw(sprite: string) {
  const rows = sprite.split("/");
  const pixels = new Map<number, string>();
  const x0 = Math.floor((16 - Math.max(...rows.map((r) => r.length))) / 2);
  const y0 = Math.floor((16 - rows.length) / 2);
  rows.forEach((row, y) =>
    [...row].forEach((color, x) => {
      if (color === ".") return;
      const pos = (y + y0) * 16 + x + x0;
      for (const delta of [-16, -1, 1, 16])
        if (!pixels.has(pos + delta)) pixels.set(pos + delta, "k");
      pixels.set(pos, color);
    }),
  );
  const paths: Record<string, string> = {};
  for (let y = 0; y < 16; y++)
    for (let x = 0; x < 16;) {
      const color = pixels.get(y * 16 + x);
      const start = x++;
      if (!color) continue;
      while (x < 16 && pixels.get(y * 16 + x) === color) x++;
      paths[color] =
        (paths[color] ?? "") + `M${start} ${y}h${x - start}v1H${start}z`;
    }
  return Object.entries(paths).map(([color, d]) => (
    <path key={color} d={d} fill={palette[color]} />
  ));
}
const art = new Map(
  Object.entries(sprites).map(([key, value]) => [key, draw(value)]),
);
export function TechIcon({
  track,
  size = 24,
}: {
  track: string;
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      aria-hidden="true"
      shapeRendering="crispEdges"
      data-sprite={track}
    >
      {art.get(track) ?? art.get("mulai-ngoding")}
    </svg>
  );
}
