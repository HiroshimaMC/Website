import { ReactElement } from "react";
import { BedrockStatusResponse, statusBedrock } from "minecraft-server-util";
import { tw } from "typewind";

export const ServerInfosSection = async(): Promise<ReactElement> => {
  let result: BedrockStatusResponse | null;

  try {
    result = await statusBedrock("play.mcpe.fr", 19132, {
      timeout: 1000,
      enableSRV: true
    });
  } catch {
    result = null;
  }


  const style = tw.text_neutral_100.uppercase.font_medium.text_sm;

  return (
    <div className={tw.flex.justify_center.gap_28.mt_20}>
      {result && (
        <div className={tw.flex.items_center.gap_2}>
          <div className={tw.relative}>
            <span className={tw.absolute.flex.h_3.w_3.bg_success.rounded_full.animate_ping} />
            <span className={tw.flex.h_3.w_3.bg_success.rounded_full} />
          </div>
          <p className={style}>{result.players.online} joueurs en ligne</p>
        </div>
      )}

      {!result && (
        <div className={tw.flex.items_center.gap_2}>
          <div className={tw.relative}>
            <span className={tw.absolute.flex.h_3.w_3.bg_primary.rounded_full.animate_ping} />
            <span className={tw.flex.h_3.w_3.bg_primary.rounded_full} />
          </div>
          <p className={style}>Hors ligne</p>
        </div>
      )}
    </div>
  );
};