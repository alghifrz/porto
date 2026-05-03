import type { IconType } from "react-icons";
import { FaDatabase, FaMicrosoft } from "react-icons/fa";
import { HiOutlinePuzzle } from "react-icons/hi";
import {
  SiCanva,
  SiDevexpress,
  SiDiagramsdotnet,
  SiDotnet,
  SiFigma,
  SiGoogle,
  SiJavascript,
  SiJira,
  SiLaravel,
  SiNotion,
  SiPostman,
  SiSelenium,
  SiTrello,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

type ToolIconEntry = {
  Icon: IconType;
  /** Warna logo (Tailwind arbitrary atau token) — ikon memakai `currentColor` */
  colorClass: string;
};

/** Logo + warna brand per label — key sama dengan string di `skillCategories` */
export const toolIconsByName: Record<string, ToolIconEntry> = {
  "draw.io": {
    Icon: SiDiagramsdotnet,
    colorClass: "text-[#F08705]",
  },
  Notion: {
    Icon: SiNotion,
    colorClass: "text-neutral-950",
  },
  Jira: {
    Icon: SiJira,
    colorClass: "text-[#0052CC]",
  },
  Trello: {
    Icon: SiTrello,
    colorClass: "text-[#0079BF]",
  },
  "ASP.NET": {
    Icon: SiDotnet,
    colorClass: "text-[#512BD4]",
  },
  "SQL Server": {
    Icon: FaDatabase,
    colorClass: "text-[#CC2927]",
  },
  JavaScript: {
    Icon: SiJavascript,
    colorClass: "text-[#F7DF1E]",
  },
  Postman: {
    Icon: SiPostman,
    colorClass: "text-[#FF6C37]",
  },
  Figma: {
    Icon: SiFigma,
    colorClass: "text-[#F24E1E]",
  },
  Canva: {
    Icon: SiCanva,
    colorClass: "text-[#00C4CC]",
  },
  "Google Workspace": {
    Icon: SiGoogle,
    colorClass: "text-[#4285F4]",
  },
  "Microsoft Office": {
    Icon: FaMicrosoft,
    colorClass: "text-[#0078D4]",
  },
  "Visual Studio Code": {
    Icon: VscVscode,
    colorClass: "text-[#007ACC]",
  },
  Katalon: {
    Icon: SiSelenium,
    colorClass: "text-[#43B02A]",
  },
  DevExpress: {
    Icon: SiDevexpress,
    colorClass: "text-[#FF7200]",
  },
  Laravel: {
    Icon: SiLaravel,
    colorClass: "text-[#FF2D20]",
  },
};

export function ToolsetItemIcon({ name }: { name: string }) {
  const entry = toolIconsByName[name];
  const Icon = entry?.Icon ?? HiOutlinePuzzle;
  const colorClass = entry?.colorClass ?? "text-neutral-600";
  return (
    <Icon className={`h-8 w-8 shrink-0 ${colorClass}`} aria-hidden />
  );
}
