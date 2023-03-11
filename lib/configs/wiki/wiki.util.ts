import { SidebarCategory, SidebarCategoryLink } from "@lib/components/navigation/sidebar";
import matter from "gray-matter";
import { GithubBlobInfos, GithubRepositoryInfos, GithubRepositoryTree, WikiArticle, WikiConfig } from "./wiki.type";
import { baseRequest, request } from "@lib/utils/request";

export const getWikiConfig = async(): Promise<SidebarCategory[] | null> => {

  const categories: SidebarCategory[] = [];

  const response = await request<WikiConfig>(
    "GET",
    "https://raw.githubusercontent.com/HiroshimaMC/Wiki/master/docs/config.json",
    {
      headers: {
        "Authorization": `Bearer ${process.env.GITHUB_TOKEN}`
      }
    }
  );
  if (!response.success) return null;

  let categoriesNames = await getCategories();
  if (!categoriesNames) return null;

  categoriesNames = categoriesNames.sort((a, b) => response.data.order.indexOf(a.path) - response.data.order.indexOf(b.path));

  for (const category of categoriesNames) {
    const childrenResponse = await request<GithubRepositoryInfos>("GET", category.url, {
      headers: {
        "Authorization": `Bearer ${process.env.GITHUB_TOKEN}`
      }
    });
    if (!childrenResponse.success) continue;

    const configTree = childrenResponse.data.tree.find((t) => t.path === "config.json");
    if (!configTree) continue;

    const configRes = await request<GithubBlobInfos>("GET", configTree.url, {
      headers: {
        "Authorization": `Bearer ${process.env.GITHUB_TOKEN}`
      }
    });
    if (!configRes.success) continue;

    const links: SidebarCategoryLink[] = [];
    for (const child of childrenResponse.data.tree) {
      if (child.path.endsWith(".json")) continue;

      const name = child.path.replace(".md", "");
      links.push({
        name,
        href: `/${category.path}/${name}`
      });
    }

    const configData = JSON.parse(Buffer.from(configRes.data.content, "base64").toString("utf-8"));

    categories.push({
      title: configData.name,
      url: category.path,
      links
    });
  }

  return categories;
};

export const getWikiArticle = async(category: string, id: string): Promise<WikiArticle | null> => {
  const link = "https://raw.githubusercontent.com/HiroshimaMC/Wiki/master/docs";

  const response = await baseRequest("GET", `${link}/${category}/${id}.md`, {
    headers: {
      "Authorization": `Bearer ${process.env.GITHUB_TOKEN}`
    }
  });

  if (!response.success) return null;

  const file = matter(response.data);

  return {
    name: file.data.title,
    content: file.content
  };
};

export const getCategories = async(): Promise<GithubRepositoryTree[] | null> => {
  const response = await request<GithubRepositoryInfos>("GET", "https://api.github.com/repos/HiroshimaMC/Wiki/git/trees/master");
  if (!response.success) return null;

  const docs = response.data.tree.find((t) => t.path === "docs");
  if (!docs) return null;

  const categoriesResponse = await request<GithubRepositoryInfos>("GET", docs.url);
  if (!categoriesResponse.success) return null;

  return categoriesResponse.data.tree
    .filter((t) => !t.path.endsWith(".json"));
};