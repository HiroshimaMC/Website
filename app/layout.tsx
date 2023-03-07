import "@lib/styles/tailwind.css";
import "@lib/styles/font.css";

import { ReactElement, ReactNode } from "react";
import { tw } from "typewind";
import { Footer } from "@lib/components/navigation/footer";

const RootLayout = ({ children }: { children: ReactNode }): ReactElement => {
  return (
    <html lang="fr">
      <body className={tw.relative.h_screen.bg_dark}>
        {children}
        <Footer />
      </body>
    </html>
  );
};

export default RootLayout;