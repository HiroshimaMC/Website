import { getUser } from "@lib/utils/jwt";
import { redirect } from "next/navigation";
import { ReactElement } from "react";

const DashboardLayout = async(): Promise<ReactElement> => {
  const user = await getUser();
  if (!user) redirect("/login");

  return (
    <div></div>
  );
};

export default DashboardLayout;