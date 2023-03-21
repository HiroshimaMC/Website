import { getUser } from "@lib/utils/jwt";
import { Sidebar } from "@lib/components/navigation/sidebar";
import { redirect } from "next/navigation";
import { PropsWithChildren } from "react";
import { categories } from "./profile.util";
import { tw } from "typewind";
import { AsyncComponent } from "@lib/types";

const DashboardLayout: AsyncComponent<PropsWithChildren> = async({ children }) => {
  const user = await getUser();
  if (!user) redirect("/login");

  return (
    <div className={tw.container}>
      {/* @ts-expect-error Async Server Component */}
      <Sidebar categories={categories}>
        {children}
      </Sidebar>
    </div>
  );
};

export default DashboardLayout;