import { NavbarLink } from "./navbar.type";

export const links: NavbarLink[] = [
  {
    name: "Forum",
    href: "/forum",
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
    name: "News",
    href: "/news",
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