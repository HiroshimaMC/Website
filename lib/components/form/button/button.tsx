import clsx from "clsx";
import { classed } from "@tw-classed/react";
import Link from "next/link";
import { tw } from "typewind";

const styles = clsx(
  tw.flex.items_center.justify_center.gap_2,
  tw.text_neutral_100.font_medium.text_lg.tracking_wide,
  tw.rounded_md.bg_gradient_to_r.from_primary_light.to_primary,
  tw.hover(tw.bg_gradient_to_r.from_primary_light.to_primary_light),
  tw.transition_all.duration_200
);

const variants = {
  size: {
    small: tw.py_1.px_3.w_fit,
    normal: tw.py_2.px_6.w_fit,
    large: tw.py_2.px_10.w_fit,
    full: tw.py_2.w_full
  }
};

export const Button = classed.button(
  styles,
  {
    variants,
    defaultVariants: {
      size: "normal"
    }
  }
);

export const LinkButton = classed(
  Link,
  styles,
  {
    variants,
    defaultVariants: {
      size: "normal"
    }
  }
);