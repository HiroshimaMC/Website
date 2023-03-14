import { categories } from "@lib/configs/wiki";
import { Sidebar } from "@lib/components/navigation/sidebar";
import { ReactElement, ReactNode } from "react";
import { tw } from "typewind";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hiroshima - Wiki"
};

const WikiLayout = ({ children }: { children: ReactNode }): ReactElement => {
  return (
    <div className={tw.container}>
      <Sidebar categories={categories}>
        {children}
      </Sidebar>
    </div>
  );
};

export default WikiLayout;