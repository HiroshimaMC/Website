import { AnchorHTMLAttributes } from "react";

export type NavbarLink = {
    name: string;
    href: string;
    position: "left" | "right";
};

export type NavbarLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
    link: NavbarLink;
}