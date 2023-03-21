import { AsyncComponent } from "@lib/types";
import { getUser } from "@lib/utils/jwt";
import clsx from "clsx";
import { tw } from "typewind";
import { SidebarSection } from "./sidebar-section";
import { SidebarProps } from "./sidebar.type";

export const Sidebar: AsyncComponent<SidebarProps> = async({ children, categories }) => {
  const user = await getUser();

  const filteredCategories = categories.filter((category) => {
    if (!category.roles) return true;
    if (!user) return false;

    return category.roles.includes(user.role);
  });

  return (
    <div className={clsx(
      tw.grid.gap_20,
      tw.lg(tw.grid_cols_["240px_1fr"])
    )}>
      <nav className={tw.flex.flex_col.gap_6}>
        {filteredCategories.map((category, i) => (
          <SidebarSection key={i} category={category} user={user} />
        ))}
      </nav>
      {children}
    </div>
  );
};