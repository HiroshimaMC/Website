import { SidebarCategory } from "@lib/components/navigation/sidebar";
import prisma from "@lib/utils/prisma";
import { stringToId } from "@lib/utils/string";

export const getCategories = async(): Promise<SidebarCategory[]> => {
  const categories = await prisma.webStoreCategory.findMany();


  return [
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
      title: "Catégories",
      retractable: false,
      links: categories.map((category) => ({
        name: category.name,
        href: `/store/categories/${category.id}-${stringToId(category.name)}`
      }))
    }
  ];
};