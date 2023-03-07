"use client";
import { Component } from "@lib/types";
import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { tw } from "typewind";
import { SidebarLinkProps } from "./sidebar.type";

export const SidebarLink: Component<SidebarLinkProps> = ({ link }) => {
  const pathname = usePathname();

  return (
    <li>
      <Link href={`/wiki${link.href}`} className={clsx(
        tw.flex.text_neutral_100.font_medium.px_2.py_1.rounded_md.transition_colors.duration_100,
        tw.hover(tw.bg_dark_100.text_secondary),
        {
          [tw.bg_dark_100.text_secondary]: pathname === `/wiki${link.href}`
        }
      )}>{link.name}</Link>
    </li>
  );
};