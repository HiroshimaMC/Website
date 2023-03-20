"use client";
import { PageLoader } from "@lib/components/container/page-loader/page-loader";
import { Footer } from "@lib/components/navigation/footer";
import { Navbar } from "@lib/components/navigation/navbar";
import { ReactElement, ReactNode } from "react";
import { tw } from "typewind";

const HomeLayout = ({ children }: { children: ReactNode }): ReactElement => {
  return (
    <PageLoader>
      <div className={tw.pb_10.lg(tw.pb_72)}>
        <Navbar />
        {children}
      </div>
      <Footer />
    </PageLoader>
  );
};

export default HomeLayout;