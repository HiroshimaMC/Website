"use client";
import { Component } from "@lib/types";
import clsx from "clsx";
import { tw } from "typewind";
import { LabelProps } from "./label.type";

export const Label: Component<LabelProps> = (props) => {
  const { className, children, label, error, ...others } = props;

  const styles = clsx(className, tw.grid.gap_1);

  return (
    <label className={styles} {...others}>
      <span className={tw.flex.justify_between}>
        <p className={tw.text_neutral_100.uppercase.font_medium.text_sm}>{label}</p>
        {error && (
          <p className={tw.text_primary.uppercase.font_medium.text_sm}>{error.message}</p>
        )}
      </span>
      {children}
    </label>
  );
};