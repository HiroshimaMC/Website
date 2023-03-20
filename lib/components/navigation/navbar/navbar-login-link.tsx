"use client";

import { AuthContext } from "@lib/contexts/auth";
import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { ReactElement, useContext } from "react";
import { tw } from "typewind";
import { NavbarLink } from "./navbar-link";

export const NavbarLoginLink = (): ReactElement => {
  const user = useContext(AuthContext);

  if (user) {
    return (
      <li className={tw.w_full.lg(tw.flex.justify_center)}>
        <Link href="/dashboard" className={clsx(
          tw.flex.flex_row_reverse.items_center.gap_2.text_neutral_100.text_lg.font_semibold.py_1.px_2.rounded_md.cursor_pointer.w_fit,
          tw.transition_colors.duration_200,
          tw.lg(tw.justify_center.bg_transparent.flex_row),
          tw.hover(tw.text_secondary.bg_dark_100.lg(tw.bg_transparent)),
        )}>
          <Image src={user.head} alt="Player Header" width={20} height={20} className={tw.pointer_events_none.rounded_sm} />
          {user.username}
        </Link>
      </li>
    );
  } else {
    return <NavbarLink link={{ name: "Connexion", href: "/login", position: "right" }} />;
  }
};