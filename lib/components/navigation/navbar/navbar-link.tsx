"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import clsx from "clsx";
import { tw } from "typewind";
import { Component } from "@lib/types";
import { NavbarLinkProps } from "./navbar.type";

export const NavbarLink: Component<NavbarLinkProps> = ({ link, ...props }) => {
  const pathname = usePathname();

  delete props.href;

  return (
    <li className={tw.text_center}>
      <Link href={link.href} {...props} className={clsx(
        tw.text_neutral_100.text_lg.font_semibold,
        tw.transition_colors.duration_200,
        tw.hover(tw.text_secondary),

        {
          [tw.text_secondary]: pathname === link.href
        },

        props.className
      )}>{link.name}</Link>
    </li>
  );
};