import { Component } from "@lib/types";
import { PropsWithChildren } from "react";
import { tw } from "typewind";

export const MDParagraph: Component<PropsWithChildren> = ({ children }) => {
  return (
    <p className={tw.text_neutral_200.mb_3.text_justify}>
      {children}
    </p>
  );
};