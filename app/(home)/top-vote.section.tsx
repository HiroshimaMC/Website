import { LinkButton } from "@lib/components/form/button";
import { Text } from "@lib/components/texts";
import { Heading } from "@lib/components/texts/heading";
import { request } from "@lib/utils/request";
import clsx from "clsx";
import { ReactElement } from "react";
import { tw } from "typewind";
import { ServerVotes, Voters } from "./home.type";

export const TopVoteSection = async(): Promise<ReactElement> => {
  const response = await request<ServerVotes>(
    "GET",
    "https://minecraftpocket-servers.com/api/",
    {
      query: {
        object: "servers",
        element: "voters",
        key: process.env.VOTE_TOKEN ?? "",
        month: "current",
        format: "json",
        limit: "5"
      }
    }
  );

  let serverVotes: Voters[] | null = null;
  if (response.success) serverVotes = response.data.voters;

  return (
    <div className={clsx(
      tw.grid.grid_cols_1.gap_10.mt_60.flex_row_reverse,
      tw.lg(tw.grid_cols_2)
    )}>
      <div className={clsx(
        tw.flex.flex_col.gap_2.order_2,
        tw.lg(tw.order_1)
      )}>
        {serverVotes?.map((vote, i) => (
          <div key={i} className={tw.flex.gap_2.items_center.justify_between.rounded_md.border_2.border_dark_100.p_3}>
            <div className={tw.flex.items_center.gap_4}>
              <p className={tw.text_neutral_200}>#{i + 1}</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://mc-heads.net/avatar/MHF_Steve" alt="Player head" height={40} width={40} className={tw.rounded_md} />
              <p className={tw.text_neutral_100.font_medium.overflow_ellipsis.line_clamp_1}>{vote.nickname}</p>
            </div>
            <p className={tw.text_neutral_100.font_medium}>{vote.votes}</p>
          </div>
        ))}
      </div>

      <div className={tw.order_1.lg(tw.order_2)}>
        <Heading type="h2">Classement des votes</Heading>

        <Text>
            Votez tous les jours pour atteindre la première place du classement mensuel.
            Tous les mois, vous pouvez avoir la chance d{"'"}obtenir des cadeaux !
        </Text>

        <Text>
            De plus, en votant tous les jours, vous obtiendrez de nouvelles récompenses en jeu.
            Réalisez un enchainement de plusieurs votes quotidiens et obtenez des récompenses différentes.
        </Text>

        <LinkButton href="/vote" type="small" className={tw.mt_6}>Voter</LinkButton>
      </div>
    </div>
  );
};