import { SidebarCategory } from "@lib/components/navigation/sidebar";

export const categories: SidebarCategory[] = [
  {
    title: "Général",
    retractable: false,
    links: [
      {
        name: "🏠 Accueil",
        href: "/store/"
      }
    ]
  },
  {
    id: 1,
    title: "Catégories",
    retractable: false,
    links: [
      {
        id: 1,
        name: "👑 Grades",
        href: "/store/1-categories/1-grades"
      },
      {
        id: 2,
        name: "🗝️ Clés",
        href: "/store/1-categories/2-cles"
      },
      {
        id: 3,
        name: "🪙 Tickets de loto",
        href: "/store/1-categories/3-tickets-de-loto"
      },
      {
        id: 4,
        name: "💳 Cartes cadeau",
        href: "/store/1-categories/4-cartes-cadeau"
      }
    ]
  },
  {
    title: "Autres",
    retractable: false,
    links: [
      {
        name: "🏖️ Hiro Plus",
        href: "/store/"
      }
    ]
  }
];