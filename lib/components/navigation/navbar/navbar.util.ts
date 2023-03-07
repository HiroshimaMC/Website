import { NavbarLink } from "./navbar.type";

export const links: NavbarLink[] = [
  {
    name: "Vote",
    href: "/vote",
    position: "left"
  },
  {
    name: "Boutique",
    href: "/store",
    position: "left"
  },
  {
    name: "Wiki",
    href: "/wiki",
    position: "left"
  },
  {
    name: "Discord",
    href: "/discord",
    position: "right"
  },
  {
    name: "Classement",
    href: "/ranking",
    position: "right"
  }
];

export const getLinks = (): [NavbarLink[], NavbarLink[]] => {
  return [
    links.filter((link) => link.position === "left"),
    links.filter((link) => link.position === "right")
  ];
};