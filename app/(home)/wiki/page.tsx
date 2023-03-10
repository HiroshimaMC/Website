import { MDHeader } from "@lib/components/container/markdown/elements/md-header";
import { MDParagraph } from "@lib/components/container/markdown/elements/md-paragraph";
import { ReactElement } from "react";
import { tw } from "typewind";

const WikiPage = (): ReactElement => {
  return (
    <div className={tw.text_neutral}>
      <h1 className={tw.text_center.text_neutral_100.uppercase.italic.tracking_wider.font_extrabold.text_5xl.mb_10}>Wiki</h1>

      <MDHeader depth={1}>A propos</MDHeader>
      <MDParagraph>
        Hiroshima est un serveur Minecraft Bedrock Edition PVP Faction ayant ouvert ses portes pour la première fois en 2020.
        La 3ème version du serveur à ouvert ses portes après une longue pause de 2 ans.
      </MDParagraph>
      <MDParagraph>
        Plusieurs améliorations ont été apportées pour vous offrir une bonne expérience de jeu.
      </MDParagraph>
      <MDParagraph>
        Vous trouverez les informations nécessaires pour votre aventure sur Hiroshima !
        Vous pouvez participer à l{"'"}amélioration du wiki en soumettant vos idées ici ou en ouvrant un ticket sur notre discord.
      </MDParagraph>
    </div>
  );
};

export default WikiPage;