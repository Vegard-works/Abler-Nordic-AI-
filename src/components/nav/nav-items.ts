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

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", icon: Home },
  { label: "AI Academy", href: "/academy", icon: GraduationCap },
  { label: "Investment Workflows", href: "/workflows", icon: Briefcase },
  { label: "Productivity Workflows", href: "/productivity", icon: Sparkles },
  { label: "Prompt Library", href: "/prompts", icon: Library },
  { label: "AI Tools", href: "/tools", icon: Wrench },
  { label: "AI Radar", href: "/radar", icon: Radar },
  { label: "AI Playground", href: "/playground", icon: FlaskConical },
  { label: "Application Lab", href: "/apps", icon: AppWindow },
  { label: "Employee Toolkit", href: "/toolkit", icon: ClipboardList },
  { label: "Responsible AI", href: "/responsible-ai", icon: ShieldCheck },
  { label: "Community", href: "/community", icon: Users },
];
