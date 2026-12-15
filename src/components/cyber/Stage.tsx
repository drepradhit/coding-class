import type { ReactNode } from "react";
import { Sprite } from "@/components/illustrations/Sprite";
import { useProgress } from "@/lib/progress/store";
import type { Shot } from "../../../content/cyber/stories";

const ink = "#1f2040",
  paper = "#fffbef",
  mint = "#88f0b3",
  sky = "#81dafa",
  gold = "#ffd254",
  red = "#ff887e";
const phase = (p: number, a: number, b: number) =>
  Math.max(0, Math.min(1, (p - a) / (b - a)));
const px = (x: number) => Math.round(x);
function Text({
  x,
  y,
  children,
  fill = paper,
  size = 12,
  start = false,
}: {
  x: number;
  y: number;
  children: ReactNode;
  fill?: string;
  size?: number;
  start?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      fill={fill}
      textAnchor={start ? "start" : "middle"}
      fontFamily="var(--font-jakarta, sans-serif)"
      fontWeight="800"
      fontSize={size}
    >
      {children}
    </text>
  );
}
function Bit({
  x,
  y,
  walk = false,
  p = 1,
  scale = 2.5,
}: {
  x: number;
  y: number;
  walk?: boolean;
  p?: number;
  scale?: number;
}) {
  const avatar = useProgress((s) => s.avatar);
  return (
    <g transform={`translate(${px(x)} ${y}) scale(${scale})`}>
      <path d="M0 19h16v2H0z" fill={ink} opacity=".35" />
      <svg width="16" height="20" aria-hidden="true">
        <Sprite
          avatar={avatar}
          pose={
            walk
              ? Math.floor(p * 14) % 2
                ? "walk1"
                : "walk2"
              : p > 0.73
                ? "happy"
                : p > 0.24
                  ? "point"
                  : "think"
          }
        />
      </svg>
    </g>
  );
}
function Tower({ x, y, p }: { x: number; y: number; p: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(0 ${i * 16})`}>
          <path fill="#6077a6" stroke={ink} strokeWidth="3" d="M0 0h43v16H0z" />
          <path fill="#92afce" d="M2 2h39v3H2z" />
          <path fill={ink} d="M5 6h21v6H5z" />
          <rect
            x="32"
            y="6"
            width="6"
            height="6"
            fill={(Math.floor(p * 10) + i) % 3 ? mint : gold}
          />
        </g>
      ))}
    </g>
  );
}
function Paper({
  x,
  y,
  p,
  mark = false,
}: {
  x: number;
  y: number;
  p: number;
  mark?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path fill={paper} stroke={ink} strokeWidth={3} d="M0 0H34V6H40V54H0Z" />
      <path fill="#c7c8c4" d="M31 1v9h8v-4h-5v-5z" />
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x="6"
          y={9 + i * 9}
          width={px((i % 2 ? 26 : 19) * phase(p, i * 0.16, i * 0.16 + 0.23))}
          height="4"
          fill={i === 0 ? "#436ca0" : "#8595b4"}
        />
      ))}
      {mark && p > 0.65 && (
        <path
          fill="none"
          stroke="#26845b"
          strokeWidth="5"
          d="M18 41l6 6 11-13"
        />
      )}
    </g>
  );
}
function Lens({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${px(x)} ${px(y)})`}>
      <path d="M9 10l14 14" stroke={ink} strokeWidth="10" />
      <path d="M10 11l12 12" stroke={gold} strokeWidth="5" />
      <path
        d="M-9-14H9V-9H14V9H9V14H-9V9H-14V-9H-9Z"
        stroke={paper}
        strokeWidth="4"
        fill={sky}
        fillOpacity=".3"
      />
      <path d="M-9-3v-5h6" stroke="white" fill="none" strokeWidth="3" />
    </g>
  );
}
function Office({ audit, p }: { audit: boolean; p: number }) {
  const t = phase(p, 0.23, 0.72);
  return (
    <>
      <rect width="320" height="154" fill={audit ? "#797295" : "#43517b"} />
      {Array.from({ length: 7 }, (_, i) => (
        <path
          key={i}
          transform={`translate(0 ${i * 20})`}
          stroke="#252649"
          opacity=".4"
          strokeWidth="2"
          d={`M0 0H320M${(i % 2) * 25} 0v20m56 0V0m56 0v20m56 0V0m56 0v20m56 0V0`}
        />
      ))}
      <rect
        x="9"
        y="12"
        width="56"
        height="65"
        fill={audit ? "#ffce92" : "#354272"}
        stroke={ink}
        strokeWidth="4"
      />
      <path fill={audit ? paper : gold} d="M19 21h12v12H19z" />
      <path fill="#252948" d="M11 75V50h10v8h9V43h13v13h5V36h15v39z" />
      <path stroke={gold} strokeWidth="3" d="M33 50h4m16-6h5m-5 9h5M16 60h3" />
      <path stroke={ink} strokeWidth="4" d="M37 12v65M10 40h54" />
      <path fill={ink} d="M0 119H320V154H0zM65 103h185v19H65z" />
      <path fill="#b67251" d="M0 122H320V129H0zM67 105h180v9H67z" />
      <path fill="#f3b276" d="M67 105h180v4H67z" />
      <path
        fill="#66749a"
        stroke={ink}
        strokeWidth="4"
        d="M77 10H243V93H177V98H201V104H118V98H143V93H77Z"
      />
      <rect x="83" y="16" width="154" height="70" fill="#182039" />
      <Tower x={264} y={67} p={p} />
      <Bit
        x={12 + phase(p, 0.04, 0.25) * 18}
        y={60}
        scale={3}
        p={p}
        walk={p > 0.04 && p < 0.25}
      />
      {audit ? (
        <>
          <Text x={160} y={32} fill={mint}>
            LAB · IZIN AKTIF
          </Text>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${91 + 48 * i} 41)`}>
              <path d="M0 0h41v33H0Z" fill="#43517b" />
              <path
                d="M5 5h30v6H5zM5 16h18v4H5zM5 23h24v4H5z"
                fill={
                  t > (i + 1) / 3 - 0.01 ? (i === 1 ? gold : mint) : "#96b3ce"
                }
              />
            </g>
          ))}
          {t < 1 ? (
            <rect
              x={89 + px(t * 139)}
              y="38"
              width="4"
              height="40"
              fill={gold}
            />
          ) : (
            <Text x={159} y={72} size={20} fill={ink}>
              !
            </Text>
          )}
          <Paper x={69} y={53} p={1} mark />
          {p > 0.63 && (
            <Paper
              x={215 + px(25 * phase(p, 0.63, 0.82))}
              y={74 - px(39 * phase(p, 0.63, 0.82))}
              p={phase(p, 0.63, 0.94)}
              mark
            />
          )}
        </>
      ) : (
        <>
          <Text x={160} y={32} fill={p > 0.32 ? red : mint}>
            LOGIN · {px(8 * phase(p, 0.08, 0.45))} GAGAL
          </Text>
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M89 ${44 + i * 15}H231`}
              stroke="#38445e"
              strokeWidth="1"
            />
          ))}
          {[6, 10, 8, 15, 7, 13, 11, 22, 35, 40, 36, 26].map((h, i) => (
            <rect
              key={i}
              x={91 + i * 12}
              y={81 - px(h * phase(p, i * 0.033, i * 0.033 + 0.12))}
              width="7"
              height={px(h * phase(p, i * 0.033, i * 0.033 + 0.12))}
              fill={i >= 7 ? red : mint}
            />
          ))}
          {p > 0.3 && (
            <g transform={`translate(267 ${17 + px(3 * Math.sin(p * 23))})`}>
              <path
                d="M0 0h36v32H20l-8 8v-8H0z"
                fill={red}
                stroke={ink}
                strokeWidth="3"
              />
              <path d="M15 5h6v13h-6zM15 21h6v6h-6z" fill={ink} />
            </g>
          )}
          {p > 0.43 && (
            <Lens
              x={123 + phase(p, 0.43, 0.75) * 71}
              y={61 - 9 * Math.sin(t * 3)}
            />
          )}
        </>
      )}
      <Text x={160} y={147} fill={audit ? gold : mint} size={13}>
        {audit
          ? p < 0.24
            ? "Izin disetujui"
            : p < 0.7
              ? "Pemeriksaan lab"
              : "Laporan perbaikan"
          : p < 0.3
            ? "Memantau login"
            : p < 0.55
              ? "Alarm muncul"
              : "Analis memeriksa log"}
      </Text>
    </>
  );
}
type Props = { shot: Shot; p: number };
function Landscape() {
  return (
    <>
      <rect width="320" height="154" fill="#a6dafa" />
      <path
        d="M0 32h14V20h24v6h13v6h17v7H0zM184 14h19V8h30v10h21v6h-70z"
        fill={paper}
      />
      <path
        d="M0 90V68h25V53h37V43h26v21h22v12h53V58h15V37h46v21h21v22h20V63h34V43h21v70H0z"
        fill="#75a8ce"
      />
      <path
        d="M0 107V89h35V74h38v15h43V78h26v-9h23v22h34V77h49V67h46v15h26v32z"
        fill="#5ea596"
      />
      {[5, 82, 217, 304].map((x) => (
        <g key={x} transform={`translate(${x} 68)`}>
          <path fill="#885a44" d="M0 10h8v30H0z" />
          <path fill="#2e7558" d="M-11 0h30v25h-30z" />
          <path fill="#76bf55" d="M-11 0h30v6H-4v14h-7z" />
        </g>
      ))}
      <path d="M0 108H320V154H0z" fill={ink} />
      <path d="M0 108h320v9H0z" fill="#54a941" />
      <path d="M0 108h320v4H0z" fill="#b3ed6b" />
      {Array.from({ length: 10 }, (_, i) => (
        <path
          key={i}
          transform={`translate(${i * 32} 116)`}
          d="M0 0h31v9H0z"
          fill={i % 2 ? "#ac6945" : "#935434"}
        />
      ))}
    </>
  );
}
function Gate({ shot: [, action, before, after], p }: Props) {
  const approved = action === "pass",
    pause = action === "hold",
    open = phase(p, 0.36, 0.57),
    walk = phase(p, 0.06, 0.37),
    end = phase(p, 0.57, 0.83);
  const x = 18 + walk * 77 + (approved ? end * 110 : -end * 10);
  return (
    <>
      <Landscape />
      <path
        d="M133 107V22h54v85M133 42h54"
        stroke={ink}
        strokeWidth={4}
        fill="#657798"
      />
      <rect x="140" y="49" width="40" height="59" fill="#293354" />
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={144 + 10 * i}
          y="49"
          width="4"
          height={59 - px(approved ? open * 59 : 0)}
          fill="#b2c6d7"
        />
      ))}
      <path
        d="M128 13H192V41H128Z"
        fill={p < 0.36 ? paper : approved ? mint : pause ? gold : red}
        stroke={ink}
        strokeWidth="3"
      />
      <Text x={160} y={33} fill={ink} size={17}>
        {p < 0.36 ? "?" : approved ? "✓" : pause ? "…" : "×"}
      </Text>
      <path
        d="M253 72h40v33h-40zM248 73V61h49v12z"
        fill="#e98634"
        stroke={ink}
        strokeWidth="3"
      />
      <path d="M250 63h45v5h-45zM267 69h10v13h-10z" fill={gold} />
      <Bit
        x={x}
        y={57}
        p={approved ? p : Math.min(0.6, p)}
        walk={(walk > 0 && walk < 1) || (end > 0 && end < 1)}
      />
      <Text x={72} y={145}>
        {before}
      </Text>
      <Text x={160} y={145} fill={gold}>
        →
      </Text>
      <Text
        x={245}
        y={145}
        fill={p < 0.43 ? paper : approved ? mint : pause ? gold : red}
      >
        {p < 0.43 ? "…" : after}
      </Text>
    </>
  );
}
function Packets({ shot: [title, action, before, after], p }: Props) {
  const backwards = action === "reply",
    retry = action === "retry",
    loss = title === "UDP" || retry,
    timeout = action === "drop" && !loss;
  return (
    <>
      <Landscape />
      <path
        fill="#52678f"
        stroke={ink}
        strokeWidth="3"
        d="M10 48h55v42H43v8h12v6H20v-6h12v-8H10z"
      />
      <rect x="16" y="54" width="43" height="29" fill={ink} />
      <Text x={38} y={73} fill={mint}>
        &gt;CC
      </Text>
      <Tower x={260} y={56} p={p} />
      <path d="M68 70H258" stroke={ink} strokeWidth="4" strokeDasharray="6 5" />
      {Array.from({ length: loss ? 3 : action === "join" ? 2 : 1 }, (_, i) => {
        const v = phase(p, 0.07 + i * 0.1, 0.57 + i * 0.1),
          lost = ((loss && i === 1) || timeout) && v > 0.46;
        const distance = lost
          ? retry && p >= 0.61
            ? phase(p, 0.61, 0.87)
            : 0.46
          : v;
        const x = backwards
          ? 238 - distance * 164
          : 74 + distance * (164 - i * 22);
        const y = lost && !retry ? 62 + px(31 * phase(p, 0.41, 0.56)) : 62;
        return (
          <g key={i} transform={`translate(${px(x)} ${y})`}>
            <rect
              width="19"
              height="16"
              fill={lost && (!retry || p < 0.61) ? red : gold}
              stroke={ink}
              strokeWidth="2"
            />
            {loss || timeout || action === "join" ? (
              <Text x={9} y={12} fill={ink} size={11}>
                {lost && (!retry || p < 0.61) ? "×" : i + 1}
              </Text>
            ) : (
              <path
                d="M0 1l10 8 9-8"
                fill="none"
                stroke={ink}
                strokeWidth="2"
              />
            )}
          </g>
        );
      })}
      {action === "join" && p > 0.8 && (
        <path d="M215 82v6h44v-6" stroke={ink} strokeWidth="3" fill="none" />
      )}
      <rect x={90} y={10} width={140} height={25} fill={ink} />
      <Text x={160} y={27} fill={gold}>
        {retry && p > 0.61 && p < 0.87
          ? "Kirim ulang 2"
          : loss && p > 0.41 && p < 0.6
            ? "Bagian 2 hilang"
            : p > 0.78
              ? after
              : before}
      </Text>
      <Text x={61} y={145}>
        {backwards ? after : before}
      </Text>
      <Text x={160} y={145} fill={gold}>
        {backwards ? "←" : "→"}
      </Text>
      <Text x={256} y={145}>
        {backwards ? before : p < 0.74 ? "…" : after}
      </Text>
    </>
  );
}
function Console({ shot: [title, a, before, after], p }: Props) {
  const t = phase(p, 0.17, 0.72),
    done = p > 0.62,
    alert = a === "flag" || a === "high";
  const color = alert ? red : mint;
  const doc =
    a === "mask" ||
    a === "check" ||
    a === "seal" ||
    a === "flag" ||
    a === "look";
  return (
    <>
      <rect width="320" height="154" fill="#303756" />
      <path
        d="M0 13H320M0 51H320M0 89H320M0 127H320"
        stroke="#434e71"
        strokeWidth="2"
      />
      <rect
        x="12"
        y="8"
        width="296"
        height="136"
        stroke={ink}
        strokeWidth="4"
        fill="#667ba2"
      />
      <rect x="18" y="14" width="284" height="121" fill="#191e37" />
      <rect x="18" y="14" width="284" height="22" fill="#344569" />
      <Text x={29} y={29} start fill={mint}>
        &gt;CC
      </Text>
      <Text x={160} y={29}>
        {title}
      </Text>
      {[red, gold, mint].map((c, i) => (
        <rect key={c} x={267 + 10 * i} y={22} width="6" height="6" fill={c} />
      ))}
      {doc ? (
        <>
          <Paper x={62} y={48} p={1} />
          <path
            d="M115 78H204"
            stroke="#64789d"
            strokeWidth="3"
            strokeDasharray="6 4"
          />
          <g transform={`translate(${px(150 * t)} 0)`}>
            <Paper x={62} y={48} p={t} mark={a === "check"} />
          </g>
          {a === "look" && (
            <Lens x={85 + t * 156} y={70 + Math.sin(t * 6) * 8} />
          )}
          {a === "mask" && (
            <path
              d={`M${68 + px(150 * t)} 66h${px(28 * t)}v6h-${px(28 * t)}z`}
              fill={ink}
            />
          )}
          {a === "seal" && (
            <g transform={`translate(239 ${px(34 + 39 * t)})`}>
              <path
                d="M4 14V4H9V0H21V4H26V14"
                stroke={gold}
                strokeWidth="4"
                fill="none"
              />
              <rect
                y="12"
                width="30"
                height="22"
                fill={gold}
                stroke={ink}
                strokeWidth="2"
              />
              <path d="M13 18h5v10h-5z" fill={ink} />
            </g>
          )}
          {a === "flag" && done && (
            <Text x={250} y={94} size={42} fill={red}>
              !
            </Text>
          )}
        </>
      ) : a === "high" || a === "low" ? (
        <>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect
              key={i}
              x={39 + i * 31}
              y={92 - i * 5}
              height={12 + i * 5}
              width="25"
              fill={
                i < Math.ceil(t * (a === "high" ? 8 : 2))
                  ? i > 5
                    ? red
                    : i > 2
                      ? gold
                      : mint
                  : "#3d4864"
              }
            />
          ))}
        </>
      ) : a === "clock" ? (
        <>
          <path
            d="M146 46h28v6h8v8h6v28h-6v8h-8v6h-28v-6h-8v-8h-6V60h6v-8h8z"
            stroke={sky}
            strokeWidth="3"
            fill="#354362"
          />
          <path
            transform={`rotate(${px(t * 270)} 160 74)`}
            d="M160 74V53"
            stroke={gold}
            strokeWidth="4"
          />
          <path d="M160 74l11 4" stroke={paper} strokeWidth="4" />
        </>
      ) : a === "filter" ? (
        <>
          {["200", "404", "200"].map((code, i) => (
            <g
              key={i}
              opacity={i === 1 ? 1 : 1 - t}
              transform={`translate(0 ${46 + i * 21})`}
            >
              <rect x="42" width="236" height="17" fill="#354565" />
              <Text x={70} y={13} fill={i === 1 ? red : mint}>
                {code}
              </Text>
              <path d="M104 8h150" stroke="#7088a7" strokeWidth="5" />
            </g>
          ))}
        </>
      ) : a === "terminal" ? (
        <>
          <Text x={40} y={64} fill={mint} size={16} start>
            {"> " +
              before.slice(0, Math.ceil(before.length * phase(p, 0, 0.36)))}
          </Text>
          <Text x={40} y={95} size={16} start>
            {after.slice(0, Math.ceil(after.length * phase(p, 0.43, 0.75)))}
          </Text>
          <rect
            x={40}
            y={104}
            width="11"
            height={px(p * 10) % 2 ? 0 : 4}
            fill={gold}
          />
        </>
      ) : a === "undo" ? (
        <>
          <path
            stroke="#596d91"
            strokeWidth="4"
            d="M205 91V55H110V91Z"
            fill="none"
          />
          <g
            transform={`translate(${px(110 + 95 * Math.sin(t * Math.PI))} ${px(91 - 36 * Math.sin(t * 2 * Math.PI))})`}
          >
            <rect x="-10" y="-8" width="20" height="16" fill={gold} />
            <path
              d="M-10-7l10 8 10-8"
              fill="none"
              stroke={ink}
              strokeWidth="2"
            />
          </g>
        </>
      ) : a === "field" || a === "split" ? (
        <>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(0 ${45 + i * 21})`}>
              <rect
                x={40 + (i === 1 ? px(t * 12) : 0)}
                width="225"
                height="18"
                fill={i === 1 ? "#475e80" : "#2c3757"}
              />
              {i === 1 ? (
                <>
                  <Text x={61 + px(t * 12)} y={13} size={11} fill={gold} start>
                    {before}
                  </Text>
                  <Text x={223} y={13} size={11} fill={mint}>
                    {after.slice(0, Math.ceil(t * after.length))}
                  </Text>
                </>
              ) : (
                <path d="M57 9h69m21 0h88" stroke="#526787" strokeWidth="5" />
              )}
            </g>
          ))}
        </>
      ) : (
        <>
          <rect x="43" y="49" width="234" height="49" fill="#334565" />
          <Text x={160} y={80} size={18} fill={paper}>
            {a === "copy"
              ? before
              : a === "decode"
                ? Array.from(
                    { length: Math.max(before.length, after.length) },
                    (_, i) =>
                      i < t * after.length ? after[i] : (before[i] ?? ""),
                  ).join("")
                : before.slice(
                    0,
                    px((1 - phase(p, 0.15, 0.38)) * before.length),
                  ) + after.slice(0, px(phase(p, 0.4, 0.72) * after.length))}
          </Text>
          <rect x="43" y="96" width={px(t * 234)} height="3" fill={gold} />
          {a === "copy" && (
            <Text x={232} y={px(108 + 16 * t)} fill={mint}>
              {after.slice(0, px(t * after.length))}
            </Text>
          )}
        </>
      )}
      {a !== "terminal" && (
        <>
          <Text x={80} y={124}>
            {before}
          </Text>
          <Text x={160} y={124} fill={gold}>
            {a === "undo" ? "↩" : "→"}
          </Text>
          {a !== "copy" && (
            <Text x={234} y={124} fill={color}>
              {done ? after : "…"}
            </Text>
          )}
        </>
      )}
    </>
  );
}
function Inventory({ shot: [title, , before, after], p }: Props) {
  const [name, stock] = before.split(" · "),
    [next, count] = after.split(" · ");
  const changed = p > 0.49,
    num = Number(changed ? count : stock),
    read = title === "GET";
  return (
    <>
      <Landscape />
      <path
        d="M35 107V24H285V107"
        stroke={ink}
        strokeWidth={4}
        fill="#ad734d"
      />
      <path d="M40 35h240v65H40z" fill="#5d3c3b" />
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i} transform={`translate(${32 + i * 26} 12)`}>
          <path d="M0 0h26v19H22v5H4v-5H0z" fill={i % 2 ? paper : red} />
          <path d="M0 15h26v4H0z" fill={ink} opacity=".2" />
        </g>
      ))}
      <rect
        x="47"
        y="47"
        width="85"
        height="42"
        fill={changed && !read ? gold : paper}
        stroke={ink}
        strokeWidth="3"
      />
      <Text x={89} y={64} size={13} fill={ink}>
        {changed ? next : name}
      </Text>
      <Text x={89} y={80} fill={ink}>
        Stok {num}
      </Text>
      {Array.from({ length: num }, (_, i) => (
        <g
          key={i}
          transform={`translate(${143 + 27 * i} ${i < Number(stock) ? 62 : 62 - px(20 * (1 - phase(p, 0.49, 0.68)))})`}
        >
          <path
            d="M0 0h23v26H0z"
            fill={i < Number(stock) ? sky : mint}
            stroke={ink}
            strokeWidth="2"
          />
          <path d="M5 5h13v10H5zM9 15h5v4h-5zM6 19h11v2H6z" fill={ink} />
        </g>
      ))}
      {read && <Lens x={62 + 175 * phase(p, 0.15, 0.82)} y={71} />}
      {!read && p > 0.09 && p < 0.79 && (
        <g
          transform={`translate(${px(61 + 56 * phase(p, 0.12, 0.73))} ${px(63 + 2 * Math.sin(45 * p))}) rotate(-45)`}
        >
          <path d="M0 0L9-5H38V5H9Z" fill={gold} stroke={ink} strokeWidth="2" />
          <path d="M31-4h6v8h-6z" fill={red} />
          <path d="M0 0l6-3v6z" fill={ink} />
        </g>
      )}
      <Text x={160} y={145} fill={gold}>
        {title} · {changed ? after : before}
      </Text>
    </>
  );
}

function Echo({ shot: [title], p }: Props) {
  const fruit = ["Apel", "Jeruk", "Pir"],
    index = fruit.indexOf(title);
  const draw = (i: number, x: number, y: number) => (
    <g transform={`translate(${px(x)} ${y})`}>
      <path
        d={
          i === 2
            ? "M-5-9h10v6h5v12h-20V-3h5z"
            : "M-7-8H7v3h3V6H6v3H-6V6h-4V-5h3z"
        }
        fill={[red, "#f5a63a", "#cde568"][i]}
        stroke={ink}
        strokeWidth="2"
      />
      <path d="M0-9v-5h7v4H2" fill="#68bf59" stroke={ink} strokeWidth="1.5" />
      <path d="M-6-4h4v4h-4z" fill={paper} />
    </g>
  );
  return (
    <>
      <rect width="320" height="154" fill={ink} />
      {["Kirim", "Status", "Balasan"].map((s, i) => (
        <Text key={s} x={58 + 102 * i} y={22} fill={sky}>
          {s}
        </Text>
      ))}
      {fruit.map((name, i) => (
        <g
          key={name}
          transform={`translate(0 ${46 + i * 40})`}
          opacity={i > index ? 0.3 : 1}
        >
          <rect
            x="12"
            y="-16"
            width="296"
            height="36"
            fill={index === i ? "#425578" : "#313958"}
          />
          {i <= index && draw(i, 57, 2)}
          {(i < index || (i === index && p > 0.38)) && (
            <Text x={160} y={7} fill={mint}>
              200 OK
            </Text>
          )}
          {i < index && draw(i, 260, 2)}
          {i === index && draw(i, 57 + 203 * phase(p, 0.07, 0.74), 2)}
        </g>
      ))}
    </>
  );
}

export function Stage({ shot, p, source }: Props & { source: string }) {
  const [title, action, from, to] = shot;
  return (
    <svg
      viewBox="0 0 320 154"
      width="100%"
      className="block"
      role="img"
      aria-label={`${title} · ${from} → ${to}`}
      shapeRendering="crispEdges"
      textRendering="geometricPrecision"
    >
      {source === "p2-l03" ? (
        <Inventory shot={shot} p={p} />
      ) : source === "p3-l08" ? (
        <Echo shot={shot} p={p} />
      ) : action === "soc" || action === "audit" ? (
        <Office audit={action === "audit"} p={p} />
      ) : ["pass", "hold", "deny"].includes(action) ? (
        <Gate shot={shot} p={p} />
      ) : ["send", "reply", "retry", "drop", "join"].includes(action) ? (
        <Packets shot={shot} p={p} />
      ) : (
        <Console shot={shot} p={p} />
      )}
    </svg>
  );
}
