import { PropsWithChildren } from "react";

export type SidebarCategory = {
  title: string;
  url?: string;
  links: SidebarCategoryLink[];
};

export type SidebarCategoryLink = {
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