import clsx from "clsx";
import { ReactElement } from "react";
import { tw } from "typewind";

export const Footer = (): ReactElement => {
  return (
    <footer className={tw.absolute.h_64.w_full.bottom_0.bg_dark_footer}>
      <div className={clsx(
        tw.relative,
        tw.before(tw.content_[""].absolute.w_full.h_1.bg_primary.left_0)
      )}>
      </div>
    </footer >
  );
};