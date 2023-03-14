import { ReactElement, ReactNode } from "react";
import { Sidebar } from "@lib/components/navigation/sidebar";
import { categories } from "@lib/configs/store";
import { tw } from "typewind";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hiroshima - Boutique"
};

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