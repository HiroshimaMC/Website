"use client";

import { Component } from "@lib/types";
import { createContext, PropsWithChildren } from "react";
import { AuthUser } from "./auth.type";

export const AuthContext = createContext<AuthUser | null>(null);

const AuthProvider: Component<PropsWithChildren & { value: AuthUser | null }> = ({ children, value }) => {
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;