import { Component } from "@lib/types";
import clsx from "clsx";
import { tw } from "typewind";
import { HeadingProps } from "./heading.type";

export const Heading: Component<HeadingProps> = ({ type, children }) => {
  const Tag = type;

  const styles = clsx(
    tw.relative.text_neutral_100.mb_2,
    tw.after(tw.absolute.content_[""].w_10.h_["3px"].bg_primary.left_0.bottom_0.rounded_md),
    {
      [tw.text_3xl]: type === "h1",
      [tw.text_2xl.font_medium]: type === "h2"
    }
  );

  return <Tag className={styles}>{children}</Tag>;
};