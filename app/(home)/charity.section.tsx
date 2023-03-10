import { LinkButton } from "@lib/components/form/button";
import { Text } from "@lib/components/texts";
import { Heading } from "@lib/components/texts/heading";
import clsx from "clsx";
import Image from "next/image";
import { ReactElement } from "react";
import { tw } from "typewind";

export const CharitySection = (): ReactElement => {
    return (
        <div className={clsx(
            tw.grid.grid_cols_1.gap_20.rounded_md.shadow_md.relative,
            tw.lg(tw.grid_cols_["2fr_1fr"].p_14.border_2.border_dark_100)
        )}>
            <div>
                <Heading type="h2">Serveur caritatif</Heading>

                <Text>
                    Hiroshima est un serveur à but non lucratif.
                    Tous les surplus de gains sont reversé à une association luttant contre le réchauffement climatique.
                    Nous croyons en une approche transparente et éthique pour offrir
                    à nos joueurs une expérience de jeu de qualité tout en contribuant à un avenir meilleur pour tous.
                </Text>
                <Text>
                    Nous mettons de côté les montants nécessaires à l{"'"}évolution d{"'"}Hiroshima
                    afin de vous proposer des nouveautés le plus fréquement possible.
                </Text>

                <LinkButton href="/" size="small" className={tw.mt_6}>Faire un don</LinkButton>
            </div>

            <Image src="/images/hello-player.png" alt="Minecraft Player" height={410} width={410} className={clsx(
                tw.absolute.hidden.right_0.bottom_0,
                tw.lg(tw.block)
            )} />
        </div>
    );
};