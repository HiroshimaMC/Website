import "@lib/styles/tailwind.css";
import "@lib/styles/font.css";

import { ReactElement, ReactNode } from "react";
import { tw } from "typewind";
import { Footer } from "@lib/components/navigation/footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hiroshima - Serveur Minecraft Bedrock Edition",
  applicationName: "Hiroshima",
  description: "Hiroshima est un serveur Minecraft Bedrock PVP Faction lancé pour la première fois en 2020.",
  themeColor: "#C60303"
};

const RootLayout = ({ children }: { children: ReactNode }): ReactElement => {
  return (
    <html lang="fr">
      <body className={tw.relative.min_h_screen.bg_dark}>
        <div className={tw.pb_10.lg(tw.pb_72)}>
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
};

export default RootLayout;