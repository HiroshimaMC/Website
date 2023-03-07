import { Component } from "@lib/types";
import clsx from "clsx";
import { FiMenu, FiX } from "react-icons/fi";
import { tw } from "typewind";
import { HamburgerProps } from "./hamburger.type";

export const Hamburger: Component<HamburgerProps> = ({ open, setOpen }) => {
  // Common styles :
  const styles = clsx(
    tw.w_10.h_10.text_neutral_100,
    tw.absolute.right_0.top_0.bottom_0.my_auto,
    tw.transition_opacity.duration_300,
  );

  return (
    <span className={tw.relative}>
      <FiX onClick={() => setOpen((state) => !state)} className={clsx(
        styles,
        {
          [tw.opacity_100]: open,
          [tw.opacity_0]: !open
        }
      )} />
      <FiMenu onClick={() => setOpen((state) => !state)} className={clsx(
        styles,
        {
          [tw.opacity_0]: open,
          [tw.opacity_100]: !open
        }
      )} />
    </span>
  );
};