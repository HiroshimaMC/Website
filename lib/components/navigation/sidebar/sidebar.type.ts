import { AuthUser } from "@lib/contexts/auth";
import { WebRole } from "@prisma/client";
import { PropsWithChildren } from "react";

export type SidebarCategory = {
  id?: number;
  title: string;
  url?: string;
  roles?: WebRole[];
  retractable: boolean;
  links: SidebarCategoryLink[];
};

export type SidebarCategoryLink = {
  id?: number;
  roles?: WebRole[];
  name: string;
  href: string;
};

export type SidebarProps = PropsWithChildren & {
  categories: SidebarCategory[];
};

export type SidebarCategoryProps = {
  category: SidebarCategory;
  user: null | AuthUser;
};

export type SidebarLinkProps = {
  link: SidebarCategoryLink;
};

export type SidebarCategoryStorage = {
  id: string;
  state: boolean;
};