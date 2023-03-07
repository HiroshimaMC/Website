import { Component } from "@lib/types";
import { tw } from "typewind";
import { SidebarProps } from "./sidebar.type";

export const Sidebar: Component<SidebarProps> = ({ children, categories }) => {
  return (
    <div>
      <nav>
        {categories.map((category, i) => (
          <p key={i} className={tw.uppercase.font_medium.text_neutral_200.tracking_wider.text_xs}>{category.title}</p>
        ))}
      </nav>
      {children}
    </div>
  );
};