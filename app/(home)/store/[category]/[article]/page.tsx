import { ReactElement } from "react";
import { tw } from "typewind";
import { ArticleProps } from "./article.type";

const StoreArticle = ({ params }: ArticleProps): ReactElement => {
  return (
    <div>
      <h1 className={tw.text_center.text_neutral_100.uppercase.italic.tracking_wider.font_extrabold.text_5xl.mb_10}>{params.article}</h1>
    </div>
  );
};

export default StoreArticle;