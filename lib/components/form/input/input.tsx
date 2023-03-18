import clsx from "clsx";
import { forwardRef } from "react";
import { tw } from "typewind";
import { InputProps } from "./input.type";

export const Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  const { className, ...others } = props;

  const styles = clsx(
    className,
    tw.rounded_md.px_4.py_3.outline_none.text_base.w_full,
    tw.focus(tw.ring.ring_primary_light)
  );

  return <input className={styles} ref={ref} {...others} />;
});

Input.displayName = "Input";