import { PageLoader } from "@lib/components/container/page-loader/page-loader";
import clsx from "clsx";
import Image from "next/image";
import { ReactElement } from "react";
import { tw } from "typewind";
import { LoginForm } from "./login.form";

const LoginPage = (): ReactElement => {
  return (
    <PageLoader>
      <div className={clsx(
        tw.grid.h_screen,
        tw.lg(tw.grid_cols_2)
      )}>
        <div className={tw.container.flex.flex_col.gap_16.justify_center.items_center.max_w_xl}>
          <Image src="/images/logo.png" alt="Hiroshima Logo" width={80} height={80} className={tw.pointer_events_none} />

          <LoginForm />

          <div className={tw.border_2.border_dark_100.rounded_md.p_4}>
            <p className={tw.text_neutral_100}>
            Vous n{"'"}avez pas encore de compte ? Créez-en un en executant la commande <span className={tw.font_bold}>/link</span> en jeu.
            </p>
          </div>
        </div>

        <div className={tw.border_l_2.border_primary_transluicid.hidden.lg(tw.block)}>
          <div className={tw.bg_header.w_full.h_screen.opacity_20} />
        </div>
      </div>
    </PageLoader>

  );
};

export default LoginPage;