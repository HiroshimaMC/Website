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
      <p className={tw.text_neutral_100.font_medium.text_sm}>{label}</p>
      {children}
      {error && (
        <p className={tw.text_primary.font_medium.text_sm.mt_1}>{error}</p>
      )}
    </label>
  );
};