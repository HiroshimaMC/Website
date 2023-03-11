import { Sidebar } from "@lib/components/navigation/sidebar";
import { ReactElement, ReactNode } from "react";
import { tw } from "typewind";
import { getWikiConfig } from "@lib/configs/wiki/wiki.util";
import { notFound } from "next/navigation";

const WikiLayout = async({ children }: { children: ReactNode }): Promise<ReactElement> => {
  const categories = await getWikiConfig();
  if (!categories) return notFound();

  return (
    <div className={tw.container}>
      <Sidebar categories={categories}>
        {children}
      </Sidebar>
    </div>
  );
};

export default WikiLayout;