import type { LucideIcon } from "lucide-react";
import {
  Home,
  GraduationCap,
  Briefcase,
  Sparkles,
  Library,
  Wrench,
  Radar,
  FlaskConical,
  AppWindow,
  ClipboardList,
  ShieldCheck,
  Users,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

// Grouped into three tiers so first-time, non-technical users see a short,
// uncluttered list by default: the essentials, the day-to-day libraries,
// and an "advanced" bucket for less-used / more technical sections.
export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Start here",
    items: [
      { label: "Home", href: "/", icon: Home },
      { label: "AI Academy", href: "/academy", icon: GraduationCap },
      { label: "Responsible AI", href: "/responsible-ai", icon: ShieldCheck },
    ],
  },
  {
    label: "Daily tools",
    items: [
      { label: "Investment Workflows", href: "/workflows", icon: Briefcase },
      { label: "Productivity Workflows", href: "/productivity", icon: Sparkles },
      { label: "Prompt Library", href: "/prompts", icon: Library },
      { label: "AI Tools", href: "/tools", icon: Wrench },
      { label: "Employee Toolkit", href: "/toolkit", icon: ClipboardList },
    ],
  },
  {
    label: "Advanced & more",
    items: [
      { label: "AI Radar", href: "/radar", icon: Radar },
      { label: "AI Playground", href: "/playground", icon: FlaskConical },
      { label: "Application Lab", href: "/apps", icon: AppWindow },
      { label: "Community", href: "/community", icon: Users },
    ],
  },
];

export const NAV_ITEMS: NavItem[] = NAV_GROUPS.flatMap((g) => g.items);
