import { ReactElement } from "react";
import { NavbarLink } from "./navbar-link";

export const NavbarLoginLink = (): ReactElement => {
  return <NavbarLink link={{ name: "Connexion", href: "/login", position: "right" }} />;
};