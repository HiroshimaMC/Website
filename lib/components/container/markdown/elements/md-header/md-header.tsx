import { Component } from "@lib/types";
import clsx from "clsx";
import { tw } from "typewind";
import { MDHeaderProps } from "./md-header.type";

export const MDHeader: Component<MDHeaderProps> = ({ depth, children }) => {
  if (depth === 1) {
    return <h1 className={clsx(
      tw.relative.font_semibold.text_neutral_100.uppercase.text_2xl.mb_2.mt_14,
      tw.after(tw.absolute.content_[""].h_["3px"].w_10.rounded_md.bg_primary.left_0.bottom_0)
    )}>{children}</h1>;
  }

  if (depth === 2) {
    return <h2 className={clsx(
      tw.relative.font_semibold.text_neutral_100.uppercase.text_xl.mb_2.mt_14
    )}>{children}</h2>;
  }

  return <h3 className={clsx(
    tw.relative.font_medium.text_neutral_100.uppercase.text_lg.mb_2.mt_6
  )}>{children}</h3>;
};