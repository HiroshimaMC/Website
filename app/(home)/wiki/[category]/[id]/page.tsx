import { Markdown } from "@lib/components/container/markdown";
import { getWikiArticle } from "@lib/configs/wiki/wiki.util";
import { notFound } from "next/navigation";
import { ReactElement } from "react";
import { tw } from "typewind";
import { ArticleProps } from "./article.type";

export const revalidate = 200;

const WikiArticlePage = async({ params }: ArticleProps): Promise<ReactElement> => {
  const article = await getWikiArticle(params.category, params.id);
  if (!article) return notFound();

  return (
    <div>
      <h1 className={tw.text_center.text_neutral_100.uppercase.italic.tracking_wider.font_extrabold.text_5xl.mb_10}>{article.name}</h1>

      <Markdown source={article.content} />
    </div>
  );
};

export default WikiArticlePage;