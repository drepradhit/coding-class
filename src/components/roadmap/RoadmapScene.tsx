"use client";

import {
  motion,
  useReducedMotion,
  type TargetAndTransition,
  type Transition,
} from "motion/react";
import type { ReactNode } from "react";
import type { BuddyAction } from "@/components/illustrations/Buddy";
import { cn } from "@/lib/utils";

type Text = { id: string; en: string };
type Look = {
  /** RPG class name shown as a badge. */
  role: Text;
  /** What the character says when you hover the card. */
  say: Text;
  pose: BuddyAction;
  /** The character's own idle loop, so no two cards move alike. */
  idle: TargetAndTransition;
  idleT: Transition;
  /** Background pattern drawn in the card's tone. */
  pattern: string;
};

const mix = (tone: string, pct = 22) =>
  `color-mix(in srgb, var(--${tone}-500) ${pct}%, transparent)`;

export const LOOKS: Record<string, Look> = {
  frontend: {
    say: { id: "Tombol ini kurang 2 piksel!", en: "This button is 2 pixels off!" },
    role: { id: "Penyihir Piksel", en: "Pixel Mage" },
    pose: "carry",
    idle: { y: [0, -4, 0] },
    idleT: { duration: 1.4, repeat: Infinity },
    pattern: `radial-gradient(${mix("sky", 30)} 1.5px, transparent 2px) 0 0 / 16px 16px`,
  },
  backend: {
    say: { id: "Server aman terkendali.", en: "Servers are all green." },
    role: { id: "Penjaga Server", en: "Server Guardian" },
    pose: "think",
    idle: { rotate: [0, -4, 0, 4, 0] },
    idleT: { duration: 3, repeat: Infinity },
    pattern: `linear-gradient(90deg, ${mix("teal")} 2px, transparent 2px) 0 0 / 28px 28px, linear-gradient(${mix("teal")} 2px, transparent 2px) 0 0 / 28px 28px`,
  },
  fullstack: {
    say: { id: "Depan beres, belakang beres!", en: "Front done, back done!" },
    role: { id: "Ksatria Dua Dunia", en: "Two-World Knight" },
    pose: "victory",
    idle: { y: [0, -10, 0] },
    idleT: { duration: 0.6, repeat: Infinity, repeatDelay: 1.4 },
    pattern: `repeating-linear-gradient(45deg, ${mix("coral", 16)} 0 3px, transparent 3px 16px)`,
  },
  mobile: {
    say: { id: "Ada notifikasi baru!", en: "New notification!" },
    role: { id: "Penjelajah Saku", en: "Pocket Ranger" },
    pose: "wave",
    idle: { rotate: [-5, 5, -5] },
    idleT: { duration: 1.6, repeat: Infinity },
    pattern: `radial-gradient(circle at 50% 50%, ${mix("sun", 45)} 3px, transparent 3.5px) 0 0 / 24px 24px`,
  },
  "data-analyst": {
    say: { id: "Grafiknya naik!", en: "The chart is going up!" },
    role: { id: "Peramal Data", en: "Data Seer" },
    pose: "ready",
    idle: { x: [0, 4, 0] },
    idleT: { duration: 1.2, repeat: Infinity },
    pattern: `linear-gradient(90deg, ${mix("sun", 30)} 1px, transparent 1px) 0 0 / 12px 12px, linear-gradient(${mix("sun", 30)} 1px, transparent 1px) 0 0 / 12px 12px`,
  },
  uiux: {
    say: { id: "Warnanya pas banget!", en: "These colors are perfect!" },
    role: { id: "Seniman Antarmuka", en: "Interface Artist" },
    pose: "happy",
    idle: { scale: [1, 1.08, 1] },
    idleT: { duration: 0.9, repeat: Infinity, repeatDelay: 0.6 },
    pattern: `radial-gradient(${mix("coral", 35)} 2px, transparent 2.5px) 0 0 / 22px 22px, radial-gradient(${mix("sky", 30)} 2px, transparent 2.5px) 11px 11px / 22px 22px`,
  },
  kampus: {
    say: { id: "Lomba coding minggu depan!", en: "Coding contest next week!" },
    role: { id: "Cendekia", en: "Scholar" },
    pose: "idle",
    idle: { y: [0, -2, 0], rotate: [0, 2, 0] },
    idleT: { duration: 2.4, repeat: Infinity },
    pattern: `repeating-linear-gradient(0deg, ${mix("teal", 22)} 0 2px, transparent 2px 20px)`,
  },
};
export const lookOf = (slug: string) => LOOKS[slug] ?? LOOKS.kampus!;

/** Loops forever unless reduced motion is on; `on` speeds things up while the card is hovered. */
function useLoop(on: boolean) {
  const reduce = useReducedMotion();
  return (
    animate: TargetAndTransition,
    t: Transition = {},
  ): { animate?: TargetAndTransition; transition?: Transition } =>
    reduce
      ? {}
      : {
          animate,
          transition: {
            repeat: Infinity,
            ease: "easeInOut",
            ...t,
            duration: (t.duration ?? 2) * (on ? 0.6 : 1),
          },
        };
}

const Frame = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div
    className={cn(
      "relative h-24 w-40 overflow-hidden bg-surface pixel",
      className,
    )}
  >
    {children}
  </div>
);
const Px = ({
  className,
  ...rest
}: { className: string } & Parameters<typeof motion.span>[0]) => (
  <motion.span className={cn("absolute block", className)} {...rest} />
);

function Cursor({ loop }: { loop: ReturnType<typeof useLoop> }) {
  return (
    <motion.svg
      viewBox="0 0 10 14"
      className="absolute size-4 text-ink"
      {...loop(
        { x: [96, 58, 58, 96], y: [10, 58, 58, 10], scale: [1, 1, 0.8, 1] },
        { duration: 3, times: [0, 0.4, 0.5, 1] },
      )}
    >
      <path
        d="M0 0v12l3-3 2 5 2-1-2-5h4z"
        fill="currentColor"
        stroke="var(--surface)"
        strokeWidth="1"
      />
    </motion.svg>
  );
}

const Browser = ({ loop }: { loop: ReturnType<typeof useLoop> }) => (
  <Frame>
    <div className="flex h-4 items-center gap-1 border-b-2 border-ink bg-sky-50 px-1.5">
      <span className="size-1.5 bg-coral-500" />
      <span className="size-1.5 bg-sun-400" />
      <span className="size-1.5 bg-teal-400" />
    </div>
    <Px
      className="top-6 left-2 h-2.5 w-[8.5rem] origin-left bg-sky-500"
      {...loop(
        { scaleX: [0, 1, 1, 1] },
        { duration: 3, times: [0, 0.15, 0.9, 1] },
      )}
    />
    <Px
      className="top-11 left-2 h-9 w-12 bg-sun-400"
      {...loop(
        { scale: [0, 1, 1, 1] },
        { duration: 3, times: [0.1, 0.25, 0.9, 1] },
      )}
    />
    {[0, 1, 2].map((i) => (
      <Px
        key={i}
        className="left-16 h-1.5 origin-left bg-ink/60"
        style={{ top: `${2.9 + i * 0.6}rem`, width: `${4.5 - i}rem` }}
        {...loop(
          { scaleX: [0, 1, 1, 1] },
          { duration: 3, times: [0.2 + i * 0.05, 0.35 + i * 0.05, 0.9, 1] },
        )}
      />
    ))}
    <Px
      className="top-[3.6rem] left-[3.6rem] h-3 w-8 bg-teal-400 ring-2 ring-ink"
      {...loop(
        { scale: [1, 1, 1.15, 1] },
        { duration: 3, times: [0, 0.45, 0.5, 0.6] },
      )}
    />
    <Cursor loop={loop} />
  </Frame>
);

const Server = ({ loop }: { loop: ReturnType<typeof useLoop> }) => (
  <Frame className="bg-teal-50">
    {[0, 1, 2].map((i) => (
      <div
        key={i}
        className="absolute left-3 flex h-5 w-16 items-center gap-1 border-2 border-ink bg-ink px-1"
        style={{ top: `${0.5 + i * 1.6}rem` }}
      >
        <motion.span
          className="size-1.5 bg-teal-400"
          {...loop({ opacity: [1, 0.2, 1] }, { duration: 0.8 + i * 0.3 })}
        />
        <motion.span
          className="size-1.5 bg-sun-400"
          {...loop({ opacity: [0.2, 1, 0.2] }, { duration: 1.1 + i * 0.2 })}
        />
        <span className="ml-auto h-1 w-6 bg-surface/40" />
      </div>
    ))}
    {/* database cylinder */}
    <div className="absolute top-6 right-3 flex w-10 flex-col items-center">
      <span className="h-3 w-10 rounded-[50%] border-2 border-ink bg-teal-300" />
      <span className="-mt-1.5 h-9 w-10 border-x-2 border-b-2 border-ink bg-teal-400" />
    </div>
    <span className="absolute top-11 left-[5.4rem] w-6 border-t-2 border-dashed border-ink" />
    <Px
      className="top-[2.6rem] left-[5.2rem] size-2 bg-sun-400 ring-1 ring-ink"
      {...loop({ x: [0, 22, 0] }, { duration: 1.6 })}
    />
  </Frame>
);

const Duo = ({ loop }: { loop: ReturnType<typeof useLoop> }) => (
  <Frame className="bg-coral-50">
    <div className="absolute top-3 left-2 h-14 w-14 border-2 border-ink bg-surface">
      <div className="h-2.5 border-b-2 border-ink bg-sky-50" />
      <span className="mx-1 mt-1 block h-1.5 bg-sky-500" />
      <span className="mx-1 mt-1 block h-4 w-6 bg-sun-400" />
    </div>
    <div className="absolute top-3 right-2 flex w-12 flex-col gap-1">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="flex h-4 items-center border-2 border-ink bg-ink px-0.5"
        >
          <motion.span
            className="size-1.5 bg-teal-400"
            {...loop({ opacity: [1, 0.25, 1] }, { duration: 0.7 + i * 0.4 })}
          />
        </div>
      ))}
    </div>
    <span className="absolute top-10 left-16 w-10 border-t-2 border-dashed border-ink" />
    <Px
      className="top-[2.2rem] left-16 size-2.5 bg-coral-500 ring-1 ring-ink"
      {...loop(
        { x: [0, 30, 30, 0, 0], rotate: [0, 90, 90, 180, 180] },
        { duration: 2.4, times: [0, 0.35, 0.5, 0.85, 1] },
      )}
    />
    <span className="absolute bottom-2 left-1/2 -translate-x-1/2 font-pixel text-small leading-none">
      ⇄
    </span>
  </Frame>
);

const Phone = ({ loop }: { loop: ReturnType<typeof useLoop> }) => (
  <Frame className="bg-sun-50">
    <motion.div
      className="absolute top-1.5 left-1/2 -ml-7 h-[5.2rem] w-14 rounded-md border-[3px] border-ink bg-ink p-1"
      {...loop({ rotate: [-6, 6, -6] }, { duration: 2.6 })}
    >
      <div className="grid h-full grid-cols-2 gap-1 rounded-sm bg-surface p-1">
        {[
          "bg-sky-500",
          "bg-coral-500",
          "bg-teal-400",
          "bg-sun-400",
          "bg-coral-400",
          "bg-sky-500",
        ].map((c, i) => (
          <motion.span
            key={i}
            className={cn("rounded-[2px]", c)}
            {...loop(
              { scale: [1, 0.8, 1] },
              { duration: 1.8, delay: i * 0.15 },
            )}
          />
        ))}
      </div>
      <motion.span
        className="absolute -top-2 -right-2 grid size-4 place-items-center rounded-full bg-coral-500 font-pixel text-[10px] leading-none text-on-dark ring-2 ring-ink"
        {...loop({ y: [0, -4, 0] }, { duration: 0.8 })}
      >
        3
      </motion.span>
    </motion.div>
  </Frame>
);

const Chart = ({ loop }: { loop: ReturnType<typeof useLoop> }) => (
  <Frame className="bg-sun-50">
    <span className="absolute top-2 bottom-3 left-3 border-l-2 border-ink" />
    <span className="absolute right-3 bottom-3 left-3 border-b-2 border-ink" />
    {[45, 70, 55, 90].map((h, i) => (
      <Px
        key={i}
        className={cn(
          "bottom-3 w-5 origin-bottom border-2 border-b-0 border-ink",
          i === 3 ? "bg-teal-400" : "bg-sun-400",
        )}
        style={{ left: `${1.1 + i * 2}rem`, height: `${h * 0.7}%` }}
        {...loop(
          { scaleY: [0.2, 1, 1, 0.2] },
          { duration: 3, times: [0, 0.3, 0.85, 1], delay: i * 0.12 },
        )}
      />
    ))}
    <motion.span
      className="absolute top-1 right-2 font-pixel text-body-lg leading-none text-teal-700"
      {...loop({ y: [2, -2, 2] }, { duration: 1.2 })}
    >
      ▲
    </motion.span>
  </Frame>
);

const Artboard = ({ loop }: { loop: ReturnType<typeof useLoop> }) => (
  <Frame className="bg-coral-50">
    <div className="absolute top-2 left-2 h-14 w-24 border-2 border-ink bg-surface">
      <motion.span
        className="absolute top-2 left-2 size-6 rounded-full bg-coral-400"
        {...loop(
          { x: [0, 34, 34, 0], rotate: [0, 0, 180, 180] },
          { duration: 3.2 },
        )}
      />
      <span className="absolute right-2 bottom-2 h-4 w-8 bg-sky-500" />
      <motion.span
        className="absolute top-1 left-1 h-8 w-10 border-2 border-dashed border-ink"
        {...loop({ x: [0, 34, 34, 0] }, { duration: 3.2 })}
      />
    </div>
    <div className="absolute top-2 right-2 flex flex-col gap-1">
      {["bg-coral-500", "bg-sun-400", "bg-teal-400", "bg-sky-500"].map(
        (c, i) => (
          <motion.span
            key={c}
            className={cn("size-3 ring-2 ring-ink", c)}
            {...loop({ scale: [1, 1.25, 1] }, { duration: 2, delay: i * 0.25 })}
          />
        ),
      )}
    </div>
    <div className="absolute bottom-1.5 left-2 flex gap-1">
      <span className="h-3 w-8 -rotate-3 bg-sun-400 ring-1 ring-ink" />
      <span className="h-3 w-8 rotate-2 bg-teal-300 ring-1 ring-ink" />
    </div>
  </Frame>
);

const Books = ({ loop }: { loop: ReturnType<typeof useLoop> }) => (
  <Frame className="bg-teal-50">
    <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 flex-col items-center">
      <span className="h-3 w-20 translate-x-1 border-2 border-ink bg-coral-500" />
      <span className="h-3 w-24 -translate-x-1 border-2 border-t-0 border-ink bg-sky-500" />
      <span className="h-3 w-[5.5rem] border-2 border-t-0 border-ink bg-teal-400" />
    </div>
    <motion.div
      className="absolute top-2 left-1/2 -ml-6 w-12"
      {...loop({ y: [0, -5, 0], rotate: [-4, 4, -4] }, { duration: 2.2 })}
    >
      <span className="block h-2 w-12 skew-x-[-20deg] bg-ink" />
      <span className="mx-auto block h-3 w-7 bg-ink" />
      <motion.span
        className="absolute top-1 right-0 block h-5 w-1 origin-top bg-sun-400"
        {...loop({ rotate: [-15, 15, -15] }, { duration: 1.1 })}
      />
    </motion.div>
    <motion.span
      className="absolute top-3 right-4 font-pixel text-body-lg leading-none text-sun-700"
      {...loop(
        { scale: [0.6, 1.2, 0.6], rotate: [0, 90, 180] },
        { duration: 1.6 },
      )}
    >
      ✦
    </motion.span>
  </Frame>
);

const SCENES: Record<
  string,
  (p: { loop: ReturnType<typeof useLoop> }) => ReactNode
> = {
  frontend: Browser,
  backend: Server,
  fullstack: Duo,
  mobile: Phone,
  "data-analyst": Chart,
  uiux: Artboard,
  kampus: Books,
};

/** A tiny animated workplace for each career: what the job looks like day to day. */
export function RoadmapScene({
  slug,
  hover,
}: {
  slug: string;
  hover: boolean;
}) {
  const loop = useLoop(hover);
  const Scene = SCENES[slug] ?? Books;
  return (
    <div
      aria-hidden="true"
      className="transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-2"
    >
      <Scene loop={loop} />
    </div>
  );
}
