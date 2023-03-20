import "@lib/styles/tailwind.css";
import "@lib/styles/font.css";

import { ReactElement, ReactNode } from "react";
import { tw } from "typewind";
import { Metadata } from "next";
import AuthProvider from "@lib/contexts/auth/auth.context";
import { AuthUser } from "@lib/contexts/auth";

export const metadata: Metadata = {
  title: "Hiroshima - Serveur Minecraft Bedrock Edition",
  applicationName: "Hiroshima",
  description: "Hiroshima est un serveur Minecraft Bedrock PVP Faction lancé pour la première fois en 2020.",
  themeColor: "#C60303"
};

const getUser = (): AuthUser | null => {
  return {
    id: 1,
    username: "RomainSav",
    head: "https://mc-heads.net/avatar/RomainSav"
  };
};

const RootLayout = async({ children }: { children: ReactNode }): Promise<ReactElement> => {
  return (
    <html lang="fr">
      <body className={tw.relative.min_h_screen.bg_dark}>
        <AuthProvider value={getUser()}>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
};

export default RootLayout;