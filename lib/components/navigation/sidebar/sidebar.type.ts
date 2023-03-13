import { PropsWithChildren } from "react";

export type SidebarCategory = {
  id?: number;
  title: string;
  url?: string;
  retractable: boolean;
  links: SidebarCategoryLink[];
};

export type SidebarCategoryLink = {
  id?: number;
  name: string;
  href: string;
};

export type SidebarProps = PropsWithChildren & {
  categories: SidebarCategory[];
};

export type SidebarCategoryProps = {
  category: SidebarCategory;
};

export type SidebarLinkProps = {
  link: SidebarCategoryLink;
};

export type SidebarCategoryStorage = {
  id: string;
  state: boolean;
};