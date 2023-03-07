"use client";
import { Navbar } from "@lib/components/navigation/navbar";
import { ReactElement, ReactNode } from "react";

const HomeLayout = ({ children }: { children: ReactNode }): ReactElement => {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
};

export default HomeLayout;