import { Component } from "@lib/types";
import clsx from "clsx";
import { tw } from "typewind";
import { SidebarSection } from "./sidebar-section";
import { SidebarProps } from "./sidebar.type";

export const Sidebar: Component<SidebarProps> = ({ children, categories }) => {
  return (
    <div className={clsx(
      tw.grid.gap_20,
      tw.lg(tw.grid_cols_["240px_1fr"])
    )}>
      <nav className={tw.flex.flex_col.gap_6}>
        {categories.map((category, i) => (
          <SidebarSection key={i} category={category} />
        ))}
      </nav>
      {children}
    </div>
  );
};