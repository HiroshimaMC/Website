import baseConfig from "@lib/configs/wiki/docs/config.json";
import { SidebarCategory, SidebarCategoryLink } from "@lib/components/navigation/sidebar";
import { readdirSync, readFileSync } from "fs";
import { join } from "path";
import matter from "gray-matter";
import { WikiArticle } from "./wiki.type";

const baseUrl = "./lib/configs/wiki/docs";

export const getWikiConfig = (): SidebarCategory[] => {
  const categories: SidebarCategory[] = [];

  const directories = readdirSync(baseUrl)
    .filter((dir) => !dir.endsWith(".json"))
    .sort((a, b) => baseConfig.order.indexOf(a) - baseConfig.order.indexOf(b));

  for (const category of directories) {
    const config = JSON.parse(readFileSync(join(baseUrl, category, "config.json"), { encoding: "utf8" }));

    const children = readdirSync(join(baseUrl, category)).filter((child) => !child.endsWith(".json"));

    const links: SidebarCategoryLink[] = [];
    for (const child of children) {
      const content = readFileSync(join(baseUrl, category, child), { encoding: "utf-8" });
      const data = matter(content).data;

      const name = child.replace(".md", "");
      links.push({
        name: data.title,
        href: `/wiki/${category}/${name}`
      });
    }

    categories.push({
      title: config.name,
      retractable: true,
      url: category,
      links
    });
  }

  return categories;
};

export const getWikiArticle = (category: string, id: string): WikiArticle => {
  const content = readFileSync(join(baseUrl, category, `${id}.md`), { encoding: "utf-8" });
  const file = matter(content);

  return {
    name: file.data.title,
    content: file.content
  };
};