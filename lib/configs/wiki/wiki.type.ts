export type WikiArticle = {
    name: string;
    content: string;
};

export type WikiConfig = {
    order: string[];
};

export type GithubRepositoryInfos = {
    sha: string;
    url: string;
    tree: GithubRepositoryTree[];
};

export type GithubRepositoryTree = {
    path: string;
    mode: string;
    type: "blob" | "tree";
    sha: string;
    size: number;
    url: string;
};

export type GithubBlobInfos = {
    sha: string;
    node_id: string;
    size: number;
    url: string;
    content: string;
    encoding: string;
};