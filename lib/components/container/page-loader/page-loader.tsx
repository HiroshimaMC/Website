"use client";

import { useLoadingStore } from "@lib/stores/loading";
import { Component } from "@lib/types";
import clsx from "clsx";
import { PropsWithChildren } from "react";
import { tw } from "typewind";

export const PageLoader: Component<PropsWithChildren> = ({ children }) => {
  const isLoading = useLoadingStore((state) => state.isLoading);

  return (
    <>
      {isLoading && (
        <div className={clsx(
          tw.fixed.w_screen.h_screen.z_50.flex.items_center.justify_center.bg_dark.bg_opacity_80
        )}>
          <div className={tw.bg_primary.z_50.animate_spin.w_16.h_16.rounded_md}>

          </div>
        </div>
      )}
      {children}
    </>
  );
};