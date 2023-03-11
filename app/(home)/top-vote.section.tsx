import { LinkButton } from "@lib/components/form/button";
import { Text } from "@lib/components/texts";
import { Heading } from "@lib/components/texts/heading";
import { request } from "@lib/utils/request";
import clsx from "clsx";
import Image from "next/image";
import { ReactElement } from "react";
import { tw } from "typewind";
import { ServerVotes, Voters } from "./home.type";

export const TopVoteSection = async (): Promise<ReactElement> => {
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

  let serverVotes: Voters[] = [];
  if (response.success) serverVotes = response.data.voters;

  return (
    <div className={clsx(
      tw.grid.grid_cols_1.gap_16.mt_20.flex_row_reverse,
      tw.lg(tw.grid_cols_2.mt_60)
    )}>
      <div className={clsx(
        tw.flex.flex_col.gap_2.order_2,
        tw.lg(tw.order_1)
      )}>
        <Podium voters={serverVotes} />
      </div>

      <div className={tw.order_1.lg(tw.order_2).self_center}>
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

const Podium = ({ voters }: { voters: Voters[] }): ReactElement => {
  const othersVoters = voters.slice(3, 5);

  return (
    <div>
      <div className={clsx(
        tw.flex.items_end.mb_10.justify_between,
        tw.lg(tw.justify_around)
      )}>
        <div>
          <div className={clsx(
            tw.relative.w_28.h_28.flex.items_center.justify_center,
            tw.lg(tw.w_40.h_40)
          )}>
            <Image src="/images/podium/silver-medal.png" alt="Silver medla" fill className={tw.object_contain} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://mc-heads.net/avatar/MHF_Steve" alt="Player head" className={clsx(
              tw.rounded_md.absolute.h_8.w_8.mt_4,
              tw.lg(tw.h_12.w_12)
            )} />
          </div>
          <p className={tw.text_neutral_100.text_center.font_medium.text_lg}>{voters[1].nickname ?? "-"}</p>
          <p className={tw.text_neutral_200.text_center.uppercase.text_xs.font_medium}>{voters[1].votes ? `A voté ${voters[1].votes} fois` : "-"}</p>
        </div>
        <div>
          <div className={clsx(
            tw.relative.w_28.h_28.flex.items_center.justify_center.mb_4,
            tw.lg(tw.w_40.h_40.mb_6)
          )}>
            <Image src="/images/podium/gold-medal.png" alt="Gold medla" fill className={tw.object_contain} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://mc-heads.net/avatar/MHF_Steve" alt="Player head" className={clsx(
              tw.rounded_md.absolute.h_8.w_8.mt_4,
              tw.lg(tw.h_12.w_12)
            )} />
          </div>
          <p className={tw.text_neutral_100.text_center.font_medium.text_lg}>{voters[0].nickname ?? "-"}</p>
          <p className={tw.text_neutral_200.text_center.uppercase.text_xs.font_medium}>{voters[0].votes ? `A voté ${voters[0].votes} fois` : "-"}</p>
        </div>
        <div>
          <div className={clsx(
            tw.relative.w_28.h_28.flex.items_center.justify_center,
            tw.lg(tw.w_40.h_40)
          )}>
            <Image src="/images/podium/bronze-medal.png" alt="Bronze medla" fill className={tw.object_contain} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://mc-heads.net/avatar/MHF_Steve" alt="Player head" className={clsx(
              tw.rounded_md.absolute.h_8.w_8.mt_4,
              tw.lg(tw.h_12.w_12)
            )} />
          </div>
          <p className={tw.text_neutral_100.text_center.font_medium.text_lg}>{voters[2].nickname ?? "-"}</p>
          <p className={tw.text_neutral_200.text_center.uppercase.text_xs.font_medium}>{voters[2].votes ? `A voté ${voters[2].votes} fois` : "-"}</p>
        </div>
      </div>

      <div className={clsx(
        tw.flex.flex_col.gap_2.order_2,
        tw.lg(tw.order_1)
      )}>
        {othersVoters.map((voter, i) => (
          <div key={i} className={tw.flex.gap_2.items_center.justify_between.rounded_md.border_2.border_dark_100.p_3}>
            <div className={tw.flex.items_center.gap_4}>
              <p className={tw.text_neutral_200}>#{i + 4}</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://mc-heads.net/avatar/MHF_Steve" alt="Player head" height={40} width={40} className={tw.rounded_md} />
              <p className={tw.text_neutral_100.font_medium.overflow_ellipsis.line_clamp_1}>{voter.nickname}</p>
            </div>
            <p className={tw.text_neutral_100.font_medium}>{voter.votes}</p>
          </div>
        ))}
      </div>
    </div>
  );
};