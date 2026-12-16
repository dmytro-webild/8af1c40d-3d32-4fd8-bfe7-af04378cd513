import React from "react";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";

type IconComponent = React.ComponentType<{ className?: string; strokeWidth?: number | string }>;
type IconInput = string | LucideIcon | IconComponent;

export const InstagramIcon: IconComponent = ({
  className,
  strokeWidth = 1.4,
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
    React.createElement("path", {
      d: "M 12 3.5 C 16.5 3.5 18.1 3.6 19.25 4.75 C 20.4 5.9 20.5 7.6 20.5 12 C 20.5 16.4 20.4 18.1 19.25 19.25 C 18.1 20.4 16.5 20.5 12 20.5 C 7.5 20.5 5.9 20.4 4.75 19.25 C 3.6 18.1 3.5 16.4 3.5 12 C 3.5 7.6 3.6 5.9 4.75 4.75 C 5.9 3.6 7.5 3.5 12 3.5 Z",
    }),
    React.createElement("circle", {
      cx: 12,
      cy: 12,
      r: 4.1,
    }),
    React.createElement("circle", {
      cx: 16.4,
      cy: 7.6,
      r: 0.85,
      fill: "currentColor",
      stroke: "none",
    })
  );

export const REDnoteIcon: IconComponent = ({
  className,
  strokeWidth = 1.4,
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
    React.createElement("path", {
      d: "M 12 3.5 C 16.5 3.5 18.1 3.6 19.25 4.75 C 20.4 5.9 20.5 7.6 20.5 12 C 20.5 16.4 20.4 18.1 19.25 19.25 C 18.1 20.4 16.5 20.5 12 20.5 C 7.5 20.5 5.9 20.4 4.75 19.25 C 3.6 18.1 3.5 16.4 3.5 12 C 3.5 7.6 3.6 5.9 4.75 4.75 C 5.9 3.6 7.5 3.5 12 3.5 Z",
    }),
    React.createElement("path", { d: "M 6.5 8.5 v 7 M 6.5 8.5 h 2 a 1.75 1.75 0 0 1 0 3.5 h -2 M 8.2 12 l 1.6 3.5" }),
    React.createElement("path", { d: "M 11.8 8.5 v 7 M 11.8 8.5 h 2.5 M 11.8 12 h 1.8 M 11.8 15.5 h 2.5" }),
    React.createElement("path", { d: "M 15.8 8.5 v 7 M 15.8 8.5 h 1.2 a 3.5 3.5 0 0 1 0 7 h -1.2" })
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
