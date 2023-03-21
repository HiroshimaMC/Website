import { SidebarCategory } from "@lib/components/navigation/sidebar";
import { WebRole } from "@prisma/client";

export const categories: SidebarCategory[] = [
  {
    title: "Profile",
    retractable: true,
    links: [
      {
        name: "Mon profile",
        href: "/player/me"
      },
      {
        name: "Changer le mot de passe",
        href: "/profile/password"
      },
      {
        name: "Historique d'achats",
        href: "/profile/purchase-history"
      }
    ]
  },
  {
    title: "Boutique",
    retractable: true,
    roles: [WebRole.ADMIN],
    links: [
      {
        name: "Catégories",
        href: "/profile/store/categories"
      },
      {
        name: "Articles",
        href: "/profile/store/articles"
      }
    ]
  },
  {
    title: "Serveur",
    retractable: true,
    roles: [WebRole.MOD, WebRole.ADMIN],
    links: [
      {
        name: "Grades",
        href: "/profile/server/ranks",
        roles: [WebRole.ADMIN]
      },
      {
        name: "Joueurs",
        href: "/profile/server/players",
        roles: [WebRole.ADMIN]
      },
      {
        name: "Sanctions",
        href: "/profile/server/sanctions",
        roles: [WebRole.ADMIN]
      },
      {
        name: "Logs",
        href: "/profile/server/logs",
        roles: [WebRole.MOD, WebRole.ADMIN]
      }
    ]
  }
];