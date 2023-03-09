import clsx from "clsx";
import Link from "next/link";
import { ReactElement } from "react";
import { tw } from "typewind";
import { sections } from "./footer.util";

export const Footer = (): ReactElement => {
  // Common styles :
  const styles = clsx(
    tw.relative.font_medium.text_neutral_100.self_baseline.pb_1.mb_3.mt_auto,
    tw.before(tw.content_[""].absolute.w_12.h_["2px"].bg_primary.bottom_0.rounded_md)
  );

  return (
    <footer className={clsx(
      tw.h_fit.w_full.bg_dark_footer,
      tw.lg(tw.absolute.bottom_0)
    )}>
      <div className={clsx(
        tw.relative,
        tw.before(tw.content_[""].absolute.w_full.h_1.bg_primary.left_0)
      )}>
        <div className={tw.container.py_8}>
          <div className={clsx(
            tw.grid.gap_y_6,
            tw.lg(tw.grid_cols_4.gap_28)
          )}>
            <div>
              <p className={clsx(
                styles,
                tw.text_3xl.uppercase.tracking_wider
              )}>Hiroshima</p>
              <p className={tw.text_neutral_200.text_justify}>
                Hiroshima est un serveur Minecraft Bedrock Edition PVPFaction ayant ouvert ses portes pour la première fois en 2020.
              </p>
            </div>


            {sections.map((section, i) => (
              <div key={i}>
                <div className={tw.h_14.flex.flex_col}>
                  <p key={i} className={clsx(styles, tw.text_xl)}>{section.title}</p>
                </div>
                <ul key={i}>
                  {section.links.map((link, i) => (
                    <li key={i}>
                      <Link href={link.href} className={tw.text_link.hover(tw.underline)}>{link.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};