import { Component } from "@lib/types";
import clsx from "clsx";
import { tw } from "typewind";
import { InputProps } from "./input.type";

export const Input: Component<InputProps> = (props) => {
  const { className, ...others } = props;

  const styles = clsx(
    className,
    tw.rounded_md.px_4.py_3.outline_none.text_base,
    tw.focus(tw.ring.ring_primary_light)
  );

  return <input className={styles} {...others} />;
};