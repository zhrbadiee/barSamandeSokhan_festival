import { prisma } from "@/lib/prisma";

export async function toggleFestivalArchive(
  id: string,
  isArchived: boolean
) {
  return prisma.festival.update({
    where: { id },
    data: {
      isArchived: !isArchived,
    },
  });
}
