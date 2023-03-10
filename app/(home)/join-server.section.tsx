"use client";
import { ReactElement } from "react";
import Image from "next/image";
import { tw } from "typewind";
import { LinkButton } from "@lib/components/form/button";
import clsx from "clsx";

export const JoinServerSection = (): ReactElement => {
  return (
    <div>
      <div className={clsx(
        tw.relative.h_32.mt_12,
        tw.lg(tw.mt_28)
      )}>
        <Image src="/images/label.png" alt="Hiroshima Label" fill className={tw.object_contain} />
      </div>

      <div className={tw.flex.flex_col.items_center.mt_8}>
        <LinkButton href="minecraft://?addExternalServer=Hiroshima|play.mcpe.fr:19132" size="large">Jouer</LinkButton>
        <p
          className={tw.text_neutral_200.uppercase.font_semibold.text_xs.mt_2.cursor_pointer}
          onClick={() => navigator.clipboard.writeText("play.mcpe.fr")}
        >play.mcpe.fr</p>
      </div>

      <p onClick={() => navigator.clipboard.writeText("play.mcpe.fr")}>play.mcpe.fr</p>
    </div>
  );
};