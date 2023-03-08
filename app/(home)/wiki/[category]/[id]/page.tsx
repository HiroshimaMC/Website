import { Markdown } from "@lib/components/container/markdown";
import { getWikiArticle } from "@lib/configs/wiki/wiki.util";
import { ReactElement } from "react";
import { tw } from "typewind";
import { ArticleProps } from "./article.type";

const WikiArticlePage = ({ params }: ArticleProps): ReactElement => {
  const article = getWikiArticle(params.category, params.id);

  return (
    <div>
      <h1 className={tw.text_center.text_neutral_100.uppercase.italic.tracking_wider.font_extrabold.text_5xl.mb_10}>{article.name}</h1>

      <Markdown source={article.content} />
    </div>
  );
};

export default WikiArticlePage;