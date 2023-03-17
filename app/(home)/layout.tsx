"use client";
import { Footer } from "@lib/components/navigation/footer";
import { Navbar } from "@lib/components/navigation/navbar";
import { ReactElement, ReactNode } from "react";
import { tw } from "typewind";

const HomeLayout = ({ children }: { children: ReactNode }): ReactElement => {
  return (
    <>
      <div className={tw.pb_10.lg(tw.pb_72)}>
        <Navbar />
        {children}
      </div>
      <Footer />
    </>
  );
};

export default HomeLayout;