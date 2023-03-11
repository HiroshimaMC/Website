import { Component } from "@lib/types";
import clsx from "clsx";
import Link from "next/link";
import { tw } from "typewind";
import { MDHeader } from "./elements/md-header";
import { MDParagraph } from "./elements/md-paragraph";
import { MarkdownElementProps } from "./markdown.util";

export const MarkdownElement: Component<MarkdownElementProps> = ({ parent, element }) => {
  if (parent) {
    if (parent.type === "heading" && element.type === "text") {
      return <MDHeader depth={parent.depth}>{element.value}</MDHeader>;
    }

    if (parent.type === "blockquote" && element.type === "paragraph" && element.children[0].type === "text") {
      return <p className={clsx(
        tw.relative.pl_7.text_neutral_200.text_opacity_50.text_sm.italic,
        tw.before(tw.absolute.content_[""].h_full.w_["2px"].left_3.bg_primary_transluicid.rounded_md)
      )}>{element.children[0].value}</p>;
    } else if (parent.type === "paragraph") {
      if (element.type === "strong" && element.children[0].type === "text") {
        return <strong>{element.children[0].value}</strong>;
      } else if (element.type === "emphasis" && element.children[0].type === "text") {
        return <em>{element.children[0].value}</em>;
      } else if (element.type === "link" && element.children[0].type === "text") {
        return <Link href={element.url} target="_blank">{element.children[0].value}</Link>;
      } else if (element.type === "image") {
        // eslint-disable-next-line @next/next/no-img-element
        return <img src={element.url} alt={element.alt ?? ""} className={tw.mx_auto.my_10.w_80} />;
      } else if (element.type === "text") {
        return <>{element.value}</>;
      }
    } else if (element.type === "listItem") {
      return (
        <>
          {element.children.map((child, i) => (
            <>
              {child.type === "paragraph" && (
                <li key={i}>
                  <MarkdownElement parent={null} element={child} />
                </li>
              )}
              {child.type === "list" && (
                <MarkdownElement key={i} parent={null} element={child} />
              )}
            </>
          ))}
        </>
      );
    } else {
      return (
        <p>ERROR (Unsupported element) : {parent.type}/{element.type}</p>
      );
    }
  }

  return (
    <>
      {element.type === "thematicBreak" && (
        <hr className={tw.my_4.border_none.h_["1px"].bg_primary} />
      )}

      {element.type === "heading" && (
        <MarkdownElement parent={element} element={element.children[0]} />
      )}

      {element.type === "blockquote" && (
        <MarkdownElement parent={element} element={element.children[0]} />
      )}

      {element.type === "paragraph" && (
        <MDParagraph>
          {element.children.map((child, i) => (
            <MarkdownElement key={i} parent={element} element={child} />
          ))}
        </MDParagraph>
      )}

      {element.type === "list" && (
        <ul className={tw.list_disc.text_neutral_200.ml_8}>
          {element.children.map((child, i) => (
            <MarkdownElement key={i} parent={element} element={child} />
          ))}
        </ul>
      )}
    </>
  );
};