import { ReactElement } from "react";
import { ArticleProps } from "./article.type";

const StoreArticle = ({ params }: ArticleProps): ReactElement => {
    return (
        <div>
            <p>{params.category}</p>
            <p>{params.article}</p>
        </div>
    );
};

export default StoreArticle;