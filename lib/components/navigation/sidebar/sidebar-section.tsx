"use client";
import { Component } from "@lib/types";
import { tw } from "typewind";
import { MdKeyboardArrowDown } from "react-icons/md";
import { SidebarLink } from "./sidebar-link";
import { SidebarCategoryProps } from "./sidebar.type";
import clsx from "clsx";
import { useSidebarStore } from "@lib/stores/sidebar";
import { stringToId } from "@lib/utils/string";
import { useIsDomLoaded } from "@lib/hooks/is-dom-loaded";

export const SidebarSection: Component<SidebarCategoryProps> = ({ category }) => {
  const [isOpen, addState, hasHydrated] = useSidebarStore((state) => [state.isOpen, state.addState, state._hasHydrated]);
  const isDomLoaded = useIsDomLoaded();
  const categoryId = stringToId(category.title);

  const toggle = (): void => {
    addState({
      id: categoryId,
      state: !isOpen(categoryId)
    });
  };

  if (!isDomLoaded || !hasHydrated) return (
    <div>
      <div className={tw.mb_2.flex.items_center.justify_between.cursor_pointer} onClick={toggle}>
        <p className={tw.uppercase.font_bold.text_neutral_200.tracking_wider.text_xs}>{category.title}</p>
        <MdKeyboardArrowDown className={tw.text_neutral_200.h_4.w_4} />
      </div>

      <ul className={tw.max_h_0}></ul>
    </div>
  );

  return (
    <div>
      <div className={tw.mb_2.flex.items_center.justify_between.cursor_pointer} onClick={toggle}>
        <p className={tw.uppercase.font_bold.text_neutral_200.tracking_wider.text_xs}>{category.title}</p>
        <MdKeyboardArrowDown className={tw.text_neutral_200.h_4.w_4} />
      </div>

      <ul className={clsx(
        tw.w_full.flex.flex_col.gap_2.overflow_y_hidden,
        tw.transition_["max-height"].duration_500,
        {
          [tw.max_h_0]: !isOpen(categoryId),
          [tw.max_h_["100vh"]]: isOpen(categoryId)
        }
      )}>
        {category.links.map((link, i) => (
          <SidebarLink key={i} link={link} />
        ))}
      </ul>
    </div>
  );
};