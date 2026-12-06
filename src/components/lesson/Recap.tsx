import type { ReactNode } from "react";

/** Lesson summary as a quest log: each markdown list item becomes a card with a star. */
export function Recap({ children }: { children: ReactNode }) {
  return (
    <div className="my-6 [&_ul]:m-0 [&_ul]:grid [&_ul]:list-none [&_ul]:gap-3 [&_ul]:p-0 sm:[&_ul]:grid-cols-2 [&_li]:relative [&_li]:bg-sun-50 [&_li]:py-3 [&_li]:pr-4 [&_li]:pl-11 [&_li]:text-body [&_li]:shadow-[var(--pixel-outline)] [&_li]:before:absolute [&_li]:before:top-3 [&_li]:before:left-4 [&_li]:before:font-pixel [&_li]:before:text-sun-700 [&_li]:before:content-['★']">
      {children}
    </div>
  );
}
