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
    <li className={clsx(
      tw.w_full.lg(tw.flex.justify_center)
    )}>
      <Link href={link.href} {...props} className={clsx(
        tw.flex.text_neutral_100.text_lg.font_semibold.py_1.px_2.rounded_md.w_fit,
        tw.transition_colors.duration_200,
        tw.lg(tw.justify_center.bg_transparent),
        tw.hover(tw.text_secondary.bg_dark_100.lg(tw.bg_transparent)),
        {
          [tw.text_secondary.bg_dark_100]: pathname === link.href
        },
        props.className
      )}>{link.name}</Link>
    </li>
  );
};