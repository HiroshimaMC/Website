import { ReactElement, ReactNode } from "react";
import { Sidebar } from "@lib/components/navigation/sidebar";
import { tw } from "typewind";
import { Metadata } from "next";
import { getCategories } from "@lib/configs/store";

export const metadata: Metadata = {
  title: "Hiroshima - Boutique"
};

const StoreLayout = async({ children }: { children: ReactNode }): Promise<ReactElement> => {
  const categories = await getCategories();
  return (
    <div className={tw.container}>
      <Sidebar categories={categories}>
        {children}
      </Sidebar>
    </div>
  );
};

export default StoreLayout;