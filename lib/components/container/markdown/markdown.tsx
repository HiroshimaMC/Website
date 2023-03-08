import { fromMarkdown } from "mdast-util-from-markdown";
import { Component } from "@lib/types";
import { MarkdownProps } from "./markdown.util";
import { MarkdownElement } from "./markdown-element";

export const Markdown: Component<MarkdownProps> = ({ source }) => {
  const jsonMarkdown = fromMarkdown(source).children;

  return (
    <>
      {jsonMarkdown.map((element, i) => (
        <MarkdownElement key={i} parent={null} element={element} />
      ))}
    </>
  );
};