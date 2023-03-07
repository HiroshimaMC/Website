import { Component } from "@lib/types";
import { tw } from "typewind";
import { SidebarSection } from "./sidebar-section";
import { SidebarProps } from "./sidebar.type";

export const Sidebar: Component<SidebarProps> = ({ children, categories }) => {
  return (
    <div className={tw.grid.grid_cols_["240px_1rem"]}>
      <nav className={tw.grid.gap_6}>
        {categories.map((category, i) => (
          <SidebarSection key={i} category={category} />
        ))}
      </nav>
      {children}
    </div>
  );
};