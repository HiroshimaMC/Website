import { PropsWithChildren } from "react";

export type SidebarCategory = {
  title: string;
  links: SidebarCategoryLink[];
};

export type SidebarCategoryLink = {
  name: string;
  href: string;
};

export type SidebarProps = PropsWithChildren & {
  categories: SidebarCategory[];
};