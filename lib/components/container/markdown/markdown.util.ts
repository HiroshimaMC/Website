import { Content } from "mdast";

export type MarkdownProps = {
  source: string;
};

export type MarkdownElementProps = {
  parent: Content | null;
  element: Content;
};