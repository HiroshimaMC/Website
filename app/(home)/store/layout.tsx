import { ReactElement, ReactNode } from "react";
import { Sidebar } from "@lib/components/navigation/sidebar";
import { categories } from "@lib/configs/store";
import { tw } from "typewind";

const StoreLayout = ({ children }: { children: ReactNode }): ReactElement => {
  return (
    <div className={tw.container}>
      <Sidebar categories={categories}>
        {children}
      </Sidebar>
    </div>
  );
};

export default StoreLayout;