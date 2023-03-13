import { SidebarCategory } from "@lib/components/navigation/sidebar";
import { getWikiConfig } from "./wiki.util";

export const categories = getWikiConfig();

export const articles: SidebarCategory[] = [
  {
    title: "Blocs",
    retractable: true,
    links: [
      {
        name: "Lucky Block",
        href: "/lucky-block"
      },
      {
        name: "Drawers",
        href: "/drawers"
      },
      {
        name: "Obsidienne",
        href: "/obsidian"
      },
      {
        name: "Cave block",
        href: "/cave-block"
      },
      {
        name: "Ascenseur",
        href: "/elevator"
      }
    ]
  },
  {
    title: "Objets",
    retractable: true,
    links: [
      {
        name: "Ticket de loto",
        href: "/loto"
      },
      {
        name: "Shuriken",
        href: "/shuriken"
      },
      {
        name: "Deltaplane",
        href: "/hang-glider"
      },
      {
        name: "Bâton d'effets",
        href: "/effects-stick"
      },
      {
        name: "Dynamites",
        href: "/dynamites"
      }
    ]
  },
  {
    title: "Outils",
    retractable: true,
    links: [
      {
        name: "Epées",
        href: "/swords"
      },
      {
        name: "Pioches",
        href: "/pickaxes"
      },
      {
        name: "Haches",
        href: "/axes"
      },
      {
        name: "Pelles",
        href: "/shovels"
      },
      {
        name: "Houes",
        href: "/hoes"
      },
      {
        name: "Chercheurs de claims",
        href: "/unclaim-finders"
      }
    ]
  },
  {
    title: "Armures",
    retractable: true,
    links: [
      {
        name: "Uranium",
        href: "/uranium-armor"
      },
      {
        name: "Radium",
        href: "/radium-armor"
      },
      {
        name: "Thorium",
        href: "/thorium-armor"
      },
      {
        name: "Isotope",
        href: "/isotope-armor"
      }
    ]
  },
  {
    title: "Métiers",
    retractable: true,
    links: [
      {
        name: "Mineur",
        href: "/miner"
      },
      {
        name: "Agriculteur",
        href: "/farmer"
      },
      {
        name: "Bucheron",
        href: "/lumberjack"
      },
      {
        name: "Alchimiste",
        href: "/alchemist"
      }
    ]
  }
];