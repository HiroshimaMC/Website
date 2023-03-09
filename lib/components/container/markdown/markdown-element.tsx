import { Component } from "@lib/types";
import clsx from "clsx";
import Link from "next/link";
import { tw } from "typewind";
import { MarkdownElementProps } from "./markdown.util";

export const MarkdownElement: Component<MarkdownElementProps> = ({ parent, element }) => {
  if (parent) {
    if (parent.type === "heading" && element.type === "text") {
      console.log(parent.depth);
      if (parent.depth === 1) {
        return <h1 className={clsx(
          tw.relative.font_semibold.text_neutral_100.uppercase.text_2xl.mb_2.mt_14,
          tw.after(tw.absolute.content_[""].h_["3px"].w_10.rounded_md.bg_primary.left_0.bottom_0)
        )}>{element.value}</h1>;
      } else if (parent.depth === 2) {
        return <h2 className={clsx(
          tw.relative.font_semibold.text_neutral_100.uppercase.text_xl.mb_2.mt_14
        )}>{element.value}</h2>;
      } else {
        return <h3 className={clsx(
          tw.relative.font_medium.text_neutral_100.uppercase.text_lg.mb_2.mt_6
        )}>{element.value}</h3>;
      }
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
                <div key={i}>
                  <MarkdownElement parent={null} element={child} />
                </div>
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
        <p className={tw.text_neutral_200.mb_3}>
          {element.children.map((child, i) => (
            <MarkdownElement key={i} parent={element} element={child} />
          ))}
        </p>
      )}

      {element.type === "list" && (
        <>
          {element.children.map((child, i) => (
            <MarkdownElement key={i} parent={element} element={child} />
          ))}
        </>
      )}
    </>
  );
};