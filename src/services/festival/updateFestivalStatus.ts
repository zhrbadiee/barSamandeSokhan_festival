import { prisma } from "@/lib/prisma";

export async function updateFestivalStatus(
  id: string,
  status: "ACTIVE" | "DRAFT"
) {
  return prisma.festival.update({
    where: { id },
    data: { status },
  });
}
