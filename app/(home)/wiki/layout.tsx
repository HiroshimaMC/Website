import { Sidebar } from "@lib/components/navigation/sidebar";
import { articles } from "@lib/configs/wiki";
import { ReactElement, ReactNode } from "react";
import { tw } from "typewind";

const WikiLayout = ({ children }: { children: ReactNode }): ReactElement => {
  return (
    <div className={tw.container}>
      <Sidebar categories={articles}>
        {children}
      </Sidebar>
    </div>
  );
};

export default WikiLayout;