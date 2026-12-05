import Link from "next/link";
import type { ComponentProps } from "react";
import { CodeBlock } from "@/components/code/CodeBlock";
import { TryIt } from "@/components/code/TryIt";
import { Exercise } from "@/components/exercise/Exercise";
import { Callout } from "./Callout";
import { CodeTabs } from "./CodeTabs";
import { KeyTerm } from "./KeyTerm";
import { Output } from "./Output";
import { Steps } from "./Steps";

export const mdxComponents = {
  pre: CodeBlock,
  a: ({ href = "", ...props }: ComponentProps<"a">) =>
    href.startsWith("/") ? (
      <Link href={href} {...props} />
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
    ),
  table: (props: ComponentProps<"table">) => (
    <div className="my-6 overflow-x-auto rounded-media bg-surface-muted p-1">
      <table {...props} />
    </div>
  ),
  TryIt,
  Exercise,
  Callout,
  CodeTabs,
  KeyTerm,
  Output,
  Steps,
};
