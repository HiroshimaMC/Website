"use client";
import Link from "next/link";
import Image from "next/image";
import { ReactElement, useState } from "react";
import { tw } from "typewind";
import clsx from "clsx";
import { useMediaQuery } from "usehooks-ts";
import { useIsDomLoaded } from "@lib/hooks/is-dom-loaded";
import { getLinks, links } from "./navbar.util";
import { NavbarLink } from "./navbar-link";
import { Hamburger } from "../hamburger/hamburger";
import { NavbarLoginLink } from "./navbar-login-link";

export const Navbar = (): ReactElement => {
  const [isOpen, setIsOpen] = useState(false);
  const isDomLoaded = useIsDomLoaded();
  const matches = useMediaQuery("(max-width: 1029px)");

  if (!isDomLoaded) return (
    <nav className={tw.shadow_md.relative}>
      <div className={tw.container.py_2}>
        <Link href="/" className={tw.w_fit.mx_auto}>
          <Image src="/images/logo.png" alt="Hiroshima Icon" width={60} height={60} />
        </Link>
      </div>
    </nav>
  );

  if (matches) return (
    <nav className={tw.shadow_md.relative}>
      <div className={tw.container.py_2.flex.items_center.justify_between}>
        <Link href="/" className={tw.w_fit}>
          <Image src="/images/logo.png" alt="Hiroshima Icon" width={50} height={50} />
        </Link>

        <Hamburger open={isOpen} setOpen={setIsOpen} />
      </div>

      <div className={clsx(
        tw.overflow_y_hidden.transition_["max-height"].duration_500,
        {
          [tw.max_h_0]: !isOpen,
          [tw.max_h_96]: isOpen
        }
      )}>
        <ul className={tw.container.pb_4.grid.gap_2.overflow_y_hidden}>
          {links.map((link, i) => (
            <NavbarLink link={link} key={i} />
          ))}

          <NavbarLoginLink />
        </ul>
      </div>
    </nav>
  );

  return (
    <nav className={tw.relative.shadow_md.hidden.lg(tw.block)}>
      <ul className={tw.container.grid.grid_cols_7.justify_center.items_center.py_4}>
        {getLinks()[0].map((link, i) => (
          <NavbarLink link={link} key={i} />
        ))}

        <Link href="/" className={tw.w_fit.mx_auto}>
          <Image src="/images/logo.png" alt="Hiroshima Icon" width={60} height={60} />
        </Link>

        {getLinks()[1].map((link, i) => (
          <NavbarLink link={link} key={i} />
        ))}

        <NavbarLoginLink />
      </ul>
    </nav>
  );
};