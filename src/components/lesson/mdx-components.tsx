import { CyberScene, CyberNotes } from "../cyber/LessonTools";
import Link from "next/link";
import type { ComponentProps } from "react";
import { CodeBlock } from "@/components/code/CodeBlock";
import { TryIt } from "@/components/code/TryIt";
import { Exercise } from "@/components/exercise/Exercise";
import { BoxModel } from "@/components/diagram/BoxModel";
import { ContrastChecker } from "@/components/diagram/ContrastChecker";
import { DesignMock } from "@/components/diagram/DesignMock";
import { DomTree } from "@/components/diagram/DomTree";
import { FlexLab } from "@/components/diagram/FlexLab";
import { GridLab } from "@/components/diagram/GridLab";
import { MemorySteps } from "@/components/diagram/MemorySteps";
import { SpacingScale } from "@/components/diagram/SpacingScale";
import { StateLab } from "@/components/diagram/StateLab";
import { TagAnatomy } from "@/components/diagram/TagAnatomy";
import { TypographyScale } from "@/components/diagram/TypographyScale";
import { Callout } from "./Callout";
import { Chat, Say } from "./Chat";
import { Compare, Side } from "./Compare";
import { Flow, FlowStep } from "./Flow";
import { Recap } from "./Recap";
import { Scene } from "./Scene";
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
    <div className="pixel my-6 overflow-x-auto bg-surface-muted p-1">
      <table {...props} />
    </div>
  ),
  CyberScene,
  CyberNotes,
  TryIt,
  Exercise,
  Callout,
  CodeTabs,
  KeyTerm,
  Output,
  Steps,
  Chat,
  Say,
  Flow,
  FlowStep,
  Compare,
  Side,
  Scene,
  Recap,
  TagAnatomy,
  DomTree,
  BoxModel,
  FlexLab,
  MemorySteps,
  ContrastChecker,
  TypographyScale,
  SpacingScale,
  GridLab,
  StateLab,
  DesignMock,
};
