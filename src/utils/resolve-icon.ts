import React from "react";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";

type IconComponent = React.ComponentType<{ className?: string; strokeWidth?: number | string }>;
type IconInput = string | LucideIcon | IconComponent;

export const InstagramIcon: IconComponent = ({
  className,
  strokeWidth = 1.65,
  ...props
}) =>
  React.createElement(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className,
      ...props,
    },
    React.createElement("rect", {
      x: 3,
      y: 3,
      width: 18,
      height: 18,
      rx: 5.2,
      ry: 5.2,
    }),
    React.createElement("circle", {
      cx: 12,
      cy: 12,
      r: 3.9,
    }),
    React.createElement("circle", {
      cx: 16.5,
      cy: 7.5,
      r: 0.95,
      fill: "currentColor",
      stroke: "none",
    })
  );

export const REDnoteIcon: IconComponent = ({
  className,
  strokeWidth = 1.5,
  ...props
}) =>
  React.createElement(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className,
      ...props,
    },
    React.createElement("rect", { width: 20, height: 20, x: 2, y: 2, rx: 5, ry: 5 }),
    React.createElement("path", { d: "M 5.5 8 v 8 M 5.5 8 h 2.5 a 2 2 0 0 1 0 4 h -2.5 M 7.5 12 l 1.8 4" }),
    React.createElement("path", { d: "M 11.5 8 v 8 M 11.5 8 h 2.8 M 11.5 12 h 2 M 11.5 16 h 2.8" }),
    React.createElement("path", { d: "M 16 8 v 8 M 16 8 h 1.2 a 4 4 0 0 1 0 8 h -1.2" })
  );

const CUSTOM_ICONS: Record<string, IconComponent> = {
  Instagram: InstagramIcon,
  InstagramIcon: InstagramIcon,
  instagram: InstagramIcon,
  REDnote: REDnoteIcon,
  REDnoteIcon: REDnoteIcon,
  Rednote: REDnoteIcon,
  rednote: REDnoteIcon,
  Xiaohongshu: REDnoteIcon,
  xiaohongshu: REDnoteIcon,
};

// Social brand icons removed in lucide-react 1.x — map to neutral alternatives
const REMOVED_ICON_ALIASES: Record<string, LucideIcon> = {
  Linkedin: Icons.Globe,
  Twitter: Icons.Globe,
  Facebook: Icons.Globe,
  Youtube: Icons.Globe,
  Github: Icons.Code,
  Snapchat: Icons.Globe,
  Pinterest: Icons.Globe,
  Tiktok: Icons.Globe,
  Discord: Icons.MessageCircle,
};

const isValidComponent = (value: unknown): boolean =>
  !!value && (typeof value === "function" || (typeof value === "object" && "$$typeof" in value));

export function resolveIcon(icon: IconInput): IconComponent {
  if (typeof icon === "string") {
    const custom = CUSTOM_ICONS[icon];
    if (custom) return custom;
    const alias = REMOVED_ICON_ALIASES[icon];
    if (alias) return alias;
    const resolved = (Icons as Record<string, unknown>)[icon];
    if (isValidComponent(resolved)) return resolved as IconComponent;
    return Icons.HelpCircle;
  }
  if (!isValidComponent(icon)) return Icons.HelpCircle;
  return icon as IconComponent;
}

export type { IconInput };
