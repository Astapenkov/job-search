import type { ComponentType, ReactNode } from "react";

type NavItem = {
  id: string;
  label: string;
  icon?: ComponentType;
};

export type HeaderProps = {
  logo: string;
  dot: ReactNode;
  company: string;
  navItems: NavItem[];
  activeNavId: string;
  onNavChange: (id: string) => void;
};
