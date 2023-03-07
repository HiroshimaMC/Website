import "@lib/styles/tailwind.css";
import "@lib/styles/font.css";

import { ReactElement, ReactNode } from "react";
import { tw } from "typewind";

const RootLayout = ({ children }: { children: ReactNode }): ReactElement => {
  return (
    <html lang="fr">
      <body className={tw.h_screen.bg_dark}>
        {children}
      </body>
    </html>
  );
};

export default RootLayout;